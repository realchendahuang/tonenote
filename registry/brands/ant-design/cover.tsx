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
        background: "linear-gradient(160deg, #ffffff 0%, #f5f7fa 58%, #eef4ff 100%)",
        color: "#1f1f1f",
      }}
      className={`${shellClass} ring-1 ring-[#1677ff]/15 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#8c8c8c]">{catalogNo}</span>
        <span className="rounded-[4px] border border-[#91caff] bg-[#e6f4ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#1677ff]">
          V5 · TOKEN
        </span>
      </div>

      <div className="my-auto py-1">
        <div className="rounded-[8px] border border-[#e5e7eb] bg-white p-3.5 shadow-[0_6px_16px_-8px_rgba(22,119,255,0.16)]">
          {/* Compact enterprise step bar */}
          <div className="flex items-center gap-1.5 font-mono text-[9px]">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1677ff] text-white">
              1
            </span>
            <span className="h-[1.5px] flex-1 bg-[#1677ff]" />
            <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#1677ff] text-[#1677ff]">
              2
            </span>
            <span className="h-[1.5px] flex-1 bg-[#e5e7eb]" />
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#f0f0f0] text-[#8c8c8c]">
              3
            </span>
          </div>

          <div className="mt-3 flex items-baseline justify-between">
            <div>
              <div className="text-[9.5px] text-[#8c8c8c]">Cluster SLA</div>
              <div className="font-mono text-[20px] font-semibold tracking-[-0.03em] text-[#1f1f1f] tabular-nums">
                99.94%
              </div>
            </div>
            <span className="rounded-[4px] border border-[#b7eb8f] bg-[#f6ffed] px-1.5 py-0.5 text-[9px] font-medium text-[#389e0d]">
              Healthy
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="flex-1 rounded-[6px] bg-[#1677ff] py-1 text-center text-[10px] font-medium text-white shadow-[0_2px_0_rgba(5,145,255,0.18)]">
              Approve
            </span>
            <span className="rounded-[6px] border border-[#d9d9d9] bg-white px-2.5 py-1 text-[10px] text-[#595959]">
              Diff
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#e5eaf2] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#8c8c8c]">
        <span>DAYBREAK · V5</span>
        <span>#1677FF</span>
      </div>
    </div>
  );
}
