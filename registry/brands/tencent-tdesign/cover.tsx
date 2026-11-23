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
        backgroundColor: "#f3f3f3",
        color: "#181818",
      }}
      className={`${shellClass} ring-1 ring-[#181818]/10 ring-inset`}
    >
      {/* Top Catalog & Multi-Terminal Tag */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#595959]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#b5c7ff] bg-[#f2f3ff] px-2 py-0.5 text-[9px] font-bold text-[#0047bd]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0052d9]" />
          <span>WEB · MINI-PROG</span>
        </span>
      </div>

      {/* Center Unified Desktop + Mini-Program Dual Card Plate */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#595959] uppercase">
              HARBORGRID CLOUD
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.02em] text-[#181818]">
              TDesign 8px
            </div>
          </div>
          <span className="rounded-[3px] bg-[#0052d9] px-2.5 py-1 text-[10px] font-semibold text-[#ffffff]">
            Release
          </span>
        </div>

        {/* Dual-Terminal Synchronized Cards (Desktop 6px + Mini-Program 9px) */}
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-7 rounded-[6px] border border-[#e7e7e7] bg-[#ffffff] p-2.5">
            <div className="flex items-center justify-between font-mono text-[8px] font-semibold text-[#595959]">
              <span>WEB CONSOLE</span>
              <span className="text-[#146b46]">100%</span>
            </div>
            <div className="mt-1.5 text-[10.5px] font-bold text-[#181818]">Multi-Cloud Hub</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#eeeeee]">
              <div className="h-full w-4/5 rounded-full bg-[#0052d9]" />
            </div>
            <div className="mt-2 flex items-center justify-between text-[8.5px] text-[#595959]">
              <span>r-md · 6px</span>
              <span className="rounded-[3px] bg-[#e3f9e9] px-1.5 py-0.5 font-semibold text-[#146b46]">
                Active
              </span>
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-[9px] border border-[#dcdcdc] bg-[#ffffff] p-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[7.5px] font-bold text-[#0052d9]">MINI</span>
              <span className="inline-flex h-3 items-center gap-0.5 rounded-full border border-[#dcdcdc] px-1">
                <span className="h-1 w-1 rounded-full bg-[#181818]" />
                <span className="h-1 w-1 rounded-full bg-[#181818]" />
              </span>
            </div>
            <div className="my-1 space-y-1">
              <div className="h-1.5 w-full rounded-[2px] bg-[#f2f3ff]" />
              <div className="h-1.5 w-3/4 rounded-[2px] bg-[#eeeeee]" />
            </div>
            <div className="rounded-[3px] bg-[#0052d9] py-0.5 text-center text-[8px] font-semibold text-[#ffffff]">
              Approve
            </div>
          </div>
        </div>

        {/* 8px Spacing Rhythm Scale Strip */}
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[8px] text-[#4b4b4b]">
          <div className="rounded-[3px] border border-[#e7e7e7] bg-[#ffffff] py-1 text-center">
            8px
          </div>
          <div className="rounded-[3px] border border-[#e7e7e7] bg-[#ffffff] py-1 text-center">
            16px
          </div>
          <div className="rounded-[3px] border border-[#e7e7e7] bg-[#ffffff] py-1 text-center">
            24px
          </div>
          <div className="rounded-[3px] bg-[#181818] py-1 text-center font-bold text-[#f3f3f3]">
            #181818
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="flex items-center justify-between border-t border-[#dcdcdc] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#595959]">
        <span>3/6/9PX · 8PX GRID</span>
        <span className="font-bold text-[#0052d9]">#0052D9</span>
      </div>
    </div>
  );
}
