import { useState } from 'react';
import { COMPETENCIES, type CompetencyCategory } from '../data/cvData';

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
    <section
      id="competencies"
      className="py-14 sm:py-18 lg:py-20 border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5E0D8]">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              01 · Strategic Leadership Matrix
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141413] tracking-tight">
              Core Executive Competencies
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Combines computer science, bioinformatics, and knowledge representation with commercial marketing management to design, fund, and scale high-impact platforms.
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter competency domains"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E5E0D8] rounded-xl"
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
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#141413] shadow-xs border border-[#E5E0D8]'
                      : 'text-[#57534E] hover:text-[#141413]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Competency Matrix Rows */}
        <div className="divide-y divide-[#E5E0D8]">
          {visibleCompetencies.map((item, index) => (
            <article
              key={item.id}
              className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4 space-y-1">
                <div className="font-mono text-xs text-[#57534E] tabular-nums">
                  0{index + 1}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#141413] leading-snug">
                  {item.domain}
                </h3>
              </div>

              <div className="md:col-span-4 space-y-1">
                <div className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                  Strategic Capabilities &amp; Technical Scope
                </div>
                <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                  {item.scope}
                </p>
              </div>

              <div className="md:col-span-4 space-y-1">
                <div className="text-xs font-medium uppercase tracking-wider text-[#1B365D]">
                  Demonstrated Impact
                </div>
                <p className="text-sm sm:text-[15px] text-[#141413] leading-relaxed">
                  {item.impact}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
