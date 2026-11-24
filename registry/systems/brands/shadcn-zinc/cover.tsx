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
        color: "#09090b",
      }}
      className={`${shellClass} ring-1 ring-[#e4e4e7] ring-inset`}
    >
      {/* Top Catalog & New-York Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#52525b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#e4e4e7] bg-[#fafafa] px-2 py-0.5 text-[9px] font-semibold text-[#18181b]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#18181b]" />
          <span>ZINC · NEW-YORK</span>
        </span>
      </div>

      {/* Authentic ui.shadcn.com Monochrome Blocks Collage */}
      <div className="my-auto space-y-2 py-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-[20px] leading-[1.08] font-bold tracking-[-0.035em] text-[#09090b]">
            shadcn/ui
          </div>
          <div className="flex items-center gap-1 font-mono text-[7.5px] font-medium text-[#52525b]">
            <span className="rounded-[4px] bg-[#f4f4f5] px-1.5 py-0.5 font-semibold text-[#09090b]">
              Cards
            </span>
            <span className="px-1 py-0.5">Mail</span>
            <span className="px-1 py-0.5">Tasks</span>
          </div>
        </div>

        {/* Crisp 1px Hairline Block Frame */}
        <div className="grid grid-cols-12 gap-1.5 rounded-[8px] border border-[#e4e4e7] bg-[#fafafa] p-1.5">
          {/* Mini Revenue Sparkline Card */}
          <div className="col-span-7 space-y-1.5 rounded-[6px] border border-[#e4e4e7] bg-[#ffffff] p-2 shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
            <div className="flex items-center justify-between text-[7.5px] text-[#52525b]">
              <span>Total Revenue</span>
              <span className="font-mono font-semibold text-[#09090b]">+20.1%</span>
            </div>
            <div className="font-mono text-[12px] font-bold tracking-tight text-[#09090b]">
              $45,231.89
            </div>
            <div className="flex h-6 items-end gap-1 pt-0.5">
              <span className="h-[45%] flex-1 rounded-[2px] bg-[#e4e4e7]" />
              <span className="h-[70%] flex-1 rounded-[2px] bg-[#d4d4d8]" />
              <span className="h-[55%] flex-1 rounded-[2px] bg-[#e4e4e7]" />
              <span className="h-[92%] flex-1 rounded-[2px] bg-[#18181b]" />
              <span className="h-[78%] flex-1 rounded-[2px] bg-[#3f3f46]" />
              <span className="h-[100%] flex-1 rounded-[2px] bg-[#18181b]" />
            </div>
          </div>

          {/* Mini Account / Auth Block */}
          <div className="col-span-5 flex flex-col justify-between rounded-[6px] border border-[#e4e4e7] bg-[#ffffff] p-2 shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
            <div className="space-y-1">
              <div className="text-[7.5px] font-semibold text-[#09090b]">Sign In</div>
              <div className="rounded-[4px] border border-[#e4e4e7] bg-[#fafafa] px-1.5 py-0.5 font-mono text-[6.5px] text-[#52525b]">
                m@example.com
              </div>
            </div>
            <div className="mt-1.5 rounded-[5px] bg-[#18181b] py-1 text-center text-[7.5px] font-semibold text-[#fafafa]">
              Continue
            </div>
          </div>
        </div>

        {/* 11-Step Pure Monochrome Zinc Ramp */}
        <div className="grid grid-cols-11 gap-0.5 overflow-hidden rounded-[4px] bg-[#fafafa] p-0.5 ring-1 ring-[#e4e4e7]">
          <span className="h-2 rounded-[1px] bg-[#fafafa]" />
          <span className="h-2 rounded-[1px] bg-[#f4f4f5]" />
          <span className="h-2 rounded-[1px] bg-[#e4e4e7]" />
          <span className="h-2 rounded-[1px] bg-[#d4d4d8]" />
          <span className="h-2 rounded-[1px] bg-[#a1a1aa]" />
          <span className="h-2 rounded-[1px] bg-[#71717a]" />
          <span className="h-2 rounded-[1px] bg-[#52525b]" />
          <span className="h-2 rounded-[1px] bg-[#3f3f46]" />
          <span className="h-2 rounded-[1px] bg-[#27272a]" />
          <span className="h-2 rounded-[1px] bg-[#18181b]" />
          <span className="h-2 rounded-[1px] bg-[#09090b]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#e4e4e7] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#52525b]">
        <span>OPEN CODE · GEIST</span>
        <span className="font-bold text-[#09090b]">#18181B</span>
      </div>
    </div>
  );
}
