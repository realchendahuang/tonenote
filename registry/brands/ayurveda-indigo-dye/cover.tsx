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
        backgroundColor: "#f7f3ea",
        color: "#121720",
        backgroundImage:
          "radial-gradient(ellipse 76% 54% at 84% 18%, rgba(26, 52, 97, 0.13) 0%, transparent 62%), radial-gradient(ellipse 68% 52% at 14% 86%, rgba(155, 50, 34, 0.1) 0%, transparent 62%)",
      }}
      className={`${shellClass} ring-1 ring-[#cfc7b5] ring-inset`}
    >
      {/* Pure-SVG Shibori Resist Cloth Swatch, 4-Dip Indigo Ramp & Madder Selvedge Stitch */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Running-Stitch Madder Selvedge Seam on Right */}
        <line
          x1="158"
          y1="38"
          x2="158"
          y2="202"
          stroke="#9b3222"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        {/* Indigo Shibori Resist Swatch Panel */}
        <rect
          x="164"
          y="46"
          width="66"
          height="148"
          rx="6"
          fill="#1a3461"
          stroke="#121720"
          strokeWidth="1.2"
        />
        {/* Kanoko Shibori Tied Resist Rings */}
        <circle cx="186" cy="76" r="11" stroke="#f7f3ea" strokeWidth="1.8" strokeDasharray="3 2" />
        <circle cx="186" cy="76" r="4.5" fill="#f7f3ea" fillOpacity="0.88" />

        <circle cx="210" cy="112" r="12" stroke="#8bb3f5" strokeWidth="1.6" strokeDasharray="3 2" />
        <circle cx="210" cy="112" r="5" fill="#f7f3ea" fillOpacity="0.85" />

        <circle cx="184" cy="150" r="11" stroke="#f7f3ea" strokeWidth="1.8" strokeDasharray="3 2" />
        <circle cx="184" cy="150" r="4.5" fill="#f7f3ea" fillOpacity="0.88" />

        <circle
          cx="212"
          cy="176"
          r="8"
          stroke="#8bb3f5"
          strokeWidth="1.4"
          strokeDasharray="2.5 2"
        />
        <circle cx="212" cy="176" r="3" fill="#f7f3ea" fillOpacity="0.82" />
      </svg>

      {/* Top Khadi Loom Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#4b5669]">{catalogNo}</span>
        <span className="rounded-full border border-[#1a3461]/45 bg-[#fdfbf5] px-2 py-0.5 text-[8.5px] text-[#1a3461]">
          6 DIPS · KHADI
        </span>
      </div>

      {/* Centerpiece: Midnight Indigo Vat Swatch Card with Red Madder Selvedge */}
      <div
        style={{
          backgroundColor: "#121720",
          borderColor: "#334057",
          boxShadow: "0 16px 32px -18px rgba(18, 23, 32, 0.52)",
        }}
        className="relative z-10 my-auto max-w-[168px] overflow-hidden rounded-[8px] border border-l-[3px] border-l-[#f28575] p-3.5 text-[#f7f3ea]"
      >
        <div className="font-mono text-[7.5px] font-semibold tracking-[0.14em] text-[#99bef7] uppercase">
          NEEL &amp; KHADI · VAT 54
        </div>
        <div
          style={{ fontFamily: '"Lora", Georgia, serif' }}
          className="mt-1 text-[19px] leading-[1.08] font-bold text-[#f7f3ea]"
        >
          Indigo Dye
          <span className="mt-0.5 block text-[13px] font-semibold text-[#f99c8e]">
            草木靛蓝绞缬
          </span>
        </div>

        {/* 4-Dip Natural Oxidation Ramp */}
        <div className="mt-2.5 border-t border-[#334057] pt-2">
          <div className="flex items-center justify-between font-mono text-[7.5px] font-semibold text-[#b3bdd0]">
            <span>DIP 1</span>
            <span>DIP 6</span>
            <span className="text-[#f99c8e]">MADDER</span>
          </div>
          <div className="mt-1.5 flex gap-1" aria-hidden="true">
            <span className="h-1.5 flex-1 rounded-full bg-[#8bb3f5]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#4a74b8]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#1a3461] ring-1 ring-[#516382]" />
            <span className="h-1.5 w-3.5 rounded-full bg-[#f28575]" />
          </div>
        </div>
      </div>

      {/* Bottom Selvedge Swatch Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-dashed border-[#9b3222] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#4b5669]">SHIBORI · KHADI · VAT</span>
        <span className="rounded bg-[#1a3461] px-1.5 py-0.5 text-[#fdfbf5]">#1A3461</span>
      </div>
    </div>
  );
}
