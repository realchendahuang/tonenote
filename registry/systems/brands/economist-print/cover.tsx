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
        backgroundColor: "#ffffff",
        color: "#121212",
        fontFamily:
          '"IBM Plex Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d7d5cc] ring-inset`}
    >
      {/* Top Signature Economist Red Masthead Flag + Issue Index */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2 border-b border-[#dfddd5] pb-2">
          <div className="inline-flex flex-col bg-[#c81010] px-2.5 py-1.5 text-[#ffffff]">
            <span
              style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}
              className="text-[12.5px] leading-[1.02] font-bold tracking-[-0.01em]"
            >
              The Weekly
            </span>
            <span
              style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}
              className="text-[12.5px] leading-[1.02] font-bold tracking-[-0.01em]"
            >
              Ledger
            </span>
          </div>
          <div className="text-right font-mono text-[8.5px] leading-[1.35] text-[#52565c]">
            <div className="font-semibold tracking-[0.12em] text-[#121212]">{catalogNo}</div>
            <div>GRAPHIC DETAIL</div>
          </div>
        </div>
      </div>

      {/* Center: 2px Red Top-Rule Analytical Headline + Inline SVG Data-Journalism Chart */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="border-t-2 border-[#c81010] pt-1.5">
          <div className="text-[8.5px] font-bold tracking-[0.08em] text-[#a80c0c] uppercase">
            LEADERS · GLOBAL TRADE
          </div>
          <div
            style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}
            className="mt-1 text-[17.5px] leading-[1.1] font-bold tracking-[-0.02em] text-[#121212]"
          >
            The quiet rewiring of sovereign supply chains
          </div>
        </div>

        {/* Crisp Archival Paper Graphic Detail Chart Box */}
        <div className="border-t-2 border-[#c81010] bg-[#f4f3ee] p-2.5">
          <div className="flex items-center justify-between gap-1">
            <div>
              <div className="h-[4px] w-4 bg-[#c81010]" />
              <div className="mt-1 text-[9px] font-bold text-[#121212]">
                Clean-grid capex, % of GDP
              </div>
            </div>
            <div className="flex items-center gap-2 font-mono text-[7.5px] font-semibold">
              <span className="text-[#0a575f]">■ Asia</span>
              <span className="text-[#144570]">■ Europe</span>
              <span className="text-[#a80c0c]">■ US</span>
            </div>
          </div>

          <svg viewBox="0 0 220 64" className="mt-1.5 h-[56px] w-full" aria-hidden="true">
            <line
              x1="0"
              y1="12"
              x2="196"
              y2="12"
              stroke="rgba(18,18,18,0.14)"
              strokeDasharray="2 2"
            />
            <line
              x1="0"
              y1="32"
              x2="196"
              y2="32"
              stroke="rgba(18,18,18,0.14)"
              strokeDasharray="2 2"
            />
            <line x1="0" y1="52" x2="196" y2="52" stroke="#52565c" strokeWidth="1" />

            <polyline
              fill="none"
              stroke="#0d6e78"
              strokeWidth="2.2"
              points="4,44 42,38 82,30 122,22 162,15 194,10"
            />
            <polyline
              fill="none"
              stroke="#1a568c"
              strokeWidth="2.2"
              points="4,48 42,45 82,40 122,33 162,27 194,21"
            />
            <polyline
              fill="none"
              stroke="#c81010"
              strokeWidth="2.2"
              points="4,50 42,47 82,43 122,36 162,24 194,17"
            />

            <circle cx="194" cy="10" r="2.6" fill="#0d6e78" />
            <circle cx="194" cy="17" r="2.6" fill="#c81010" />
            <circle cx="194" cy="21" r="2.6" fill="#1a568c" />

            <text
              x="218"
              y="14"
              textAnchor="end"
              fill="#52565c"
              fontSize="7.5"
              fontFamily="monospace"
            >
              3.0
            </text>
            <text
              x="218"
              y="34"
              textAnchor="end"
              fill="#52565c"
              fontSize="7.5"
              fontFamily="monospace"
            >
              1.5
            </text>
            <text
              x="218"
              y="54"
              textAnchor="end"
              fill="#52565c"
              fontSize="7.5"
              fontFamily="monospace"
            >
              0.0
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Analytical Colophon */}
      <div className="flex items-center justify-between border-t border-[#d7d5cc] pt-2 font-mono text-[9px] font-semibold tracking-[0.08em] text-[#52565c]">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 bg-[#c81010]" />
          <span className="inline-block h-2 w-2 bg-[#0d6e78]" />
          <span className="inline-block h-2 w-2 bg-[#1a568c]" />
          <span className="ml-0.5 text-[#121212]">2PX RULE</span>
        </div>
        <span className="font-bold text-[#a80c0c]">#C81010</span>
      </div>
    </div>
  );
}
