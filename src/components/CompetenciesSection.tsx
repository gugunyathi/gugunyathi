import { useState } from 'react';
import {
  COMPETENCIES,
  PROFILE_META,
  type CompetencyCategory,
} from '../data/cvData';

const CATEGORY_FILTERS: { id: CompetencyCategory; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'leadership', label: 'Venture Leadership' },
  { id: 'ai', label: 'AI & Engineering' },
  { id: 'web3', label: 'Web3 & Tokenization' },
  { id: 'policy', label: 'Sovereign Policy' },
  { id: 'industrial', label: 'Industrial & Media' },
];

export function CompetenciesSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<CompetencyCategory>('all');

  const visibleCompetencies =
    selectedCategory === 'all'
      ? COMPETENCIES
      : COMPETENCIES.filter((item) => item.category === selectedCategory);

  return (
    <>
      {/* Chapter 01: Perspective & Core Competencies (Ivory Light) */}
      <section
        id="competencies"
        className="bg-[#f4f1ea] text-[#08090b] py-16 sm:py-24 lg:py-28 border-b border-[#08090b]/15"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
          {/* Editorial Perspective Opening */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="lg:col-span-3 space-y-2">
              <div className="font-serif text-4xl sm:text-5xl text-[#8a7656] tabular-nums">
                01
              </div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#5c5f66]">
                Perspective
              </p>
            </div>

            <div className="lg:col-span-9 space-y-6">
              <p className="font-serif text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#08090b] max-w-[26ch]">
                Bridging complex sovereign requirements with{' '}
                <em className="italic text-[#8a7656]">accessible digital infrastructure</em>{' '}
                across emerging markets.
              </p>
              <p className="text-sm sm:text-base text-[#44464b] leading-[1.8] max-w-2xl">
                {PROFILE_META.extendedBio}
              </p>
            </div>
          </div>

          {/* Core Competencies Matrix */}
          <div className="pt-10 border-t border-[#08090b]/15 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2">
                <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#5c5f66]">
                  Strategic Leadership Matrix
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#08090b] tracking-tight">
                  Core executive{' '}
                  <em className="italic text-[#8a7656]">competencies.</em>
                </h2>
              </div>

              {/* Minimal Segmented Filter */}
              <div
                role="tablist"
                aria-label="Filter competency domains"
                className="flex flex-wrap items-center gap-1.5"
              >
                {CATEGORY_FILTERS.map((filter) => {
                  const isActive = selectedCategory === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(filter.id)}
                      className={`px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08090b] ${
                        isActive
                          ? 'bg-[#08090b] text-[#f4f1ea] border-[#08090b]'
                          : 'bg-transparent text-[#5c5f66] border-[#08090b]/20 hover:border-[#08090b] hover:text-[#08090b]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-[#08090b]/15 border-y border-[#08090b]/15">
              {visibleCompetencies.map((item, index) => (
                <article
                  key={item.id}
                  className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
                >
                  <div className="md:col-span-4 space-y-1.5">
                    <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#8a7656] tabular-nums">
                      0{index + 1}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#08090b] leading-snug">
                      {item.domain}
                    </h3>
                  </div>

                  <div className="md:col-span-4 space-y-1.5">
                    <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#5c5f66]">
                      Capabilities &amp; Technical Scope
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#292524] leading-[1.7]">
                      {item.scope}
                    </p>
                  </div>

                  <div className="md:col-span-4 space-y-1.5">
                    <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#8a7656]">
                      Demonstrated Ecosystem Impact
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#08090b] leading-[1.7] font-medium">
                      {item.impact}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 02: Working Philosophy (Midnight #19202b) */}
      <section className="bg-[#19202b] text-[#f4f1ea] py-20 sm:py-28 lg:py-36 px-5 sm:px-8 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#b8a58a]">
            02 · Working Philosophy
          </p>
          <blockquote className="font-serif italic text-3xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#f4f1ea] max-w-[20ch] mx-auto">
            “Unlocking sovereign data, municipal resilience, and agentic commerce from the ground up.”
          </blockquote>
          <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#a7adb6]">
            Computer Science · Bioinformatics · Knowledge Representation · Commercial Scaling
          </p>
        </div>
      </section>
    </>
  );
}
