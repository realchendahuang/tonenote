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
        backgroundColor: "#000028",
        backgroundImage:
          "linear-gradient(rgba(0,204,204,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,204,204,0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#00cccc]/30 ring-inset`}
    >
      {/* Top Industrial Bar */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#9d9db8]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#00ffb9]/40 bg-[#23233c] px-1.5 py-0.5 text-[9px] font-semibold text-[#00ffb9]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00ffb9]" />
          PLC LIVE
        </span>
      </div>

      {/* Center SCADA Telemetry Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="rounded-[4px] border border-[#3d3d59] bg-[#23233c] p-3 shadow-[0_8px_20px_rgba(0,0,16,0.55)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-[8.5px] tracking-[0.1em] text-[#9d9db8] uppercase">
                TURBINE-04 · OPC-UA
              </div>
              <div className="mt-0.5 font-mono text-[22px] leading-none font-bold tracking-[-0.02em] text-white tabular-nums">
                184.2 <span className="text-[11px] font-medium text-[#00cccc]">MW</span>
              </div>
            </div>
            <div className="text-right font-mono text-[9.5px] tabular-nums">
              <div className="text-[#00ffb9]">3,000 RPM</div>
              <div className="text-[#9d9db8]">142.6 bar</div>
            </div>
          </div>

          {/* High-Density Load Bars */}
          <div className="mt-3 grid grid-cols-10 gap-1">
            {[78, 82, 85, 84, 88, 90, 86, 89, 92, 91].map((h, i) => (
              <div key={i} className="flex h-7 items-end bg-[#000028] p-[1px]">
                <div
                  style={{
                    height: `${h}%`,
                    backgroundColor: i >= 8 ? "#00ffb9" : "#00cccc",
                  }}
                  className="w-full"
                />
              </div>
            ))}
          </div>

          {/* Alarm Severity Strip */}
          <div className="mt-2.5 flex items-center justify-between gap-1.5 font-mono text-[8.5px]">
            <div className="flex items-center gap-1.5">
              <span className="rounded-[2px] bg-[#ff2640]/20 px-1.5 py-0.5 font-semibold text-[#ff7a8a]">
                1 CRI
              </span>
              <span className="rounded-[2px] bg-[#ffd732]/20 px-1.5 py-0.5 font-semibold text-[#ffe46b]">
                2 WRN
              </span>
            </div>
            <span className="rounded-[3px] bg-[#00cccc] px-2 py-0.5 font-bold text-[#000028]">
              INSPECT
            </span>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#3d3d59] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#9d9db8]">
        <span>SCADA · #00CCCC</span>
        <span>#000028</span>
      </div>
    </div>
  );
}
