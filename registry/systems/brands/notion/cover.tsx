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
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-4 w-4 text-[#37352f]"
            aria-hidden="true"
          >
            <rect
              x="3.25"
              y="3.25"
              width="17.5"
              height="17.5"
              rx="4"
              stroke="currentColor"
              strokeWidth="1.9"
            />
            <path
              d="M3.5 9.25H20.5M10.25 9.25V20.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <rect x="6" y="12.25" width="2" height="2" rx="0.6" fill="currentColor" />
            <path
              d="M13.25 13.25H17.5M13.25 16.5H16.25"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <span className="tracking-[0.12em] text-[#787774]">{catalogNo}</span>
        </div>
        <span className="rounded-[4px] bg-[#0075de] px-2 py-0.5 font-sans text-[8.5px] font-medium text-[#ffffff]">
          Share
        </span>
      </div>

      {/* Notion Paper Shell: Warm Cream Sidebar (#f7f6f3) + Clean Paper Canvas + Vertical-Rule Table */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1.5">
        {/* Left Warm Paper Sidebar */}
        <div className="col-span-4 flex flex-col justify-between rounded-[4px] border border-[#ecebe9] bg-[#f7f6f3] p-2">
          <div className="space-y-0.5">
            <div className="px-1 pb-0.5 text-[7.5px] font-medium text-[#787774]">Teamspace</div>
            <div className="rounded-[3px] bg-[rgba(55,53,47,0.08)] px-1.5 py-1 text-[8.5px] font-medium text-[#37352f]">
              Q4 Roadmap
            </div>
            <div className="px-1.5 py-0.5 text-[8px] text-[#787774]">Product Wiki</div>
            <div className="px-1.5 py-0.5 text-[8px] text-[#787774]">Release Notes</div>
            <div className="px-1.5 py-0.5 text-[8px] text-[#787774]">Team Tasks</div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-[3px] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[7.5px] text-[#787774] ring-1 ring-[#e9e9e7]">
            <span>Search</span>
            <span>⌘K</span>
          </div>
        </div>

        {/* Right Pure White Paper Canvas with Borderless Callout & Vertical-Rule Database */}
        <div className="col-span-8 flex flex-col gap-1.5 rounded-[4px] border border-[#ecebe9] bg-[#ffffff] p-2.5">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[9px] text-[#a39e98]">⋮⋮</span>
            <span className="text-[14px] leading-tight font-bold tracking-[-0.02em] text-[#37352f]">
              Q4 Product Spec
            </span>
          </div>

          {/* Official Borderless Warm Yellow Callout (#faf3dd) */}
          <div className="flex items-center gap-1.5 rounded-[4px] bg-[#faf3dd] px-2 py-1.5 text-[8.5px] text-[#37352f]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#c29343]" />
            <span className="truncate font-medium">Type / for blocks, tables & callouts</span>
          </div>

          {/* Compact Inline Database Table with Notion Vertical Cell Rules */}
          <div className="overflow-hidden rounded-[4px] border border-[#e9e9e7]">
            <div className="grid grid-cols-12 divide-x divide-[#ecebe9] border-b border-[#ecebe9] bg-[#f7f6f3] text-[7.5px] font-medium text-[#787774]">
              <span className="col-span-7 px-2 py-1">Aa Deliverable</span>
              <span className="col-span-5 px-2 py-1">Status</span>
            </div>
            <div className="divide-y divide-[#ecebe9] text-[8.5px]">
              <div className="grid grid-cols-12 items-center divide-x divide-[#ecebe9]">
                <span className="col-span-7 truncate px-2 py-1 font-medium text-[#37352f]">
                  Sync Engine
                </span>
                <span className="col-span-5 px-2 py-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eef3ed] px-1.5 py-0.5 text-[7.5px] font-medium text-[#548164]">
                    <span className="h-1 w-1 rounded-full bg-[#548164]" />
                    Done
                  </span>
                </span>
              </div>
              <div className="grid grid-cols-12 items-center divide-x divide-[#ecebe9]">
                <span className="col-span-7 truncate px-2 py-1 font-medium text-[#37352f]">
                  Wiki AI Q&A
                </span>
                <span className="col-span-5 px-2 py-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#e9f3f7] px-1.5 py-0.5 text-[7.5px] font-medium text-[#487ca5]">
                    <span className="h-1 w-1 rounded-full bg-[#487ca5]" />
                    Active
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
