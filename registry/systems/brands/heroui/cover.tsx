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
        backgroundColor: "#000000",
        color: "#fafafa",
        backgroundImage:
          "radial-gradient(circle at 82% 16%, rgba(0, 111, 238, 0.28), transparent 46%), radial-gradient(circle at 18% 84%, rgba(147, 83, 211, 0.24), transparent 48%)",
      }}
      className={`${shellClass} ring-1 ring-[#ffffff]/12 ring-inset`}
    >
      {/* Top Catalog & Translucent Frosted Status Chip */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#a1a1aa]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffffff]/15 bg-[#27272a]/75 px-2.5 py-0.5 text-[9px] font-semibold text-[#80b8ff] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#45d483]" />
          <span>HEROUI · FLUID</span>
        </span>
      </div>

      {/* Center Luminous Zinc Plate, Springy Pill Tabs & Glowing Cobalt CTA */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#a1a1aa] uppercase">
              LUMINAEDGE · REACT ARIA
            </div>
            <div className="text-[21px] leading-[1.08] font-bold tracking-[-0.03em] text-[#fafafa]">
              Luminous Fluid
            </div>
          </div>
          <span className="rounded-[12px] bg-[#006fee] px-2.5 py-1 text-[9.5px] font-semibold text-[#ffffff] shadow-[0_8px_20px_-4px_rgba(0,111,238,0.68)]">
            Deploy ↗
          </span>
        </div>

        {/* Stepped Zinc Content-1 Card with Springy Pill Tabs & Blur Chips */}
        <div className="space-y-2 rounded-[14px] border border-[#27272a] bg-[#18181b]/95 p-2.5 shadow-[0_10px_28px_-12px_rgba(0,0,0,0.8)]">
          {/* Springy Pill Tab Rail */}
          <div className="grid grid-cols-3 gap-1 rounded-full bg-[#27272a] p-0.5 text-[8.5px] font-semibold">
            <span className="rounded-full bg-[#3f3f46] py-1 text-center text-[#fafafa] shadow-sm">
              Edge
            </span>
            <span className="py-1 text-center text-[#a1a1aa]">Gateway</span>
            <span className="py-1 text-center text-[#a1a1aa]">Traces</span>
          </div>

          {/* Translucent Semantic Glow Chips */}
          <div className="flex flex-wrap items-center gap-1.5 text-[8.5px] font-semibold">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#1d4b8c] bg-[#0e223d] px-2 py-0.5 text-[#80b8ff]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#5ea2ff]" />
              hkg1 · 14ms
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#5a2b8c] bg-[#241338] px-2 py-0.5 text-[#c996f9]">
              Orchid AI
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#176139] bg-[#0c291a] px-2 py-0.5 text-[#45d483]">
              99.99%
            </span>
          </div>

          {/* Luminous Zinc Ladder Metric Strip */}
          <div className="flex items-center justify-between rounded-[10px] border border-[#3f3f46]/70 bg-[#27272a]/80 px-2.5 py-1.5 font-mono text-[8.5px]">
            <span className="text-[#d4d4d8]">dep_9f2a · prod</span>
            <span className="font-semibold text-[#5ea2ff]">24.8k req/s</span>
          </div>
        </div>

        {/* Zinc Content-1..4 + Semantic Swatch Dots */}
        <div className="grid grid-cols-5 gap-1 font-mono text-[7.5px]">
          <div className="rounded-[8px] border border-[#27272a] bg-[#18181b] py-1 text-center text-[#d4d4d8]">
            Z1
          </div>
          <div className="rounded-[8px] bg-[#27272a] py-1 text-center text-[#d4d4d8]">Z2</div>
          <div className="rounded-[8px] bg-[#006fee] py-1 text-center font-bold text-[#ffffff]">
            BLUE
          </div>
          <div className="rounded-[8px] bg-[#ae7ede] py-1 text-center font-bold text-[#190829]">
            ORCH
          </div>
          <div className="rounded-[8px] bg-[#17c964] py-1 text-center font-bold text-[#042211]">
            LIVE
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#27272a] pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-[#a1a1aa]">
        <span>ZINC · BLUR CHIPS · PILLS</span>
        <span className="font-bold text-[#5ea2ff]">#006FEE</span>
      </div>
    </div>
  );
}
