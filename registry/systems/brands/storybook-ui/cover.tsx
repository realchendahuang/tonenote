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
        backgroundColor: "#f6f9fc",
        color: "#1e242b",
      }}
      className={`${shellClass} ring-1 ring-[#d8e2ec] ring-inset`}
    >
      {/* Top Catalog & Official Storybook Hot Pink / Sky Blue Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#52606d]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#f3b5cc] bg-[#fdf0f5] px-2 py-0.5 text-[9px] font-bold text-[#b0104a]">
          <span className="h-2 w-2 rounded-full bg-[#ff4785]" />
          <span>WORKSHOP · v8</span>
        </span>
      </div>

      {/* Center Mini 3-Pane Storybook Manager Workshop */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-bold tracking-[0.08em] text-[#026aa7] uppercase">
              STORYBENCH · NUNITO SANS
            </div>
            <div className="text-[20px] leading-[1.08] font-extrabold tracking-[-0.025em] text-[#1e242b]">
              Story Workshop
            </div>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff4785]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1ea7fd]" />
          </div>
        </div>

        {/* 3-Pane Explorer + Canvas + Bottom Controls/Actions */}
        <div className="overflow-hidden rounded-[8px] border border-[#d8e2ec] bg-[#ffffff] shadow-[0_2px_10px_rgba(30,36,43,0.08)]">
          <div className="grid grid-cols-12">
            {/* Explorer Tree Sidebar */}
            <div className="col-span-5 space-y-1 border-r border-[#d8e2ec] bg-[#f6f9fc] p-2 text-[7.5px]">
              <div className="flex items-center gap-1 font-mono text-[7px] font-bold tracking-wider text-[#52606d] uppercase">
                <span className="h-2 w-1 rounded-[1px] bg-[#ff4785]" />
                <span>STORIES</span>
              </div>
              <div className="flex items-center gap-1 font-semibold text-[#6d28d9]">
                <span className="h-1.5 w-1.5 rounded-[2px] bg-[#6d28d9]" />
                <span>Button</span>
              </div>
              <div className="rounded-[4px] bg-[#026aa7] px-1.5 py-0.5 font-semibold text-[#ffffff]">
                Primary
              </div>
              <div className="px-1.5 py-0.5 text-[#52606d]">Outline</div>
            </div>

            {/* Canvas Stage + Toolbar */}
            <div className="col-span-7 flex flex-col justify-between">
              <div className="flex items-center justify-between border-b border-[#d8e2ec] px-2 py-1 text-[7.5px] font-semibold">
                <span className="text-[#026aa7]">Canvas</span>
                <span className="font-mono text-[#52606d]">100% · Grid</span>
              </div>
              <div
                style={{
                  backgroundImage: "radial-gradient(rgba(30, 36, 43, 0.16) 1px, transparent 1px)",
                  backgroundSize: "10px 10px",
                }}
                className="flex items-center justify-center py-3"
              >
                <span className="rounded-[5px] bg-[#c41455] px-2.5 py-1 text-[8px] font-bold text-[#ffffff] shadow-[0_2px_6px_rgba(255,71,133,0.34)]">
                  Deploy Story
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Addon Strip */}
          <div className="flex items-center justify-between border-t border-[#d8e2ec] bg-[#edf3f8] px-2.5 py-1 text-[7.5px] font-semibold">
            <div className="flex items-center gap-2.5">
              <span className="border-b-[1.5px] border-[#026aa7] pb-0.5 text-[#026aa7]">
                Controls 4
              </span>
              <span className="text-[#52606d]">Actions 2</span>
              <span className="text-[#146c43]">Tests 5✓</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#d8e2ec] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#52606d]">
        <span>HOT PINK · BLUE</span>
        <span className="font-bold text-[#c41455]">#FF4785</span>
      </div>
    </div>
  );
}
