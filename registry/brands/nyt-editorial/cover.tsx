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
        color: "#121212",
        fontFamily:
          '"Libre Franklin", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#dfdfda] ring-inset`}
    >
      {/* Top Broadsheet Double-Rule Masthead */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.12em] text-[#555555]">
          <span>{catalogNo}</span>
          <span>VOL. CLXXV · DATA DESK</span>
        </div>

        <div className="border-t-2 border-[#121212] pt-[3px]">
          <div className="border-t border-b border-[#121212] border-b-[#dfdfda] py-1.5 text-center">
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              className="text-[15px] leading-none font-bold tracking-[-0.02em] text-[#121212]"
            >
              The Metropolitan Chronicle
            </div>
          </div>
        </div>
      </div>

      {/* Center: Vertical-Hairline Broadsheet Lead + Mini Forecast Needle */}
      <div className="my-auto grid grid-cols-12 gap-2.5 py-1.5">
        <div className="col-span-7 flex flex-col justify-between border-r border-[#d6d6d0] pr-2.5">
          <div>
            <div className="flex items-center gap-1 text-[7.5px] font-bold tracking-[0.08em] text-[#991b1b] uppercase">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#b91c1c]" />
              <span>LIVE · ELECTION DESK</span>
            </div>
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              className="mt-1 text-[14.5px] leading-[1.1] font-bold tracking-[-0.02em] text-[#121212]"
            >
              Suburban precincts tilt close governor race
            </div>
            <p className="mt-1.5 text-[8.5px] leading-[1.38] text-[#363636]">
              Early mail-in tallies narrow rural margin as turnout hits decade high.
            </p>
          </div>
          <div className="mt-2 inline-flex w-fit items-center rounded-[3px] bg-[#326891] px-2 py-0.5 text-[7.5px] font-semibold text-[#ffffff]">
            Subscribe
          </div>
        </div>

        {/* Right Column: Clean-Room Semi-Circular Forecast Needle */}
        <div className="col-span-5 flex flex-col justify-between bg-[#f7f7f5] p-2">
          <div className="text-[7.5px] font-bold tracking-[0.06em] text-[#1f4b6e] uppercase">
            FORECAST
          </div>
          <svg viewBox="0 0 110 64" className="my-1 h-[48px] w-full" aria-hidden="true">
            <path
              d="M 12 56 A 43 43 0 0 1 42 15"
              fill="none"
              stroke="#1d5b8c"
              strokeWidth="8"
              strokeLinecap="butt"
            />
            <path
              d="M 42 15 A 43 43 0 0 1 68 15"
              fill="none"
              stroke="#7c5200"
              strokeWidth="8"
              strokeLinecap="butt"
            />
            <path
              d="M 68 15 A 43 43 0 0 1 98 56"
              fill="none"
              stroke="#b42318"
              strokeWidth="8"
              strokeLinecap="butt"
            />
            <line x1="55" y1="56" x2="34" y2="23" stroke="#121212" strokeWidth="2.4" />
            <circle cx="55" cy="56" r="3.5" fill="#121212" />
          </svg>
          <div className="text-center font-mono text-[8px] font-bold text-[#17486e]">
            68% CIVIC BLUE
          </div>
        </div>
      </div>

      {/* Bottom Broadsheet Double-Rule Colophon */}
      <div className="border-t border-[#dfdfda] pt-2">
        <div className="flex items-center justify-between font-mono text-[8.5px] font-semibold tracking-[0.08em] text-[#555555]">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 bg-[#121212]" />
            <span className="inline-block h-2 w-2 bg-[#326891]" />
            <span className="inline-block h-2 w-2 bg-[#b91c1c]" />
            <span className="ml-0.5 text-[#121212]">DOUBLE-RULE</span>
          </div>
          <span className="font-bold text-[#1f4b6e]">#326891</span>
        </div>
      </div>
    </div>
  );
}
