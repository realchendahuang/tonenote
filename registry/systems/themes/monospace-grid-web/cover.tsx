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
          "linear-gradient(to right, rgba(0,68,170,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,68,170,0.12) 1px, transparent 1px), linear-gradient(to right, rgba(17,17,17,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.07) 1px, transparent 1px)",
        backgroundSize: "50px 54px, 50px 54px, 10px 18px, 10px 18px",
      }}
      className={`${shellClass} ring-2 ring-[#111111] ring-inset`}
    >
      {/* Top 1ch Drafting Ruler & Catalog Bar */}
      <div className="relative z-10 space-y-1">
        <div className="flex items-center justify-between border-b-2 border-[#111111] pb-1 text-[9px] font-bold">
          <span className="tracking-[0.1em] text-[#111111]">{catalogNo}</span>
          <span className="bg-[#111111] px-1.5 py-0.5 text-[7.5px] tracking-[0.12em] text-[#ffffff]">
            1CH × 1LH
          </span>
        </div>
        <div className="overflow-hidden whitespace-nowrap text-[7.5px] tracking-[0.06em] text-[#575751]">
          0····5····10···15···20···25···30···35···40
        </div>
      </div>

      {/* Center Authentic Monospace Web Spec Table + Unicode Schematic */}
      <div className="relative z-10 my-auto space-y-2 py-0.5">
        {/* Double-Ruled Specification Metadata Header */}
        <div style={{ border: "3px double #111111" }} className="bg-[#ffffff]">
          <div className="grid grid-cols-12 border-b-2 border-[#111111] bg-[#f5f5f2] text-[8px] font-bold">
            <div className="col-span-8 border-r-2 border-[#111111] px-2 py-1 text-[#111111]">
              [MG] MONOGRID ALMANAC
            </div>
            <div className="col-span-4 px-2 py-1 text-right text-[#0044aa]">v1.04</div>
          </div>
          <div className="grid grid-cols-12 text-[7.5px]">
            <div className="col-span-6 border-r border-[#b8b8b0] px-2 py-0.5 text-[#343430]">
              CELL: 1ch/1.5rem
            </div>
            <div className="col-span-6 px-2 py-0.5 text-right font-bold text-[#165c32]">
              RADIUS: 0px
            </div>
          </div>
        </div>

        {/* Literal Unicode Box-Drawing & Directory Tree */}
        <div className="border-2 border-[#111111] bg-[#f5f5f2] px-2.5 py-1.5 text-[8px] leading-[1.35]">
          <div className="font-bold text-[#111111]">┌─ MONOSPACE SPEC ────────┐</div>
          <div className="text-[#343430]">│ ├── 00-grid.txt [OK] │</div>
          <div className="text-[#343430]">│ ├── 01-rules.txt [2px] │</div>
          <div className="font-semibold text-[#0044aa]">│ └── 02-ascii.txt [1ch] │</div>
          <div className="font-bold text-[#111111]">└─────────────────────────┘</div>
        </div>

        {/* ASCII Sparkline + Meter + Bracketed Controls */}
        <div className="flex items-center justify-between gap-1.5 text-[8px]">
          <div className="space-y-0.5">
            <div className="font-bold text-[#111111]">[████████░░] 80%</div>
            <div className="text-[7.5px] text-[#0044aa]">▁▂▄▆█▇▅▆ 72ch</div>
          </div>
          <div className="flex items-center gap-1">
            <span className="border-2 border-[#111111] bg-[#111111] px-1.5 py-0.5 font-bold text-[#ffffff]">
              [ READ ]
            </span>
            <span className="border-2 border-[#111111] bg-[#ffffff] px-1.5 py-0.5 font-bold text-[#111111]">
              [ GRID ]
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Engineering Rule Footer */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#111111] pt-1.5 text-[8px] font-bold">
        <span className="text-[#111111]">#111111 / #FFFFFF</span>
        <span className="text-[#0044aa]">0PX · PLAIN HTML</span>
      </div>
    </div>
  );
}
