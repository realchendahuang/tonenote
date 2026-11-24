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
        backgroundColor: "#f8f8f6",
        color: "#0d0d0d",
        backgroundImage:
          "linear-gradient(to right, rgba(13,13,13,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,13,13,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
      className={`${shellClass} ring-2 ring-[#0d0d0d] ring-inset`}
    >
      {/* Pure-SVG Monumental Cropped Grotesk Numeral "64" & Stepped Diagonal Concert Bars */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Monumental edge-cropped background numeral silhouette */}
        <text
          x="104"
          y="186"
          fill="#0d0d0d"
          fillOpacity="0.08"
          fontSize="148"
          fontWeight="900"
          letterSpacing="-8"
          fontFamily='"Archivo", "Space Grotesk", sans-serif'
        >
          64
        </text>

        {/* Mathematically-stepped diagonal acoustic bars (1 : 1.414 : 2 : 2.828 progression) */}
        <g transform="rotate(-30 140 120)">
          <rect x="132" y="-10" width="8" height="260" fill="#0d0d0d" />
          <rect x="148" y="-10" width="14" height="260" fill="#0d47a1" />
          <rect x="170" y="-10" width="22" height="260" fill="#c81d11" />
          <rect x="200" y="-10" width="34" height="260" fill="#0d0d0d" />
        </g>

        {/* Concentric acoustic pulse quarter-arcs (top-left counterbalance) */}
        <path d="M 16 108 A 56 56 0 0 1 72 52" stroke="#0d47a1" strokeWidth="5" />
        <path d="M 16 94 A 42 42 0 0 1 58 52" stroke="#c81d11" strokeWidth="3.5" />
        <path d="M 16 82 A 30 30 0 0 1 46 52" stroke="#0d0d0d" strokeWidth="2.5" />
      </svg>

      {/* Top Stark Concert Series Bar */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#0d0d0d] bg-[#f8f8f6]/92 pb-1.5 font-mono text-[9.5px] font-bold tracking-[0.14em]">
        <span className="text-[#0d0d0d]">{catalogNo}</span>
        <span className="bg-[#0d47a1] px-1.5 py-0.5 text-[8.5px] text-[#f8f8f6]">KHL · 1964</span>
      </div>

      {/* Center Kinetic Poster Headline Slab with Cropped Oversized Numeral */}
      <div className="relative z-10 my-auto max-w-[88%] overflow-hidden border-2 border-[#0d0d0d] bg-[#ffffff] p-3 shadow-[5px_5px_0_#0d0d0d]">
        <div className="flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.14em] uppercase">
          <span className="bg-[#c81d11] px-1.5 py-0.5 text-[#f8f8f6]">MUSICA VIVA · -30°</span>
          <span className="text-[#0b3d8c]">√2 STEPPED</span>
        </div>

        <div className="mt-2 flex items-end justify-between gap-2">
          <div
            style={{ fontFamily: '"Archivo", sans-serif' }}
            className="text-[24px] leading-[0.88] font-black tracking-[-0.05em] text-[#0d0d0d] uppercase sm:text-[26px]"
          >
            KINETIC
            <br />
            <span className="text-[#0d47a1]">SWISS</span>
            <br />
            <span className="text-[#c81d11]">POSTER</span>
          </div>
          <div
            style={{ fontFamily: '"Space Grotesk", "Archivo", sans-serif' }}
            className="-mr-2 -mb-2 text-[52px] leading-[0.76] font-black tracking-[-0.08em] text-[#0d0d0d] select-none"
          >
            64
          </div>
        </div>

        {/* Stepped Horizontal Progression Strip */}
        <div className="mt-2.5 flex h-2 gap-1">
          <span className="w-[10%] bg-[#0d0d0d]" />
          <span className="w-[16%] bg-[#0d47a1]" />
          <span className="w-[26%] bg-[#c81d11]" />
          <span className="flex-1 bg-[#0d0d0d]" />
        </div>
      </div>

      {/* Bottom Stage Obsidian Footer Band */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#0d0d0d] bg-[#0d0d0d] px-2.5 py-1.5 font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#f8f8f6]">
        <span>CONCERT · GROTESK</span>
        <span className="text-[#6ea8ff]">#0D47A1</span>
      </div>
    </div>
  );
}
