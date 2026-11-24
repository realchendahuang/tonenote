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
        backgroundColor: "#f6f2e6",
        color: "#182321",
        backgroundImage:
          "linear-gradient(to right, rgba(28,93,140,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,93,140,0.09) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }}
      className={`${shellClass} ring-1 ring-[#6b6656] ring-inset`}
    >
      {/* Pure-SVG Scientific Hypsometric Relief, Contours, River Hydrography & Compass Rose */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Hypsometric lowland sage valley wash */}
        <path
          d="M0 156 C46 138, 92 162, 134 140 C172 120, 206 128, 240 108 L240 240 L0 240 Z"
          fill="#e5ecdc"
        />
        {/* Mid-altitude warm transition shelf */}
        <path
          d="M0 118 C52 94, 108 118, 152 86 C188 60, 214 70, 240 52 L240 120 C200 136, 166 130, 128 150 C88 172, 42 146, 0 166 Z"
          fill="#ece7d8"
          opacity="0.88"
        />
        {/* Alpine glacier basin tint top-right */}
        <ellipse cx="190" cy="64" rx="46" ry="30" fill="#dfe9f0" opacity="0.82" />

        {/* Intermediate 20m Sepia Contours */}
        <path
          d="M-8 188 C44 166, 94 192, 144 164 C182 142, 212 148, 248 132"
          stroke="#9a7d56"
          strokeWidth="0.9"
          opacity="0.72"
        />
        <path
          d="M-8 164 C48 142, 96 168, 142 140 C178 118, 208 124, 248 104"
          stroke="#9a7d56"
          strokeWidth="0.9"
          opacity="0.8"
        />
        <path
          d="M-8 120 C56 96, 106 116, 150 84 C184 58, 210 68, 248 48"
          stroke="#9a7d56"
          strokeWidth="0.9"
          opacity="0.78"
        />
        {/* Closed summit contours */}
        <path
          d="M126 76 C142 50, 184 40, 210 54 C232 66, 224 96, 198 104 C168 114, 114 98, 126 76 Z"
          stroke="#735634"
          strokeWidth="1.45"
        />
        <path
          d="M144 74 C156 58, 184 52, 200 62 C214 70, 208 88, 190 94 C170 100, 136 88, 144 74 Z"
          stroke="#9a7d56"
          strokeWidth="0.95"
        />
        <path
          d="M162 73 C170 64, 186 62, 194 68 C201 74, 196 82, 185 85 C174 88, 156 80, 162 73 Z"
          stroke="#735634"
          strokeWidth="1.2"
        />

        {/* Heavy 100m Index Contour */}
        <path
          d="M-8 142 C48 120, 102 142, 146 112 C182 88, 210 96, 248 76"
          stroke="#664928"
          strokeWidth="1.5"
        />

        {/* Alpine Blue Hydrography Stream */}
        <path
          d="M180 86 C166 106, 156 122, 132 140 C106 160, 84 166, 48 194 C30 208, 18 220, 8 240"
          stroke="#1c5d8c"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M150 126 C166 132, 186 146, 202 162"
          stroke="#1c5d8c"
          strokeWidth="1.05"
          strokeDasharray="3 2"
        />

        {/* Triangulation Summit Benchmark Triangle */}
        <polygon points="180,67 185,76 175,76" fill="#a83424" />
        <circle cx="180" cy="73" r="1.1" fill="#fbf9f1" />

        {/* Mini Compass Rose (bottom-right) */}
        <g transform="translate(204, 188)">
          <circle
            cx="0"
            cy="0"
            r="16"
            stroke="#6b6656"
            strokeWidth="0.85"
            fill="#fbf9f1"
            fillOpacity="0.82"
          />
          <polygon points="0,-13 2.8,-2 0,-4 -2.8,-2" fill="#a83424" />
          <polygon points="0,13 2.8,2 0,4 -2.8,2" fill="#182321" />
          <line x1="-13" y1="0" x2="13" y2="0" stroke="#6b6656" strokeWidth="0.8" />
        </g>

        {/* Outer double-ruled map neatline ticks */}
        <rect
          x="7"
          y="7"
          width="226"
          height="226"
          stroke="#6b6656"
          strokeWidth="0.9"
          opacity="0.55"
        />
      </svg>

      {/* Top Lat/Lon Coordinate Collar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#6b6656] pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#182321]">{catalogNo}</span>
        <span className="bg-[#1c5d8c] px-1.5 py-0.5 text-[8.5px] text-[#fbf9f1]">1:25,000</span>
      </div>

      {/* Central Quadrangle Title Cartouche */}
      <div className="relative z-10 my-auto max-w-[82%] border border-[#6b6656] bg-[#fbf9f1]/95 p-3 shadow-[0_10px_22px_-14px_rgba(24,35,33,0.34)]">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] text-[#6a461f] uppercase">
          <span>QUAD 1249 · 46°32&apos;N</span>
          <span className="text-[#962c1e]">▲ 3,463M</span>
        </div>
        <div
          style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}
          className="mt-1 text-[23px] leading-[1.02] font-bold tracking-[-0.01em] text-[#182321] sm:text-[25px]"
        >
          Topographic
          <br />
          <span className="italic text-[#175079]">Cartography</span>
        </div>
        {/* Hypsometric Tint Scale Legend */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-[#c5bfa9] pt-1.5">
          <div className="flex h-2 flex-1 overflow-hidden border border-[#6b6656]">
            <span className="flex-1 bg-[#e5ecdc]" />
            <span className="flex-1 bg-[#ece7d8]" />
            <span className="flex-1 bg-[#f6f2e6]" />
            <span className="flex-1 bg-[#dfe9f0]" />
            <span className="flex-1 bg-[#1c5d8c]" />
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#4a5a54]">CI 20M</span>
        </div>
      </div>

      {/* Bottom Scale Bar & Swatch Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#6b6656] pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="bg-[#e5ecdc] px-1.5 py-0.5 text-[#264d33]">HYPSOMETRIC</span>
        <span className="bg-[#11181b] px-1.5 py-0.5 text-[#83c4ee]">#1C5D8C</span>
      </div>
    </div>
  );
}
