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
        backgroundColor: "#f5f6f7",
        color: "#1d2d3e",
        fontFamily: '"Inter", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#1d2d3e]/12 ring-inset`}
    >
      {/* Horizon Shell Bar Header */}
      <div className="flex items-center justify-between rounded-[10px] border border-[#e5eaef] bg-[#ffffff] px-3 py-2 shadow-[0_1px_4px_rgba(29,45,62,0.08)]">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#0064d9] font-mono text-[9px] font-bold text-[#ffffff]">
            H
          </span>
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#4a5f74]">
            {catalogNo}
          </span>
        </div>
        <span className="rounded-full bg-[#e8f3ff] px-2 py-0.5 font-mono text-[8.5px] font-bold text-[#0054b8]">
          HORIZON
        </span>
      </div>

      {/* Centerpiece: Generous 12px Semantic KPI Tile + Mini Analytical Strip */}
      <div className="my-auto space-y-2.5 py-2">
        {/* Top Row: Two 12px Horizon KPI Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-[12px] border border-[#e5eaef] bg-[#ffffff] p-3 shadow-[0_4px_12px_rgba(29,45,62,0.07)]">
            <div className="text-[8.5px] font-semibold tracking-[0.04em] text-[#4a5f74] uppercase">
              OTIF Delivery
            </div>
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              className="mt-1 font-mono text-[20px] leading-none font-extrabold tracking-[-0.02em] text-[#1e5f32] tabular-nums"
            >
              96.4%
            </div>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#e9f6ec] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#1e5f32]">
              ▲ +2.1%
            </div>
          </div>

          <div className="rounded-[12px] border border-[#e5eaef] bg-[#ffffff] p-3 shadow-[0_4px_12px_rgba(29,45,62,0.07)]">
            <div className="text-[8.5px] font-semibold tracking-[0.04em] text-[#4a5f74] uppercase">
              Open POs
            </div>
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              className="mt-1 font-mono text-[20px] leading-none font-extrabold tracking-[-0.02em] text-[#1d2d3e] tabular-nums"
            >
              €1.84M
            </div>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#fff3e4] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#8d3c00]">
              3 Pending
            </div>
          </div>
        </div>

        {/* Bottom 12px Analytical Table Preview Card */}
        <div className="rounded-[12px] border border-[#d5dce3] bg-[#ffffff] p-3 shadow-[0_4px_12px_rgba(29,45,62,0.07)]">
          <div className="flex items-center justify-between border-b border-[#e5eaef] pb-1.5">
            <span className="text-[9.5px] font-bold text-[#1d2d3e]">DE-MUC-04 · Supply Ledger</span>
            <span className="rounded-[6px] bg-[#0064d9] px-2 py-0.5 font-mono text-[8px] font-bold text-[#ffffff]">
              Release
            </span>
          </div>
          <div className="mt-2 space-y-1.5 font-mono text-[8.5px]">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#1d2d3e]">PO-88410</span>
              <span className="rounded-full bg-[#e9f6ec] px-1.5 py-0.5 font-bold text-[#1e5f32]">
                Approved
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#1d2d3e]">PO-88419</span>
              <span className="rounded-full bg-[#ffeaea] px-1.5 py-0.5 font-bold text-[#aa0808]">
                Blocked
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Horizon Spec */}
      <div className="flex items-center justify-between border-t border-[#d5dce3] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#4a5f74]">
        <span>FIORI · 12PX</span>
        <span className="text-[#0064d9]">#0064D9</span>
      </div>
    </div>
  );
}
