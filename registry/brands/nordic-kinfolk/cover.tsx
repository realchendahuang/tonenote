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
        backgroundColor: "#f6f3ee",
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(140,98,73,0.025) 0px, rgba(140,98,73,0.025) 1px, transparent 1px, transparent 5px), repeating-linear-gradient(90deg, rgba(74,85,96,0.02) 0px, rgba(74,85,96,0.02) 1px, transparent 1px, transparent 5px)",
        color: "#24211c",
      }}
      className={`${shellClass} ring-1 ring-[#d9d1c5] ring-inset`}
    >
      {/* Top Architectural Folio Strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#d9d1c5] pb-2.5 font-mono text-[10px]">
        <span className="tracking-[0.16em] text-[#5f584e]">{catalogNo}</span>
        <span className="tracking-[0.18em] text-[#704a34]">NO. 14 · AUTUMN</span>
      </div>

      {/* Centerpiece: Generous Unbleached Paper Plate + Minimalist Vessel & Window Study */}
      <div className="relative z-10 my-auto py-3">
        <div className="mx-auto max-w-[228px] border border-[#d9d1c5] bg-[#fcfbf8] px-5 py-5">
          {/* Minimalist Architectural Daylight & Stoneware SVG Study */}
          <div className="mb-4 border border-[#e7e0d5] bg-[#ede7dd] px-3 py-3">
            <svg viewBox="0 0 180 74" fill="none" className="h-[58px] w-full" aria-hidden="true">
              {/* Subtle architectural arch window */}
              <path
                d="M20 68V32C20 17.6 31.6 6 46 6C60.4 6 72 17.6 72 32V68"
                stroke="#b4a999"
                strokeWidth="1"
              />
              {/* Soft fjord slate daylight beam */}
              <polygon points="72,18 158,68 72,68" fill="#4a5560" opacity="0.14" />
              {/* Quiet horizon hairline */}
              <line x1="10" y1="68" x2="170" y2="68" stroke="#b4a999" strokeWidth="1" />
              {/* Raw clay stoneware vessel */}
              <path
                d="M108 68C105 56 107 43 115 36H129C137 43 139 56 136 68H108Z"
                fill="#8c6249"
                opacity="0.88"
              />
              <rect x="117" y="30" width="10" height="6" rx="1" fill="#704a34" />
              {/* Slender Nordic sage dried botanical stem */}
              <path
                d="M122 30C122 20 128 13 139 9"
                stroke="#546b5c"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <ellipse
                cx="133"
                cy="14"
                rx="4.5"
                ry="2"
                transform="rotate(-24 133 14)"
                fill="#546b5c"
              />
              <ellipse
                cx="127"
                cy="20"
                rx="4"
                ry="1.8"
                transform="rotate(28 127 20)"
                fill="#546b5c"
                opacity="0.82"
              />
              {/* Low winter sun dot */}
              <circle cx="46" cy="26" r="8" fill="#fcfbf8" stroke="#d9d1c5" strokeWidth="1" />
            </svg>
          </div>

          {/* Unhurried Editorial Serif Masthead */}
          <div className="text-center">
            <div
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              className="text-[28px] leading-[1.02] font-medium tracking-[-0.01em] text-[#24211c] sm:text-[31px]"
            >
              Fjord <span className="text-[#704a34] italic">&amp;</span> Linen
            </div>
            <div className="mt-1.5 font-mono text-[9px] tracking-[0.22em] text-[#5f584e] uppercase">
              SLOW LIVING · COPENHAGEN
            </div>
          </div>

          {/* Three Mineral Pigment Swatches */}
          <div
            className="mt-3.5 flex items-center justify-center gap-3 border-t border-[#e7e0d5] pt-3"
            aria-hidden="true"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#4a5560]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#546b5c]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8c6249]" />
          </div>
        </div>
      </div>

      {/* Bottom Hairline Monograph Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#d9d1c5] pt-2.5 font-mono text-[10px] tracking-[0.14em] text-[#5f584e]">
        <span>OAT LINEN · 1PX RULE</span>
        <span className="text-[#3b5143]">#546B5C</span>
      </div>
    </div>
  );
}
