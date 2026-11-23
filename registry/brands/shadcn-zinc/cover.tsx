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
        backgroundColor: "#fafafa",
        color: "#09090b",
      }}
      className={`${shellClass} ring-1 ring-[#e4e4e7] ring-inset`}
    >
      {/* Top Catalog & Style Badge */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#52525b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#e4e4e7] bg-[#ffffff] px-2 py-0.5 text-[9px] font-semibold text-[#18181b] shadow-[0_1px_2px_rgba(9,9,11,0.05)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#18181b]" />
          <span>ZINC · NEW-YORK</span>
        </span>
      </div>

      {/* Center Command (⌘K) Dialog + Inverted CTA + DataTable Micro-Preview */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-medium tracking-[0.06em] text-[#52525b] uppercase">
              REGISTRYKIT UI
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.03em] text-[#09090b]">
              Composable Zinc
            </div>
          </div>
          <span className="rounded-[4px] border border-[#d4d4d8] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#18181b] shadow-[0_1px_0_#e4e4e7]">
            ⌘K
          </span>
        </div>

        {/* Mini Command Palette + DataTable Surface */}
        <div className="overflow-hidden rounded-[8px] border border-[#e4e4e7] bg-[#ffffff] shadow-[0_2px_6px_rgba(9,9,11,0.06)]">
          <div className="flex items-center justify-between border-b border-[#e4e4e7] px-2.5 py-1.5 text-[8.5px]">
            <span className="font-medium text-[#52525b]">Type a command or search...</span>
            <span className="rounded-[3px] bg-[#f4f4f5] px-1 py-0.5 font-mono text-[7.5px] font-semibold text-[#3f3f46]">
              ESC
            </span>
          </div>
          <div className="space-y-1 p-1.5 text-[8.5px]">
            <div className="flex items-center justify-between rounded-[5px] bg-[#f4f4f5] px-2 py-1 font-medium text-[#09090b]">
              <span>DataTable · Bulk Sheet</span>
              <span className="font-mono text-[7.5px] text-[#52525b]">↵</span>
            </div>
            <div className="flex items-center justify-between px-2 py-0.5 text-[#52525b]">
              <span>CommandDialog · 6px</span>
              <span className="rounded-[3px] border border-[#e4e4e7] px-1 font-mono text-[7px] text-[#3f3f46]">
                MIT
              </span>
            </div>
          </div>
        </div>

        {/* Inverted Pure-Ink Primary + Secondary + Outline + Destructive */}
        <div className="grid grid-cols-4 gap-1 text-[8px] font-semibold">
          <div className="rounded-[6px] bg-[#18181b] py-1 text-center text-[#fafafa] shadow-[0_1px_2px_rgba(9,9,11,0.12)]">
            Primary
          </div>
          <div className="rounded-[6px] bg-[#f4f4f5] py-1 text-center text-[#18181b]">
            Secondary
          </div>
          <div className="rounded-[6px] border border-[#d4d4d8] bg-[#ffffff] py-1 text-center text-[#18181b]">
            Outline
          </div>
          <div className="rounded-[6px] bg-[#dc2626] py-1 text-center text-[#ffffff]">Delete</div>
        </div>

        {/* 11-Step Tailwind Zinc Ramp */}
        <div className="grid grid-cols-11 gap-0.5 overflow-hidden rounded-[4px] p-0.5 ring-1 ring-[#e4e4e7]">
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
        <span>CMD · TABLE · SHEET</span>
        <span className="font-bold text-[#09090b]">#18181B</span>
      </div>
    </div>
  );
}
