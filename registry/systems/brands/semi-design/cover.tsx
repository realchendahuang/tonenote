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
        backgroundColor: "#f9f9f9",
        color: "#1c1f23",
      }}
      className={`${shellClass} ring-1 ring-[#1c1f23]/10 ring-inset`}
    >
      {/* Top Semi Console Bar */}
      <div className="flex items-center justify-between border-b border-[rgba(28,31,35,0.08)] pb-2 font-mono text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#0064fa] text-[9px] font-bold text-[#ffffff]">
            O
          </span>
          <span className="font-semibold tracking-[0.12em] text-[#52565c]">{catalogNo}</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[rgba(46,50,56,0.06)] px-2 py-0.5 text-[9px] font-semibold text-[#1c1f23]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0064fa]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#00897b]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#4f46e5]" />
          <span>MULTI-SKIN</span>
        </span>
      </div>

      {/* Semi Shell Miniature: Left Nav Rail + Main Bulk Table + Right SideSheet */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1.5">
        {/* Left Collapsible Navigation Rail */}
        <div className="col-span-3 flex flex-col justify-between rounded-[6px] border border-[rgba(28,31,35,0.08)] bg-[#ffffff] p-2">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 rounded-[4px] bg-[rgba(0,100,250,0.09)] px-1.5 py-1 text-[8.5px] font-semibold text-[#0064fa]">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-[#0064fa]" />
              <span className="truncate">Overview</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-[4px] px-1.5 py-1 text-[8.5px] font-medium text-[#52565c]">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-[rgba(46,50,56,0.28)]" />
              <span className="truncate">Approvals</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-[4px] px-1.5 py-1 text-[8.5px] font-medium text-[#52565c]">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-[rgba(46,50,56,0.28)]" />
              <span className="truncate">AI Ops</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-[4px] px-1.5 py-1 text-[8.5px] font-medium text-[#52565c]">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-[rgba(46,50,56,0.28)]" />
              <span className="truncate">Access</span>
            </div>
          </div>
          <div className="mt-2 rounded-[4px] bg-[rgba(46,50,56,0.05)] px-1.5 py-1 text-[7.5px] font-semibold text-[#52565c]">
            APAC · Live
          </div>
        </div>

        {/* Main Content: Dense Bulk-Select Table + Action Bar */}
        <div className="col-span-9 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[8.5px] font-semibold tracking-[0.06em] text-[#6b7078]">
                ORBITADMIN WORKBENCH
              </div>
              <div className="text-[17px] leading-[1.15] font-bold tracking-[-0.02em] text-[#1c1f23]">
                Semi Clarity
              </div>
            </div>
            <span className="rounded-[4px] bg-[#0064fa] px-2 py-1 text-[9px] font-semibold text-[#ffffff]">
              Approve (2)
            </span>
          </div>

          <div className="overflow-hidden rounded-[6px] border border-[rgba(28,31,35,0.09)] bg-[#ffffff]">
            <div className="flex items-center justify-between border-b border-[rgba(28,31,35,0.08)] bg-[rgba(46,50,56,0.05)] px-2.5 py-1 font-mono text-[8px] font-semibold text-[#6b7078]">
              <span>CHANGE ORDER</span>
              <span>SLA</span>
            </div>
            <div className="divide-y divide-[rgba(28,31,35,0.06)] text-[9.5px]">
              <div className="flex items-center justify-between bg-[rgba(0,100,250,0.07)] px-2.5 py-1.5">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-[#0064fa] text-[7.5px] font-bold text-[#ffffff]">
                    ✓
                  </span>
                  <span className="truncate font-semibold text-[#1c1f23]">REQ-4082 · IAM</span>
                </div>
                <span className="shrink-0 rounded-[3px] bg-[rgba(0,179,101,0.12)] px-1.5 py-0.5 text-[8px] font-semibold text-[#007a45]">
                  Ready
                </span>
              </div>
              <div className="flex items-center justify-between bg-[rgba(0,100,250,0.07)] px-2.5 py-1.5">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-[#0064fa] text-[7.5px] font-bold text-[#ffffff]">
                    ✓
                  </span>
                  <span className="truncate font-semibold text-[#1c1f23]">REQ-4079 · Clearing</span>
                </div>
                <span className="shrink-0 rounded-[3px] bg-[rgba(0,100,250,0.1)] px-1.5 py-0.5 text-[8px] font-semibold text-[#0064fa]">
                  Review
                </span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1.5">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="h-3 w-3 shrink-0 rounded-[3px] border border-[rgba(28,31,35,0.22)] bg-[#ffffff]" />
                  <span className="truncate font-medium text-[#52565c]">REQ-4074 · Quota</span>
                </div>
                <span className="shrink-0 rounded-[3px] bg-[rgba(252,136,0,0.12)] px-1.5 py-0.5 text-[8px] font-semibold text-[#944800]">
                  Queued
                </span>
              </div>
            </div>
          </div>

          {/* Translucent Fill Summary Bar */}
          <div className="flex items-center justify-between rounded-[4px] bg-[rgba(46,50,56,0.06)] px-2.5 py-1 text-[8.5px] font-medium text-[#52565c]">
            <span>99.94% SLA · 1,428 Tenants</span>
            <span className="font-mono font-semibold text-[#0064fa]">4px · 6px</span>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[rgba(28,31,35,0.09)] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#6b7078]">
        <span>SEMI DESIGN · B2B</span>
        <span>#0064FA</span>
      </div>
    </div>
  );
}
