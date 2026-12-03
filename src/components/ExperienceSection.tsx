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
      className="bg-[#f4f1ea] text-[#08090b] py-16 sm:py-24 lg:py-28 border-b border-[#08090b]/15"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Signal Desk Split-Head Pattern */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-10">
          <div className="lg:col-span-4 space-y-2">
            <div className="font-serif text-4xl sm:text-5xl text-[#8a7656] tabular-nums">
              03
            </div>
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#5c5f66]">
              1996 – Present · Trajectory
            </p>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[0.95] text-[#08090b] tracking-tight">
              Professional
              <br />
              <em className="italic text-[#8a7656]">experience.</em>
            </h2>
          </div>
        </div>

        {/* Interactive Era Filters & Search Toolbar */}
        <div className="pb-8 border-b border-[#08090b]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter career eras"
            className="flex flex-wrap items-center gap-1.5"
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
                  className={`px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08090b] ${
                    active
                      ? 'bg-[#08090b] text-[#f4f1ea] border-[#08090b]'
                      : 'bg-transparent text-[#5c5f66] border-[#08090b]/20 hover:border-[#08090b] hover:text-[#08090b]'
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
                className="w-4 h-4 text-[#5c5f66] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search roles, orgs, tech..."
                aria-label="Filter professional experience"
                className="w-full pl-9 pr-9 py-2 min-h-[44px] text-sm bg-white/60 border border-[#08090b]/20 text-[#08090b] placeholder:text-[#5c5f66] focus:outline-none focus:border-[#08090b]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#5c5f66] hover:text-[#08090b]"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={toggleExpandAll}
              className="px-4 py-2 min-h-[44px] text-[11px] font-medium tracking-[0.14em] uppercase text-[#08090b] border border-[#08090b]/25 hover:border-[#08090b] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08090b]"
            >
              {allVisibleExpanded ? 'Compact All' : 'Expand All'}
            </button>
          </div>
        </div>

        {/* 3-Column Editorial Timeline */}
        {filteredExperiences.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <p className="text-base font-medium text-[#08090b]">
              No roles match "{searchQuery}"
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedEra('all');
              }}
              className="px-4 py-2 text-xs tracking-[0.14em] uppercase text-[#08090b] border border-[#08090b]/30 hover:border-[#08090b]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <ol className="divide-y divide-[#08090b]/15 border-b border-[#08090b]/15">
            {filteredExperiences.map((exp) => {
              const isExpanded =
                Boolean(searchQuery.trim()) || expandedIds.includes(exp.id);
              return (
                <li key={exp.id} className="py-7 sm:py-9">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                    {/* Col 1: Period & Location */}
                    <div className="md:col-span-3 space-y-1">
                      <div className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#5c5f66] tabular-nums">
                        {exp.period}
                      </div>
                      <div className="text-xs text-[#8a7656]">{exp.location}</div>
                    </div>

                    {/* Col 2: Organization & Role */}
                    <div className="md:col-span-4 space-y-1">
                      <h3 className="font-serif text-2xl sm:text-[1.7rem] leading-tight text-[#08090b]">
                        {exp.organization}
                      </h3>
                      <div className="text-xs sm:text-sm font-medium text-[#44464b]">
                        {exp.role}
                      </div>
                      {exp.url && (
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-mono text-[#8a7656] hover:text-[#08090b]"
                        >
                          <span>{exp.url.replace('https://', '')}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {/* Col 3: Summary & Expand Trigger */}
                    <div className="md:col-span-5 space-y-3">
                      <p className="text-sm sm:text-[15px] text-[#44464b] leading-[1.7]">
                        {exp.summary ?? exp.highlights[0]?.detail}
                      </p>

                      <button
                        type="button"
                        onClick={() => toggleRole(exp.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#08090b] border-b border-[#08090b]/30 hover:border-[#08090b] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08090b]"
                      >
                        <span>
                          {isExpanded ? 'Hide Deliverables' : 'View Deliverables'}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && (
                        <ul className="pt-3 border-t border-[#08090b]/10 space-y-2.5">
                          {exp.highlights.map((bullet) => (
                            <li
                              key={bullet.label}
                              className="text-sm text-[#292524] leading-[1.65]"
                            >
                              <span className="font-semibold text-[#08090b]">
                                {bullet.label}:{' '}
                              </span>
                              <span>{bullet.detail}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
