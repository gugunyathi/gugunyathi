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
      className="bg-[#101112] text-[#f4f1ea] py-16 sm:py-24 lg:py-28 border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Part A: 3-Layer Circular Ecosystem */}
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
            <div className="lg:col-span-4 space-y-2">
              <div className="font-serif text-4xl sm:text-5xl text-[#b8a58a] tabular-nums">
                04
              </div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#a7adb6]">
                Production Architecture
              </p>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[0.98] text-[#f4f1ea] tracking-tight">
                Circular ecosystem &amp;{' '}
                <em className="italic text-[#b8a58a]">deployments.</em>
              </h2>
              <p className="text-sm sm:text-base text-[#a7adb6] leading-[1.75] max-w-2xl">
                Technical execution connects three primary operational layers into a cohesive circular ecosystem spanning identity, proximity commerce, and municipal operations.
              </p>
            </div>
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
                    className={`w-full text-left p-5 border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a] ${
                      active
                        ? 'bg-[#19202b] border-[#b8a58a] text-[#f4f1ea]'
                        : 'bg-[#08090b] border-white/15 text-[#a7adb6] hover:border-white/40 hover:text-[#f4f1ea]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.18em] uppercase text-[#b8a58a] tabular-nums">
                      <span>Layer 0{index + 1}</span>
                      <span>{layer.platform}</span>
                    </div>
                    <div className="mt-2 font-serif text-xl sm:text-2xl text-[#f4f1ea]">
                      {layer.layerName}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Layer Inspection Panel */}
            <div className="lg:col-span-7 bg-[#08090b] border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/15">
                  <div>
                    <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#b8a58a]">
                      {activeLayer.platform}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#f4f1ea] mt-1">
                      {activeLayer.layerName}
                    </h3>
                  </div>

                  <a
                    href={activeLayer.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] text-[11px] font-medium tracking-[0.16em] uppercase text-[#f4f1ea] border border-white/25 hover:border-[#b8a58a] hover:text-[#b8a58a] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{activeLayer.url.replace('https://', '')}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <p className="text-sm sm:text-base text-[#d6d3cd] leading-[1.75]">
                  {activeLayer.summary}
                </p>

                <div className="pt-2 space-y-3">
                  <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#a7adb6]">
                    Core Architectural Mechanisms
                  </div>
                  <ul className="space-y-2.5">
                    {activeLayer.mechanisms.map((mech) => (
                      <li
                        key={mech}
                        className="text-sm text-[#d6d3cd] leading-relaxed flex items-start gap-3"
                      >
                        <span
                          aria-hidden="true"
                          className="font-mono text-[#b8a58a] shrink-0"
                        >
                          ·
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
        <div className="pt-10 border-t border-white/15 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#b8a58a]">
                Measured Operational Impact
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#f4f1ea] mt-1">
                Key Enterprise Deployment Case Studies
              </h3>
            </div>

            {/* Interactive Case Selector */}
            <div
              role="tablist"
              aria-label="Select deployment case study"
              className="flex flex-wrap items-center gap-1.5"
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
                    className={`px-3.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase border transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b8a58a] ${
                      isSelected
                        ? 'bg-[#f4f1ea] text-[#08090b] border-[#f4f1ea]'
                        : 'bg-transparent text-[#a7adb6] border-white/20 hover:border-[#b8a58a] hover:text-[#f4f1ea]'
                    }`}
                  >
                    {cs.domain}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Case Study Deep-Dive Card */}
          <div className="bg-[#08090b] border border-white/15">
            <div className="p-6 sm:p-8 border-b border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 text-[11px] tracking-[0.18em] uppercase text-[#b8a58a]">
                  <span>{selectedCase.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span>Production Deployment</span>
                </div>
                <h4 className="font-serif text-2xl sm:text-3xl text-[#f4f1ea]">
                  {selectedCase.partner}
                </h4>
              </div>
            </div>

            {/* 4-Metric Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/15 bg-[#101112]">
              {selectedCase.keyMetrics.map((metric, idx) => (
                <div
                  key={metric.label}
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
                  <div className="font-serif text-2xl sm:text-3xl text-[#b8a58a] tabular-nums">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs text-[#a7adb6]">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottleneck / Solution / Impact 3-Column Breakdown */}
            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              <div className="space-y-2">
                <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#a7adb6]">
                  Core Operational Bottleneck
                </div>
                <p className="text-sm sm:text-[15px] text-[#d6d3cd] leading-[1.7]">
                  {selectedCase.bottleneck}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#a7adb6]">
                  Technical &amp; Architectural Solution
                </div>
                <p className="text-sm sm:text-[15px] text-[#d6d3cd] leading-[1.7]">
                  {selectedCase.solution}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#b8a58a]">
                  Measured Operational Impact
                </div>
                <p className="text-sm sm:text-[15px] text-[#f4f1ea] leading-[1.7] font-medium">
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
