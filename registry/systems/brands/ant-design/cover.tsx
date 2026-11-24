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
        backgroundColor: "#f5f5f5",
        color: "#000000",
      }}
      className={`${shellClass} ring-1 ring-[#d9d9d9] ring-inset`}
    >
      {/* Top Ant Design 5 Header Bar */}
      <div className="flex items-center justify-between border-b border-[#e8e8e8] pb-2 font-mono text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#1677ff] text-[9px] font-bold text-[#ffffff]">
            A
          </span>
          <span className="tracking-[0.12em] text-[#595959]">{catalogNo}</span>
        </div>
        <span className="rounded-[6px] bg-[#1677ff] px-2 py-0.5 font-sans text-[8.5px] font-medium text-[#ffffff]">
          + New Deploy
        </span>
      </div>

      {/* AntD 5 Steps Progress + ProTable 6px Card */}
      <div className="my-auto space-y-2 py-1.5">
        {/* Classic 3-Step AntD Horizontal Steps */}
        <div className="flex items-center justify-between rounded-[8px] border border-[#f0f0f0] bg-[#ffffff] px-2.5 py-2 text-[8.5px]">
          <div className="flex items-center gap-1">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#e6f4ff] text-[8px] font-bold text-[#1677ff]">
              ✓
            </span>
            <span className="font-medium text-[#595959]">Build</span>
          </div>
          <span className="h-[1px] flex-1 mx-1.5 bg-[#1677ff]" />
          <div className="flex items-center gap-1">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1677ff] text-[8px] font-bold text-[#ffffff]">
              2
            </span>
            <span className="font-semibold text-[#141414]">Canary</span>
          </div>
          <span className="h-[1px] flex-1 mx-1.5 bg-[#e8e8e8]" />
          <div className="flex items-center gap-1">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f5f5f5] text-[8px] font-semibold text-[#8c8c8c]">
              3
            </span>
            <span className="text-[#8c8c8c]">Live</span>
          </div>
        </div>

        {/* Classic ProTable with Status Dots & Crisp 6px Border */}
        <div className="overflow-hidden rounded-[8px] border border-[#f0f0f0] bg-[#ffffff]">
          <div className="flex items-center justify-between border-b border-[#f0f0f0] bg-[#fafafa] px-2.5 py-1.5 text-[8px] font-semibold text-[#595959]">
            <span>SERVICE CLUSTER</span>
            <span>STATUS</span>
          </div>
          <div className="divide-y divide-[#f0f0f0] text-[9px]">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="font-medium text-[#141414]">gateway-cn-east</span>
              <span className="inline-flex items-center gap-1 text-[8.5px] text-[#389e0d]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#52c41a]" />
                <span>Running</span>
              </span>
            </div>
            <div className="flex items-center justify-between bg-[#e6f4ff]/45 px-2.5 py-1.5">
              <span className="font-semibold text-[#141414]">ledger-sync-v5</span>
              <span className="inline-flex items-center gap-1 text-[8.5px] text-[#1677ff]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1677ff]" />
                <span>Deploying</span>
              </span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="font-medium text-[#595959]">risk-scorer-edge</span>
              <span className="inline-flex items-center gap-1 text-[8.5px] text-[#d48806]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#faad14]" />
                <span>Queued</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#e8e8e8] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#595959]">
        <span>ANTD 5 · 6PX</span>
        <span>#1677FF</span>
      </div>
    </div>
  );
}
