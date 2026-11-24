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
        backgroundSize: "20px 20px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#00cccc]/35 ring-inset`}
    >
      {/* Top Industrial Application Bar */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#9d9db8]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#00ffb9]/40 bg-[#161634] px-1.5 py-0.5 text-[9px] font-semibold text-[#00ffb9]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00ffb9]" />
          OPC-UA LIVE
        </span>
      </div>

      {/* Center Miniature Siemens iX Shell: Left Menu Rail + SCADA Waveform & Alarms */}
      <div className="my-auto py-1">
        <div className="flex overflow-hidden rounded-[4px] border border-[#3d3d59] bg-[#23233c] shadow-[0_8px_22px_rgba(0,0,16,0.6)]">
          {/* Signature Left Vertical ix-menu Rail */}
          <div className="flex w-7 shrink-0 flex-col items-center gap-2 border-r border-[#3d3d59] bg-[#10102c] py-2.5">
            <span className="h-3.5 w-3.5 rounded-[2px] border-l-2 border-[#00cccc] bg-[#00cccc]/20" />
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#3d3d59]" />
            <span className="h-2.5 w-2.5 rounded-[1px] bg-[#3d3d59]" />
            <span className="mt-auto h-2 w-2 rounded-full bg-[#ff2640]" />
          </div>

          {/* SCADA Telemetry Viewport */}
          <div className="min-w-0 flex-1 space-y-2.5 p-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-mono text-[8px] tracking-[0.1em] text-[#9d9db8] uppercase">
                  TURBINE-01 · HALL-A
                </div>
                <div className="mt-0.5 font-mono text-[20px] leading-none font-bold tracking-[-0.02em] text-white tabular-nums">
                  184.2 <span className="text-[10px] font-medium text-[#00cccc]">MW</span>
                </div>
              </div>
              <div className="text-right font-mono text-[8.5px] tabular-nums">
                <div className="font-bold text-[#00ffb9]">3,000 RPM</div>
                <div className="text-[#9d9db8]">142.6 bar</div>
              </div>
            </div>

            {/* Dual-Channel SVG Telemetry Trend */}
            <div className="rounded-[2px] border border-[#3d3d59] bg-[#000028] p-1.5">
              <svg viewBox="0 0 160 40" className="h-9 w-full" aria-hidden="true">
                <line
                  x1="0"
                  y1="10"
                  x2="160"
                  y2="10"
                  stroke="#ffd732"
                  strokeOpacity="0.35"
                  strokeDasharray="3 3"
                  strokeWidth="0.8"
                />
                <line x1="0" y1="26" x2="160" y2="26" stroke="#3d3d59" strokeWidth="0.7" />
                <polyline
                  points="2,28 22,25 42,22 62,23 82,17 102,14 122,16 140,12 158,13"
                  fill="none"
                  stroke="#00cccc"
                  strokeWidth="1.8"
                />
                <polyline
                  points="2,34 22,32 42,30 62,29 82,25 102,24 122,22 140,21 158,19"
                  fill="none"
                  stroke="#00ffb9"
                  strokeWidth="1.3"
                  strokeOpacity="0.85"
                />
                <circle cx="140" cy="12" r="2.6" fill="#00ffb9" />
              </svg>
            </div>

            {/* Event-List Alarm Severity Strip */}
            <div className="flex items-center justify-between gap-1.5 font-mono text-[8.5px]">
              <div className="flex items-center gap-1">
                <span className="rounded-[2px] border-l-2 border-[#ff2640] bg-[#ff2640]/18 px-1.5 py-0.5 font-semibold text-[#ff7a8a]">
                  1 CRI
                </span>
                <span className="rounded-[2px] border-l-2 border-[#ffd732] bg-[#ffd732]/18 px-1.5 py-0.5 font-semibold text-[#ffe46b]">
                  2 WRN
                </span>
              </div>
              <span className="rounded-[2px] bg-[#00cccc] px-2 py-0.5 font-bold text-[#000028]">
                SCADA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#3d3d59] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#9d9db8]">
        <span>SIEMENS IX · #00CCCC</span>
        <span className="text-[#00ffb9]">#000028</span>
      </div>
    </div>
  );
}
