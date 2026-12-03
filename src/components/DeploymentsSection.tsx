import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, ECOSYSTEM_LAYERS } from '../data/cvData';

export function DeploymentsSection() {
  const [activeLayerId, setActiveLayerId] = useState(ECOSYSTEM_LAYERS[0].id);
  const [selectedCaseId, setSelectedCaseId] = useState(CASE_STUDIES[0].id);

  const activeLayer =
    ECOSYSTEM_LAYERS.find((layer) => layer.id === activeLayerId) ??
    ECOSYSTEM_LAYERS[0];

  const selectedCase =
    CASE_STUDIES.find((c) => c.id === selectedCaseId) ?? CASE_STUDIES[0];

  return (
    <section
      id="deployments"
      className="py-14 sm:py-18 lg:py-20 border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Part A: 3-Layer Circular Ecosystem Interactive Architecture */}
        <div className="space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              03 · Production Architecture &amp; Case Studies
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141413] tracking-tight">
              Circular Ecosystem &amp; Enterprise Deployments
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Technical execution connects three primary operational layers into a cohesive circular ecosystem spanning identity, proximity commerce, and municipal operations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Layer Selector List */}
            <div
              role="tablist"
              aria-label="Circular ecosystem operational layers"
              className="lg:col-span-5 flex flex-col gap-3"
            >
              {ECOSYSTEM_LAYERS.map((layer, index) => {
                const active = layer.id === activeLayer.id;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
                      active
                        ? 'bg-[#FFFFFF] border-[#1B365D] shadow-xs'
                        : 'bg-[#F2EFE9]/60 border-[#E5E0D8] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#57534E] font-mono tabular-nums">
                      <span>Layer 0{index + 1}</span>
                      <span>{layer.platform}</span>
                    </div>
                    <div className="mt-1.5 font-serif text-lg font-semibold text-[#141413]">
                      {layer.layerName}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Layer Inspection Panel */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E0D8] rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E0D8]">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-[#1B365D]">
                      {activeLayer.platform}
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#141413] mt-0.5">
                      {activeLayer.layerName}
                    </h3>
                  </div>

                  <a
                    href={activeLayer.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#1B365D] border border-[#E5E0D8] rounded-lg hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{activeLayer.url.replace('https://', '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <p className="text-sm sm:text-base text-[#292524] leading-relaxed">
                  {activeLayer.summary}
                </p>

                <div className="pt-2 space-y-2.5">
                  <div className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                    Core Architectural Mechanisms
                  </div>
                  <ul className="space-y-2">
                    {activeLayer.mechanisms.map((mech) => (
                      <li
                        key={mech}
                        className="text-sm text-[#44403C] leading-relaxed flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono text-[#1B365D] mt-0.5 shrink-0"
                        >
                          —
                        </span>
                        <span>{mech}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Verified Production Case Studies */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#141413]">
                Key Enterprise Deployment Case Studies
              </h3>
              <p className="text-sm text-[#57534E] mt-1">
                Measured production outcomes across municipal operations, omnichannel retail, and proximity AI commerce.
              </p>
            </div>

            {/* Interactive Case Selector */}
            <div
              role="tablist"
              aria-label="Select deployment case study"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E5E0D8] rounded-xl"
            >
              {CASE_STUDIES.map((cs) => {
                const isSelected = cs.id === selectedCase.id;
                return (
                  <button
                    key={cs.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCaseId(cs.id)}
                    className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
                      isSelected
                        ? 'bg-[#FFFFFF] text-[#141413] shadow-xs border border-[#E5E0D8]'
                        : 'text-[#57534E] hover:text-[#141413]'
                    }`}
                  >
                    {cs.domain}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Case Study Deep-Dive Card */}
          <div className="bg-[#FFFFFF] border border-[#E5E0D8] rounded-2xl overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-[#E5E0D8] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#57534E]">
                  <span className="text-[#1B365D]">{selectedCase.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>Production Case Study</span>
                </div>
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#141413]">
                  {selectedCase.partner}
                </h4>
              </div>
            </div>

            {/* 4-Metric Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#E5E0D8] bg-[#FAF9F6]">
              {selectedCase.keyMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`p-4 sm:p-5 ${
                    idx >= 2 ? 'border-t border-[#E5E0D8] lg:border-t-0' : ''
                  } ${
                    idx % 2 === 1
                      ? 'border-l border-[#E5E0D8]'
                      : idx > 0
                        ? 'lg:border-l lg:border-[#E5E0D8]'
                        : ''
                  }`}
                >
                  <div className="font-mono text-xl sm:text-2xl font-semibold text-[#1B365D] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-[#57534E]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottleneck / Solution / Impact 3-Column Breakdown */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <div className="space-y-2">
                <div className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                  Core Operational Bottleneck
                </div>
                <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                  {selectedCase.bottleneck}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                  Technical &amp; Architectural Solution
                </div>
                <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                  {selectedCase.solution}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium uppercase tracking-wider text-[#1B365D]">
                  Measured Operational Impact
                </div>
                <p className="text-sm sm:text-[15px] text-[#141413] leading-relaxed font-medium">
                  {selectedCase.impact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
