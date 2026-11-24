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
        backgroundColor: "#111116",
        color: "#f7f4ec",
        backgroundImage:
          "radial-gradient(ellipse 72% 54% at 18% 14%, rgba(29, 78, 168, 0.28) 0%, transparent 62%), radial-gradient(ellipse 62% 50% at 86% 20%, rgba(234, 176, 66, 0.18) 0%, transparent 58%), radial-gradient(ellipse 66% 52% at 80% 88%, rgba(163, 27, 55, 0.22) 0%, transparent 62%), radial-gradient(ellipse 58% 48% at 16% 88%, rgba(12, 105, 75, 0.22) 0%, transparent 62%)",
      }}
      className={`${shellClass} ring-2 ring-[#16161a] ring-inset`}
    >
      {/* Pure-SVG Architectural Gothic Rose Window & Lead Came Mullion Tracery */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Subtle Background Lead Came Grid Lines */}
        <line x1="0" y1="60" x2="240" y2="60" stroke="#16161a" strokeWidth="1.5" />
        <line x1="0" y1="180" x2="240" y2="180" stroke="#16161a" strokeWidth="1.5" />
        <line x1="60" y1="0" x2="60" y2="240" stroke="#16161a" strokeWidth="1.5" />
        <line x1="180" y1="0" x2="180" y2="240" stroke="#16161a" strokeWidth="1.5" />

        {/* Rose Window Wheel Positioned Upper-Right */}
        <g transform="translate(178 74)">
          <circle r="56" fill="#1c1d26" fillOpacity="0.65" stroke="#34374a" strokeWidth="1.4" />
          {/* Eight Alternating Backlit Jewel Petals Framed in #16161A Lead Came */}
          <path
            d="M0 0 L-16 -46 A50 50 0 0 1 16 -46 Z"
            fill="#1d4ea8"
            fillOpacity="0.68"
            stroke="#16161a"
            strokeWidth="1.8"
          />
          <path
            d="M0 0 L16 -46 A50 50 0 0 1 46 -16 Z"
            fill="#eab042"
            fillOpacity="0.52"
            stroke="#16161a"
            strokeWidth="1.8"
          />
          <path
            d="M0 0 L46 -16 A50 50 0 0 1 46 16 Z"
            fill="#a31b37"
            fillOpacity="0.64"
            stroke="#16161a"
            strokeWidth="1.8"
          />
          <path
            d="M0 0 L46 16 A50 50 0 0 1 16 46 Z"
            fill="#0c694b"
            fillOpacity="0.64"
            stroke="#16161a"
            strokeWidth="1.8"
          />
          <path
            d="M0 0 L16 46 A50 50 0 0 1 -16 46 Z"
            fill="#1d4ea8"
            fillOpacity="0.68"
            stroke="#16161a"
            strokeWidth="1.8"
          />
          <path
            d="M0 0 L-16 46 A50 50 0 0 1 -46 16 Z"
            fill="#eab042"
            fillOpacity="0.52"
            stroke="#16161a"
            strokeWidth="1.8"
          />
          <path
            d="M0 0 L-46 16 A50 50 0 0 1 -46 -16 Z"
            fill="#a31b37"
            fillOpacity="0.64"
            stroke="#16161a"
            strokeWidth="1.8"
          />
          <path
            d="M0 0 L-46 -16 A50 50 0 0 1 -16 -46 Z"
            fill="#0c694b"
            fillOpacity="0.64"
            stroke="#16161a"
            strokeWidth="1.8"
          />

          {/* Concentric Lead Came Tracery Rings */}
          <circle r="48" stroke="#16161a" strokeWidth="2.4" />
          <circle r="32" stroke="#16161a" strokeWidth="1.8" />
          <circle r="15" fill="#1c1d26" stroke="#16161a" strokeWidth="2.2" />
          <circle r="7" fill="#eab042" stroke="#16161a" strokeWidth="1.6" />
          <circle r="50" stroke="#535874" strokeWidth="0.7" strokeDasharray="3 3" />
        </g>
      </svg>

      {/* Top Architectural Archive Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#b8b2a6]">{catalogNo}</span>
        <span className="rounded-[6px] border border-[#34374a] bg-[#1c1d26] px-2 py-0.5 text-[8.5px] text-[#ffd170]">
          CAME · #16161A
        </span>
      </div>

      {/* Centerpiece: Leaded Stained Glass Mosaic Panel Framed in #16161A Lead Came Mullions */}
      <div
        style={{
          backgroundColor: "#1c1d26",
          borderColor: "#16161a",
          boxShadow:
            "0 18px 36px -14px rgba(0, 0, 0, 0.85), 0 0 0 1px #34374a, inset 0 1px 0 rgba(255, 250, 238, 0.14)",
        }}
        className="relative z-10 my-auto max-w-[84%] overflow-hidden rounded-[10px] border-2"
      >
        {/* Four-Jewel Backlit Glass Header Strip Joined by 2px #16161A Lead Cames */}
        <div
          style={{ backgroundColor: "#16161a", borderBottomColor: "#16161a" }}
          className="grid grid-cols-4 gap-[2px] border-b-2 font-mono text-[8px] font-semibold tracking-[0.08em]"
        >
          <div className="bg-[#1d4ea8] py-1.5 text-center text-[#fcfaf5]">SAP</div>
          <div className="bg-[#0c694b] py-1.5 text-center text-[#fcfaf5]">EMR</div>
          <div className="bg-[#eab042] py-1.5 text-center text-[#111116]">AMB</div>
          <div className="bg-[#a31b37] py-1.5 text-center text-[#fcfaf5]">RBY</div>
        </div>

        {/* Main Leaded Panel Body */}
        <div className="p-3.5">
          <div className="font-mono text-[8px] font-semibold tracking-[0.14em] text-[#9acbff] uppercase">
            ATELIER VERRIÈRE · 1895
          </div>
          <div
            style={{ fontFamily: '"Cinzel", Georgia, serif' }}
            className="mt-1.5 text-[19px] leading-[1.08] font-bold tracking-[0.02em] text-[#f7f4ec] sm:text-[21px]"
          >
            Stained Glass
            <br />
            <span className="text-[#ffd170]">Tiffany</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-[#34374a] pt-2">
            <span className="text-[9.5px] font-medium text-[#d9d4c7]">Leaded Came · Rosette</span>
            <span className="font-mono text-[8.5px] font-semibold text-[#6ef0be]">OPALINE</span>
          </div>
        </div>
      </div>

      {/* Bottom Cathedral Glass Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#34374a] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#b8b2a6]">JEWEL · BACKLIT</span>
        <span className="rounded-[5px] border border-[#16161a] bg-[#1d4ea8] px-1.5 py-0.5 text-[#fcfaf5]">
          #1D4EA8
        </span>
      </div>
    </div>
  );
}
