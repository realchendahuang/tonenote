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
        backgroundColor: "#f4f1e6",
        color: "#1b2124",
        backgroundImage:
          "repeating-linear-gradient(30deg, transparent 0px, transparent 13px, rgba(13,102,102,0.08) 13px, rgba(13,102,102,0.08) 14px), repeating-linear-gradient(-30deg, transparent 0px, transparent 13px, rgba(13,102,102,0.08) 13px, rgba(13,102,102,0.08) 14px)",
      }}
      className={`${shellClass} ring-1 ring-[#6a6353] ring-inset`}
    >
      {/* Pure-SVG Guilloché Security Wave, Perforated Visa Border & Ink-Pad Teal/Burgundy Stamps */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Perforated inner visa border */}
        <rect
          x="9"
          y="9"
          width="222"
          height="222"
          rx="4"
          stroke="#6a6353"
          strokeWidth="1.2"
          strokeDasharray="4 3"
          opacity="0.72"
        />

        {/* Guilloché security sine ribbon across upper background */}
        <path
          d="M10 56 Q40 42 70 56 T130 56 T190 56 T230 56"
          stroke="#0d6666"
          strokeWidth="0.9"
          opacity="0.32"
        />
        <path
          d="M10 60 Q40 74 70 60 T130 60 T190 60 T230 60"
          stroke="#8e2036"
          strokeWidth="0.85"
          opacity="0.28"
        />

        {/* Ink-Pad Teal Oval Entry Stamp (top-right) */}
        <g transform="translate(178, 72) rotate(-11)">
          <ellipse
            cx="0"
            cy="0"
            rx="38"
            ry="23"
            stroke="#0d6666"
            strokeWidth="1.8"
            fill="#0d6666"
            fillOpacity="0.08"
          />
          <ellipse
            cx="0"
            cy="0"
            rx="33"
            ry="18"
            stroke="#0d6666"
            strokeWidth="0.8"
            strokeDasharray="2 2"
          />
          <text
            x="0"
            y="-4"
            textAnchor="middle"
            fill="#0a5252"
            fontSize="7"
            fontWeight="700"
            fontFamily="monospace"
          >
            ADMITTED · UTO
          </text>
          <text
            x="0"
            y="8"
            textAnchor="middle"
            fill="#0a5252"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="monospace"
          >
            18 APR 1962
          </text>
        </g>

        {/* Diplomatic Burgundy Octagonal Stamp (bottom-right) */}
        <g transform="translate(184, 174) rotate(8)">
          <polygon
            points="-26,-12 -14,-22 14,-22 26,-12 26,12 14,22 -14,22 -26,12"
            stroke="#8e2036"
            strokeWidth="1.7"
            fill="#8e2036"
            fillOpacity="0.09"
          />
          <text
            x="0"
            y="-2"
            textAnchor="middle"
            fill="#7a1a2d"
            fontSize="6.8"
            fontWeight="700"
            fontFamily="monospace"
          >
            CONSULAR
          </text>
          <text
            x="0"
            y="9"
            textAnchor="middle"
            fill="#7a1a2d"
            fontSize="7.8"
            fontWeight="800"
            fontFamily="monospace"
          >
            TRANSIT
          </text>
        </g>
      </svg>

      {/* Top Passport Folio Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#6a6353] pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#1b2124]">{catalogNo}</span>
        <span className="bg-[#0d6666] px-1.5 py-0.5 text-[8.5px] text-[#fbf9f2]">UTO · 1962</span>
      </div>

      {/* Central Perforated Visa Cartouche */}
      <div className="relative z-10 my-auto max-w-[84%] rounded-[4px] border-2 border-dashed border-[#6a6353] bg-[#fbf9f2]/96 p-3 shadow-[0_10px_22px_-14px_rgba(27,33,36,0.3)]">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-[#0a5252]">VISA PAGE 14</span>
          <span className="text-[#7a1a2d]">DIPLOMATIC</span>
        </div>

        <div
          style={{ fontFamily: '"Libre Baskerville", Georgia, serif' }}
          className="mt-1 text-[20px] leading-[1.08] font-bold tracking-[-0.01em] text-[#1b2124] sm:text-[22px]"
        >
          Vintage
          <br />
          <span className="text-[#8e2036]">Passport Stamp</span>
        </div>

        {/* Mini MRZ Optical Band */}
        <div className="mt-2.5 overflow-hidden border border-[#c5beab] bg-[#e5e0cf] px-1.5 py-1 font-mono text-[7.5px] font-semibold tracking-[0.1em] text-[#1b2124]">
          <div className="truncate">P&lt;UTOTONENOTE&lt;&lt;AUREA&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
          <div className="truncate text-[#4b585d]">TN18919628UTO6204185&lt;&lt;&lt;04</div>
        </div>
      </div>

      {/* Bottom Ink-Pad Swatch Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#6a6353] pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="bg-[#eae5d5] px-1.5 py-0.5 text-[#7a1a2d]">#8E2036</span>
        <span className="bg-[#12181c] px-1.5 py-0.5 text-[#5eead4]">#0D6666</span>
      </div>
    </div>
  );
}
