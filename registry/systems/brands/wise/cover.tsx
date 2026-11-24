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
        background: "linear-gradient(155deg, #aef081 0%, #9fe870 55%, #8ce05a 100%)",
        color: "#163300",
      }}
      className={`${shellClass} ring-1 ring-[#163300]/16 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#163300]/75">{catalogNo}</span>
        <span className="rounded-full bg-[#163300] px-2 py-0.5 text-[9px] font-semibold text-[#9fe870]">
          MID-MARKET
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[25px] leading-[0.94] font-extrabold tracking-[-0.04em] text-[#163300] uppercase sm:text-[27px]">
          SEND GLOBAL.
        </div>

        {/* Miniature Live Multi-Currency Converter Card */}
        <div className="rounded-[14px] bg-white p-3 shadow-[0_12px_24px_-10px_rgba(22,51,0,0.36)]">
          <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#163300] tabular-nums">
            <span className="inline-flex items-center gap-1">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#163300] text-[8px] font-bold text-[#9fe870]">
                €
              </span>
              1,000
            </span>
            <span className="text-[#4a6b30]">→</span>
            <span className="inline-flex items-center gap-1">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#e6f7d9] text-[8px] font-bold text-[#163300]">
                $
              </span>
              1,086.20
            </span>
          </div>

          {/* Transparent Fee Breakdown Rail */}
          <div className="mt-2 space-y-1 border-l-[1.5px] border-[#cde4bc] pl-2.5 font-mono text-[9px] text-[#4a6b30] tabular-nums">
            <div className="flex items-center justify-between">
              <span>− €3.81 upfront fee</span>
              <span className="font-semibold text-[#163300]">0.38%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>× 1.0862 guaranteed</span>
              <span className="font-semibold text-[#163300]">48h lock</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-[#ebf2e5] pt-2">
            <div className="flex items-center gap-1 font-mono text-[8.5px] font-bold text-[#163300]">
              <span className="rounded-full bg-[#eef7e6] px-1.5 py-0.5">EUR</span>
              <span className="rounded-full bg-[#eef7e6] px-1.5 py-0.5">GBP</span>
              <span className="rounded-full bg-[#eef7e6] px-1.5 py-0.5">JPY</span>
            </div>
            <span className="rounded-full bg-[#163300] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#9fe870]">
              Transfer ↗
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#163300]/22 pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#163300]/80">
        <span>LIME · FOREST</span>
        <span>#9FE870</span>
      </div>
    </div>
  );
}
