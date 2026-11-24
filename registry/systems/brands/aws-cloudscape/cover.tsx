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
        backgroundColor: "#f2f3f3",
        color: "#000716",
      }}
      className={`${shellClass} ring-1 ring-[#d5dbdb] ring-inset`}
    >
      {/* Persistent Slate-Blue TopNavigation Bar */}
      <div className="flex items-center justify-between gap-2 rounded-[8px] bg-[#0f1b2a] px-2.5 py-1.5 text-[#f2f5f8]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#ec7211] text-[8px] font-bold text-[#0f1b2a]">
            S
          </span>
          <span className="font-mono text-[9px] font-semibold tracking-[0.1em]">{catalogNo}</span>
        </div>
        <div className="hidden flex-1 items-center rounded-[4px] border border-[#2e4259] bg-[#162436] px-2 py-0.5 text-[7.5px] text-[#9eb1c7] sm:flex">
          Search services [Alt+S]
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full border border-[#2e4259] bg-[#162436] px-1.5 py-0.5 font-mono text-[8px] text-[#8ac4f8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#29ad32]" />
          us-east-1
        </span>
      </div>

      {/* AppLayout Miniature: Collapsible Service Nav + Flashbar + Container + SplitPanel */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1.5">
        {/* Left Collapsible Service Nav */}
        <div className="col-span-3 flex flex-col justify-between rounded-[10px] border border-[#d5dbdb] bg-[#ffffff] p-1.5 shadow-[0_1px_2px_rgba(0,7,22,0.04)]">
          <div className="space-y-1">
            <div className="px-1 font-mono text-[7px] font-bold tracking-[0.08em] text-[#596573] uppercase">
              Services
            </div>
            <div className="flex items-center gap-1 rounded-[5px] border-l-2 border-[#0972d3] bg-[#eaf3fc] px-1.5 py-1 text-[8px] font-bold text-[#065fb0]">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-[#ec7211]" />
              <span>Compute</span>
            </div>
            <div className="px-1.5 py-0.5 text-[8px] font-semibold text-[#414d5c]">Buckets</div>
            <div className="px-1.5 py-0.5 text-[8px] font-semibold text-[#414d5c]">VPC Mesh</div>
            <div className="px-1.5 py-0.5 text-[8px] font-semibold text-[#414d5c]">IAM Roles</div>
          </div>
          <div className="mt-1 border-t border-[#d5dbdb] pt-1 font-mono text-[7px] text-[#596573]">
            AZ · 3/3 OK
          </div>
        </div>

        {/* Right Main Console Column */}
        <div className="col-span-9 space-y-1.5">
          {/* Stacked Flashbar */}
          <div className="flex items-center justify-between rounded-[6px] border border-[#037f0c] bg-[#e9f7ec] px-2 py-1 text-[8px] font-semibold text-[#036b12]">
            <span className="truncate">Flashbar · 24 nodes healthy</span>
            <span className="shrink-0 font-mono text-[7.5px]">SYNCED</span>
          </div>

          {/* Visual Refresh Container with Compute Rows */}
          <div className="space-y-1.5 rounded-[12px] border border-[#d5dbdb] bg-[#ffffff] p-2 shadow-[0_2px_8px_rgba(0,7,22,0.06)]">
            <div className="flex items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold tracking-[-0.01em] text-[#000716]">
                  Instances (14)
                </span>
                <span className="rounded-[4px] bg-[#fff4eb] px-1 py-0.5 font-mono text-[7px] font-bold text-[#a84300]">
                  arm64
                </span>
              </div>
              <span className="rounded-full bg-[#0972d3] px-2 py-0.5 text-[8px] font-bold text-[#ffffff]">
                Launch
              </span>
            </div>

            <div className="space-y-1 font-mono text-[8px]">
              <div className="flex items-center justify-between rounded-[5px] border border-[#0972d3] bg-[#eaf3fc] px-2 py-1 text-[#000716]">
                <span className="font-semibold">sg-09a4f2</span>
                <span className="font-sans text-[8px] font-bold text-[#036b12]">● Running</span>
              </div>
              <div className="flex items-center justify-between rounded-[5px] bg-[#fafafa] px-2 py-1 text-[#414d5c]">
                <span>sg-07c2e1</span>
                <span className="font-sans text-[8px] font-bold text-[#804d00]">● Scaling</span>
              </div>
            </div>

            {/* Bottom SplitPanel Drawer Preview */}
            <div className="flex items-center justify-between rounded-[6px] border border-[#d5dbdb] bg-[#fafafa] px-2 py-1 font-mono text-[7.5px] text-[#414d5c]">
              <span>SPLIT PANEL · 10.24.0.0/16</span>
              <span className="font-bold text-[#065fb0]">c7g.2xl</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Spec Strip */}
      <div className="flex items-center justify-between border-t border-[#d5dbdb] pt-2 font-mono text-[9px] tracking-[0.12em] text-[#596573]">
        <span>STRATAGRID · CONSOLE</span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#0972d3]" />
          <span className="h-2 w-2 rounded-full bg-[#ec7211]" />
          <span>#0972D3</span>
        </span>
      </div>
    </div>
  );
}
