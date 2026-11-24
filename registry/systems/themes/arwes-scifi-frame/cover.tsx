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
        backgroundColor: "#021114",
        color: "#e4fbff",
        backgroundImage:
          "radial-gradient(rgba(38,218,253,0.18) 1px, transparent 1px), repeating-linear-gradient(180deg, transparent 0, transparent 3px, rgba(38,218,253,0.045) 3px, rgba(38,218,253,0.045) 4px)",
        backgroundSize: "16px 16px, 100% 4px",
      }}
      className={`${shellClass} ring-1 ring-[#26dafd]/40 ring-inset`}
    >
      {/* Top Bridge Telemetry Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
        <span className="font-semibold tracking-[0.14em] text-[#5ee6ff]">{catalogNo}</span>
        <span
          style={{
            border: "1px solid #ffb833",
            backgroundColor: "rgba(255, 184, 51, 0.14)",
            clipPath:
              "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)",
          }}
          className="px-2 py-0.5 text-[8px] font-bold tracking-[0.12em] text-[#ffc966]"
        >
          ARWES // SVG
        </span>
      </div>

      {/* Center Illuminated Kranox Chamfered Command Frame + Orbital Radar */}
      <div className="relative z-10 my-auto py-1.5">
        <div
          style={{
            backgroundColor: "rgba(6, 28, 34, 0.94)",
            clipPath:
              "polygon(16px 0%, 100% 0%, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0% 100%, 0% 16px)",
            boxShadow: "0 0 22px -6px rgba(38, 218, 253, 0.34)",
          }}
          className="relative p-3.5"
        >
          {/* Illuminated Parametric SVG Kranox Frame + Corner Anchor Nodes */}
          <svg
            viewBox="0 0 264 166"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <polygon
              points="16,1 263,1 263,150 248,165 1,165 1,16"
              stroke="#26dafd"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,42 1,16 16,1 52,1"
              stroke="#6ce9ff"
              strokeWidth="3.2"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="212,165 248,165 263,150 263,124"
              stroke="#ffb833"
              strokeWidth="3.2"
              vectorEffect="non-scaling-stroke"
            />
            {/* Corner Anchor Nodes */}
            <rect x="257" y="4" width="3.5" height="3.5" fill="#26dafd" />
            <rect x="4" y="158.5" width="3.5" height="3.5" fill="#ffb833" />
            <line
              x1="14"
              y1="26"
              x2="250"
              y2="26"
              stroke="#154e5e"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Inner Bridge Deck Content */}
          <div className="relative z-10 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.1em]">
              <span className="font-bold text-[#6ce9ff]">HELIOS.BRIDGE // 09</span>
              <span className="flex items-center gap-1 text-[#6ef0c2]">
                <span className="h-1.5 w-1.5 bg-[#2ee6a6]" />
                LOCKED
              </span>
            </div>

            {/* Split Title + Miniature Illuminated Orbital Radar SVG */}
            <div className="flex items-center justify-between gap-2.5 pt-0.5">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-[13px] leading-tight font-bold tracking-[0.06em] text-[#e4fbff]">
                  SCIFI FRAME
                </div>
                <div className="font-mono text-[7.5px] text-[#7bc0d1]">OCTA · KRANOX · NEFREX</div>
                <div className="space-y-1 pt-1">
                  <div className="flex items-center gap-1.5 font-mono text-[7.5px]">
                    <span className="w-6 text-[#5ee6ff]">VEC</span>
                    <div className="h-1.5 flex-1 border border-[#154e5e] bg-[#03151a] p-[1px]">
                      <div className="h-full w-[84%] bg-[#26dafd]" />
                    </div>
                    <span className="text-[#a8e4f0]">84%</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[7.5px]">
                    <span className="w-6 text-[#ffc966]">PWR</span>
                    <div className="h-1.5 flex-1 border border-[#4a3510] bg-[#03151a] p-[1px]">
                      <div className="h-full w-[62%] bg-[#ffb833]" />
                    </div>
                    <span className="text-[#ffc966]">62%</span>
                  </div>
                </div>
              </div>

              {/* Miniature Orbital Radar SVG */}
              <svg
                viewBox="0 0 72 72"
                fill="none"
                aria-hidden="true"
                className="h-[62px] w-[62px] shrink-0"
              >
                <circle cx="36" cy="36" r="32" stroke="#154e5e" strokeWidth="1" />
                <circle
                  cx="36"
                  cy="36"
                  r="21"
                  stroke="#26dafd"
                  strokeWidth="0.9"
                  strokeDasharray="3 2"
                />
                <circle cx="36" cy="36" r="10" stroke="#154e5e" strokeWidth="0.9" />
                <line x1="36" y1="4" x2="36" y2="68" stroke="#154e5e" strokeWidth="0.8" />
                <line x1="4" y1="36" x2="68" y2="36" stroke="#154e5e" strokeWidth="0.8" />
                <path d="M36,36 L58,15 A30,30 0 0,1 66,36 Z" fill="rgba(38, 218, 253, 0.22)" />
                <line x1="36" y1="36" x2="58" y2="15" stroke="#26dafd" strokeWidth="1.2" />
                <circle cx="51" cy="24" r="2.2" fill="#ffb833" />
                <circle cx="24" cy="48" r="2" fill="#2ee6a6" />
              </svg>
            </div>

            {/* Chamfered Action Row */}
            <div className="flex items-center justify-between gap-2 pt-0.5 font-mono text-[8px] font-bold">
              <span
                style={{
                  backgroundColor: "#26dafd",
                  color: "#021418",
                  clipPath:
                    "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)",
                }}
                className="px-2.5 py-0.5 tracking-[0.08em]"
              >
                ENGAGE
              </span>
              <span className="text-[#2ee6a6]">L1 · 14.2ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wireframe Coordinate Rail */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#154e5e] pt-2 font-mono text-[8.5px] tracking-[0.08em]">
        <span className="text-[#5ee6ff]">#26DAFD</span>
        <span className="text-[#ffc966]">#FFB833</span>
        <span className="text-[#6ef0c2]">#2EE6A6</span>
      </div>
    </div>
  );
}
