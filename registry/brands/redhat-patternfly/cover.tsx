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
        backgroundColor: "#f2f2f2",
        color: "#151515",
        fontFamily: '"Red Hat Text", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#151515]/14 ring-inset`}
    >
      {/* Persistent Charcoal Masthead Strip with 3px Crimson Brand Rule */}
      <div className="pointer-events-none absolute top-0 right-0 left-0">
        <div className="h-[3px] w-full bg-[#ee0000]" />
        <div className="flex items-center justify-between bg-[#151515] px-4 py-2 font-mono text-[9.5px] text-[#f2f2f2]">
          <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em]">
            <span className="inline-block h-2 w-2 rounded-[2px] bg-[#ee0000]" />
            {catalogNo}
          </span>
          <span className="rounded-[3px] border border-[#383c42] bg-[#212427] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#73bcf7]">
            K8S · PF v6
          </span>
        </div>
      </div>

      {/* Centerpiece: Hybrid-Cloud Topology Card + Slide-Out Drawer Strip */}
      <div className="my-auto pt-8 pb-1">
        <div className="overflow-hidden rounded-[10px] border border-[#d2d6dc] bg-[#ffffff] shadow-[0_6px_18px_-6px_rgba(21,21,21,0.16)]">
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-[#e3e6ea] bg-[#f5f5f5] px-3 py-2">
            <span
              style={{ fontFamily: '"Red Hat Display", "Noto Sans SC", sans-serif' }}
              className="text-[11px] font-bold tracking-[-0.01em] text-[#151515]"
            >
              prod-fra-01 · Topology
            </span>
            <span className="rounded-full bg-[#e9f5e8] px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#1e4f18]">
              12/12 PODS
            </span>
          </div>

          {/* Split Topology Canvas + Slide-Out Drawer Preview */}
          <div className="grid grid-cols-12">
            {/* Left Dotted Topology Graph */}
            <div
              style={{
                backgroundColor: "#e8eaed",
                backgroundImage: "radial-gradient(#c4c9d0 1px, transparent 1px)",
                backgroundSize: "10px 10px",
              }}
              className="col-span-7 flex flex-col items-center justify-center p-2.5"
            >
              <svg viewBox="0 0 132 82" className="h-[74px] w-full" aria-hidden="true">
                <line
                  x1="28"
                  y1="41"
                  x2="66"
                  y2="24"
                  stroke="#0066cc"
                  strokeWidth="1.75"
                  strokeDasharray="3 3"
                />
                <line x1="28" y1="41" x2="66" y2="58" stroke="#6a7078" strokeWidth="1.5" />
                <line x1="66" y1="24" x2="108" y2="41" stroke="#0066cc" strokeWidth="1.75" />
                <line x1="66" y1="58" x2="108" y2="41" stroke="#6a7078" strokeWidth="1.5" />

                {/* Ingress Node */}
                <circle cx="28" cy="41" r="13" fill="#ffffff" stroke="#6a7078" strokeWidth="1.5" />
                <text
                  x="28"
                  y="44"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="700"
                  fill="#151515"
                  fontFamily="monospace"
                >
                  ING
                </text>

                {/* Active Selected API Deployment Node */}
                <circle cx="66" cy="24" r="16" fill="#e7f1fa" stroke="#0066cc" strokeWidth="2.2" />
                <circle cx="66" cy="24" r="11.5" fill="#ffffff" stroke="#2e7d32" strokeWidth="2" />
                <text
                  x="66"
                  y="27"
                  textAnchor="middle"
                  fontSize="7.5"
                  fontWeight="800"
                  fill="#004d99"
                  fontFamily="monospace"
                >
                  API
                </text>

                {/* Worker Node */}
                <circle cx="66" cy="58" r="12" fill="#ffffff" stroke="#6753ac" strokeWidth="1.8" />
                <text
                  x="66"
                  y="61"
                  textAnchor="middle"
                  fontSize="7"
                  fontWeight="700"
                  fill="#4c2c92"
                  fontFamily="monospace"
                >
                  WRK
                </text>

                {/* Stateful DB Node */}
                <circle cx="108" cy="41" r="12" fill="#ffffff" stroke="#2e7d32" strokeWidth="1.8" />
                <text
                  x="108"
                  y="44"
                  textAnchor="middle"
                  fontSize="7"
                  fontWeight="700"
                  fill="#1e4f18"
                  fontFamily="monospace"
                >
                  PG
                </text>
              </svg>
            </div>

            {/* Right Slide-Out Drawer Slice */}
            <div className="col-span-5 flex flex-col justify-between border-l border-[#d2d6dc] bg-[#ffffff] p-2.5">
              <div>
                <div className="font-mono text-[8px] font-bold tracking-[0.08em] text-[#0066cc] uppercase">
                  DRAWER · API
                </div>
                <div
                  style={{ fontFamily: '"Red Hat Display", sans-serif' }}
                  className="mt-0.5 text-[11px] font-bold text-[#151515]"
                >
                  3 / 3 Ready
                </div>
                <div className="mt-1.5 space-y-1 font-mono text-[8px] text-[#4f555d]">
                  <div className="flex justify-between">
                    <span>CPU</span>
                    <span className="font-semibold text-[#151515]">420m</span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-[#e8eaed]">
                    <div className="h-full w-3/5 rounded-full bg-[#0066cc]" />
                  </div>
                  <div className="flex justify-between">
                    <span>MEM</span>
                    <span className="font-semibold text-[#151515]">1.2Gi</span>
                  </div>
                </div>
              </div>
              <div className="mt-2 rounded-[4px] bg-[#0066cc] py-1 text-center font-mono text-[8px] font-bold text-[#ffffff]">
                SCALE PODS
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical Spec Rule */}
      <div className="flex items-center justify-between border-t border-[#d2d6dc] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#4f555d]">
        <span>PATTERNFLY</span>
        <span className="text-[#0066cc]">#0066CC</span>
      </div>
    </div>
  );
}
