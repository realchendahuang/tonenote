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
        backgroundColor: "#0b1224",
        color: "#f4eedb",
        backgroundImage:
          "radial-gradient(circle at 74% 28%, rgba(240,199,94,0.16) 0%, transparent 56%), radial-gradient(circle at 22% 84%, rgba(136,184,250,0.12) 0%, transparent 52%)",
      }}
      className={`${shellClass} ring-1 ring-[#4b6594] ring-inset`}
    >
      {/* Pure-SVG 17th-Century Uranometria Ecliptic Coordinate Rings, Brass Astrolabe & Constellation Stars */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Outer copperplate brass double-fillet frame */}
        <rect x="7" y="7" width="226" height="226" stroke="#4b6594" strokeWidth="1" />
        <rect
          x="11"
          y="11"
          width="218"
          height="218"
          stroke="#f0c75e"
          strokeWidth="0.9"
          opacity="0.7"
        />

        {/* Concentric Ecliptic & Equatorial Coordinate Rings */}
        <circle
          cx="164"
          cy="108"
          r="82"
          stroke="#4b6594"
          strokeWidth="0.8"
          strokeDasharray="3 3"
          opacity="0.65"
        />
        <circle cx="164" cy="108" r="62" stroke="#f0c75e" strokeWidth="1.05" opacity="0.72" />
        <circle cx="164" cy="108" r="40" stroke="#88b8fa" strokeWidth="0.8" opacity="0.55" />

        {/* Tilted Ecliptic Arc */}
        <ellipse
          cx="164"
          cy="108"
          rx="86"
          ry="28"
          transform="rotate(-23.5 164 108)"
          stroke="#f0c75e"
          strokeWidth="0.95"
          strokeDasharray="4 2.5"
          opacity="0.75"
        />

        {/* Celestial Meridian Crosshairs */}
        <line
          x1="164"
          y1="18"
          x2="164"
          y2="200"
          stroke="#4b6594"
          strokeWidth="0.7"
          opacity="0.55"
        />
        <line
          x1="72"
          y1="108"
          x2="232"
          y2="108"
          stroke="#4b6594"
          strokeWidth="0.7"
          opacity="0.55"
        />

        {/* Orion-inspired Constellation Asterism Lines */}
        <polyline
          points="134,58 188,68 170,104 162,108 154,112 140,152 192,146 170,104"
          stroke="#f0c75e"
          strokeWidth="1"
          opacity="0.75"
        />
        <line
          x1="134"
          y1="58"
          x2="154"
          y2="112"
          stroke="#f0c75e"
          strokeWidth="0.85"
          opacity="0.65"
        />

        {/* Graded Magnitude Stars (Mag 1 to Mag 4) */}
        <circle cx="134" cy="58" r="4.2" fill="#f0c75e" />
        <circle cx="192" cy="146" r="4" fill="#88b8fa" />
        <circle cx="188" cy="68" r="3.1" fill="#f4eedb" />
        <circle cx="154" cy="112" r="2.8" fill="#f0c75e" />
        <circle cx="162" cy="108" r="2.9" fill="#f4eedb" />
        <circle cx="170" cy="104" r="2.8" fill="#f0c75e" />
        <circle cx="140" cy="152" r="2.7" fill="#f4eedb" />
        {/* Field background stars */}
        <circle cx="44" cy="66" r="1.4" fill="#f4eedb" opacity="0.7" />
        <circle cx="78" cy="48" r="1.6" fill="#f0c75e" opacity="0.8" />
        <circle cx="52" cy="186" r="1.5" fill="#88b8fa" opacity="0.75" />
        <circle cx="206" cy="188" r="1.8" fill="#f0c75e" opacity="0.85" />
        <circle cx="112" cy="196" r="1.3" fill="#f4eedb" opacity="0.6" />
      </svg>

      {/* Top Celestial Folio Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#f0c75e]/65 pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#f4eedb]">{catalogNo}</span>
        <span className="bg-[#f0c75e] px-1.5 py-0.5 text-[8.5px] font-bold text-[#0b1224]">
          J1687
        </span>
      </div>

      {/* Central Brass-Fillet Celestial Cartouche */}
      <div className="relative z-10 my-auto max-w-[84%] border border-[#f0c75e]/80 bg-[#111c36]/94 p-3 shadow-[0_14px_26px_-14px_rgba(0,0,0,0.75)]">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-[#f3cf72]">TABULA XXIV · α ORI</span>
          <span className="text-[#9dc5fc]">ECLIPTIC</span>
        </div>

        <div
          style={{ fontFamily: '"Cinzel", Georgia, serif' }}
          className="mt-1 text-[19px] leading-[1.06] font-bold tracking-[0.02em] text-[#f4eedb] sm:text-[21px]"
        >
          ASTRONOMICAL
          <br />
          <span className="text-[#f0c75e]">STAR ATLAS</span>
        </div>

        <div
          style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
          className="mt-0.5 text-[11px] font-medium text-[#ced7ea] italic"
        >
          Uranometria · Astrolabe &amp; Magnitudes
        </div>

        {/* Visual Star Magnitude Key */}
        <div className="mt-2 flex items-center justify-between border-t border-[#263961] pt-1.5 font-mono text-[8px] font-semibold text-[#9db0d4]">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#f0c75e]" />
            <span className="inline-block h-2 w-2 rounded-full bg-[#f4eedb]" />
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#88b8fa]" />
            <span className="inline-block h-1 w-1 rounded-full bg-[#9db0d4]" />
          </div>
          <span className="text-[#f3cf72]">MAG I–VI</span>
        </div>
      </div>

      {/* Bottom Swatch & Polarity Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#f0c75e]/65 pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="bg-[#182647] px-1.5 py-0.5 text-[#f3cf72]">#F0C75E</span>
        <span className="bg-[#f5eedb] px-1.5 py-0.5 text-[#161c2c]">VELLUM LIGHT</span>
      </div>
    </div>
  );
}
