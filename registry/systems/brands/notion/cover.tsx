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
        color: "#37352f",
      }}
      className={`${shellClass} ring-1 ring-[#e9e9e7] ring-inset`}
    >
      {/* Top Notion Breadcrumb & Share Bar */}
      <div className="flex items-center justify-between border-b border-[#ecebe9] pb-2 font-mono text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-[4px] border border-[#d3d1cb] bg-[#f7f6f3] text-[9px] font-bold text-[#37352f]">
            N
          </span>
          <span className="tracking-[0.12em] text-[#787774]">{catalogNo}</span>
        </div>
        <span className="rounded-[5px] bg-[#0075de] px-2 py-0.5 font-sans text-[8.5px] font-semibold text-[#ffffff]">
          Share
        </span>
      </div>

      {/* Notion Paper Shell: Warm Stone Sidebar + Block Editor + Inline Database */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1.5">
        {/* Left Warm Stone Sidebar */}
        <div className="col-span-4 flex flex-col justify-between rounded-[6px] border border-[#ecebe9] bg-[#f7f6f3] p-2">
          <div className="space-y-1">
            <div className="truncate text-[8px] font-semibold text-[#787774]">WORKSPACE</div>
            <div className="rounded-[4px] bg-[rgba(55,53,47,0.08)] px-1.5 py-1 text-[8.5px] font-semibold text-[#37352f]">
              Q4 Roadmap
            </div>
            <div className="px-1.5 py-0.5 text-[8px] text-[#787774]">Product Wiki</div>
            <div className="px-1.5 py-0.5 text-[8px] text-[#787774]">Release Notes</div>
            <div className="px-1.5 py-0.5 text-[8px] text-[#787774]">Team Tasks</div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-[4px] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[7.5px] text-[#787774] ring-1 ring-[#e9e9e7]">
            <span>Search</span>
            <span>⌘K</span>
          </div>
        </div>

        {/* Right Paper Canvas with Drag Handle, Warm Callout & Database Table */}
        <div className="col-span-8 flex flex-col gap-1.5 rounded-[6px] border border-[#ecebe9] bg-[#ffffff] p-2.5">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[9px] text-[#b4b3ae]">⋮⋮</span>
            <span className="text-[14px] leading-tight font-bold tracking-[-0.02em] text-[#37352f]">
              Q4 Product Spec
            </span>
          </div>

          {/* Warm Callout Block */}
          <div className="flex items-center gap-1.5 rounded-[5px] bg-[#fbf3db] px-2 py-1.5 text-[8.5px] text-[#402c1b]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#dfab01]" />
            <span className="truncate font-medium">Type / for blocks, tables & callouts</span>
          </div>

          {/* Compact Inline Database Table */}
          <div className="overflow-hidden rounded-[5px] border border-[#ecebe9]">
            <div className="grid grid-cols-12 border-b border-[#ecebe9] bg-[#f7f6f3] px-2 py-1 text-[7.5px] font-semibold text-[#787774]">
              <span className="col-span-7">Deliverable</span>
              <span className="col-span-5 text-right">Status</span>
            </div>
            <div className="divide-y divide-[#f1f1ef] text-[8.5px]">
              <div className="grid grid-cols-12 items-center px-2 py-1">
                <span className="col-span-7 truncate font-medium text-[#37352f]">Sync Engine</span>
                <span className="col-span-5 text-right">
                  <span className="rounded-[4px] bg-[#d0f4d8] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#1c5c2e]">
                    • Ship
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-12 items-center px-2 py-1">
                <span className="col-span-7 truncate font-medium text-[#37352f]">Wiki AI Q&A</span>
                <span className="col-span-5 text-right">
                  <span className="rounded-[4px] bg-[#e6f3fe] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#005eb3]">
                    • Active
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="flex items-center justify-between border-t border-[#ecebe9] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#787774]">
        <span>PAPER · BLOCKS</span>
        <span>#37352F</span>
      </div>
    </div>
  );
}
