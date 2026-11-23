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
      <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#66605c]">{catalogNo}</span>
        <span className="bg-[#990f3d] px-1.5 py-0.5 text-[9px] font-bold tracking-[0.08em] text-[#fff1e5]">
          ORIGAMI · 0PX
        </span>
      </div>

      {/* Broadsheet Frontpage Masthead + Lead Rule + Live Bond Tape */}
      <div className="my-auto space-y-3 py-1">
        <div className="border-t-2 border-b border-[#33302e] py-1">
          <div className="flex items-center justify-between text-[8.5px] font-bold tracking-[0.14em] text-[#990f3d] uppercase">
            <span>GLOBAL MARKETS</span>
            <span className="font-mono text-[#66605c]">LONDON</span>
          </div>
        </div>

        <div
          style={{ fontFamily: '"Playfair Display", "Newsreader", Georgia, serif' }}
          className="text-[30px] leading-[0.98] font-bold tracking-[-0.025em] text-[#1a1817] sm:text-[33px]"
        >
          Salmon
          <br />
          Ledger.
        </div>

        {/* Crisp 0px live bond & FX strip on warm wheat tint */}
        <div className="border border-[#ccc1b7] bg-[#f2dfce] px-2.5 py-2">
          <div className="flex items-center justify-between font-mono text-[9.5px] font-semibold tabular-nums">
            <span className="text-[#33302e]">US 10Y 4.28%</span>
            <span className="text-[#006f51]">+4.2 bps</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between border-t border-[#e6d9ce] pt-1.5">
            <span className="font-mono text-[9px] text-[#4d4845] tabular-nums">EUR/USD 1.0842</span>
            <span className="bg-[#0d7680] px-2 py-0.5 text-[9px] font-bold tracking-[0.04em] text-white">
              READ BRIEF
            </span>
          </div>
        </div>
      </div>

      {/* Hairline Broadsheet Footer */}
      <div className="flex items-center justify-between border-t border-[#ccc1b7] pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#66605c]">
        <span>SALMON · PRINT</span>
        <span>#FFF1E5</span>
      </div>
    </div>
  );
}
