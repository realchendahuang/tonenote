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
        backgroundColor: "#ffffff",
        color: "#111111",
        fontFamily: '"JetBrains Mono", "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace',
        backgroundImage:
          "linear-gradient(to right, rgba(17,17,17,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.08) 1px, transparent 1px)",
        backgroundSize: "10px 18px",
      }}
      className={`${shellClass} ring-1 ring-[#111111]/25 ring-inset`}
    >
      {/* Top Spec Header Row */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#111111] pb-1.5 text-[9.5px] font-bold">
        <span className="tracking-[0.1em] text-[#111111]">{catalogNo}</span>
        <span className="bg-[#111111] px-1.5 py-0.5 text-[8px] tracking-[0.1em] text-[#ffffff]">
          1CH × 1LH
        </span>
      </div>

      {/* Center Unicode Box-Drawing Specification Grid */}
      <div className="relative z-10 my-auto space-y-2.5 py-1">
        {/* Spec Metadata Table */}
        <div className="border-2 border-[#111111] bg-[#ffffff]">
          <div className="grid grid-cols-12 border-b-2 border-[#111111] bg-[#f5f5f2] text-[8.5px] font-bold">
            <div className="col-span-8 border-r-2 border-[#111111] px-2 py-1">MONOGRID ALMANAC</div>
            <div className="col-span-4 px-2 py-1 text-right text-[#0044aa]">v1.04</div>
          </div>
          <div className="grid grid-cols-12 text-[8px]">
            <div className="col-span-6 border-r border-[#b8b8b0] px-2 py-1 text-[#575751]">
              GRID: 1ch/1.5rem
            </div>
            <div className="col-span-6 px-2 py-1 text-right font-semibold text-[#165c32]">
              RADIUS: 0px
            </div>
          </div>
        </div>

        {/* Literal Unicode Box-Drawing Diagram */}
        <div className="border-2 border-[#111111] bg-[#f5f5f2] px-2.5 py-2 text-[8.5px] leading-[1.35]">
          <div className="font-bold text-[#111111]">┌─ PLAIN-TEXT SPEC ───────┐</div>
          <div className="text-[#343430]">│ ├── 01: ZERO RADIUS │</div>
          <div className="text-[#343430]">│ ├── 02: ZERO SHADOWS │</div>
          <div className="text-[#0044aa]">│ └── 03: UNICODE RULES │</div>
          <div className="font-bold text-[#111111]">└─────────────────────────┘</div>
        </div>

        {/* ASCII Meter & Bracketed Action Buttons */}
        <div className="flex items-center justify-between gap-2 text-[8.5px]">
          <span className="font-bold text-[#111111]">[████████░░] 80%</span>
          <div className="flex items-center gap-1.5">
            <span className="border-2 border-[#111111] bg-[#111111] px-1.5 py-0.5 font-bold text-[#ffffff]">
              [ READ ]
            </span>
            <span className="border-2 border-[#111111] bg-[#ffffff] px-1.5 py-0.5 font-bold text-[#111111]">
              [ GRID ]
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Rule Footer */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#111111] pt-1.5 text-[8.5px] font-bold">
        <span className="text-[#111111]">#111111 / #FFFFFF</span>
        <span className="text-[#0044aa]">MIT · 0PX</span>
      </div>
    </div>
  );
}
