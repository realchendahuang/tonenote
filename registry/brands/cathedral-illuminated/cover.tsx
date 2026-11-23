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
        backgroundColor: "#f7f0df",
        color: "#1e1610",
        backgroundImage:
          "linear-gradient(to right, rgba(166,33,25,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(166,33,25,0.07) 1px, transparent 1px)",
        backgroundSize: "30px 26px",
      }}
      className={`${shellClass} ring-1 ring-[#7b633c] ring-inset`}
    >
      {/* Pure-SVG Gothic Illuminated Manuscript Lancet Border, Rose Tracery & Gold Fillet */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Outer double-fillet gold & iron-gall codex frame */}
        <rect x="7" y="7" width="226" height="226" stroke="#7b633c" strokeWidth="1.2" />
        <rect x="11" y="11" width="218" height="218" stroke="#b58932" strokeWidth="1.5" />
        <rect x="15" y="15" width="210" height="210" stroke="#cbb996" strokeWidth="0.8" />

        {/* Corner gilded quatrefoil ornaments */}
        <circle cx="15" cy="15" r="4.5" fill="#b58932" stroke="#1e1610" strokeWidth="0.9" />
        <circle cx="225" cy="15" r="4.5" fill="#b58932" stroke="#1e1610" strokeWidth="0.9" />
        <circle cx="15" cy="225" r="4.5" fill="#b58932" stroke="#1e1610" strokeWidth="0.9" />
        <circle cx="225" cy="225" r="4.5" fill="#b58932" stroke="#1e1610" strokeWidth="0.9" />

        {/* Pointed Gothic Lancet Arch & Lapis Starfield (Right Margin Illumination) */}
        <path
          d="M150 206 L150 96 Q150 56 184 36 Q218 56 218 96 L218 206 Z"
          fill="#1b3b82"
          fillOpacity="0.14"
          stroke="#b58932"
          strokeWidth="1.6"
        />
        <path
          d="M156 202 L156 98 Q156 64 184 46 Q212 64 212 98 L212 202 Z"
          stroke="#1b3b82"
          strokeWidth="1"
          strokeOpacity="0.6"
        />
        {/* Rose window tracery inside lancet arch */}
        <circle
          cx="184"
          cy="90"
          r="21"
          fill="#1b3b82"
          fillOpacity="0.86"
          stroke="#b58932"
          strokeWidth="1.5"
        />
        <circle cx="184" cy="90" r="13" stroke="#f7f0df" strokeWidth="0.9" strokeOpacity="0.8" />
        <circle cx="184" cy="90" r="5" fill="#b58932" />
        <line x1="184" y1="69" x2="184" y2="111" stroke="#b58932" strokeWidth="0.9" />
        <line x1="163" y1="90" x2="205" y2="90" stroke="#b58932" strokeWidth="0.9" />
        <line x1="169" y1="75" x2="199" y2="105" stroke="#f7f0df" strokeWidth="0.7" opacity="0.7" />
        <line x1="199" y1="75" x2="169" y2="105" stroke="#f7f0df" strokeWidth="0.7" opacity="0.7" />

        {/* Acanthus vine & vermilion berry marginalia flourish */}
        <path
          d="M184 114 C170 132, 198 148, 178 172 C168 184, 188 194, 196 198"
          stroke="#1f5c4a"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="176" cy="134" r="3" fill="#a62119" />
        <circle cx="192" cy="156" r="3" fill="#b58932" />
        <circle cx="177" cy="176" r="2.8" fill="#a62119" />
      </svg>

      {/* Top Scriptorium Shelfmark Strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#b58932] pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#1e1610]">{catalogNo}</span>
        <span className="bg-[#1b3b82] px-1.5 py-0.5 text-[8.5px] text-[#fcf7eb]">MS. 1348</span>
      </div>

      {/* Central Rubricated Folio Cartouche with Historiated Drop-Cap */}
      <div className="relative z-10 my-auto max-w-[84%] border border-[#7b633c] bg-[#fcf7eb]/96 p-3 shadow-[0_12px_24px_-16px_rgba(30,22,16,0.35)]">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-[#8f1a13]">¶ INCIPIT FOL. XIV</span>
          <span className="text-[#1b3b82]">LAPIS &amp; RUBRIC</span>
        </div>

        <div className="mt-2 flex items-start gap-2.5">
          {/* Historiated Drop-Cap Box */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-[#b58932] bg-[#1b3b82] shadow-[inset_0_0_0_2px_#fcf7eb]">
            <span
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              className="text-[28px] leading-none font-bold text-[#fcf7eb]"
            >
              C
            </span>
          </div>
          <div className="min-w-0">
            <div
              style={{ fontFamily: '"Cinzel", Georgia, serif' }}
              className="text-[19px] leading-[1.06] font-bold tracking-[0.02em] text-[#1e1610] sm:text-[21px]"
            >
              Cathedral
              <br />
              <span className="text-[#8f1a13]">Illuminated</span>
            </div>
            <div
              style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              className="mt-0.5 text-[11px] font-medium text-[#584637] italic"
            >
              Vellum, Lapis &amp; Vermilion Gloss
            </div>
          </div>
        </div>

        {/* Burnished Ochre-Gold Divider & Rubric Note */}
        <div className="mt-2 flex items-center justify-between border-t border-[#b58932]/70 pt-1.5 font-mono text-[8px] font-semibold tracking-[0.1em]">
          <span className="text-[#694409]">GOLD FILLET · 24K</span>
          <span className="text-[#8f1a13]">RUBRICATED</span>
        </div>
      </div>

      {/* Bottom Pigment Swatch Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#b58932] pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="bg-[#efe5ce] px-1.5 py-0.5 text-[#8f1a13]">VERMILION · LAPIS</span>
        <span className="bg-[#171310] px-1.5 py-0.5 text-[#8ab4ff]">#1B3B82</span>
      </div>
    </div>
  );
}
