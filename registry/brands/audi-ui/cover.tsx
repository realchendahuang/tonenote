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
        backgroundColor: "#000000",
        color: "#f5f5f5",
        fontFamily:
          '"Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#292929] ring-inset`}
    >
      {/* Top Architectural Telemetry Strip + Clean-Room Open Arc Beam Emblem */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] text-[#a3a3a3]">
          <span>{catalogNo}</span>
          <span>VORSPRUNG OS · 800V</span>
        </div>
        <div className="flex items-center justify-between border-t border-b border-[#2e2e2e] py-1.5">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 36 18" className="h-[14px] w-[28px] shrink-0" aria-hidden="true">
              <path
                d="M 10 3.5 A 6.5 6.5 0 1 0 10 14.5"
                fill="none"
                stroke="#f5f5f5"
                strokeWidth="1.5"
              />
              <path d="M 18 2 A 8 8 0 1 0 18 16" fill="none" stroke="#a3a3a3" strokeWidth="1.2" />
              <line x1="2" y1="9" x2="34" y2="9" stroke="#ff5c77" strokeWidth="1.6" />
              <circle cx="29" cy="9" r="2" fill="#ff5c77" />
            </svg>
            <span
              style={{ fontFamily: '"Space Grotesk", "Inter", sans-serif' }}
              className="text-[11px] font-bold tracking-[0.06em] text-[#f5f5f5] uppercase"
            >
              INGOLSTADT MOBILITY
            </span>
          </div>
          <span className="bg-[#ff5c77] px-1.5 py-0.5 font-mono text-[7px] font-bold tracking-[0.08em] text-[#140408]">
            DYNAMIC
          </span>
        </div>
      </div>

      {/* Center: Virtual Cockpit Radial Telemetry Ring & quattro Split */}
      <div className="my-auto grid grid-cols-12 gap-2.5 py-1.5">
        <div className="col-span-6 flex flex-col justify-between bg-[#141414] p-2.5 ring-1 ring-[#292929]">
          <div>
            <div className="flex items-center gap-1 font-mono text-[7px] font-bold tracking-[0.1em] text-[#ff8fa2] uppercase">
              <span className="inline-block h-1.5 w-1.5 bg-[#ff5c77]" />
              <span>QUATTRO VECTOR</span>
            </div>
            <div
              style={{ fontFamily: '"Space Grotesk", "Inter", sans-serif' }}
              className="mt-1 text-[16px] leading-none font-bold tracking-[-0.03em] text-[#f5f5f5]"
            >
              42 : 58
            </div>
            <div className="mt-1 font-mono text-[7.5px] text-[#a3a3a3]">F 268 Nm · R 372 Nm</div>
          </div>

          <div className="mt-2 space-y-1">
            <div className="flex h-1.5 w-full overflow-hidden bg-[#262626]">
              <div className="h-full w-[42%] bg-[#58b8ff]" />
              <div className="h-full w-[58%] bg-[#ff5c77]" />
            </div>
            <div className="flex items-center justify-between font-mono text-[7px] text-[#cfcfcf]">
              <span>RECUP -68 kW</span>
              <span className="text-[#6ee7b7]">548 KM</span>
            </div>
          </div>
        </div>

        {/* Right: Radial e-tron Telemetry Ring */}
        <div className="col-span-6 flex flex-col items-center justify-center bg-[#141414] p-2 ring-1 ring-[#292929]">
          <svg viewBox="0 0 96 96" className="h-[66px] w-[66px]" aria-hidden="true">
            <circle cx="48" cy="48" r="36" fill="none" stroke="#262626" strokeWidth="6" />
            <circle
              cx="48"
              cy="48"
              r="36"
              fill="none"
              stroke="#ff5c77"
              strokeWidth="6"
              strokeDasharray="190 226.2"
              strokeDashoffset="36"
              strokeLinecap="butt"
              transform="rotate(-90 48 48)"
            />
            <circle
              cx="48"
              cy="48"
              r="27"
              fill="none"
              stroke="#58b8ff"
              strokeWidth="2.5"
              strokeDasharray="106 169.6"
              strokeDashoffset="24"
              strokeLinecap="butt"
              transform="rotate(-90 48 48)"
            />
            <text
              x="48"
              y="46"
              textAnchor="middle"
              fill="#f5f5f5"
              fontSize="15"
              fontWeight="700"
              fontFamily='"JetBrains Mono", monospace'
            >
              84%
            </text>
            <text
              x="48"
              y="58"
              textAnchor="middle"
              fill="#a3a3a3"
              fontSize="7"
              fontWeight="600"
              fontFamily='"JetBrains Mono", monospace'
            >
              800V SOC
            </text>
          </svg>
          <div className="mt-0.5 font-mono text-[7px] tracking-[0.1em] text-[#cfcfcf] uppercase">
            PACK 29°C · OPTIMAL
          </div>
        </div>
      </div>

      {/* Bottom Razor 1px Architectural Colophon */}
      <div className="border-t border-[#2e2e2e] pt-2">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.08em] text-[#a3a3a3]">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 border border-[#5c5c5c] bg-[#000000]" />
            <span className="inline-block h-2 w-2 bg-[#bb0a30]" />
            <span className="inline-block h-2 w-2 bg-[#ff5c77]" />
            <span className="inline-block h-2 w-2 bg-[#58b8ff]" />
            <span className="ml-0.5 text-[#f5f5f5]">OBSIDIAN COCKPIT</span>
          </div>
          <span className="font-bold text-[#ff8fa2]">#FF5C77</span>
        </div>
      </div>
    </div>
  );
}
