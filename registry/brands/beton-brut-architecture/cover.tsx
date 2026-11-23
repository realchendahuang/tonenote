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
        backgroundColor: "#d7d4cc",
        color: "#1a1b19",
        backgroundImage:
          "radial-gradient(circle at 22px 18px, rgba(26,27,25,0.2) 1.8px, transparent 2.2px), repeating-linear-gradient(to bottom, transparent 0px, transparent 30px, rgba(26,27,25,0.07) 30px, rgba(26,27,25,0.07) 32px)",
        backgroundSize: "76px 64px, 100% 32px",
      }}
      className={`${shellClass} ring-1 ring-[#575852] ring-inset`}
    >
      {/* Dramatic Diagonal Architectural Sunlight Shaft + Deep Shadow Coffer SVG */}
      <svg
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Recessed monolith shadow wall on right */}
        <rect x="136" y="0" width="104" height="240" fill="#262926" opacity="0.92" />
        {/* Deep cantilevered lintel overhang */}
        <rect x="0" y="0" width="240" height="36" fill="#1a1b19" opacity="0.14" />
        {/* Diagonal sunlit architectural beam slicing the shadow wall */}
        <polygon points="82,0 138,0 240,148 240,214 146,240" fill="#f7f3e6" opacity="0.28" />
        <polygon points="104,0 132,0 218,136 184,158" fill="#e5b766" opacity="0.34" />
        {/* Tadao Ando light slit cross inside basalt monolith */}
        <rect x="180" y="54" width="6" height="62" fill="#f0eee9" opacity="0.95" />
        <rect x="160" y="76" width="46" height="6" fill="#f0eee9" opacity="0.95" />
        {/* Tie-rod grid dots on dark monolith */}
        <circle cx="154" cy="148" r="2" fill="#eae8e2" opacity="0.28" />
        <circle cx="216" cy="148" r="2" fill="#eae8e2" opacity="0.28" />
        <circle cx="154" cy="196" r="2" fill="#eae8e2" opacity="0.28" />
        <circle cx="216" cy="196" r="2" fill="#eae8e2" opacity="0.28" />
      </svg>

      {/* Top metric elevation header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#575852] pb-2 font-mono text-[10px] font-semibold tracking-[0.14em]">
        <span className="text-[#1a1b19]">{catalogNo}</span>
        <span className="bg-[#1a1b19] px-1.5 py-0.5 text-[9px] text-[#eae8e2]">EL. +12.40M</span>
      </div>

      {/* Monolithic architectural plaque */}
      <div className="relative z-10 my-auto max-w-[82%] border border-[#575852] border-t-[4px] border-t-[#1a1b19] bg-[#f0eee9]/95 p-3.5 shadow-[0_12px_24px_-12px_rgba(26,27,25,0.45)]">
        <div className="font-mono text-[8.5px] font-semibold tracking-[0.18em] text-[#6b470c] uppercase">
          BOARD-FORMED · 1954
        </div>
        <div
          style={{ fontFamily: '"Antonio", "IBM Plex Sans", sans-serif' }}
          className="mt-1 text-[28px] leading-[0.94] font-bold tracking-[0.03em] text-[#1a1b19] uppercase sm:text-[31px]"
        >
          BÉTON
          <br />
          <span className="text-[#7a2e1d]">BRUT</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-[#a9a499] pt-1.5 font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#51534d]">
          <span>MONOLITH · LIGHT</span>
          <span>2260MM</span>
        </div>
      </div>

      {/* Bottom architectural datum strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#575852] pt-2 font-mono text-[10px] font-semibold tracking-[0.12em]">
        <span className="bg-[#e5e3dd]/90 px-1.5 py-0.5 text-[#1a1b19]">RAW CONCRETE</span>
        <span className="bg-[#141514] px-1.5 py-0.5 text-[#e5b766]">#E5E3DD</span>
      </div>
    </div>
  );
}
