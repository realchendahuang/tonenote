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
          "radial-gradient(rgba(38,218,253,0.18) 1px, transparent 1px), repeating-linear-gradient(180deg, transparent 0, transparent 3px, rgba(38,218,253,0.04) 3px, rgba(38,218,253,0.04) 4px)",
        backgroundSize: "18px 18px, 100% 4px",
      }}
      className={`${shellClass} ring-1 ring-[#26dafd]/35 ring-inset`}
    >
      {/* Top Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5ee6ff]">{catalogNo}</span>
        <span
          style={{
            border: "1px solid #ffb833",
            backgroundColor: "rgba(255, 184, 51, 0.14)",
            clipPath:
              "polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)",
          }}
          className="px-2 py-0.5 text-[8.5px] font-bold tracking-[0.12em] text-[#ffc966]"
        >
          ARWES // SVG
        </span>
      </div>

      {/* Center Parametric Octagonal SVG Chamfered Command Frame */}
      <div className="relative z-10 my-auto py-2">
        <div
          style={{
            backgroundColor: "rgba(5, 28, 34, 0.9)",
            clipPath:
              "polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)",
          }}
          className="relative p-4"
        >
          {/* Precision Parametric SVG Octagonal Wireframe Overlay */}
          <svg
            viewBox="0 0 260 164"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <polygon
              points="16,1 244,1 259,16 259,148 244,163 16,163 1,148 1,16"
              stroke="#26dafd"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,34 1,16 16,1 38,1"
              stroke="#6ce9ff"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="222,163 244,163 259,148 259,130"
              stroke="#ffb833"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="18"
              y1="30"
              x2="242"
              y2="30"
              stroke="#154e5e"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {/* Inner Telemetry Content */}
          <div className="relative z-10 space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[8.5px] tracking-[0.1em]">
              <span className="font-bold text-[#6ce9ff]">HELIOS.DECK // 04</span>
              <span className="flex items-center gap-1 text-[#6ef0c2]">
                <span className="h-1.5 w-1.5 bg-[#2ee6a6]" />
                ONLINE
              </span>
            </div>

            <div className="pt-1">
              <div className="text-[14px] leading-tight font-bold tracking-[0.06em] text-[#e4fbff]">
                CHAMFERED FRAME
              </div>
              <div className="mt-0.5 font-mono text-[8.5px] text-[#79bfd0]">
                45° OCTA · KRANOX · NEFREX
              </div>
            </div>

            {/* Dual-Channel Cyan & Amber Telemetry Bars */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2 font-mono text-[8px]">
                <span className="w-8 text-[#5ee6ff]">VEC</span>
                <div className="h-2 flex-1 border border-[#154e5e] bg-[#03151a] p-[1px]">
                  <div className="h-full w-[78%] bg-[#26dafd]" />
                </div>
                <span className="text-[#a8e4f0]">78%</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[8px]">
                <span className="w-8 text-[#ffc966]">PWR</span>
                <div className="h-2 flex-1 border border-[#4a3510] bg-[#03151a] p-[1px]">
                  <div className="h-full w-[54%] bg-[#ffb833]" />
                </div>
                <span className="text-[#ffc966]">54%</span>
              </div>
            </div>

            {/* Chamfered Action Chips */}
            <div className="flex items-center justify-between gap-2 pt-1 font-mono text-[8px] font-bold">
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
              <span className="text-[#79bfd0]">00:14:82.09</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wireframe Coordinate Rail */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#154e5e] pt-2 font-mono text-[8.5px] tracking-[0.08em]">
        <span className="text-[#5ee6ff]">#26DAFD</span>
        <span className="text-[#ffc966]">#FFB833</span>
        <span className="text-[#79bfd0]">CLIP-45°</span>
      </div>
    </div>
  );
}
