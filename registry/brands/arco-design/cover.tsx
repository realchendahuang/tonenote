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
        backgroundColor: "#f7f8fa",
        color: "#1d2129",
      }}
      className={`${shellClass} ring-1 ring-[#1d2129]/10 ring-inset`}
    >
      {/* Top Catalog & Crisp 2px Arco Badge */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#556072]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#94bfff] bg-[#e8f3ff] px-2 py-0.5 text-[9px] font-bold text-[#124ce0]">
          <span className="h-1.5 w-1.5 rounded-[1px] bg-[#165dff]" />
          <span>ARCO · 2PX GRID</span>
        </span>
      </div>

      {/* Center Geometric Arco Blue & Pro Table Plate */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#556072] uppercase">
              PRISMCLOUD OPS
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.02em] text-[#1d2129]">
              Arco Precision
            </div>
          </div>
          <span className="rounded-[2px] bg-[#165dff] px-2.5 py-1 text-[10px] font-semibold text-[#ffffff]">
            + Publish
          </span>
        </div>

        {/* Crisp 4px White Surface Card with 2px Controls */}
        <div className="overflow-hidden rounded-[4px] border border-[#e5e6eb] bg-[#ffffff]">
          <div className="flex items-center justify-between border-b border-[#e5e6eb] bg-[#f7f8fa] px-2.5 py-1.5 font-mono text-[8.5px] font-semibold text-[#556072]">
            <span>PIPELINE / REGION</span>
            <span>DENSITY · SM</span>
          </div>
          <div className="divide-y divide-[#e5e6eb] text-[10px]">
            <div className="flex items-center justify-between bg-[#e8f3ff]/65 px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] bg-[#165dff] text-[8px] font-bold text-[#ffffff]">
                  ✓
                </span>
                <span className="truncate font-semibold text-[#1d2129]">AST-9042 · APAC</span>
              </div>
              <span className="shrink-0 rounded-[2px] bg-[#e8ffea] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#006e26]">
                Synced
              </span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-[2px] border border-[#c9cdd4] bg-[#ffffff]" />
                <span className="truncate font-medium text-[#4e5969]">CRE-4410 · Studio</span>
              </div>
              <span className="shrink-0 rounded-[2px] bg-[#e8f3ff] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#124ce0]">
                Review
              </span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-[2px] border border-[#c9cdd4] bg-[#ffffff]" />
                <span className="truncate font-medium text-[#4e5969]">CDN-2108 · Edge</span>
              </div>
              <span className="shrink-0 rounded-[2px] bg-[#fff7e8] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#994600]">
                Queue
              </span>
            </div>
          </div>
        </div>

        {/* Neutral Gray Ladder Swatch Strip */}
        <div className="grid grid-cols-5 gap-1 font-mono text-[7.5px]">
          <div className="rounded-[2px] border border-[#e5e6eb] bg-[#f7f8fa] py-1 text-center text-[#4e5969]">
            F1
          </div>
          <div className="rounded-[2px] bg-[#f2f3f5] py-1 text-center text-[#4e5969]">F2</div>
          <div className="rounded-[2px] bg-[#e5e6eb] py-1 text-center text-[#1d2129]">F3</div>
          <div className="rounded-[2px] bg-[#165dff] py-1 text-center font-bold text-[#ffffff]">
            BLUE
          </div>
          <div className="rounded-[2px] bg-[#17171a] py-1 text-center font-bold text-[#f2f3f5]">
            DARK
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#e5e6eb] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#556072]">
        <span>2PX–4PX · GRAY LADDER</span>
        <span className="font-bold text-[#165dff]">#165DFF</span>
      </div>
    </div>
  );
}
