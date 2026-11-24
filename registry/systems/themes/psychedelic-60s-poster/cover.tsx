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
        backgroundColor: "#fcf6e8",
        color: "#24112e",
        backgroundImage:
          "repeating-radial-gradient(circle at 82% 24%, rgba(104,26,120,0.12) 0px, rgba(104,26,120,0.12) 5px, transparent 5px, transparent 18px)",
      }}
      className={`${shellClass} ring-[2.5px] ring-[#24112e] ring-inset`}
    >
      {/* Pure-SVG 1967 Fillmore Art-Nouveau-Meets-60s Sunburst & Swirling Curves */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Concentric Fillmore Sunburst Medallion (top-right) */}
        <circle cx="192" cy="54" r="56" fill="#945600" opacity="0.16" />
        <circle cx="192" cy="54" r="40" fill="#681a78" stroke="#24112e" strokeWidth="2.5" />
        <circle cx="192" cy="54" r="27" fill="#ffc845" stroke="#24112e" strokeWidth="2.2" />
        <circle cx="192" cy="54" r="14" fill="#0b686e" stroke="#24112e" strokeWidth="2" />
        <circle cx="192" cy="54" r="5" fill="#fffbf0" />

        {/* Swirling Organic Art-Nouveau Duotone Wave Ribbons (bottom) */}
        <path
          d="M-8 186 C38 152, 86 208, 134 176 C172 150, 206 168, 248 154 L248 216 L-8 216 Z"
          fill="#681a78"
          stroke="#24112e"
          strokeWidth="2.5"
        />
        <path
          d="M-8 198 C44 170, 92 216, 144 188 C182 168, 212 184, 248 172"
          stroke="#ffc845"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M-8 210 C48 186, 98 222, 152 198 C188 182, 218 194, 248 186"
          stroke="#5ae5eb"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Top Fillmore Concert Bill Bar */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#24112e] bg-[#fffbf0] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.08em]">
        <span className="text-[#24112e]">{catalogNo}</span>
        <span className="rounded-full bg-[#681a78] px-2 py-0.5 text-[8px] font-bold text-[#fffbf0]">
          FILLMORE · 67
        </span>
      </div>

      {/* Central Vintage Concert Ticket-Stub Plaque */}
      <div className="relative z-10 my-auto max-w-[85%] rounded-[14px] border-[2.5px] border-[#24112e] bg-[#fffbf0] p-3 shadow-[5px_5px_0_#0b686e]">
        <div className="flex items-center justify-between border-b border-dashed border-[#681a78] pb-1.5 font-mono text-[8px] font-bold tracking-[0.1em] uppercase">
          <span className="text-[#681a78]">ADMIT ONE · SF</span>
          <span className="text-[#0a5e63]">NO. 0674</span>
        </div>
        <div
          style={{ fontFamily: '"Fraunces", "Noto Serif SC", serif' }}
          className="mt-1.5 text-[20px] leading-[1.04] font-black tracking-[-0.02em] text-[#24112e] sm:text-[22px]"
        >
          Psychedelic
          <br />
          <span className="text-[#681a78]">60s Poster</span>
        </div>
        {/* Duotone Ink Swatch Ribbon */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-dashed border-[#24112e] pt-2">
          <div className="flex h-2.5 flex-1 overflow-hidden rounded-full border border-[#24112e]">
            <span className="flex-1 bg-[#681a78]" />
            <span className="flex-1 bg-[#945600]" />
            <span className="flex-1 bg-[#0b686e]" />
            <span className="flex-1 bg-[#ffc845]" />
          </div>
          <span className="font-mono text-[8px] font-bold text-[#854d00]">DUOTONE</span>
        </div>
      </div>

      {/* Bottom Ballroom Footer Strip */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#24112e] bg-[#fffbf0] px-2 py-1 font-mono text-[9px] font-bold tracking-[0.06em]">
        <span className="rounded-full bg-[#0b686e] px-2 py-0.5 text-[#fffbf0]">SUNBURST</span>
        <span className="rounded-full bg-[#140d1e] px-2 py-0.5 text-[#ffc845]">#681A78</span>
      </div>
    </div>
  );
}
