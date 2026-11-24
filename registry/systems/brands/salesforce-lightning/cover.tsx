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
      className={`${shellClass} ring-1 ring-[#c9c9c9] ring-inset`}
    >
      {/* Lightning Global Navigation Chrome (3x3 Waffle + Tabs w/ #0176d3 Active Bar) */}
      <div className="overflow-hidden rounded-[6px] border border-[#c9c9c9] bg-[#ffffff] shadow-[0_1px_3px_rgba(3,45,96,0.06)]">
        <div className="flex items-center justify-between gap-2 border-b border-[#e0e0e0] px-2.5 py-1.5">
          <div className="flex items-center gap-2">
            {/* 3x3 App Launcher Waffle */}
            <div className="grid grid-cols-3 gap-[2px]" aria-hidden="true">
              {Array.from({ length: 9 }).map((_, idx) => (
                <span key={idx} className="h-[3px] w-[3px] rounded-full bg-[#595959]" />
              ))}
            </div>
            <span className="text-[9.5px] font-bold tracking-tight text-[#032d60]">Sales</span>
            <div className="ml-1 flex items-center gap-2 text-[8px] font-semibold">
              <span className="text-[#595959]">Home</span>
              <span className="border-b-2 border-[#0176d3] pb-[1px] font-bold text-[#015ba3]">
                Opportunities
              </span>
              <span className="hidden text-[#595959] sm:inline">Accounts</span>
            </div>
          </div>
          <span className="rounded-[4px] bg-[#eef4ff] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#015ba3]">
            {catalogNo}
          </span>
        </div>
      </div>

      {/* Center Multi-Object Record Highlights Card + Interlocking Chevron Path */}
      <div className="my-auto space-y-2 py-1">
        <div className="space-y-2 rounded-[8px] border border-[#c9c9c9] bg-[#ffffff] p-2.5 shadow-[0_2px_6px_rgba(3,45,96,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#a85800] font-mono text-[8.5px] font-bold text-[#ffffff]">
                OP
              </span>
              <div>
                <div className="text-[7.5px] font-bold tracking-[0.06em] text-[#595959] uppercase">
                  OPPORTUNITY · OPP-8841
                </div>
                <div className="text-[11px] leading-tight font-bold text-[#181818]">
                  Northstar FY27 Expansion
                </div>
              </div>
            </div>
            <span className="rounded-[4px] bg-[#0176d3] px-1.5 py-0.5 text-[7.5px] font-bold text-[#ffffff]">
              Mark Complete
            </span>
          </div>

          {/* 4-Column Highlights Strip */}
          <div className="grid grid-cols-4 gap-1.5 rounded-[5px] bg-[#f8f9fb] px-2 py-1 text-[7.5px]">
            <div>
              <div className="text-[#595959]">Amount</div>
              <div className="font-mono font-bold text-[#032d60]">$480K</div>
            </div>
            <div>
              <div className="text-[#595959]">Close</div>
              <div className="font-mono font-bold text-[#181818]">Dec 18</div>
            </div>
            <div>
              <div className="text-[#595959]">Prob.</div>
              <div className="font-mono font-bold text-[#1c6e3b]">85%</div>
            </div>
            <div>
              <div className="text-[#595959]">Owner</div>
              <div className="font-semibold text-[#181818]">Lin Yue</div>
            </div>
          </div>

          {/* Iconic Interlocking Chevron Stage Path */}
          <div className="grid grid-cols-4 pt-0.5">
            <span
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 0 100%)",
              }}
              className="rounded-l-full bg-[#1c6e3b] py-1 pr-2 pl-1 text-center text-[7.5px] font-bold text-[#ffffff]"
            >
              ✓ Qual
            </span>
            <span
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 0 100%, 6px 50%)",
                marginLeft: "-4px",
              }}
              className="bg-[#1c6e3b] py-1 pr-2 pl-2 text-center text-[7.5px] font-bold text-[#ffffff]"
            >
              ✓ Prop
            </span>
            <span
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 6px) 0, 100% 50%, calc(100% - 6px) 100%, 0 100%, 6px 50%)",
                marginLeft: "-4px",
              }}
              className="bg-[#0176d3] py-1 pr-2 pl-2 text-center text-[7.5px] font-bold text-[#ffffff]"
            >
              Negot
            </span>
            <span
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 6px 50%)",
                marginLeft: "-4px",
              }}
              className="rounded-r-full bg-[#eef4ff] py-1 pr-1 pl-2 text-center text-[7.5px] font-bold text-[#015ba3]"
            >
              Won
            </span>
          </div>
        </div>
      </div>

      {/* Docked Bottom Lightning Utility Bar */}
      <div className="flex items-center justify-between rounded-[5px] border border-[#c9c9c9] bg-[#ffffff] px-2.5 py-1.5 font-mono text-[8.5px] text-[#444444]">
        <div className="flex items-center gap-2.5">
          <span className="flex items-center gap-1 font-sans font-bold text-[#1c6e3b]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1c6e3b]" />
            Omni-Channel
          </span>
          <span className="font-sans text-[#595959]">Notes</span>
          <span className="font-sans text-[#595959]">History</span>
        </div>
        <span className="font-bold text-[#015ba3]">#0176D3</span>
      </div>
    </div>
  );
}
