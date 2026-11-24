export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "#f8fafc",
        color: "#0f172a",
      }}
      className={`${shellClass} ring-1 ring-[#0f172a]/10 ring-inset`}
    >
      {/* Top Catalog & Executive Delta Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#475569]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2 py-0.5 text-[9px] font-bold text-[#047857]">
          <span>▲ +14.2% ARR</span>
        </span>
      </div>

      {/* Center Executive Hairline KPI Card + Multi-Series SVG Area Chart */}
      <div className="my-auto space-y-2 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.08em] text-[#475569] uppercase">
              MERIDIAN LEDGER BI
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.025em] text-[#0f172a]">
              $48.62M
            </div>
          </div>
          <span className="rounded-[6px] bg-[#2563eb] px-2 py-1 font-mono text-[9px] font-semibold text-[#ffffff]">
            Q4 · LIVE
          </span>
        </div>

        {/* Hairline White KPI & Multi-Series Area Plate */}
        <div className="space-y-2 rounded-[8px] border border-[#e2e8f0] bg-[#ffffff] p-2.5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
          <div className="flex items-center justify-between font-mono text-[8.5px]">
            <span className="font-semibold text-[#334155]">NET REVENUE · 12M</span>
            <div className="flex items-center gap-2 text-[#475569]">
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" />
                Actual
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
                Margin
              </span>
            </div>
          </div>

          {/* Crisp Dual-Series SVG Area Chart */}
          <svg viewBox="0 0 220 62" fill="none" className="h-[58px] w-full" aria-hidden="true">
            <line x1="0" y1="14" x2="220" y2="14" stroke="#e2e8f0" strokeDasharray="2 2" />
            <line x1="0" y1="36" x2="220" y2="36" stroke="#e2e8f0" strokeDasharray="2 2" />
            <line x1="0" y1="58" x2="220" y2="58" stroke="#e2e8f0" />
            <path
              d="M0 48 L36 42 L74 37 L110 29 L148 22 L184 16 L220 8 L220 58 L0 58 Z"
              fill="#2563eb"
              fillOpacity="0.12"
            />
            <path
              d="M0 48 L36 42 L74 37 L110 29 L148 22 L184 16 L220 8"
              stroke="#2563eb"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0 53 L36 49 L74 47 L110 41 L148 38 L184 32 L220 27"
              stroke="#059669"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="220" cy="8" r="3" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
            <circle cx="220" cy="27" r="2.8" fill="#059669" stroke="#ffffff" strokeWidth="1.5" />
          </svg>

          {/* Compact SLA Tracker Strip */}
          <div className="space-y-1">
            <div className="flex items-center justify-between font-mono text-[8px] text-[#475569]">
              <span>TREASURY SLA</span>
              <span className="font-semibold text-[#047857]">99.94%</span>
            </div>
            <div className="grid grid-cols-12 gap-0.5">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((idx) => (
                <span
                  key={idx}
                  style={{
                    backgroundColor: idx === 7 ? "#d97706" : idx === 3 ? "#2563eb" : "#059669",
                  }}
                  className="h-2.5 rounded-[2px]"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Semantic Chart Series Strip */}
        <div className="grid grid-cols-5 gap-1 font-mono text-[7.5px]">
          <div className="rounded-[4px] bg-[#2563eb] py-1 text-center font-bold text-[#ffffff]">
            BLUE
          </div>
          <div className="rounded-[4px] bg-[#047857] py-1 text-center font-bold text-[#ffffff]">
            EMR
          </div>
          <div className="rounded-[4px] bg-[#fffbeb] py-1 text-center font-bold text-[#92400e] ring-1 ring-[#fde68a] ring-inset">
            AMB
          </div>
          <div className="rounded-[4px] bg-[#be123c] py-1 text-center font-bold text-[#ffffff]">
            ROSE
          </div>
          <div className="rounded-[4px] bg-[#0f172a] py-1 text-center font-bold text-[#f8fafc]">
            DARK
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#e2e8f0] pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-[#475569]">
        <span>SLATE · KPI · CHARTS</span>
        <span className="font-bold text-[#2563eb]">#2563EB</span>
      </div>
    </div>
  );
}
