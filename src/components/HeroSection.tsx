import { useState } from 'react';
import { ArrowDownRight, Mail, Printer } from 'lucide-react';
import { HERO_KPI_METRICS, PROFILE_META } from '../data/cvData';
import { DownloadCvButton } from './DownloadCvButton';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20 border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-medium text-[#57534E]">
                <span>{PROFILE_META.fullName}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE_META.location}</span>
                <span aria-hidden="true">·</span>
                <span>SADC &amp; UAE</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3.15rem] font-semibold tracking-tight text-[#141413] leading-[1.12]">
                {PROFILE_META.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#292524] leading-relaxed max-w-2xl">
                {PROFILE_META.leadSummary}
              </p>

              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed max-w-2xl">
                {PROFILE_META.extendedBio}
              </p>
            </div>

            {/* Action Cluster */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="#deployments"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#1B365D] text-[#FAF9F6] rounded-lg hover:bg-[#132744] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
              >
                <span>Explore Deployments</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <DownloadCvButton
                label="PDF Resume"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-[#FFFFFF] text-[#141413] border border-[#D6D0C4] rounded-lg hover:bg-[#F2EFE9] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
              />

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-[#1B365D] hover:text-[#141413] hover:bg-[#F2EFE9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Contact</span>
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="no-print hidden sm:inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-medium text-[#57534E] hover:text-[#141413] hover:bg-[#F2EFE9] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
              >
                <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Print View</span>
              </button>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col bg-[#F2EFE9] border border-[#E5E0D8] rounded-2xl overflow-hidden">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-0 bg-[#F2EFE9]">
                {!imgError ? (
                  <img
                    src={PROFILE_META.portraitUrl}
                    alt="Executive studio portrait of Gugulethu (Gugu) Nyathi"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full lg:absolute lg:inset-0 object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F2EFE9] to-[#E5E0D8]">
                    <span className="font-serif text-4xl font-semibold text-[#1B365D]">
                      GN
                    </span>
                    <span className="mt-2 text-sm text-[#57534E]">
                      {PROFILE_META.fullName}
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#E5E0D8] flex items-center justify-between gap-4 text-xs text-[#57534E]">
                <span className="font-medium text-[#141413]">
                  {PROFILE_META.fullName}
                </span>
                <span className="tabular-nums">Executive Monograph · Nov 2026</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Key Impact Strip */}
        <div className="mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 border border-[#E5E0D8] rounded-xl bg-[#FFFFFF] overflow-hidden">
          {HERO_KPI_METRICS.map((kpi, idx) => (
            <div
              key={kpi.label}
              className={`p-5 sm:p-6 ${
                idx >= 2 ? 'border-t border-[#E5E0D8] lg:border-t-0' : ''
              } ${
                idx % 2 === 1
                  ? 'border-l border-[#E5E0D8]'
                  : idx > 0
                    ? 'lg:border-l lg:border-[#E5E0D8]'
                    : ''
              }`}
            >
              <div className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B365D] tabular-nums tracking-tight">
                {kpi.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#141413]">
                {kpi.label}
              </div>
              <div className="mt-0.5 text-xs text-[#57534E] leading-snug">
                {kpi.context}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
