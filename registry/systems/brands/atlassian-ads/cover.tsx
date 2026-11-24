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
        color: "#172b4d",
      }}
      className={`${shellClass} ring-1 ring-[#dcdfe4] ring-inset`}
    >
      {/* Miniature Atlassian Global Top Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-[#dcdfe4] pb-2">
        <div className="flex items-center gap-1.5">
          {/* 9-dot App Switcher */}
          <span className="grid grid-cols-3 gap-[1.5px] p-0.5" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, idx) => (
              <span key={idx} className="h-[2.5px] w-[2.5px] rounded-[0.5px] bg-[#44546f]" />
            ))}
          </span>
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0c66e4] text-[8px] font-bold text-[#ffffff]">
            »
          </span>
          <span className="font-mono text-[9.5px] font-semibold tracking-[0.12em] text-[#596773]">
            {catalogNo}
          </span>
        </div>
        <span className="rounded-[3px] bg-[#0c66e4] px-2 py-0.5 text-[8.5px] font-semibold text-[#ffffff]">
          + Create
        </span>
      </div>

      {/* Miniature Two-Column Sunken Agile Board */}
      <div className="my-auto space-y-2 py-1.5">
        <div className="flex items-center justify-between">
          <div className="text-[14px] leading-tight font-bold tracking-[-0.02em] text-[#172b4d]">
            Sprint 24 Board
          </div>
          <div className="flex items-center -space-x-1">
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#ffffff] bg-[#0c66e4] text-[7px] font-bold text-[#ffffff]">
              YL
            </span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#ffffff] bg-[#216e4e] text-[7px] font-bold text-[#ffffff]">
              MC
            </span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#ffffff] bg-[#5e4db2] text-[7px] font-bold text-[#ffffff]">
              KR
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {/* Column 1: IN PROGRESS */}
          <div className="space-y-1.5 rounded-[6px] border border-[#dcdfe4] bg-[#f7f8f9] p-1.5">
            <div className="flex items-center justify-between px-0.5">
              <span className="rounded-[3px] bg-[#e9f2ff] px-1 py-0.5 text-[7px] font-bold tracking-[0.04em] text-[#0055cc] uppercase">
                IN PROGRESS
              </span>
              <span className="font-mono text-[8px] font-bold text-[#596773]">2</span>
            </div>

            {/* Raised Issue Card */}
            <div className="space-y-1.5 rounded-[4px] bg-[#ffffff] p-1.5 shadow-[0_1px_1px_rgba(9,30,66,0.25),0_0_1px_rgba(9,30,66,0.31)]">
              <div className="text-[9px] leading-snug font-semibold text-[#172b4d]">
                PKCE token rotation
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="inline-flex h-3 w-3 items-center justify-center rounded-[2px] bg-[#216e4e] text-[7px] font-bold text-[#ffffff]">
                    S
                  </span>
                  <span className="font-mono text-[7.5px] font-semibold text-[#596773]">
                    RS-412
                  </span>
                </div>
                <span className="rounded-full bg-[#f1f2f4] px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-[#44546f]">
                  5
                </span>
              </div>
            </div>

            {/* Secondary Compact Card */}
            <div className="flex items-center justify-between rounded-[4px] bg-[#ffffff] px-1.5 py-1 shadow-[0_1px_1px_rgba(9,30,66,0.25),0_0_1px_rgba(9,30,66,0.31)]">
              <span className="rounded-[3px] bg-[#ffeceb] px-1 py-0.5 text-[7px] font-bold tracking-[0.04em] text-[#ae2e24] uppercase">
                BLOCKED
              </span>
              <span className="font-mono text-[7.5px] font-semibold text-[#596773]">RS-425</span>
            </div>
          </div>

          {/* Column 2: DONE */}
          <div className="space-y-1.5 rounded-[6px] border border-[#dcdfe4] bg-[#f7f8f9] p-1.5">
            <div className="flex items-center justify-between px-0.5">
              <span className="rounded-[3px] bg-[#dcfff1] px-1 py-0.5 text-[7px] font-bold tracking-[0.04em] text-[#216e4e] uppercase">
                DONE
              </span>
              <span className="font-mono text-[8px] font-bold text-[#596773]">4</span>
            </div>

            <div className="space-y-1.5 rounded-[4px] bg-[#ffffff] p-1.5 shadow-[0_1px_1px_rgba(9,30,66,0.25),0_0_1px_rgba(9,30,66,0.31)]">
              <div className="text-[9px] leading-snug font-semibold text-[#172b4d]">
                Read-replica failover
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="inline-flex h-3 w-3 items-center justify-center rounded-[2px] bg-[#0c66e4] text-[7px] font-bold text-[#ffffff]">
                    ✓
                  </span>
                  <span className="font-mono text-[7.5px] font-semibold text-[#596773]">
                    RS-407
                  </span>
                </div>
                <span className="rounded-[3px] bg-[#f3f0ff] px-1 py-0.5 text-[7px] font-bold text-[#5e4db2] uppercase">
                  EPIC
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-[4px] bg-[#ffffff] px-1.5 py-1 shadow-[0_1px_1px_rgba(9,30,66,0.25),0_0_1px_rgba(9,30,66,0.31)]">
              <span className="rounded-[3px] bg-[#fff7d6] px-1 py-0.5 text-[7px] font-bold tracking-[0.04em] text-[#7f5f01] uppercase">
                RFC-12
              </span>
              <span className="font-mono text-[7.5px] font-semibold text-[#216e4e]">SHIPPED</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Spec Colophon */}
      <div className="flex items-center justify-between border-t border-[#dcdfe4] pt-2 font-mono text-[9px] tracking-[0.12em] text-[#596773]">
        <span>ADS · LOZENGE · 3PX</span>
        <span className="font-bold text-[#0c66e4]">#0C66E4</span>
      </div>
    </div>
  );
}
