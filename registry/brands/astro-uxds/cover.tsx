export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const statusTiers = [
    { color: "#ff3838", label: "CRI" },
    { color: "#ffb302", label: "SER" },
    { color: "#fce83a", label: "CAU" },
    { color: "#56f000", label: "NOR" },
    { color: "#2dccff", label: "STB" },
    { color: "#9ea7b0", label: "OFF" },
  ];

  return (
    <div
      style={{
        backgroundColor: "#101923",
        backgroundImage:
          "linear-gradient(rgba(77,172,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77,172,255,0.06) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#4dacff]/25 ring-inset`}
    >
      {/* Top Global Status Strip */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#93acc4]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#4dacff]/40 bg-[#172635] px-1.5 py-0.5 text-[9px] font-semibold text-[#4dacff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#56f000]" />
          UTC 14:22:09
        </span>
      </div>

      {/* Center Aerospace Telemetry Deck */}
      <div className="my-auto space-y-3 py-1">
        <div className="rounded-[3px] border border-[#2a4259] bg-[#172635]/95 p-3 shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[9px] tracking-[0.12em] text-[#93acc4] uppercase">
                OTN · LEO PASS
              </div>
              <div className="mt-0.5 text-[22px] leading-[1.05] font-bold tracking-[-0.02em] text-white">
                Ground Ops
              </div>
            </div>

            {/* Clean-room Orbital Pass Arc SVG */}
            <svg viewBox="0 0 64 48" className="h-12 w-16 shrink-0" aria-hidden="true">
              <path
                d="M6 40 Q32 4 58 34"
                fill="none"
                stroke="#4dacff"
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
              <path d="M6 40 Q32 4 40 17" fill="none" stroke="#56f000" strokeWidth="2" />
              <circle cx="40" cy="17" r="3.5" fill="#4dacff" />
              <circle cx="40" cy="17" r="7" fill="none" stroke="#4dacff" strokeOpacity="0.35" />
              <line x1="6" y1="40" x2="58" y2="40" stroke="#2a4259" strokeWidth="1" />
              <circle cx="16" cy="40" r="2" fill="#2dccff" />
            </svg>
          </div>

          {/* 6-Tier Mission Status Symbol Bar */}
          <div className="mt-3 grid grid-cols-6 gap-1 rounded-[2px] border border-[#2a4259] bg-[#101923] p-1.5">
            {statusTiers.map((tier) => (
              <div key={tier.label} className="flex flex-col items-center gap-1">
                <span style={{ backgroundColor: tier.color }} className="h-2 w-2 rounded-[2px]" />
                <span className="font-mono text-[7.5px] tracking-[0.06em] text-[#93acc4]">
                  {tier.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-2.5 flex items-center justify-between font-mono text-[9.5px] tabular-nums">
            <span className="text-[#d4e1ed]">EL 48.2° · S-BAND</span>
            <span className="rounded-[3px] bg-[#4dacff] px-2 py-0.5 text-[9px] font-bold text-[#08121c]">
              LOCK
            </span>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#2a4259] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#93acc4]">
        <span>6-TIER · 3PX</span>
        <span>#101923</span>
      </div>
    </div>
  );
}
