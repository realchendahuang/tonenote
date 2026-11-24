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
        backgroundColor: "#fcfaf2",
        backgroundImage: "radial-gradient(#d2cbb5 1px, transparent 1px)",
        backgroundSize: "14px 14px",
        color: "#1f1e1b",
      }}
      className={`${shellClass} ring-1 ring-[#1f1e1b]/16 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#6e6a5f]">{catalogNo}</span>
        <span className="-rotate-2 border border-[#1f1e1b] bg-[#fff07c] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#1f1e1b]">
          SKETCH
        </span>
      </div>

      <div className="relative my-auto py-2">
        {/* Masking tape strip */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-0.5 left-1/2 z-20 h-3.5 w-14 -translate-x-1/2 -rotate-2 border border-[#1f1e1b]/15 bg-[#efe4c6]/90"
        />

        {/* Wobbly hand-drawn notebook card */}
        <div
          style={{
            borderRadius: "255px 16px 225px 16px / 16px 225px 16px 255px",
            boxShadow: "3px 3px 0 rgba(31,30,27,0.14)",
          }}
          className="relative border-2 border-[#1f1e1b] bg-white/95 px-4 py-4"
        >
          <div className="text-[26px] leading-[1.06] font-bold tracking-[-0.02em] text-[#1f1e1b] sm:text-[28px]">
            Rough
            <br />
            <span className="inline-block -rotate-1 bg-[#fff07c] px-1.5">ideas!</span>
          </div>

          <div className="mt-2.5 flex items-center justify-between">
            <svg viewBox="0 0 88 18" className="h-4 w-20" fill="none" aria-hidden="true">
              <path
                d="M2 12 C 18 4, 34 16, 52 8 C 64 3, 74 9, 84 6"
                stroke="#1f1e1b"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M78 2 L85 6 L79 12"
                stroke="#1f1e1b"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-3 w-3 rounded-full border border-[#1f1e1b] bg-[#b7f4d8]" />
              <span className="h-3 w-3 rounded-full border border-[#1f1e1b] bg-[#ffc2d1]" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-dashed border-[#1f1e1b]/30 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6e6a5f]">
        <span>INK · NOTEBOOK</span>
        <span>#FCFAF2</span>
      </div>
    </div>
  );
}
