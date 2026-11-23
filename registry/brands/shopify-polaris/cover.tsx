export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#f1f1f1", color: "#303030" }}
      className={`${shellClass} ring-1 ring-black/10 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#616161]">{catalogNo}</span>
        <span className="rounded-full bg-[#cdfee1] px-2 py-0.5 text-[9px] font-semibold text-[#0c5132]">
          Fulfilled
        </span>
      </div>

      <div className="my-auto py-1">
        {/* Polaris micro-bevel elevated card */}
        <div
          style={{
            boxShadow:
              "0 1px 0 0 rgba(0,0,0,0.08), 0 3px 8px -2px rgba(0,0,0,0.06), inset 0 1px 0 0 rgba(255,255,255,0.8)",
          }}
          className="rounded-[12px] border border-black/8 bg-white p-3.5 sm:p-4"
        >
          <div className="flex items-center justify-between text-[10px] font-medium text-[#616161]">
            <span>Today’s GMV</span>
            <span className="rounded-full bg-[#e0f0ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#00527c]">
              32 orders
            </span>
          </div>
          <div className="mt-1 font-mono text-[22px] font-semibold tracking-[-0.03em] text-[#303030] tabular-nums sm:text-[24px]">
            $128,450
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span
              style={{
                background: "linear-gradient(180deg, #3c3c3c 0%, #262626 100%)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.24), 0 1px 2px rgba(0,0,0,0.25)",
              }}
              className="flex-1 rounded-[8px] py-1.5 text-center text-[10px] font-semibold text-white"
            >
              Fulfill batch
            </span>
            <span
              style={{
                boxShadow: "0 1px 0 rgba(0,0,0,0.08)",
              }}
              className="rounded-[8px] border border-[#cccccc] bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#303030]"
            >
              Export
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#dcdcdc] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#616161]">
        <span>BEVEL · COMMERCE</span>
        <span>#303030</span>
      </div>
    </div>
  );
}
