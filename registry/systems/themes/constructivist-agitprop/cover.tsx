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
        backgroundColor: "#efe6d5",
        color: "#141312",
        backgroundImage: "radial-gradient(rgba(20,19,18,0.09) 1.1px, transparent 1.1px)",
        backgroundSize: "9px 9px",
      }}
      className={`${shellClass} ring-[3px] ring-[#141312] ring-inset`}
    >
      {/* Background diagonal red wedge SVG */}
      <svg
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <polygon points="15,215 162,48 212,118" fill="#c92a1d" />
        <polygon points="162,48 240,18 240,68" fill="#141312" />
        <circle cx="176" cy="148" r="34" fill="#141312" />
        <circle cx="176" cy="148" r="14" fill="#efe6d5" />
        <line x1="18" y1="62" x2="132" y2="176" stroke="#141312" strokeWidth="5" />
      </svg>

      {/* Top catalog strip */}
      <div className="relative z-10 flex items-center justify-between border-b-[3px] border-[#141312] bg-[#efe6d5]/90 pb-2 font-mono text-[10px] font-bold tracking-[0.14em]">
        <span>{catalogNo}</span>
        <span className="bg-[#c92a1d] px-1.5 py-0.5 text-[9px] font-bold text-[#faf6ee]">
          1919 · 2-INK
        </span>
      </div>

      {/* Rotated Agitprop Poster Headline Core */}
      <div className="relative z-10 my-auto -rotate-3 border-[3px] border-[#141312] bg-[#f7f1e5] p-3 shadow-[5px_5px_0_#141312]">
        <div className="mb-1 inline-block bg-[#141312] px-2 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.16em] text-[#e0a526] uppercase">
          RED WEDGE · AXIS -30°
        </div>
        <div
          style={{ fontFamily: '"Anton", "Barlow Condensed", sans-serif' }}
          className="text-[28px] leading-[0.92] tracking-[0.02em] text-[#141312] uppercase sm:text-[31px]"
        >
          CONSTRUCT
          <br />
          <span className="text-[#c92a1d]">AGITPROP</span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t-2 border-[#141312] pt-1.5 font-mono text-[8.5px] font-bold tracking-[0.12em] text-[#2f2c28]">
          <span>DUOTONE PRESS</span>
          <span className="bg-[#e0a526] px-1 text-[#141312]">NO. 24</span>
        </div>
      </div>

      {/* Bottom broadsheet strip */}
      <div className="relative z-10 flex items-center justify-between border-t-[3px] border-[#141312] bg-[#141312] px-2.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#efe6d5]">
        <span>DIAGONAL · KRAFT</span>
        <span className="text-[#ff7e73]">#C92A1D</span>
      </div>
    </div>
  );
}
