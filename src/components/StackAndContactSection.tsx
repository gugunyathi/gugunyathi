import { useState } from 'react';
import { Check, Copy, ExternalLink, Printer } from 'lucide-react';
import { PROFILE_META, STRATEGIC_VISION, TECH_STACK } from '../data/cvData';
import { DownloadCvButton } from './DownloadCvButton';

export function StackAndContactSection() {
  const [activeStackId, setActiveStackId] = useState<string>('all');
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const visibleStacks =
    activeStackId === 'all'
      ? TECH_STACK
      : TECH_STACK.filter((s) => s.id === activeStackId);

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      window.setTimeout(() => {
        setCopiedEmail((current) => (current === email ? null : current));
      }, 2000);
    } catch {
      // Fallback: focus mailto link silently if clipboard permission is unavailable
      setCopiedEmail(null);
    }
  };

  return (
    <>
      {/* Section 05: Systems Architecture & Engineering Stack */}
      <section
        id="stack"
        className="py-14 sm:py-18 lg:py-20 border-b border-[#E5E0D8]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
                05 · Technical Architecture &amp; Open Source
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141413] tracking-tight">
                Systems Architecture &amp; Engineering Stack
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                Hands-on full-stack execution across conversational AI, decentralized ledger infrastructure, enterprise ERP/CRM orchestration, and 20+ open-source repositories.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter technology stack"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E5E0D8] rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeStackId === 'all'}
                onClick={() => setActiveStackId('all')}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                  activeStackId === 'all'
                    ? 'bg-[#FFFFFF] text-[#141413] shadow-xs border border-[#E5E0D8]'
                    : 'text-[#57534E] hover:text-[#141413]'
                }`}
              >
                All Domains
              </button>
              {TECH_STACK.map((cat) => {
                const isSelected = activeStackId === cat.id;
                const shortLabel = cat.domain.split('&')[0].trim();
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveStackId(cat.id)}
                    className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                      isSelected
                        ? 'bg-[#FFFFFF] text-[#141413] shadow-xs border border-[#E5E0D8]'
                        : 'text-[#57534E] hover:text-[#141413]'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleStacks.map((category) => (
              <div
                key={category.id}
                className="p-6 sm:p-7 rounded-xl bg-[#FFFFFF] border border-[#E5E0D8] space-y-4"
              >
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#141413] pb-3 border-b border-[#F2EFE9]">
                  {category.domain}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {category.items.map((tool) => (
                    <li
                      key={tool}
                      className="text-sm text-[#292524] flex items-start gap-2 leading-snug"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[#1B365D] shrink-0"
                      >
                        ·
                      </span>
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Multilingual Fluency Callout (clean top/bottom hairline dividers) */}
          <div className="py-6 border-y border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-[#1B365D]">
                Multilingual Fluency
              </div>
              <p className="mt-1 text-sm sm:text-base text-[#141413]">
                Extensive multilingual fluency across <span className="font-semibold">five languages</span>, enabling localized engagement from corporate boardrooms to grassroots SADC communities.
              </p>
            </div>
            <div className="font-mono text-2xl font-semibold text-[#1B365D] tabular-nums shrink-0">
              5 Languages
            </div>
          </div>
        </div>
      </section>

      {/* Section 06: Strategic SADC Vision & Executive Contact Architecture */}
      <section
        id="contact"
        className="py-14 sm:py-18 lg:py-20 bg-[#FFFFFF]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Strategic Vision */}
          <div className="max-w-4xl space-y-4">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              06 · Strategic Vision &amp; Executive Contact
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413] tracking-tight">
              Regional SADC Leadership &amp; Contact Architecture
            </h2>
            <blockquote className="py-5 border-y border-[#E5E0D8] font-serif italic text-lg sm:text-xl text-[#292524] leading-relaxed">
              “{STRATEGIC_VISION}”
            </blockquote>
          </div>

          {/* Contact & Operating Portals Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Direct Executive Emails */}
            <div className="lg:col-span-5 p-6 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#141413]">
                  Executive Email Credentials
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Select to compose or copy address directly to clipboard.
                </p>
              </div>

              <div className="divide-y divide-[#E5E0D8]">
                {PROFILE_META.emails.map((email) => {
                  const isCopied = copiedEmail === email;
                  return (
                    <div
                      key={email}
                      className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
                    >
                      <a
                        href={`mailto:${email}`}
                        className="font-mono text-xs sm:text-sm text-[#141413] hover:text-[#1B365D] truncate"
                      >
                        {email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(email)}
                        aria-label={`Copy ${email}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-[#1B365D] bg-[#FFFFFF] border border-[#E5E0D8] rounded-lg hover:bg-[#F2EFE9] transition-colors shrink-0"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 flex flex-wrap gap-2.5">
                <DownloadCvButton
                  label="Download Full PDF CV"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium bg-[#1B365D] text-[#FAF9F6] rounded-lg hover:bg-[#132744] transition-colors whitespace-nowrap cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-medium bg-[#FFFFFF] text-[#141413] border border-[#E5E0D8] rounded-lg hover:bg-[#F2EFE9] transition-colors whitespace-nowrap"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print CV</span>
                </button>
              </div>
            </div>

            {/* Operating Web Portals */}
            <div className="lg:col-span-4 p-6 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#141413]">
                  Key Operating Web Portals
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Active protocol and enterprise web properties.
                </p>
              </div>

              <div className="divide-y divide-[#E5E0D8]">
                {PROFILE_META.portals.map((portal) => (
                  <a
                    key={portal.name}
                    href={portal.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <div className="font-mono text-sm font-medium text-[#141413] group-hover:text-[#1B365D]">
                        {portal.name}
                      </div>
                      <div className="text-xs text-[#57534E]">{portal.role}</div>
                    </div>
                    <ExternalLink
                      className="w-4 h-4 text-[#57534E] group-hover:text-[#1B365D] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Developer, Social & Livestream Archives */}
            <div className="lg:col-span-3 p-6 rounded-xl bg-[#FAF9F6] border border-[#E5E0D8] space-y-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#141413]">
                  Developer &amp; Archives
                </h3>
                <p className="text-xs text-[#57534E] mt-0.5">
                  Code, streams &amp; public profiles.
                </p>
              </div>

              <div className="divide-y divide-[#E5E0D8]">
                {PROFILE_META.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#141413] group-hover:text-[#1B365D]">
                        {soc.label}
                      </div>
                      <div className="text-xs font-mono text-[#57534E] truncate">
                        {soc.handle}
                      </div>
                    </div>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[#57534E] group-hover:text-[#1B365D] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
