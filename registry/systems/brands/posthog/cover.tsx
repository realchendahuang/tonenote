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
        color: "#151515",
      }}
      className={`${shellClass} ring-1 ring-[#1d1f27]/15 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5e616e]">{catalogNo}</span>
        <span className="rounded-[4px] border border-[#151515] bg-[#f9bd2b] px-1.5 py-0.5 text-[9px] font-bold text-[#151515]">
          FUNNEL
        </span>
      </div>

      <div className="my-auto space-y-2 py-1">
        {/* Lemon UI OS Tabbed Window */}
        <div
          style={{ boxShadow: "0 3px 0 #151515" }}
          className="overflow-hidden rounded-[8px] border-[1.5px] border-[#151515] bg-[#fafaf7]"
        >
          <div className="flex items-center gap-1 border-b border-[#151515]/20 bg-[#e5e7e0] px-2 pt-1.5 font-mono text-[8px] font-bold">
            <span className="rounded-t-[4px] border border-b-0 border-[#151515]/30 bg-[#fafaf7] px-2 py-0.5 text-[#151515]">
              Funnels
            </span>
            <span className="px-1.5 py-0.5 text-[#5e616e]">Flags</span>
            <span className="px-1.5 py-0.5 text-[#5e616e]">HogQL</span>
          </div>

          <div className="p-2.5">
            <div className="flex items-center justify-between font-mono text-[9px] font-semibold text-[#5e616e]">
              <span>SIGNUP → ACTIVE</span>
              <span className="text-[#151515] tabular-nums">41.2%</span>
            </div>

            <div className="mt-2 grid grid-cols-3 items-end gap-2">
              <div className="space-y-1">
                <div className="h-11 rounded-[4px] border border-[#151515] bg-[#1d4aff]" />
                <div className="text-center font-mono text-[8.5px] tabular-nums">100%</div>
              </div>
              <div className="space-y-1">
                <div className="h-7 rounded-[4px] border border-[#151515] bg-[#f9bd2b]" />
                <div className="text-center font-mono text-[8.5px] tabular-nums">64%</div>
              </div>
              <div className="space-y-1">
                <div className="h-4 rounded-[4px] border border-[#151515] bg-[#f54e00]" />
                <div className="text-center font-mono text-[8.5px] tabular-nums">41%</div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{ boxShadow: "0 3px 0 #151515" }}
          className="rounded-[6px] border-[1.5px] border-[#151515] bg-[#f54e00] py-1.5 text-center font-mono text-[10px] font-bold text-white"
        >
          CAPTURE EVENT →
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#1d1f27]/18 pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#5e616e]">
        <span>LEMON · OS</span>
        <span>#F54E00</span>
      </div>
    </div>
  );
}
