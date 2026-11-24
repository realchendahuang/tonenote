export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#131313", color: "#ffffff" }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      {/* Acid editorial gradient top slash */}
      <span
        aria-hidden="true"
        style={{ background: "linear-gradient(90deg, #5200ff 0%, #e5127d 52%, #3cffd0 100%)" }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5"
      />

      <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
        <span className="tracking-[0.14em] text-white/60">{catalogNo}</span>
        <span className="rounded-[2px] bg-[#3cffd0] px-1.5 py-0.5 text-[9px] font-bold text-[#0a1a16]">
          STORY STREAM
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-[28px] leading-[0.88] font-black tracking-[-0.05em] text-white uppercase sm:text-[30px]">
            THE <span className="border-b-[3px] border-[#ffea00] pb-0.5">FEED.</span>
          </div>
          <span className="font-mono text-[9px] font-bold text-[#ffea00]">LIVE // 408</span>
        </div>

        {/* Asymmetric Editorial Verdict + Storystream Grid */}
        <div className="grid grid-cols-12 gap-2">
          {/* Left Duotone Review Plate + Monumental Score Stamp */}
          <div
            style={{
              background: "linear-gradient(150deg, #5200ff 0%, #2a0082 70%, #170042 100%)",
            }}
            className="relative col-span-5 flex flex-col justify-between rounded-[2px] border border-white/15 p-2"
          >
            <span className="self-end rounded-[2px] border border-[#131313] bg-[#3cffd0] px-1.5 py-0.5 font-mono text-[12px] leading-none font-black text-[#0a1a16]">
              9.0
            </span>
            <div className="mt-4 space-y-0.5">
              <div className="font-mono text-[8px] font-bold tracking-wider text-[#ffea00] uppercase">
                REVIEW
              </div>
              <div className="text-[10px] leading-tight font-bold text-white">
                Studio Planar ANC
              </div>
            </div>
          </div>

          {/* Right Numbered Live Dispatches */}
          <div className="col-span-7 space-y-1.5 border-l-[2px] border-[#e5127d] bg-[#1c1c1f] p-2">
            {[
              { no: "01", time: "11:48", text: "14W fanless AI silicon", dot: "#3cffd0" },
              { no: "02", time: "10:31", text: "USB4 v2 8K RAW SSD", dot: "#a88bff" },
              { no: "03", time: "09:14", text: "Chat bridge mandate", dot: "#ffea00" },
            ].map((item) => (
              <div
                key={item.no}
                className="flex items-baseline gap-1.5 border-b border-white/8 pb-1 last:border-b-0 last:pb-0"
              >
                <span
                  style={{ color: item.dot }}
                  className="font-mono text-[8.5px] font-bold tabular-nums"
                >
                  {item.no}
                </span>
                <span className="truncate text-[9.5px] font-semibold text-white/90">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/60">
        <span>ACID · ZINE</span>
        <span>#5200FF</span>
      </div>
    </div>
  );
}
