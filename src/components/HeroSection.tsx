import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Printer } from 'lucide-react';
import { HERO_KPI_METRICS, PROFILE_META } from '../data/cvData';
import { DownloadCvButton } from './DownloadCvButton';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="bg-[#08090b] text-[#f4f1ea] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Hero Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-12 items-center">
          {/* Left Typographic Monument */}
          <div className="md:col-span-7 flex flex-col justify-between gap-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-medium tracking-[0.22em] uppercase text-[#b8a58a]">
                <span>00 · Executive Curriculum Vitae</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE_META.location}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] font-normal tracking-tight text-[#f4f1ea] leading-[0.92] uppercase whitespace-nowrap">
                GUGU NYATHI
              </h1>

              <p className="text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#b8a58a] max-w-xl leading-relaxed">
                Enterprise Technologist · Forward-Deployed Engineer · Institutional Advisor
              </p>

              <p className="text-sm sm:text-base lg:text-lg text-[#d6d3cd] leading-[1.75] max-w-xl font-light">
                {PROFILE_META.leadSummary}
              </p>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#competencies"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3 min-h-[44px] text-xs font-medium tracking-[0.16em] uppercase bg-[#f4f1ea] text-[#08090b] hover:bg-[#b8a58a] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a]"
              >
                <span>Explore Work</span>
                <ArrowDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>

              <DownloadCvButton
                label="Download PDF CV"
                iconSize="w-3.5 h-3.5"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-medium tracking-[0.16em] uppercase text-[#f4f1ea] border border-white/30 hover:border-[#b8a58a] hover:text-[#b8a58a] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a]"
              />

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[44px] text-xs font-medium tracking-[0.16em] uppercase text-[#a7adb6] hover:text-[#f4f1ea] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a]"
              >
                <span>Contact</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print hidden sm:inline-flex items-center justify-center gap-1.5 px-3 py-3 min-h-[44px] text-xs font-medium tracking-[0.16em] uppercase text-[#a7adb6] hover:text-[#f4f1ea] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a]"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* Right Color Editorial Portrait */}
          <div className="md:col-span-5">
            <figure className="relative bg-[#101112] border border-white/15 overflow-hidden">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#101112]">
                {!imgError ? (
                  <img
                    src={PROFILE_META.portraitUrl}
                    alt="Full-color executive studio portrait of Gugulethu (Gugu) Nyathi"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#101112]">
                    <span className="font-serif text-5xl text-[#b8a58a]">GN</span>
                    <span className="mt-2 text-xs tracking-[0.2em] uppercase text-[#a7adb6]">
                      {PROFILE_META.fullName}
                    </span>
                  </div>
                )}
                {/* Subtle measured bottom vignette for editorial caption contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090b] via-[#08090b]/55 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 px-5 py-4 flex items-center justify-between gap-4 text-[11px] tracking-[0.18em] uppercase text-[#f4f1ea]">
                  <span className="font-serif italic normal-case tracking-normal text-sm text-[#f4f1ea]">
                    {PROFILE_META.fullName}
                  </span>
                  <span className="text-[#b8a58a] tabular-nums">
                    Johannesburg · SADC
                  </span>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Editorial Metric Strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 border border-white/15 bg-[#101112]">
          {HERO_KPI_METRICS.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`p-5 sm:p-6 ${
                idx >= 2 ? 'border-t border-white/15 lg:border-t-0' : ''
              } ${
                idx % 2 === 1
                  ? 'border-l border-white/15'
                  : idx > 0
                    ? 'lg:border-l lg:border-white/15'
                    : ''
              }`}
            >
              <div className="font-serif text-2xl sm:text-3xl text-[#b8a58a] tabular-nums tracking-tight">
                {kpi.value}
              </div>
              <div className="mt-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#f4f1ea]">
                {kpi.label}
              </div>
              <div className="mt-1 text-xs text-[#a7adb6] leading-snug">
                {kpi.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
