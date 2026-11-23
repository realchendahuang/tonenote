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
        backgroundColor: "#ffffff",
        color: "#010205",
      }}
      className={`${shellClass} ring-1 ring-[#010205]/12 ring-inset`}
    >
      {/* Top Precision Header */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5e616a]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#eeeff2] px-2 py-0.5 text-[9px] font-semibold text-[#010205]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d5001c]" />
          SD-91 GT
        </span>
      </div>

      {/* Center Stark Monochrome Spec Composition */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] tracking-[0.14em] text-[#5e616a] uppercase">
              0–100 KM/H
            </div>
            <div className="font-mono text-[38px] leading-[0.95] font-bold tracking-[-0.04em] text-[#010205] tabular-nums">
              2.8<span className="ml-0.5 text-[18px] font-medium text-[#5e616a]">s</span>
            </div>
          </div>

          {/* Clean-room Coupe Silhouette Line */}
          <svg viewBox="0 0 110 44" className="h-10 w-24 shrink-0" aria-hidden="true">
            <path
              d="M8 31 C16 24, 30 22, 42 15 C54 8, 72 9, 86 19 C95 23, 102 25, 104 31"
              fill="none"
              stroke="#010205"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <line x1="6" y1="33" x2="104" y2="33" stroke="#d8d9de" strokeWidth="1.2" />
            <circle cx="27" cy="33" r="6.5" fill="#ffffff" stroke="#010205" strokeWidth="2" />
            <circle cx="27" cy="33" r="2.2" fill="#d5001c" />
            <circle cx="84" cy="33" r="6.5" fill="#ffffff" stroke="#010205" strokeWidth="2" />
            <circle cx="84" cy="33" r="2.2" fill="#d5001c" />
          </svg>
        </div>

        <div className="rounded-[4px] bg-[#eeeff2] p-2.5">
          <div className="grid grid-cols-3 gap-2 font-mono text-[9.5px] tabular-nums">
            <div>
              <div className="text-[8px] text-[#5e616a]">POWER</div>
              <div className="font-bold text-[#010205]">478 kW</div>
            </div>
            <div>
              <div className="text-[8px] text-[#5e616a]">TOP</div>
              <div className="font-bold text-[#010205]">330 km/h</div>
            </div>
            <div className="flex items-center justify-end">
              <span className="rounded-[4px] bg-[#010205] px-2 py-1 text-[9px] font-semibold text-[#fbfcff]">
                Build →
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#d8d9de] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5e616a]">
        <span>4PX · OBSIDIAN</span>
        <span>#010205</span>
      </div>
    </div>
  );
}
