import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  BASE_DEVREL_HIGHLIGHTS,
  CONFERENCE_MEDIA,
  GRANTS,
  SANBA_LAYERS,
  type AchievementCategory,
  type ConferenceMediaItem,
} from '../data/cvData';

const ACHIEVEMENT_FILTERS: { id: AchievementCategory; label: string }[] = [
  { id: 'all', label: 'All Highlights' },
  { id: 'pilot', label: 'Institutional Pilots' },
  { id: 'award', label: 'Awards & Prizes' },
  { id: 'conference', label: 'Conferences' },
];

export function PolicyAndGrantsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<AchievementCategory>('all');
  const [lightboxItem, setLightboxItem] = useState<ConferenceMediaItem | null>(
    null
  );
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem]);

  const visibleAchievements =
    selectedCategory === 'all'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="policy"
      className="bg-[#efebe1] text-[#08090b] py-16 sm:py-24 lg:py-28 border-b border-[#08090b]/15"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Sovereign Policy & SANBA */}
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="lg:col-span-4 space-y-2">
              <div className="font-serif text-4xl sm:text-5xl text-[#8a7656] tabular-nums">
                05
              </div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#6a6152]">
                Policy, Grants &amp; Achievements
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] text-[#08090b] tracking-tight">
                Sovereign policy,{' '}
                <em className="italic text-[#8a7656]">grants &amp; honors.</em>
              </h2>
              <p className="text-sm sm:text-base text-[#44464b] leading-[1.8] max-w-2xl">
                Served as the third founding member of the{' '}
                <span className="font-semibold text-[#08090b]">
                  South African National Blockchain Alliance (SANBA)
                </span>
                , backed by the Department of Science and Innovation (DSI) and the Council for Scientific and Industrial Research (CSIR). Collaborated with government ministers, cabinet officials, and financial regulators to draft national technology adoption roadmaps and establish regulatory sandboxes.
              </p>
            </div>
          </div>

          {/* SANBA Institutional Layer Matrix */}
          <div className="border border-[#08090b]/20 bg-[#f4f1ea]">
            <div className="px-5 py-4 border-b border-[#08090b]/15 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg sm:text-xl text-[#08090b]">
                SANBA Institutional Governance Architecture
              </h3>
              <span className="text-[11px] tracking-[0.18em] uppercase text-[#6a6152]">
                Co-Founding Member · National 4IR Alignment
              </span>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#08090b]/15 text-[10px] uppercase tracking-[0.2em] text-[#6a6152]">
                    <th className="py-3.5 px-5 font-semibold w-1/4">
                      SANBA Institutional Layer
                    </th>
                    <th className="py-3.5 px-5 font-semibold w-1/3">
                      Responsible Entities &amp; Partners
                    </th>
                    <th className="py-3.5 px-5 font-semibold">
                      Core Strategic Function
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#08090b]/15">
                  {SANBA_LAYERS.map((row) => (
                    <tr key={row.layer} className="align-top">
                      <td className="py-4 px-5 text-sm font-semibold text-[#08090b]">
                        {row.layer}
                      </td>
                      <td className="py-4 px-5 text-sm font-medium text-[#8a7656]">
                        {row.entities}
                      </td>
                      <td className="py-4 px-5 text-sm text-[#44464b] leading-relaxed">
                        {row.function}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked List */}
            <div className="md:hidden divide-y divide-[#08090b]/15">
              {SANBA_LAYERS.map((row) => (
                <div key={row.layer} className="p-4 space-y-1.5">
                  <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#6a6152]">
                    {row.layer}
                  </div>
                  <div className="text-sm font-semibold text-[#8a7656]">
                    {row.entities}
                  </div>
                  <p className="text-sm text-[#44464b] leading-relaxed">
                    {row.function}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Base L2 DevRel + Open Source Software Grants */}
        <div className="pt-10 border-t border-[#08090b]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Base DevRel Ambassador */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-1.5">
              <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#8a7656]">
                Base · Coinbase L2 Ecosystem
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#08090b]">
                DevRel Ambassador &amp; Ecosystem Lead
              </h3>
              <p className="text-sm text-[#44464b] leading-relaxed">
                As Base Community Ambassador and DevRel Ambassador on the Base Discord, anchored developer adoption across Southern Africa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BASE_DEVREL_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="p-5 border border-[#08090b]/15 bg-[#f4f1ea] space-y-1.5"
                >
                  <div className="font-serif text-2xl text-[#8a7656] tabular-nums">
                    {item.metric}
                  </div>
                  <div className="text-sm font-semibold text-[#08090b]">
                    {item.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#44464b] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Open Source Software Grants */}
          <div className="lg:col-span-6 space-y-5">
            <div className="space-y-1.5">
              <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#8a7656]">
                Open Source Software Grants
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#08090b]">
                Capital Grant Portfolio
              </h3>
              <p className="text-sm text-[#44464b] leading-relaxed">
                Competitive global open-source and social impact grants awarded for public health infrastructure and Universal Basic Income tooling.
              </p>
            </div>

            <div className="space-y-4">
              {GRANTS.map((grant) => (
                <div
                  key={grant.id}
                  className="p-5 sm:p-6 border border-[#08090b]/15 bg-[#f4f1ea] space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#08090b]/10">
                    {/* Granting Foundation Logo */}
                    <div
                      className={`h-9 px-3 inline-flex items-center justify-center border border-[#08090b]/10 ${
                        grant.logoBg === 'lime' ? 'bg-[#dfff00]' : 'bg-white'
                      }`}
                    >
                      {!failedLogos[grant.id] ? (
                        <img
                          src={grant.logoUrl}
                          alt={`${grant.institution} logo`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedLogos((prev) => ({
                              ...prev,
                              [grant.id]: true,
                            }))
                          }
                          className="h-5 w-auto max-w-[130px] object-contain"
                        />
                      ) : (
                        <span className="text-xs font-semibold tracking-wide text-[#08090b]">
                          {grant.institution}
                        </span>
                      )}
                    </div>

                    <div className="font-serif text-2xl text-[#8a7656] tabular-nums shrink-0">
                      {grant.amount}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#6a6152]">
                      {grant.institution} · {grant.category}
                    </div>
                    <div className="font-serif text-xl text-[#08090b]">
                      {grant.entity}
                    </div>
                  </div>

                  <p className="text-sm text-[#44464b] leading-relaxed">
                    {grant.mandate}
                  </p>

                  <div className="pt-2 border-t border-[#08090b]/10 text-xs text-[#6a6152]">
                    Verification: {grant.proof}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements, Institutional Pilots & Conferences */}
        <div className="pt-10 border-t border-[#08090b]/15 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#8a7656]">
                Recognition, Pilots &amp; Speaking
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#08090b]">
                Achievements &amp;{' '}
                <em className="italic text-[#8a7656]">conferences.</em>
              </h3>
              <p className="text-sm text-[#44464b] leading-relaxed">
                Public-sector health pilot endorsements, international social-impact competition honors, and continental blockchain healthcare panels.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter achievements and conferences"
              className="flex flex-wrap items-center gap-1.5"
            >
              {ACHIEVEMENT_FILTERS.map((filter) => {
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

          {/* Achievement Editorial List */}
          <ol className="divide-y divide-[#08090b]/15 border-y border-[#08090b]/15 bg-[#f4f1ea]/60">
            {visibleAchievements.map((item) => (
              <li
                key={item.id}
                className="p-5 sm:px-6 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3 space-y-0.5">
                  <div className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#8a7656] tabular-nums">
                    {item.year}
                  </div>
                  <div className="text-xs text-[#6a6152]">{item.typeLabel}</div>
                </div>

                <div className="md:col-span-4">
                  <h4 className="font-serif text-xl text-[#08090b] leading-snug">
                    {item.title}
                  </h4>
                </div>

                <div className="md:col-span-5">
                  <p className="text-sm text-[#44464b] leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          {/* Conference Stage & Panel Visual Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONFERENCE_MEDIA.map((media) => (
              <figure
                key={media.id}
                className="border border-[#08090b]/20 bg-[#f4f1ea] overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(media)}
                  className="group relative aspect-video w-full overflow-hidden bg-[#101112] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08090b]"
                >
                  {!failedMedia[media.id] ? (
                    <img
                      src={media.imageUrl}
                      alt={media.title}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedMedia((prev) => ({
                          ...prev,
                          [media.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-xs tracking-[0.18em] uppercase text-[#a7adb6]">
                      {media.title}
                    </div>
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-[#08090b]/80 text-[#f4f1ea] border border-white/20 opacity-90 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>
                <figcaption className="p-4 sm:p-5 space-y-1 border-t border-[#08090b]/15">
                  <div className="font-serif text-base sm:text-lg text-[#08090b]">
                    {media.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#5c5f66] leading-relaxed">
                    {media.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Conference Media Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#08090b]/92 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-[#101112] border border-white/20 overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-white/15 flex items-center justify-between gap-4 text-[#f4f1ea]">
              <div className="font-serif text-base sm:text-lg truncate">
                {lightboxItem.title}
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="inline-flex items-center justify-center w-10 h-10 border border-white/20 text-[#f4f1ea] hover:border-[#b8a58a] hover:text-[#b8a58a] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#08090b] max-h-[75vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-white/15 text-xs sm:text-sm text-[#a7adb6]">
              {lightboxItem.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
