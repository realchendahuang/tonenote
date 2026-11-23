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
        backgroundColor: "#f7f8f9",
        color: "#172b4d",
      }}
      className={`${shellClass} ring-1 ring-[#dcdfe4] ring-inset`}
    >
      {/* Top Catalog & Cobalt Indicator */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#596773]">{catalogNo}</span>
        <span className="rounded-[3px] bg-[#0c66e4] px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.06em] text-[#ffffff]">
          SPRINT 24
        </span>
      </div>

      {/* Center Sunken Kanban Column + Raised Issue Card + Semantic Lozenges */}
      <div className="my-auto space-y-2 py-1">
        <div className="text-[22px] leading-[1.08] font-bold tracking-[-0.025em] text-[#172b4d] sm:text-[24px]">
          Ship in sync.
        </div>

        {/* Sunken Column Well holding 2 Raised Issue Cards */}
        <div className="space-y-1.5 rounded-[8px] border border-[#dcdfe4] bg-[#f1f2f4] p-2">
          <div className="flex items-center justify-between px-0.5 text-[8.5px] font-bold tracking-[0.06em] text-[#44546f] uppercase">
            <span>IN PROGRESS</span>
            <span className="font-mono">2</span>
          </div>

          {/* Raised Issue Card 1 */}
          <div className="space-y-1.5 rounded-[4px] bg-[#ffffff] p-2 shadow-[0_1px_1px_rgba(9,30,66,0.22),0_0_1px_rgba(9,30,66,0.28)]">
            <div className="text-[10px] leading-snug font-semibold text-[#172b4d]">
              Tokenize elevation shadows
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="rounded-[3px] bg-[#e9f2ff] px-1.5 py-0.5 text-[8px] font-bold tracking-[0.04em] text-[#0055cc] uppercase">
                IN PROGRESS
              </span>
              <span className="font-mono text-[8.5px] font-semibold text-[#596773]">
                RS-412 · 5
              </span>
            </div>
          </div>

          {/* Raised Issue Card 2 */}
          <div className="flex items-center justify-between gap-1 rounded-[4px] bg-[#ffffff] px-2 py-1.5 shadow-[0_1px_1px_rgba(9,30,66,0.22),0_0_1px_rgba(9,30,66,0.28)]">
            <span className="rounded-[3px] bg-[#dcfff1] px-1.5 py-0.5 text-[8px] font-bold tracking-[0.04em] text-[#216e4e] uppercase">
              SHIPPED
            </span>
            <span className="rounded-[3px] bg-[#f3f0ff] px-1.5 py-0.5 text-[8px] font-bold tracking-[0.04em] text-[#5e4db2] uppercase">
              RFC-09
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Spec Strip */}
      <div className="flex items-center justify-between border-t border-[#dcdfe4] pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-[#596773]">
        <span>ADS · LOZENGE</span>
        <span>#0C66E4</span>
      </div>
    </div>
  );
}
