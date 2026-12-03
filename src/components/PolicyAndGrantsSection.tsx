import {
  BASE_DEVREL_HIGHLIGHTS,
  GRANTS,
  SANBA_LAYERS,
} from '../data/cvData';

export function PolicyAndGrantsSection() {
  return (
    <section
      id="policy"
      className="py-14 sm:py-18 lg:py-20 bg-[#FFFFFF] border-b border-[#E5E0D8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Sovereign Policy & SANBA */}
        <div className="space-y-8">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              04 · Institutional Infrastructure &amp; Ecosystem Building
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#141413] tracking-tight">
              Sovereign Policy, DevRel &amp; Capital Grants
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Served as the third founding member of the{' '}
              <span className="font-medium text-[#141413]">
                South African National Blockchain Alliance (SANBA)
              </span>
              , backed by the Department of Science and Innovation (DSI) and the Council for Scientific and Industrial Research (CSIR). Collaborated with government ministers, cabinet officials, and financial regulators to draft national technology adoption roadmaps and establish regulatory sandboxes.
            </p>
          </div>

          {/* SANBA Institutional Layer Matrix (Responsive Table -> Mobile Cards) */}
          <div className="border border-[#E5E0D8] rounded-xl overflow-hidden bg-[#FAF9F6]">
            <div className="px-5 py-4 bg-[#F2EFE9] border-b border-[#E5E0D8] flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#141413]">
                SANBA Institutional Governance Architecture
              </h3>
              <span className="text-xs text-[#57534E]">
                Co-Founding Member · National 4IR Alignment
              </span>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E0D8] text-xs uppercase tracking-wider text-[#57534E] bg-[#FFFFFF]">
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
                <tbody className="divide-y divide-[#E5E0D8] bg-[#FFFFFF]">
                  {SANBA_LAYERS.map((row) => (
                    <tr key={row.layer} className="align-top">
                      <td className="py-4 px-5 text-sm font-semibold text-[#141413]">
                        {row.layer}
                      </td>
                      <td className="py-4 px-5 text-sm font-medium text-[#1B365D]">
                        {row.entities}
                      </td>
                      <td className="py-4 px-5 text-sm text-[#44403C] leading-relaxed">
                        {row.function}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked List */}
            <div className="md:hidden divide-y divide-[#E5E0D8] bg-[#FFFFFF]">
              {SANBA_LAYERS.map((row) => (
                <div key={row.layer} className="p-4 space-y-1.5">
                  <div className="text-xs font-medium uppercase tracking-wider text-[#57534E]">
                    {row.layer}
                  </div>
                  <div className="text-sm font-semibold text-[#1B365D]">
                    {row.entities}
                  </div>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {row.function}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Base L2 DevRel + Capital Grant Portfolio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Base DevRel Ambassador */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <div className="text-xs font-medium uppercase tracking-wider text-[#1B365D]">
                Base (Coinbase L2 Ecosystem)
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#141413]">
                DevRel Ambassador &amp; Ecosystem Lead
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                As Base Community Ambassador and DevRel Ambassador on the Base Discord, anchored developer adoption across Southern Africa.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BASE_DEVREL_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] space-y-1.5"
                >
                  <div className="font-mono text-xl font-semibold text-[#1B365D] tabular-nums">
                    {item.metric}
                  </div>
                  <div className="text-sm font-semibold text-[#141413]">
                    {item.title}
                  </div>
                  <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Capital Grant Portfolio */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-1.5">
              <div className="text-xs font-medium uppercase tracking-wider text-[#1B365D]">
                Non-Dilutive Capital Validation
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#141413]">
                Capital Grant Portfolio
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">
                Proven track record securing competitive capital grants from elite global Web3 foundations.
              </p>
            </div>

            <div className="space-y-4">
              {GRANTS.map((grant) => (
                <div
                  key={grant.id}
                  className="p-5 sm:p-6 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] space-y-3"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium text-[#57534E]">
                      {grant.institution}
                    </span>
                    <span className="font-mono text-xl font-semibold text-[#1B365D] tabular-nums shrink-0">
                      {grant.amount}
                    </span>
                  </div>
                  <div className="font-serif text-lg font-semibold text-[#141413]">
                    {grant.entity}
                  </div>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {grant.mandate}
                  </p>
                  <div className="pt-2 border-t border-[#E5E0D8] text-xs text-[#57534E]">
                    Verification: {grant.proof}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
