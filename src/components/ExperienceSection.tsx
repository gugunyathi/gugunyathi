import { useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, Search, X } from 'lucide-react';
import { EXPERIENCES, type ExperienceEra } from '../data/cvData';

const ERA_FILTERS: { id: ExperienceEra; label: string }[] = [
  { id: 'all', label: 'All Roles (12)' },
  { id: 'frontier', label: 'AI & Web3 Ventures' },
  { id: 'media', label: 'Media & Advisory' },
  { id: 'industrial', label: 'Industrial & Systems' },
];

export function ExperienceSection() {
  const [selectedEra, setSelectedEra] = useState<ExperienceEra>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<string[]>([
    'exp-autocomm',
    'exp-civic-rewards',
    'exp-signal-desk',
    'exp-ribbon',
  ]);

  const filteredExperiences = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXPERIENCES.filter((item) => {
      const matchesEra = selectedEra === 'all' || item.era === selectedEra;
      if (!matchesEra) return false;
      if (!q) return true;
      const textBlob = [
        item.role,
        item.organization,
        item.location,
        item.period,
        item.summary ?? '',
        ...item.highlights.map((h) => `${h.label} ${h.detail}`),
      ]
        .join(' ')
        .toLowerCase();
      return textBlob.includes(q);
    });
  }, [selectedEra, searchQuery]);

  const allVisibleExpanded =
    filteredExperiences.length > 0 &&
    filteredExperiences.every((exp) => expandedIds.includes(exp.id));

  const toggleRole = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpandAll = () => {
    if (allVisibleExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredExperiences.map((exp) => exp.id));
    }
  };

  return (
    <section
      id="experience"
      className="py-14 sm:py-18 lg:py-20 bg-[#FFFFFF] border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="space-y-2.5 max-w-2xl">
          <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
            02 · 1996 – Present · Career Trajectory
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141413] tracking-tight">
            Professional Leadership Experience
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Three decades of progressive leadership from factory floor production and ERP implementation to international B2B media commercialization and frontier AI/Web3 protocol founding.
          </p>
        </div>

        {/* Interactive Filter & Search Controls */}
        <div className="mt-8 pb-6 border-b border-[#E5E0D8] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter career eras"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF9F6] border border-[#E5E0D8] rounded-xl"
          >
            {ERA_FILTERS.map((era) => {
              const active = selectedEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedEra(era.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
                    active
                      ? 'bg-[#FFFFFF] text-[#141413] shadow-xs border border-[#E5E0D8]'
                      : 'text-[#57534E] hover:text-[#141413]'
                  }`}
                >
                  {era.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter roles, orgs, tech..."
                aria-label="Filter professional experience"
                className="w-full pl-9 pr-9 py-2 min-h-[44px] text-sm bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg text-[#141413] placeholder:text-[#78716C] focus:outline-none focus:border-[#1B365D]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#57534E] hover:text-[#141413]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="px-3.5 py-2 min-h-[44px] text-xs sm:text-sm font-medium text-[#1B365D] bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg hover:bg-[#F2EFE9] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
            >
              {allVisibleExpanded ? 'Compact All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* Role List */}
        {filteredExperiences.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-base font-medium text-[#141413]">
              No roles match "{searchQuery}"
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedEra('all');
              }}
              className="px-4 py-2 text-sm font-medium text-[#1B365D] border border-[#E5E0D8] rounded-lg hover:bg-[#F2EFE9]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E5E0D8]">
            {filteredExperiences.map((exp) => {
              const isExpanded =
                Boolean(searchQuery.trim()) || expandedIds.includes(exp.id);
              return (
                <article key={exp.id} className="py-6 sm:py-7">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-6">
                    <div className="space-y-1.5 flex-1">
                      {/* Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#57534E] tabular-nums">
                        <span className="font-mono font-medium text-[#1B365D]">
                          {exp.period}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.location}</span>
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#141413] leading-snug">
                        {exp.role}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-medium text-[#292524]">
                        <span>{exp.organization}</span>
                        {exp.url && (
                          <a
                            href={exp.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono text-[#1B365D] hover:underline"
                          >
                            <span>{exp.url.replace('https://', '')}</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRole(exp.id)}
                      aria-expanded={isExpanded}
                      className="self-start inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#57534E] hover:text-[#141413] bg-[#FAF9F6] border border-[#E5E0D8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
                    >
                      <span>{isExpanded ? 'Hide Details' : 'View Details'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-[#F2EFE9] space-y-3 max-w-4xl">
                      {exp.summary && (
                        <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                          {exp.summary}
                        </p>
                      )}
                      <ul className="space-y-2.5">
                        {exp.highlights.map((bullet) => (
                          <li
                            key={bullet.label}
                            className="text-sm sm:text-[15px] text-[#44403C] leading-relaxed grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                          >
                            <span className="sm:col-span-4 font-semibold text-[#141413]">
                              {bullet.label}
                            </span>
                            <span className="sm:col-span-8">{bullet.detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
