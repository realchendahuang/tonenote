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
        backgroundColor: "#faf6ee",
        color: "#162233",
        backgroundImage:
          "radial-gradient(circle at 50% 38%, rgba(176,131,40,0.13) 0%, transparent 58%), linear-gradient(45deg, rgba(176,131,40,0.08) 1px, transparent 1px), linear-gradient(-45deg, rgba(176,131,40,0.08) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 24px 24px, 24px 24px",
      }}
      className={`${shellClass} ring-1 ring-[#b08328]/45 ring-inset`}
    >
      {/* Top Catalog & Symmetry Metadata */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#4e5b6e]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.14em] text-[#7d5a12]">8-FOLD · KHATAM</span>
      </div>

      {/* Centerpiece: Pointed Ogee Architectural Arch Framing an 8-Point Khatam Star Rosette */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            background: "linear-gradient(180deg, #fffdf9 0%, #f0e9da 100%)",
            borderRadius: "96px 96px 10px 10px",
            boxShadow:
              "inset 0 0 0 3px #faf6ee, inset 0 0 0 4.5px rgba(176,131,40,0.48), 0 12px 24px -16px rgba(22,34,51,0.3)",
          }}
          className="relative mx-auto flex max-w-[218px] flex-col items-center overflow-hidden border-[1.5px] border-[#b08328] px-4 pt-3.5 pb-3.5 text-center"
        >
          {/* SVG Pointed Arch Crown + 8-Point Zellige Star Medallion */}
          <svg viewBox="0 0 160 102" fill="none" className="h-[88px] w-[144px]" aria-hidden="true">
            {/* Pointed Moorish Ogee Arch Canopy */}
            <path
              d="M14 96V56C14 32 42 18 80 6C118 18 146 32 146 56V96"
              stroke="#b08328"
              strokeWidth="1.4"
            />
            <path
              d="M22 96V58C22 38 46 25 80 14C114 25 138 38 138 58V96"
              stroke="#1a4b8c"
              strokeWidth="1"
              strokeDasharray="2.5 2.5"
              opacity="0.7"
            />

            {/* Celestial Lapis Circular Field */}
            <circle cx="80" cy="58" r="32" fill="#102036" stroke="#b08328" strokeWidth="1.4" />

            {/* 8-Point Khatam Star (Square 0 deg + Square 45 deg) */}
            <rect
              x="59"
              y="37"
              width="42"
              height="42"
              fill="#1a4b8c"
              stroke="#e6b85c"
              strokeWidth="1.4"
            />
            <rect
              x="59"
              y="37"
              width="42"
              height="42"
              transform="rotate(45 80 58)"
              fill="#0e7c7b"
              stroke="#e6b85c"
              strokeWidth="1.4"
              fillOpacity="0.92"
            />

            {/* Inner Interlaced Octagonal Rosette */}
            <polygon
              points="80,41 85,53 97,58 85,63 80,75 75,63 63,58 75,53"
              fill="#faf6ee"
              stroke="#b08328"
              strokeWidth="1.1"
            />
            <circle cx="80" cy="58" r="4.5" fill="#b08328" />
            <circle cx="80" cy="58" r="1.8" fill="#102036" />

            {/* Corner Brass Finial Dots */}
            <circle cx="80" cy="10" r="2.2" fill="#b08328" />
            <circle cx="34" cy="40" r="1.8" fill="#0e7c7b" />
            <circle cx="126" cy="40" r="1.8" fill="#0e7c7b" />
          </svg>

          {/* Monumental Title */}
          <div
            style={{ fontFamily: '"Cinzel", "Cormorant Garamond", Georgia, serif' }}
            className="mt-1 text-[21px] leading-[1.05] font-bold tracking-[0.05em] text-[#162233] uppercase"
          >
            Zellige
            <span className="ml-1.5 text-[#1a4b8c]">Star</span>
          </div>

          {/* Three-Glaze Ceramic Ribbon */}
          <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rotate-45 bg-[#1a4b8c]" />
            <span className="h-[1px] w-5 bg-[#b08328]" />
            <span className="h-2 w-2 rotate-45 bg-[#0e7c7b]" />
            <span className="h-[1px] w-5 bg-[#b08328]" />
            <span className="h-2 w-2 rotate-45 bg-[#b08328]" />
          </div>
        </div>
      </div>

      {/* Bottom Ceramic Glaze Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#d6cab3] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#4e5b6e]">
        <span>ALHAMBRA · GLAZE</span>
        <span className="font-semibold text-[#153e75]">#1A4B8C</span>
      </div>
    </div>
  );
}
