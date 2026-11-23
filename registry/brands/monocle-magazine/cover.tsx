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
        backgroundColor: "#f8f4eb",
        color: "#141311",
        fontFamily:
          '"DM Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d8d0c0] ring-inset`}
    >
      {/* Top Issue Colophon & Print Masthead */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.12em] text-[#524d44]">
          <span>{catalogNo}</span>
          <span className="bg-[#966600] px-1.5 py-[1px] text-[#ffffff]">ISSUE 188</span>
        </div>

        <div className="border-t-2 border-[#141311] pt-1.5">
          <div className="flex items-baseline justify-between gap-2 border-b border-[#d8d0c0] pb-1.5">
            <div
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="text-[15.5px] leading-none font-bold tracking-[-0.015em] text-[#141311]"
            >
              MERIDIAN DISPATCH
            </div>
            <span className="font-mono text-[7.5px] font-semibold tracking-[0.08em] text-[#6b4700]">
              ZURICH · TOKYO
            </span>
          </div>
        </div>
      </div>

      {/* Center: Crisp White Print-Dispatch Plate on Warm Archival Cream */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1.5">
        <div className="col-span-7 flex flex-col justify-between border border-[#d8d0c0] bg-[#ffffff] p-2">
          <div>
            <div className="flex items-center gap-1.5 text-[7.5px] font-bold tracking-[0.1em] text-[#163454] uppercase">
              <span className="inline-block h-1.5 w-1.5 bg-[#1d4269]" />
              <span>ZURICH · AFFAIRS</span>
            </div>
            <div
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="mt-1 text-[13.5px] leading-[1.15] font-bold tracking-[-0.015em] text-[#141311]"
            >
              Alpine rail corridors reshape European night trade
            </div>
            <p className="mt-1 text-[8px] leading-[1.35] text-[#33302a]">
              Cross-border sleeper timetables return as regional diplomacy pivots to freight speed.
            </p>
          </div>
          <div className="mt-1.5 flex items-center justify-between border-t border-[#efe9dc] pt-1 font-mono text-[7.5px] text-[#524d44]">
            <span>P. 024 · FOLIO</span>
            <span className="font-bold text-[#154735]">LISBON · SINGAPORE</span>
          </div>
        </div>

        {/* Right Column: Mini Bureau Stack + Print Index */}
        <div className="col-span-5 flex flex-col justify-between gap-1.5">
          <div className="border border-[#d8d0c0] bg-[#efe9dc] p-2">
            <div className="text-[7px] font-bold tracking-[0.1em] text-[#154735] uppercase">
              TOKYO · DESIGN
            </div>
            <div
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              className="mt-0.5 text-[10.5px] leading-[1.2] font-semibold text-[#141311]"
            >
              Timber civic halls built for a century
            </div>
          </div>

          <div className="border border-[#d8d0c0] bg-[#ffffff] p-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 bg-[#b5261e] px-1.5 py-[1px] text-[7px] font-bold tracking-[0.08em] text-[#ffffff] uppercase">
                <span className="inline-block h-1 w-1 rounded-full bg-[#ffffff]" />
                ON AIR
              </span>
              <span className="font-mono text-[7.5px] font-semibold text-[#524d44]">24/7</span>
            </div>
            <div className="mt-1 text-[8.5px] font-bold text-[#141311]">The Global Brief</div>
            <div className="mt-1 h-1 w-full bg-[#e8e1d2]">
              <div className="h-full w-[58%] bg-[#966600]" />
            </div>
            <div className="mt-1 flex items-center justify-between font-mono text-[7px] text-[#524d44]">
              <span>14:22</span>
              <span>28:40</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Archival Colophon & Mini Radio Footer Strip */}
      <div className="border-t border-[#d8d0c0] pt-2">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.08em] text-[#524d44]">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 bg-[#141311]" />
            <span className="inline-block h-2 w-2 bg-[#966600]" />
            <span className="inline-block h-2 w-2 bg-[#b5261e]" />
            <span className="inline-block h-2 w-2 bg-[#1d5c45]" />
            <span className="ml-0.5 text-[#141311]">MERIDIAN RADIO 24</span>
          </div>
          <span className="font-bold text-[#6b4700]">#966600</span>
        </div>
      </div>
    </div>
  );
}
