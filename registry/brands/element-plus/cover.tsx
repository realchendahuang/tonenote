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
        backgroundColor: "#f5f7fa",
        color: "#303133",
      }}
      className={`${shellClass} ring-1 ring-[#dcdfe6] ring-inset`}
    >
      {/* Top Catalog & Classic Element Blue Tag */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#595d64]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#b3d8ff] bg-[#ecf5ff] px-2 py-0.5 text-[9px] font-semibold text-[#1868c7]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#409eff]" />
          <span>4PX · CRUD ERP</span>
        </span>
      </div>

      {/* Center Tree Filter + CRUD Table Back-Office Plate */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#595d64] uppercase">
              QINGZHOU OPS
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.02em] text-[#303133]">
              Element Plus
            </div>
          </div>
          <span className="rounded-[4px] bg-[#1a6fd1] px-2.5 py-1 text-[9.5px] font-semibold text-[#ffffff]">
            + New Order
          </span>
        </div>

        {/* Classic Split Tree + Structured Table Card */}
        <div
          style={{
            boxShadow: "0 1px 4px rgba(48, 49, 51, 0.06)",
          }}
          className="overflow-hidden rounded-[6px] border border-[#dcdfe6] bg-[#ffffff]"
        >
          {/* Element Blue Top Accent Rule */}
          <div className="h-[2.5px] w-full bg-[#409eff]" />

          <div className="grid grid-cols-12">
            {/* Left Mini Department Tree */}
            <div className="col-span-4 space-y-1 border-r border-[#ebeef5] bg-[#fafbfc] p-2 text-[8px]">
              <div className="font-mono text-[7.5px] font-semibold text-[#595d64]">ORG TREE</div>
              <div className="rounded-[3px] bg-[#ecf5ff] px-1.5 py-0.5 font-semibold text-[#1868c7]">
                ▾ East Hub
              </div>
              <div className="pl-2 text-[#4d5054]">· Logistics</div>
              <div className="pl-2 text-[#595d64]">· Finance</div>
            </div>

            {/* Right Structured CRUD Rows */}
            <div className="col-span-8 divide-y divide-[#ebeef5] text-[8.5px]">
              <div className="flex items-center justify-between bg-[#f0f2f5] px-2 py-1 font-mono text-[7.5px] font-semibold text-[#595d64]">
                <span>PO-ID</span>
                <span>STATUS</span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="font-mono font-medium text-[#303133]">PO-8841</span>
                <span className="rounded-[4px] border border-[#b3e19d] bg-[#f0f9eb] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#216e16]">
                  Approved
                </span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="font-mono font-medium text-[#303133]">PO-8842</span>
                <span className="rounded-[4px] border border-[#f3d19e] bg-[#fdf6ec] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#8a4f00]">
                  Review
                </span>
              </div>
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="font-mono font-medium text-[#303133]">PO-8845</span>
                <span className="rounded-[4px] border border-[#fab6b6] bg-[#fef0f0] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#b82929]">
                  Frozen
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Light-Tint Semantic Tag & Dark Ramp Strip */}
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[8px]">
          <div className="rounded-[4px] border border-[#b3d8ff] bg-[#ecf5ff] py-1 text-center font-semibold text-[#1868c7]">
            Primary
          </div>
          <div className="rounded-[4px] border border-[#b3e19d] bg-[#f0f9eb] py-1 text-center font-semibold text-[#216e16]">
            Success
          </div>
          <div className="rounded-[4px] border border-[#f3d19e] bg-[#fdf6ec] py-1 text-center font-semibold text-[#8a4f00]">
            Warn
          </div>
          <div className="rounded-[4px] bg-[#141414] py-1 text-center font-semibold text-[#409eff]">
            #141414
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="flex items-center justify-between border-t border-[#dcdfe6] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#595d64]">
        <span>TREE · TABLE · TAGS</span>
        <span className="font-bold text-[#1868c7]">#409EFF</span>
      </div>
    </div>
  );
}
