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
      {/* Sky-Blue CRM Utility Strip */}
      <div className="flex items-center justify-between rounded-[6px] border border-[#c9c9c9] bg-[#eef4ff] px-2.5 py-1 font-mono text-[9.5px] tracking-[0.12em] text-[#015ba3]">
        <span>{catalogNo}</span>
        <span className="font-sans text-[8.5px] font-bold">OMNI · ONLINE</span>
      </div>

      {/* Center Multi-Object Record Header + Chevron Stage Path Stepper */}
      <div className="my-auto space-y-2 py-1">
        {/* Record Header Card */}
        <div className="space-y-2 rounded-[8px] border border-[#c9c9c9] bg-[#ffffff] p-2.5 shadow-[0_2px_6px_rgba(3,45,96,0.08)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-[5px] bg-[#a85800] font-mono text-[9px] font-bold text-[#ffffff]">
                OP
              </span>
              <div>
                <div className="text-[8px] font-bold tracking-[0.06em] text-[#595959] uppercase">
                  OPPORTUNITY
                </div>
                <div className="text-[11px] leading-tight font-bold text-[#181818]">
                  Northstar FY27
                </div>
              </div>
            </div>
            <span className="font-mono text-[10px] font-bold text-[#032d60]">$480K</span>
          </div>

          {/* Iconic Stage Path Chevron Stepper */}
          <div className="grid grid-cols-4 gap-1 pt-0.5">
            <span className="rounded-l-full bg-[#1c6e3b] py-1 text-center text-[7.5px] font-bold text-[#ffffff]">
              ✓ Qual
            </span>
            <span className="bg-[#1c6e3b] py-1 text-center text-[7.5px] font-bold text-[#ffffff]">
              ✓ Prop
            </span>
            <span className="bg-[#0176d3] py-1 text-center text-[7.5px] font-bold text-[#ffffff]">
              Negot
            </span>
            <span className="rounded-r-full bg-[#eef4ff] py-1 text-center text-[7.5px] font-bold text-[#015ba3]">
              Won
            </span>
          </div>

          {/* Multi-Object Highlights Strip */}
          <div className="flex items-center justify-between border-t border-[#e0e0e0] pt-1.5 text-[8px] text-[#595959]">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-[2px] bg-[#4b57cf]" />
              <span className="h-2 w-2 rounded-[2px] bg-[#a85800]" />
              <span className="h-2 w-2 rounded-[2px] bg-[#0d7a64]" />
              <span className="ml-0.5 font-mono">Q4 · 85%</span>
            </div>
            <span className="rounded-[4px] bg-[#0176d3] px-1.5 py-0.5 font-semibold text-[#ffffff]">
              Mark Complete
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Spec Strip */}
      <div className="flex items-center justify-between border-t border-[#c9c9c9] pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-[#595959]">
        <span>SLDS · PATH · CRM</span>
        <span>#0176D3</span>
      </div>
    </div>
  );
}
