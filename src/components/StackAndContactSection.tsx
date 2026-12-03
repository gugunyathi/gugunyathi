import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Printer } from 'lucide-react';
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
      setCopiedEmail(null);
    }
  };

  return (
    <>
      {/* Chapter 06: Systems Architecture, Stack & SADC Vision (Ivory Light) */}
      <section
        id="stack"
        className="bg-[#f4f1ea] text-[#08090b] py-16 sm:py-24 lg:py-28 border-b border-[#08090b]/15"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-4xl sm:text-5xl text-[#8a7656] tabular-nums">
                  06
                </span>
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#5c5f66]">
                  Engineering Stack &amp; Regional Vision
                </p>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#08090b] tracking-tight">
                Systems architecture &amp;{' '}
                <em className="italic text-[#8a7656]">repositories.</em>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter technology stack"
              className="flex flex-wrap items-center gap-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeStackId === 'all'}
                onClick={() => setActiveStackId('all')}
                className={`px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  activeStackId === 'all'
                    ? 'bg-[#08090b] text-[#f4f1ea] border-[#08090b]'
                    : 'bg-transparent text-[#5c5f66] border-[#08090b]/20 hover:border-[#08090b] hover:text-[#08090b]'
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
                    className={`px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                      isSelected
                        ? 'bg-[#08090b] text-[#f4f1ea] border-[#08090b]'
                        : 'bg-transparent text-[#5c5f66] border-[#08090b]/20 hover:border-[#08090b] hover:text-[#08090b]'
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
                className="p-6 sm:p-7 bg-white/55 border border-[#08090b]/15 space-y-4"
              >
                <h3 className="font-serif text-xl sm:text-2xl text-[#08090b] pb-3 border-b border-[#08090b]/15">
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
                        className="font-mono text-[#8a7656] shrink-0"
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

          {/* Multilingual & SADC Strategic Vision Editorial Row */}
          <div className="pt-8 border-t border-[#08090b]/15 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-baseline">
            <div className="lg:col-span-4 space-y-2">
              <div className="font-serif text-3xl text-[#8a7656] tabular-nums">
                5 Languages
              </div>
              <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#5c5f66]">
                Boardroom to Grassroots SADC Fluency
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="font-serif text-xl sm:text-2xl text-[#08090b] leading-[1.5]">
                {STRATEGIC_VISION}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 07: Begin a Conversation (Obsidian #08090b) */}
      <section
        id="contact"
        className="bg-[#08090b] text-[#f4f1ea] py-20 sm:py-28 lg:py-32"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="space-y-6">
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#b8a58a]">
              Contact
            </p>
            <h2 className="font-serif text-5xl sm:text-7xl lg:text-[6.25rem] leading-[0.9] text-[#f4f1ea] tracking-tight">
              Begin a
              <br />
              <em className="italic text-[#b8a58a]">conversation.</em>
            </h2>

            {/* Primary Email Link (Signal Desk style) */}
            <div className="pt-2">
              <a
                href={`mailto:${PROFILE_META.emails[0]}`}
                className="inline-flex items-center gap-3 font-serif text-2xl sm:text-4xl lg:text-5xl text-[#f4f1ea] border-b border-white/25 hover:border-[#b8a58a] pb-2.5 transition-colors duration-300 break-all sm:break-normal"
              >
                <span>{PROFILE_META.emails[0]}</span>
                <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 text-[#b8a58a] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3-Column Contact Directory */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-white/15">
            {/* Direct Executive Emails */}
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#b8a58a]">
                Executive Email Credentials
              </div>

              <div className="divide-y divide-white/15 border-y border-white/15">
                {PROFILE_META.emails.map((email) => {
                  const isCopied = copiedEmail === email;
                  return (
                    <div
                      key={email}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <a
                        href={`mailto:${email}`}
                        className="font-mono text-xs sm:text-sm text-[#f4f1ea] hover:text-[#b8a58a] truncate"
                      >
                        {email}
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(email)}
                        aria-label={`Copy ${email}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-[10px] font-medium tracking-[0.16em] uppercase text-[#f4f1ea] border border-white/25 hover:border-[#b8a58a] hover:text-[#b8a58a] transition-colors shrink-0 cursor-pointer"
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

              <div className="pt-2 flex flex-wrap gap-3">
                <DownloadCvButton
                  label="Download Full PDF CV"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-medium tracking-[0.16em] uppercase bg-[#f4f1ea] text-[#08090b] hover:bg-[#b8a58a] transition-colors whitespace-nowrap cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-medium tracking-[0.16em] uppercase text-[#f4f1ea] border border-white/25 hover:border-[#b8a58a] hover:text-[#b8a58a] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  <span>Print CV</span>
                </button>
              </div>
            </div>

            {/* Operating Web Portals */}
            <div className="lg:col-span-4 space-y-4">
              <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#b8a58a]">
                Key Operating Web Portals
              </div>

              <div className="divide-y divide-white/15 border-y border-white/15">
                {PROFILE_META.portals.map((portal) => (
                  <a
                    key={portal.name}
                    href={portal.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 flex items-center justify-between gap-3 group"
                  >
                    <div>
                      <div className="font-mono text-sm text-[#f4f1ea] group-hover:text-[#b8a58a]">
                        {portal.name}
                      </div>
                      <div className="text-xs text-[#a7adb6]">{portal.role}</div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#a7adb6] group-hover:text-[#b8a58a] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* Developer, Social & Livestream Archives */}
            <div className="lg:col-span-3 space-y-4">
              <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#b8a58a]">
                Developer &amp; Archives
              </div>

              <div className="divide-y divide-white/15 border-y border-white/15">
                {PROFILE_META.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="py-2.5 flex items-center justify-between gap-2 group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[#f4f1ea] group-hover:text-[#b8a58a]">
                        {soc.label}
                      </div>
                      <div className="text-xs font-mono text-[#a7adb6] truncate">
                        {soc.handle}
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#a7adb6] group-hover:text-[#b8a58a] shrink-0"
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
