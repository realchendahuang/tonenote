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

      <div className="my-auto space-y-3 py-1">
        <div className="text-[31px] leading-[0.94] font-extrabold tracking-[-0.04em] text-[#163300] uppercase sm:text-[34px]">
          SEND
          <br />
          GLOBAL.
        </div>

        <div className="rounded-[12px] bg-white p-3 shadow-[0_10px_22px_-10px_rgba(22,51,0,0.35)]">
          <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#163300] tabular-nums">
            <span>1,000 EUR</span>
            <span className="text-[#4a6b30]">→</span>
            <span>1,086 USD</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-mono text-[9px] text-[#4a6b30]">FEE 0.38%</span>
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
