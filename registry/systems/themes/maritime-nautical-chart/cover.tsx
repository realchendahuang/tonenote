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
        backgroundColor: "#f2f6f3",
        color: "#102230",
        backgroundImage:
          "linear-gradient(to right, rgba(20,58,92,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,58,92,0.09) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
      }}
      className={`${shellClass} ring-1 ring-[#5c7482] ring-inset`}
    >
      {/* Pure-SVG Admiralty Sea Chart Bathymetry, Sandbank Shoals, Rhumb Compass Rose & Lighthouse Sector */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Drying sandbank buff top-left & coastal headland */}
        <path
          d="M0 0 L108 0 C96 28, 76 44, 54 58 C34 70, 18 88, 0 112 Z"
          fill="#ede6d1"
          stroke="#7d5616"
          strokeWidth="1"
        />
        {/* 5-fathom bathymetric blue wash bottom-right */}
        <path
          d="M240 94 C198 106, 174 134, 146 160 C116 188, 78 206, 36 240 L240 240 Z"
          fill="#dce9f0"
          opacity="0.88"
        />
        {/* Bathymetric contour curves */}
        <path
          d="M0 132 C38 112, 74 96, 118 76 C158 58, 198 54, 240 42"
          stroke="#143a5c"
          strokeWidth="0.9"
          strokeDasharray="4 2.5"
          opacity="0.58"
        />
        <path
          d="M24 240 C74 198, 120 176, 160 138 C186 114, 210 100, 240 90"
          stroke="#143a5c"
          strokeWidth="1.2"
          opacity="0.72"
        />

        {/* Lighthouse Crimson Light Sector Arc */}
        <path d="M58 56 L116 28 A64 64 0 0 1 122 68 Z" fill="#b02520" fillOpacity="0.18" />
        <circle cx="58" cy="56" r="4" fill="#b02520" stroke="#f9fcf9" strokeWidth="1" />

        {/* Rhumb-line Compass Rose (bottom-right) */}
        <g transform="translate(182, 168)">
          <circle
            cx="0"
            cy="0"
            r="38"
            stroke="#143a5c"
            strokeWidth="0.9"
            strokeDasharray="2 2"
            opacity="0.55"
          />
          <circle cx="0" cy="0" r="28" stroke="#143a5c" strokeWidth="1.1" opacity="0.78" />
          <circle cx="0" cy="0" r="18" stroke="#b02520" strokeWidth="0.8" opacity="0.6" />
          {/* 8 Rhumb Rays */}
          <line x1="0" y1="-44" x2="0" y2="44" stroke="#143a5c" strokeWidth="0.85" opacity="0.65" />
          <line x1="-44" y1="0" x2="44" y2="0" stroke="#143a5c" strokeWidth="0.85" opacity="0.65" />
          <line
            x1="-30"
            y1="-30"
            x2="30"
            y2="30"
            stroke="#143a5c"
            strokeWidth="0.65"
            opacity="0.45"
          />
          <line
            x1="30"
            y1="-30"
            x2="-30"
            y2="30"
            stroke="#143a5c"
            strokeWidth="0.65"
            opacity="0.45"
          />
          {/* Cardinal Fleur-de-lis Pointer */}
          <polygon points="0,-25 4,-4 0,-8 -4,-4" fill="#b02520" />
          <polygon points="0,25 4,4 0,8 -4,4" fill="#143a5c" />
          <circle cx="0" cy="0" r="2.2" fill="#f9fcf9" stroke="#143a5c" strokeWidth="1" />
        </g>

        {/* Scattered Tabular Depth Sounding Numerals */}
        <g fill="#143a5c" fillOpacity="0.65" fontSize="8" fontFamily="monospace" fontWeight="700">
          <text x="128" y="64">
            14.6
          </text>
          <text x="174" y="72">
            19.2
          </text>
          <text x="96" y="198">
            8.4
          </text>
          <text x="48" y="176">
            6.2
          </text>
          <text x="132" y="218">
            22.5
          </text>
        </g>

        {/* Outer double-ruled Admiralty chart neatline */}
        <rect
          x="7"
          y="7"
          width="226"
          height="226"
          stroke="#5c7482"
          strokeWidth="0.9"
          opacity="0.6"
        />
      </svg>

      {/* Top Admiralty Chart Number Collar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#5c7482] pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#102230]">{catalogNo}</span>
        <span className="bg-[#143a5c] px-1.5 py-0.5 text-[8.5px] text-[#f9fcf9]">BA 1842</span>
      </div>

      {/* Central Hydrographic Cartouche */}
      <div className="relative z-10 my-auto max-w-[84%] border border-[#5c7482] bg-[#f9fcf9]/95 p-3 shadow-[0_10px_22px_-14px_rgba(16,34,48,0.3)]">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-[#143a5c]">50°04&apos;N · 005°42&apos;W</span>
          <span className="text-[#961d18]">FL(2) W 10S</span>
        </div>

        <div
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          className="mt-1 text-[23px] leading-[1.02] font-bold tracking-[-0.01em] text-[#102230] sm:text-[25px]"
        >
          Maritime
          <br />
          <span className="text-[#143a5c] italic">Nautical Chart</span>
        </div>

        {/* Bathymetric Tint Scale */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-[#bccbc3] pt-1.5">
          <div className="flex h-2 flex-1 overflow-hidden border border-[#5c7482]">
            <span className="flex-1 bg-[#ede6d1]" />
            <span className="flex-1 bg-[#e6eee9]" />
            <span className="flex-1 bg-[#f2f6f3]" />
            <span className="flex-1 bg-[#dce9f0]" />
            <span className="flex-1 bg-[#143a5c]" />
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#425b6b]">DEPTH · LAT</span>
        </div>
      </div>

      {/* Bottom Swatch & Bearing Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#5c7482] pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="bg-[#ede6d1] px-1.5 py-0.5 text-[#69460e]">SOUNDINGS</span>
        <span className="bg-[#0d1821] px-1.5 py-0.5 text-[#82c4fa]">#143A5C</span>
      </div>
    </div>
  );
}
