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
        backgroundColor: "#fff1e5",
        backgroundImage:
          "linear-gradient(90deg, rgba(153,15,61,0.03) 0%, transparent 18%, transparent 82%, rgba(13,118,128,0.04) 100%)",
        color: "#33302e",
      }}
      className={`${shellClass} ring-1 ring-[#33302e]/18 ring-inset`}
    >
      {/* Iconic dark slate utility strip at top edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-2 bg-[#262a33]"
      />

      {/* Top catalog & Claret edition tag */}
      <div className="flex items-center justify-between pt-1 font-mono text-[9.5px]">
        <span className="font-semibold tracking-[0.14em] text-[#66605c]">{catalogNo}</span>
        <span className="bg-[#990f3d] px-1.5 py-0.5 text-[8.5px] font-bold tracking-[0.08em] text-[#fff1e5]">
          LONDON · 0PX
        </span>
      </div>

      {/* Broadsheet Frontpage Masthead + Sovereign Yield Sparkline + Live Bond Tape */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="border-t-2 border-b border-[#33302e] py-1">
          <div className="flex items-center justify-between text-[8px] font-bold tracking-[0.14em] text-[#990f3d] uppercase">
            <span>GLOBAL MARKETS</span>
            <span className="font-mono text-[#66605c]">06:40 GMT</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div
            style={{ fontFamily: '"Playfair Display", "Newsreader", Georgia, serif' }}
            className="text-[26px] leading-[0.98] font-bold tracking-[-0.025em] text-[#1a1817] sm:text-[29px]"
          >
            Meridian
            <br />
            Ledger.
          </div>

          {/* Broadsheet Sovereign Yield Curve Mini SVG Plate */}
          <svg
            viewBox="0 0 84 44"
            className="h-11 w-21 shrink-0 border border-[#ccc1b7] bg-[#ffffff] p-1"
            aria-hidden="true"
          >
            <line
              x1="4"
              y1="12"
              x2="80"
              y2="12"
              stroke="#e6d9ce"
              strokeWidth="0.8"
              strokeDasharray="2 2"
            />
            <line
              x1="4"
              y1="24"
              x2="80"
              y2="24"
              stroke="#e6d9ce"
              strokeWidth="0.8"
              strokeDasharray="2 2"
            />
            <line x1="4" y1="36" x2="80" y2="36" stroke="#e6d9ce" strokeWidth="0.8" />
            <polyline
              fill="none"
              stroke="#990f3d"
              strokeWidth="1.8"
              points="6,26 24,22 44,24 62,14 78,10"
            />
            <polyline
              fill="none"
              stroke="#0d7680"
              strokeWidth="1.6"
              points="6,31 24,30 44,26 62,21 78,17"
            />
            <circle cx="78" cy="10" r="2.2" fill="#990f3d" />
            <circle cx="78" cy="17" r="2.2" fill="#0d7680" />
          </svg>
        </div>

        {/* Crisp 0px live bond & FX strip on warm wheat tint */}
        <div className="border border-[#ccc1b7] bg-[#f2dfce] px-2.5 py-2">
          <div className="flex items-center justify-between font-mono text-[9px] font-semibold tabular-nums">
            <span className="text-[#33302e]">US 10Y 4.28%</span>
            <span className="text-[#006f51]">+4.2 bps</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between border-t border-[#e6d9ce] pt-1.5">
            <span className="font-mono text-[8.5px] text-[#4d4845] tabular-nums">
              EUR/USD 1.0842
            </span>
            <span className="bg-[#0d7680] px-2 py-0.5 text-[8.5px] font-bold tracking-[0.04em] text-white">
              READ BRIEF
            </span>
          </div>
        </div>
      </div>

      {/* Hairline Broadsheet Footer */}
      <div className="flex items-center justify-between border-t border-[#ccc1b7] pt-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#66605c]">
        <span>SALMON · ORIGAMI</span>
        <span className="text-[#0d7680]">#FFF1E5</span>
      </div>
    </div>
  );
}
