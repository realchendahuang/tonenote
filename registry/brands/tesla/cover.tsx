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
        color: "#f4f6f9",
      }}
      className={`${shellClass} ring-1 ring-white/12 ring-inset`}
    >
      {/* Top Cabin Catalog & Drive Mode Strip */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#7f8898]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#14171d] px-2 py-0.5 text-[9px] font-semibold text-[#34d399]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
          250 kW SUPERCHARGE
        </span>
      </div>

      {/* Center Minimalist EV Cockpit Composition */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] tracking-[0.14em] text-[#7f8898] uppercase">
              VOLTAIC S-7 · RANGE
            </div>
            <div className="font-mono text-[36px] leading-[0.95] font-semibold tracking-[-0.04em] text-[#f4f6f9] tabular-nums">
              514<span className="ml-1 text-[15px] font-medium text-[#7f8898]">km</span>
            </div>
          </div>

          {/* Clean-room Geometric Fastback EV Profile SVG */}
          <svg viewBox="0 0 116 42" className="h-10 w-26 shrink-0" aria-hidden="true">
            <path
              d="M8 29 C16 23, 29 20, 44 13 C58 7, 78 9, 93 19 C101 23, 108 25, 110 29"
              fill="none"
              stroke="#f4f6f9"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line x1="8" y1="31" x2="110" y2="31" stroke="#2c3240" strokeWidth="1.2" />
            <circle cx="29" cy="31" r="6" fill="#000000" stroke="#6d92ff" strokeWidth="1.8" />
            <circle cx="88" cy="31" r="6" fill="#000000" stroke="#6d92ff" strokeWidth="1.8" />
          </svg>
        </div>

        {/* Battery Charge-Limit Vector Bar + Drive Modes */}
        <div className="space-y-2.5 rounded-[8px] border border-white/10 bg-[#14171d] p-2.5">
          <div className="flex items-center justify-between font-mono text-[9px] tabular-nums">
            <span className="text-[#b5bcc9]">BATTERY · 82%</span>
            <span className="font-semibold text-[#34d399]">LIMIT 90%</span>
          </div>
          <div className="relative h-2.5 w-full overflow-hidden rounded-[3px] bg-[#232833]">
            <div className="h-full w-[82%] rounded-[3px] bg-[#34d399]" />
            <div className="absolute top-0 bottom-0 left-[90%] w-[2px] bg-[#f4f6f9]" />
          </div>

          <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-center font-mono text-[8.5px] font-semibold">
            <span className="rounded-[4px] bg-[#1f232b] py-1 text-[#7f8898]">CHILL</span>
            <span className="rounded-[4px] bg-[#6d92ff] py-1 text-[#060b16]">STANDARD</span>
            <span className="rounded-[4px] bg-[#1f232b] py-1 text-[#7f8898]">TRACK</span>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Metadata */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#7f8898]">
        <span>4PX · CABIN DARK</span>
        <span className="text-[#6d92ff]">#6D92FF</span>
      </div>
    </div>
  );
}
