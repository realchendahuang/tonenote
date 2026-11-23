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
        backgroundColor: "#f6efe2",
        color: "#2b1d14",
        backgroundImage:
          "linear-gradient(45deg, rgba(60,38,25,0.06) 1px, transparent 1px), linear-gradient(-45deg, rgba(60,38,25,0.06) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
      className={`${shellClass} ring-2 ring-[#3c2619] ring-inset`}
    >
      {/* Background Midcentury Boomerang & 8-Point Atomic Starburst SVG */}
      <svg
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Turquoise organic boomerang sweep */}
        <path
          d="M24,186 C42,118 110,96 210,126 C152,134 102,158 76,204 Z"
          fill="#16838c"
          opacity="0.92"
        />
        {/* Avocado olive floating trapezoid */}
        <polygon points="154,36 226,48 214,96 142,84" fill="#5c7328" />
        {/* 8-point Mustard Atomic Starburst top-right */}
        <g transform="translate(184, 66)">
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#e3a829" strokeWidth="2.5" />
          <line x1="0" y1="-22" x2="0" y2="22" stroke="#e3a829" strokeWidth="2.5" />
          <line x1="-15" y1="-15" x2="15" y2="15" stroke="#e3a829" strokeWidth="2" />
          <line x1="15" y1="-15" x2="-15" y2="15" stroke="#e3a829" strokeWidth="2" />
          <circle cx="0" cy="0" r="6" fill="#fcf8f0" stroke="#3c2619" strokeWidth="2" />
          <circle cx="22" cy="0" r="2.5" fill="#d4521e" />
          <circle cx="-22" cy="0" r="2.5" fill="#d4521e" />
          <circle cx="0" cy="22" r="2.5" fill="#d4521e" />
          <circle cx="0" cy="-22" r="2.5" fill="#d4521e" />
        </g>
        {/* Burnt tangerine cutout dot */}
        <circle cx="48" cy="76" r="14" fill="#d4521e" />
      </svg>

      {/* Top palm springs catalog strip */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#3c2619] pb-2 font-mono text-[10px] font-bold tracking-[0.14em]">
        <span>{catalogNo}</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#d4521e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#5c7328]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#16838c]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e3a829]" />
        </div>
      </div>

      {/* Saul Bass Cut-Paper Title Card Core */}
      <div className="relative z-10 my-auto rounded-[8px] border-2 border-[#3c2619] bg-[#fcf8f0] p-3.5 shadow-[4px_4px_0_#3c2619]">
        <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-[#3c2619] px-2.5 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#f6efe2] uppercase">
          <span>PALM SPRINGS · 1959</span>
        </div>
        <div
          style={{ fontFamily: '"Bricolage Grotesque", "Syne", sans-serif' }}
          className="mt-1 text-[25px] leading-[0.96] font-extrabold tracking-[-0.03em] text-[#2b1d14] sm:text-[28px]"
        >
          MIDCENTURY
          <br />
          <span className="text-[#b84214]">ATOMIC</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-[#cbb99e] pt-1.5 font-mono text-[8.5px] font-bold tracking-[0.1em] text-[#4a372a]">
          <span>STARBURST · TEAK</span>
          <span className="text-[#0d5e66]">LP-59</span>
        </div>
      </div>

      {/* Bottom walnut bar */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#3c2619] pt-2 font-mono text-[10px] font-bold tracking-[0.12em]">
        <span>BOOMERANG · 50S</span>
        <span className="text-[#9e360e]">#D4521E</span>
      </div>
    </div>
  );
}
