import { jsPDF } from 'jspdf';
import {
  BASE_DEVREL_HIGHLIGHTS,
  CASE_STUDIES,
  COMPETENCIES,
  EXPERIENCES,
  GRANTS,
  PROFILE_META,
  SANBA_LAYERS,
  STRATEGIC_VISION,
  TECH_STACK,
} from '../data/cvData';

function isValidPdfBytes(bytes: Uint8Array): boolean {
  if (bytes.length < 1024) return false;
  // Check "%PDF-" header magic bytes
  const hasHeader =
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d;
  if (!hasHeader) return false;

  // Check for "%%EOF" near the end of the file
  const tailSlice = bytes.slice(Math.max(0, bytes.length - 1024));
  const tailText = new TextDecoder('latin1').decode(tailSlice);
  return tailText.includes('%%EOF');
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const blobUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = blobUrl;
  anchor.download = filename;
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  // Keep blob URL alive long enough for mobile download managers
  window.setTimeout(() => {
    URL.revokeObjectURL(blobUrl);
  }, 60_000);
}

function generateExecutiveCvPdfBlob(): Blob {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 18;
  const maxWidth = pageWidth - marginX * 2;
  let y = 20;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - 18) {
      doc.addPage();
      y = 20;
    }
  };

  const addHeading = (title: string) => {
    ensureSpace(14);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(27, 54, 93);
    doc.text(title, marginX, y);
    y += 2;
    doc.setDrawColor(214, 208, 196);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5;
  };

  const addParagraph = (
    text: string,
    opts?: { size?: number; bold?: boolean; color?: [number, number, number]; indent?: number }
  ) => {
    const size = opts?.size ?? 9.5;
    const indent = opts?.indent ?? 0;
    doc.setFont('helvetica', opts?.bold ? 'bold' : 'normal');
    doc.setFontSize(size);
    const color = opts?.color ?? [30, 30, 29];
    doc.setTextColor(color[0], color[1], color[2]);

    const lines = doc.splitTextToSize(text, maxWidth - indent) as string[];
    const lineHeight = size * 0.44;
    for (const line of lines) {
      ensureSpace(lineHeight + 2);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    y += 1.5;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(20, 20, 19);
  doc.text(PROFILE_META.fullName, marginX, y);
  y += 6;

  addParagraph(
    `${PROFILE_META.headline} | ${PROFILE_META.location}`,
    { size: 10, bold: true, color: [27, 54, 93] }
  );
  addParagraph(
    `Emails: ${PROFILE_META.emails.join(' | ')}`,
    { size: 8.5, color: [87, 83, 78] }
  );
  addParagraph(
    `Portals: ${PROFILE_META.portals.map((p) => p.name).join(' | ')} | LinkedIn: linkedin.com/in/gugunyathi | GitHub: github.com/gugunyathi | X: @gwess`,
    { size: 8.5, color: [87, 83, 78] }
  );

  addHeading('Executive Overview');
  addParagraph(PROFILE_META.leadSummary);
  addParagraph(PROFILE_META.extendedBio);

  addHeading('Core Executive Competencies');
  for (const comp of COMPETENCIES) {
    ensureSpace(16);
    addParagraph(comp.domain, { size: 10, bold: true, color: [20, 20, 19] });
    addParagraph(`Scope: ${comp.scope}`, { size: 9, indent: 2 });
    addParagraph(`Impact: ${comp.impact}`, { size: 9, indent: 2, color: [27, 54, 93] });
  }

  addHeading('Comprehensive Professional Leadership Experience');
  for (const exp of EXPERIENCES) {
    ensureSpace(18);
    addParagraph(`${exp.role} — ${exp.organization}`, {
      size: 10,
      bold: true,
      color: [20, 20, 19],
    });
    addParagraph(`${exp.period} | ${exp.location}`, {
      size: 8.5,
      color: [87, 83, 78],
    });
    if (exp.summary) {
      addParagraph(exp.summary, { size: 9 });
    }
    for (const h of exp.highlights) {
      addParagraph(`• ${h.label}: ${h.detail}`, { size: 8.8, indent: 3 });
    }
    y += 1.5;
  }

  addHeading('Key Enterprise Deployment Case Studies');
  for (const cs of CASE_STUDIES) {
    ensureSpace(18);
    addParagraph(`${cs.domain} — ${cs.partner}`, {
      size: 10,
      bold: true,
      color: [20, 20, 19],
    });
    addParagraph(`Bottleneck: ${cs.bottleneck}`, { size: 8.8, indent: 2 });
    addParagraph(`Solution: ${cs.solution}`, { size: 8.8, indent: 2 });
    addParagraph(`Impact: ${cs.impact}`, { size: 8.8, indent: 2, color: [27, 54, 93] });
  }

  addHeading('Sovereign Policy (SANBA), Base DevRel & Capital Grants');
  for (const row of SANBA_LAYERS) {
    addParagraph(`• ${row.layer} (${row.entities}): ${row.function}`, { size: 8.8, indent: 2 });
  }
  y += 1.5;
  for (const devrel of BASE_DEVREL_HIGHLIGHTS) {
    addParagraph(`• Base L2 — ${devrel.title} (${devrel.metric}): ${devrel.detail}`, {
      size: 8.8,
      indent: 2,
    });
  }
  y += 1.5;
  for (const grant of GRANTS) {
    addParagraph(
      `• ${grant.institution}: ${grant.amount} (${grant.entity}) — ${grant.mandate} [${grant.proof}]`,
      { size: 8.8, indent: 2 }
    );
  }

  addHeading('Systems Architecture & Engineering Stack');
  for (const stack of TECH_STACK) {
    addParagraph(`${stack.domain}: ${stack.items.join(', ')}`, { size: 8.8 });
  }

  addHeading('Strategic Vision & Multilingual Fluency');
  addParagraph(
    'Multilingual Fluency: Extensive fluency across five languages enabling localized engagement from corporate boardrooms to grassroots SADC communities.'
  );
  addParagraph(STRATEGIC_VISION);

  return doc.output('blob');
}

export async function downloadCvPdf(): Promise<'original' | 'generated'> {
  try {
    const response = await fetch(PROFILE_META.cvPdfUrl, {
      method: 'GET',
      credentials: 'include',
      cache: 'no-store',
    });

    if (response.ok) {
      const buffer = await response.arrayBuffer();
      const bytes = new Uint8Array(buffer);
      if (isValidPdfBytes(bytes)) {
        const pdfBlob = new Blob([bytes], { type: 'application/pdf' });
        triggerBlobDownload(pdfBlob, PROFILE_META.cvFilename);
        return 'original';
      }
    }
  } catch {
    // Fall back to verified client-side PDF generation below
  }

  const fallbackBlob = generateExecutiveCvPdfBlob();
  triggerBlobDownload(fallbackBlob, PROFILE_META.cvFilename);
  return 'generated';
}
