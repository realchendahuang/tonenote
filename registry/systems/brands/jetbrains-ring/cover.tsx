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
        backgroundColor: "#1e1f22",
        color: "#f2f3f5",
        fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#393b40] ring-inset`}
    >
      {/* Top Islands Catalog Bar & IDE Semantic Dots */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#a5aab8]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#3574f0]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#207a43]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#e08b1f]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#c9343b]" />
        </div>
      </div>

      {/* Center: Islands Headline + Query Assist Bar + Build Pipeline Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[23px] leading-[1.06] font-semibold tracking-[-0.03em] text-[#f2f3f5] sm:text-[25px]">
          Ring UI
          <br />
          <span className="text-[#96bdff]">islands.</span>
        </div>

        {/* Floating #2B2D30 Island Tool Window */}
        <div
          style={{
            boxShadow: "0 0 0 1px #393b40, 0 6px 18px rgba(0, 0, 0, 0.44)",
          }}
          className="space-y-2 rounded-[8px] bg-[#2b2d30] p-2.5"
        >
          {/* Recessed Query Assist Strip */}
          <div className="flex items-center gap-1.5">
            <div className="flex h-[22px] min-w-0 flex-1 items-center gap-1 rounded-[4px] border border-[#3574f0] bg-[#18191c] px-1.5 font-mono text-[8px]">
              <span className="shrink-0 rounded-[2px] bg-[#243961] px-1 py-0.25 text-[#96bdff]">
                project:CORE
              </span>
              <span className="truncate text-[#c6c9d2]">#Open</span>
            </div>
            <span className="inline-flex h-[22px] shrink-0 items-center rounded-[4px] bg-[#2a63d4] px-2 font-mono text-[8px] font-semibold text-[#ffffff]">
              RUN
            </span>
          </div>

          {/* Connected CI Build Chain Stages */}
          <div className="grid grid-cols-3 gap-1.5 font-mono">
            <div className="rounded-[5px] border border-[#393b40] bg-[#1a1b1e] p-1.5">
              <div className="flex items-center justify-between text-[7.5px]">
                <span className="text-[#7ee0a4]">PASS</span>
                <span className="text-[#a5aab8]">41s</span>
              </div>
              <div className="mt-0.5 truncate text-[8px] font-semibold text-[#f2f3f5]">Compile</div>
            </div>
            <div className="rounded-[5px] border border-[#3574f0] bg-[#1a1b1e] p-1.5">
              <div className="flex items-center justify-between text-[7.5px]">
                <span className="text-[#96bdff]">SYNC</span>
                <span className="text-[#a5aab8]">1m12</span>
              </div>
              <div className="mt-0.5 truncate text-[8px] font-semibold text-[#f2f3f5]">Unit QA</div>
            </div>
            <div className="rounded-[5px] border border-[#393b40] bg-[#1a1b1e] p-1.5">
              <div className="flex items-center justify-between text-[7.5px]">
                <span className="text-[#fcc46f]">WAIT</span>
                <span className="text-[#a5aab8]">--</span>
              </div>
              <div className="mt-0.5 truncate text-[8px] font-semibold text-[#f2f3f5]">Publish</div>
            </div>
          </div>

          {/* Monospace Issue Row Preview */}
          <div className="flex items-center justify-between rounded-[4px] bg-[#393b40] px-2 py-1 font-mono text-[7.5px]">
            <span className="font-semibold text-[#96bdff]">CORE-2418</span>
            <span className="truncate px-1.5 text-[#c6c9d2]">Incremental cache lock</span>
            <span className="shrink-0 text-[#7ee0a4]">#4812</span>
          </div>
        </div>
      </div>

      {/* Bottom Spec Bar */}
      <div className="flex items-center justify-between border-t border-[#393b40] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#a5aab8]">
        <span>28PX · ISLANDS</span>
        <span className="text-[#96bdff]">#3574F0</span>
      </div>
    </div>
  );
}
