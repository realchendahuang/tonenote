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
        backgroundColor: "#f8fafc",
        color: "#0f172a",
      }}
      className={`${shellClass} ring-1 ring-[#e2e8f0] ring-inset`}
    >
      {/* Top Catalog & Aura Preset Tag */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#475569]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#a7f3d0] bg-[#ecfdf5] px-2 py-0.5 text-[9px] font-semibold text-[#046c4e]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#047857]" />
          <span>AURA · VUE 4</span>
        </span>
      </div>

      {/* Center Aura DataTable Inline Filters + SplitButton + TreeSelect Preview */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#046c4e] uppercase">
              AURAGRID · MIT
            </div>
            <div className="text-[19px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0f172a]">
              PrimeVue Aura
            </div>
          </div>
          <span className="rounded-[4px] border border-[#cbd5e1] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#334155]">
            pt.root
          </span>
        </div>

        {/* Mini Inline-Filter DataTable */}
        <div className="overflow-hidden rounded-[8px] border border-[#e2e8f0] bg-[#ffffff] shadow-[0_2px_6px_rgba(15,23,42,0.06)]">
          <div className="grid grid-cols-3 gap-1 border-b border-[#e2e8f0] bg-[#eef2f6] px-2 py-1 font-mono text-[7.5px] font-semibold text-[#475569]">
            <span>SKU</span>
            <span>TREE NODE</span>
            <span className="text-right">STATUS</span>
          </div>
          <div className="grid grid-cols-3 gap-1 border-b border-[#e2e8f0] bg-[#f8fafc] px-2 py-1 text-[7.5px]">
            <span className="rounded-[3px] border border-[#cbd5e1] bg-[#ffffff] px-1 py-0.5 font-mono text-[#475569]">
              AG-20…
            </span>
            <span className="rounded-[3px] border border-[#a7f3d0] bg-[#ecfdf5] px-1 py-0.5 font-semibold text-[#046c4e]">
              Core ▾
            </span>
            <span className="text-right font-mono text-[#475569]">All ▾</span>
          </div>
          <div className="space-y-1 px-2 py-1.5 text-[8px]">
            <div className="flex items-center justify-between">
              <span className="font-mono font-semibold text-[#0f172a]">AG-2041</span>
              <span className="rounded-[3px] bg-[#ecfdf5] px-1.5 py-0.5 font-mono text-[7px] font-semibold text-[#046c4e]">
                INSTOCK
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono font-semibold text-[#334155]">AG-2048</span>
              <span className="rounded-[3px] bg-[#eff8ff] px-1.5 py-0.5 font-mono text-[7px] font-semibold text-[#035b8c]">
                SYNCED
              </span>
            </div>
          </div>
        </div>

        {/* SplitButton + Contrast + Outlined Action Strip */}
        <div className="grid grid-cols-3 gap-1.5 text-[8px] font-semibold">
          <div className="flex overflow-hidden rounded-[6px] bg-[#047857] text-[#ffffff]">
            <span className="flex-1 py-1 text-center">Split</span>
            <span className="border-l border-[#065f46] px-1.5 py-1">▾</span>
          </div>
          <div className="rounded-[6px] bg-[#18181b] py-1 text-center text-[#ffffff]">Contrast</div>
          <div className="rounded-[6px] border border-[#cbd5e1] bg-[#ffffff] py-1 text-center text-[#0f172a]">
            TreeSelect
          </div>
        </div>
      </div>

      {/* Bottom Emerald Token Footer */}
      <div className="flex items-center justify-between border-t border-[#e2e8f0] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#475569]">
        <span>DATA · TREE · PT</span>
        <span className="font-bold text-[#047857]">#047857</span>
      </div>
    </div>
  );
}
