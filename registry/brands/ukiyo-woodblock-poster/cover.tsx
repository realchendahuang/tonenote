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
        backgroundColor: "#f4ebd7",
        color: "#1b1d24",
        backgroundImage:
          "linear-gradient(180deg, rgba(27,63,110,0.28) 0%, rgba(27,63,110,0.06) 34%, rgba(244,235,215,0) 64%, rgba(176,49,24,0.18) 100%)",
      }}
      className={`${shellClass} ring-2 ring-[#1b1d24] ring-inset`}
    >
      {/* Pure-SVG Edo Nishiki-e Bokashi Horizon, Arched Timber Bridge & Persimmon Sun */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="uky-cov-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b3f6e" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#1b3f6e" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f4ebd7" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="uky-cov-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b3f6e" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#132f54" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Top Bokashi Prussian Berlin Blue Sky Band */}
        <rect x="0" y="0" width="240" height="86" fill="url(#uky-cov-sky)" />

        {/* Persimmon Vermilion Sun Disc */}
        <circle cx="62" cy="68" r="24" fill="#b03118" />

        {/* Distant Indigo Mountain Ridge */}
        <path d="M0 176 L58 144 L118 166 L176 138 L240 162 L240 240 L0 240 Z" fill="#205a40" />

        {/* Sumida River Prussian Blue Water Band */}
        <path d="M0 184 Q60 174 120 184 T240 182 L240 240 L0 240 Z" fill="url(#uky-cov-sea)" />
        {/* Carved Woodblock Bridge Silhouette */}
        <path d="M0 198 Q120 162 240 198" stroke="#1b1d24" strokeWidth="4.5" fill="none" />
        <path d="M0 192 Q120 156 240 192" stroke="#b03118" strokeWidth="2.5" fill="none" />
        {/* Vertical Red Cartouche Seal (top-right decorative) */}
        <rect
          x="196"
          y="28"
          width="24"
          height="68"
          fill="#b03118"
          stroke="#1b1d24"
          strokeWidth="2"
        />
        <rect
          x="200"
          y="32"
          width="16"
          height="60"
          fill="none"
          stroke="#faf4e6"
          strokeWidth="1.2"
        />
        <line x1="208" y1="40" x2="208" y2="52" stroke="#faf4e6" strokeWidth="2" />
        <line x1="204" y1="46" x2="212" y2="46" stroke="#faf4e6" strokeWidth="1.8" />
        <line x1="204" y1="62" x2="212" y2="62" stroke="#faf4e6" strokeWidth="2" />
        <line x1="208" y1="58" x2="208" y2="82" stroke="#faf4e6" strokeWidth="1.8" />
      </svg>

      {/* Top Hanmoto Registry Bar */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#1b1d24] bg-[#faf4e6] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.1em]">
        <span className="text-[#1b1d24]">{catalogNo}</span>
        <span className="bg-[#1b3f6e] px-1.5 py-0.5 text-[8.5px] font-bold text-[#faf4e6]">
          NISHIKI-E · 1856
        </span>
      </div>

      {/* Central Mounted Mulberry Washi Title Sheet */}
      <div className="relative z-10 my-auto max-w-[78%] rounded-[2px] border-2 border-[#1b1d24] bg-[#faf4e6] p-3 shadow-[4px_4px_0_#b03118]">
        <div className="flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.1em] uppercase">
          <span className="text-[#1b3f6e]">ASAKUSA · EDO</span>
          <span className="text-[#a12b14]">12-BLOCK</span>
        </div>
        <div
          style={{ fontFamily: '"Shippori Mincho", "Noto Serif SC", serif' }}
          className="mt-1 text-[20px] leading-[1.06] font-extrabold text-[#1b1d24] sm:text-[22px]"
        >
          Ukiyo
          <br />
          <span className="text-[#1b3f6e]">Woodblock</span>
        </div>
        {/* 4-Block Pigment Swatch Strip */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t-2 border-[#1b1d24] pt-2">
          <div className="flex h-2.5 flex-1 overflow-hidden border border-[#1b1d24]">
            <span className="flex-1 bg-[#1b3f6e]" />
            <span className="flex-1 bg-[#b03118]" />
            <span className="flex-1 bg-[#205a40]" />
            <span className="flex-1 bg-[#7d5308]" />
          </div>
          <span className="font-mono text-[8px] font-bold text-[#1b1d24]">BOKASHI</span>
        </div>
      </div>

      {/* Bottom Publisher Seal Strip */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#1b1d24] bg-[#faf4e6] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.08em]">
        <span className="bg-[#b03118] px-1.5 py-0.5 text-[#faf4e6]">WASHI OBAN</span>
        <span className="bg-[#181a20] px-1.5 py-0.5 text-[#f4ebd7]">#1B3F6E</span>
      </div>
    </div>
  );
}
