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
        backgroundColor: "#eeefe9",
        backgroundImage:
          "linear-gradient(rgba(29,31,39,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(29,31,39,0.05) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
        color: "#1d1f27",
      }}
      className={`${shellClass} ring-1 ring-[#1d1f27]/15 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5e616e]">{catalogNo}</span>
        <span className="rounded-[4px] border border-[#1d1f27] bg-[#f7a501] px-1.5 py-0.5 text-[9px] font-bold text-[#1d1f27]">
          FUNNEL
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        <div
          style={{ boxShadow: "0 3px 0 #1d1f27" }}
          className="rounded-[8px] border-[1.5px] border-[#1d1f27] bg-[#fafaf7] p-3"
        >
          <div className="flex items-center justify-between font-mono text-[9px] font-semibold text-[#5e616e]">
            <span>SIGNUP → ACTIVE</span>
            <span className="text-[#1d1f27]">41.2%</span>
          </div>

          <div className="mt-2.5 grid grid-cols-3 items-end gap-2">
            <div className="space-y-1">
              <div className="h-12 rounded-[4px] border border-[#1d1f27] bg-[#1d4aff]" />
              <div className="text-center font-mono text-[8.5px] tabular-nums">100%</div>
            </div>
            <div className="space-y-1">
              <div className="h-8 rounded-[4px] border border-[#1d1f27] bg-[#f7a501]" />
              <div className="text-center font-mono text-[8.5px] tabular-nums">64%</div>
            </div>
            <div className="space-y-1">
              <div className="h-5 rounded-[4px] border border-[#1d1f27] bg-[#f54e00]" />
              <div className="text-center font-mono text-[8.5px] tabular-nums">41%</div>
            </div>
          </div>
        </div>

        <div
          style={{ boxShadow: "0 3px 0 #1d1f27" }}
          className="rounded-[6px] border-[1.5px] border-[#1d1f27] bg-[#f54e00] py-1.5 text-center font-mono text-[10px] font-bold text-white"
        >
          CAPTURE EVENT →
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#1d1f27]/18 pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#5e616e]">
        <span>PAPER · OPS</span>
        <span>#F54E00</span>
      </div>
    </div>
  );
}
