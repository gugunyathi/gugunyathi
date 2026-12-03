import { useState } from 'react';
import { Check, Download, Loader2 } from 'lucide-react';
import { downloadCvPdf } from '../utils/downloadCv';

interface DownloadCvButtonProps {
  label?: string;
  className?: string;
  iconSize?: string;
}

export function DownloadCvButton({
  label = 'Download CV',
  className = '',
  iconSize = 'w-4 h-4',
}: DownloadCvButtonProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const handleClick = async () => {
    if (status === 'loading') return;
    setStatus('loading');
    await downloadCvPdf();
    setStatus('done');
    window.setTimeout(() => setStatus('idle'), 2200);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={status === 'loading'}
      className={className}
    >
      {status === 'loading' ? (
        <Loader2 className={`${iconSize} shrink-0 animate-spin`} aria-hidden="true" />
      ) : status === 'done' ? (
        <Check className={`${iconSize} shrink-0`} aria-hidden="true" />
      ) : (
        <Download className={`${iconSize} shrink-0`} aria-hidden="true" />
      )}
      <span>
        {status === 'loading'
          ? 'Preparing PDF...'
          : status === 'done'
            ? 'PDF Downloaded'
            : label}
      </span>
    </button>
  );
}
