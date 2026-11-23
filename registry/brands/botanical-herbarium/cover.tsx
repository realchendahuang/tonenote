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
        backgroundColor: "#f6f1e3",
        color: "#1d231b",
        backgroundImage:
          "linear-gradient(to right, rgba(52,89,52,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(52,89,52,0.07) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
      className={`${shellClass} ring-1 ring-[#706854] ring-inset`}
    >
      {/* Pure-SVG 18th-Century Pressed Fern Frond, Rosehip Sprig & Archival Linen Strips */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Outer double-ruled museum accession border */}
        <rect x="7" y="7" width="226" height="226" stroke="#706854" strokeWidth="1" opacity="0.6" />
        <rect
          x="11"
          y="11"
          width="218"
          height="218"
          stroke="#cbc0a6"
          strokeWidth="0.85"
          opacity="0.85"
        />

        {/* Soft watercolor botanical vellum wash */}
        <ellipse cx="174" cy="118" rx="52" ry="74" fill="#e6ede1" opacity="0.72" />

        {/* Pressed Fern Frond — Copperplate Stem & Pinnae (Right Flank) */}
        <path
          d="M174 206 C171 164, 175 114, 186 42"
          stroke="#345934"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Left & Right Paired Pinnae */}
        <path
          d="M175 178 C158 175, 146 169, 138 164 C148 162, 161 167, 175 173"
          fill="#345934"
          fillOpacity="0.22"
          stroke="#345934"
          strokeWidth="1.15"
        />
        <path
          d="M175 174 C192 169, 205 162, 214 156 C204 156, 190 163, 176 170"
          fill="#345934"
          fillOpacity="0.22"
          stroke="#345934"
          strokeWidth="1.15"
        />
        <path
          d="M176 154 C156 150, 142 142, 132 136 C144 134, 160 141, 176 149"
          fill="#345934"
          fillOpacity="0.26"
          stroke="#345934"
          strokeWidth="1.15"
        />
        <path
          d="M176 149 C196 143, 210 135, 220 128 C208 128, 193 136, 177 144"
          fill="#345934"
          fillOpacity="0.26"
          stroke="#345934"
          strokeWidth="1.15"
        />
        <path
          d="M178 128 C158 123, 144 115, 134 108 C146 107, 162 115, 178 123"
          fill="#345934"
          fillOpacity="0.28"
          stroke="#345934"
          strokeWidth="1.15"
        />
        <path
          d="M178 123 C198 117, 212 108, 220 101 C208 102, 194 110, 179 118"
          fill="#345934"
          fillOpacity="0.28"
          stroke="#345934"
          strokeWidth="1.15"
        />
        <path
          d="M180 102 C164 98, 152 91, 144 85 C154 84, 167 91, 180 97"
          fill="#345934"
          fillOpacity="0.3"
          stroke="#345934"
          strokeWidth="1.1"
        />
        <path
          d="M181 97 C197 91, 209 84, 216 78 C206 79, 193 86, 181 93"
          fill="#345934"
          fillOpacity="0.3"
          stroke="#345934"
          strokeWidth="1.1"
        />
        <path
          d="M183 76 C171 72, 162 66, 156 61 C165 61, 175 67, 183 72"
          fill="#345934"
          fillOpacity="0.26"
          stroke="#345934"
          strokeWidth="1.05"
        />
        <path
          d="M184 72 C196 67, 205 61, 211 56 C203 57, 193 63, 184 68"
          fill="#345934"
          fillOpacity="0.26"
          stroke="#345934"
          strokeWidth="1.05"
        />

        {/* Dried Rosehip Accent Sprig (Top-Left Archival Balance) */}
        <path d="M26 70 C44 62, 58 56, 76 52" stroke="#706854" strokeWidth="1.2" />
        <ellipse
          cx="58"
          cy="56"
          rx="6.5"
          ry="4.2"
          transform="rotate(-18 58 56)"
          fill="#9c4326"
          fillOpacity="0.88"
          stroke="#1d231b"
          strokeWidth="0.9"
        />
        <ellipse
          cx="76"
          cy="51"
          rx="5.5"
          ry="3.6"
          transform="rotate(-12 76 51)"
          fill="#9c4326"
          fillOpacity="0.82"
          stroke="#1d231b"
          strokeWidth="0.9"
        />

        {/* Gummed Archival Linen Mounting Strips holding the pressed stem */}
        <rect
          x="159"
          y="181"
          width="30"
          height="7"
          transform="rotate(-7 174 184)"
          fill="#e7dec6"
          stroke="#706854"
          strokeWidth="0.8"
        />
        <rect
          x="166"
          y="108"
          width="26"
          height="6.5"
          transform="rotate(8 179 111)"
          fill="#e7dec6"
          stroke="#706854"
          strokeWidth="0.8"
        />
      </svg>

      {/* Top Museum Accession Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#706854] pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#1d231b]">{catalogNo}</span>
        <span className="bg-[#345934] px-1.5 py-0.5 text-[8.5px] text-[#fbf8ee]">ARH-1784</span>
      </div>

      {/* Central Binomial Herbarium Plate Cartouche */}
      <div className="relative z-10 my-auto max-w-[82%] border border-[#706854] bg-[#fbf8ee]/95 p-3 shadow-[0_10px_22px_-16px_rgba(29,35,27,0.34)]">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] text-[#8c391e] uppercase">
          <span>TABULA XIV</span>
          <span className="text-[#2a4a2a]">POLYPODIACEAE</span>
        </div>
        <div
          style={{ fontFamily: '"EB Garamond", Georgia, serif' }}
          className="mt-1 text-[25px] leading-[1.02] font-bold tracking-[-0.01em] text-[#1d231b] sm:text-[27px]"
        >
          Botanical
          <br />
          <span className="text-[#2a4a2a] italic">Herbarium</span>
        </div>
        <div
          style={{ fontFamily: '"EB Garamond", Georgia, serif' }}
          className="mt-1 text-[11px] text-[#4e5848] italic"
        >
          Polypodium vulgare L. · Pressed Folio
        </div>
        {/* Centimeter Specimen Scale Bar */}
        <div className="mt-2 flex items-center gap-1.5 border-t border-[#cbc0a6] pt-1.5">
          <div className="flex h-1.5 flex-1 overflow-hidden border border-[#706854]">
            <span className="flex-1 bg-[#1d231b]" />
            <span className="flex-1 bg-[#fbf8ee]" />
            <span className="flex-1 bg-[#1d231b]" />
            <span className="flex-1 bg-[#fbf8ee]" />
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#4e5848]">0–5 CM</span>
        </div>
      </div>

      {/* Bottom Herbarium Swatch & Taxonomy Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#706854] pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="bg-[#e6ede1] px-1.5 py-0.5 text-[#2a4a2a]">PRESSED FLORA</span>
        <span className="bg-[#141914] px-1.5 py-0.5 text-[#9ad095]">#345934</span>
      </div>
    </div>
  );
}
