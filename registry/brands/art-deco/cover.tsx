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
        background: "linear-gradient(170deg, #09221d 0%, #0d1616 58%, #0d0f12 100%)",
        color: "#f4eedd",
      }}
      className={`${shellClass} ring-1 ring-[#d4af37]/38 ring-inset`}
    >
      {/* Subtle geometric sunburst radial backdrop */}
      <svg
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        aria-hidden="true"
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i * 15 * Math.PI) / 180;
          const x2 = 120 + Math.cos(angle) * 140;
          const y2 = 120 - Math.sin(angle) * 140;
          return (
            <line key={i} x1="120" y1="120" x2={x2} y2={y2} stroke="#d4af37" strokeWidth="0.8" />
          );
        })}
        <circle cx="120" cy="120" r="68" fill="none" stroke="#d4af37" strokeWidth="0.7" />
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-[#d4af37]">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.16em]">◆ 1925</span>
      </div>

      <div className="relative z-10 my-auto py-1">
        {/* Double-line stepped ornamental frame */}
        <div className="border border-[#d4af37]/65 p-1">
          <div className="border border-[#d4af37]/35 bg-[#09221d]/75 px-3 py-5 text-center">
            <div
              style={{
                fontFamily: '"Newsreader", Georgia, serif',
                background: "linear-gradient(180deg, #f7e4a8 0%, #d4af37 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
              className="text-[24px] leading-[1.12] font-semibold tracking-[0.18em] uppercase sm:text-[26px]"
            >
              GRAND
              <br />
              SALON
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 text-[9px] text-[#d4af37]">
              <span className="h-px w-8 bg-[#d4af37]/60" />
              <span>◆</span>
              <span className="h-px w-8 bg-[#d4af37]/60" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#d4af37]/30 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#d4af37]">
        <span>SUNBURST · GOLD</span>
        <span>#D4AF37</span>
      </div>
    </div>
  );
}
