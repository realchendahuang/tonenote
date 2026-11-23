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
      {/* Top Catalog & Multi-Skin Swatch Bar */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#6b7078]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] bg-[rgba(46,50,56,0.06)] px-2 py-0.5 text-[9px] font-semibold text-[#1c1f23]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0064fa]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#00897b]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#4f46e5]" />
          <span>DSM · 3 SKINS</span>
        </span>
      </div>

      {/* Center Enterprise Data Table & 4-Step Fill Ladder Preview */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.04em] text-[#6b7078]">
              ORBITADMIN CONSOLE
            </div>
            <div className="text-[20px] leading-[1.15] font-bold tracking-[-0.02em] text-[#1c1f23]">
              Semi Clarity
            </div>
          </div>
          <span className="rounded-[4px] bg-[#0064fa] px-2.5 py-1 text-[10px] font-semibold text-[#ffffff]">
            Approve (2)
          </span>
        </div>

        {/* Crisp 6px White Card with Dense Bulk-Select Rows */}
        <div className="overflow-hidden rounded-[6px] border border-[rgba(28,31,35,0.09)] bg-[#ffffff]">
          <div className="flex items-center justify-between border-b border-[rgba(28,31,35,0.08)] bg-[rgba(46,50,56,0.05)] px-2.5 py-1.5 font-mono text-[8.5px] font-semibold text-[#6b7078]">
            <span>WORKFLOW / TENANT</span>
            <span>STATUS</span>
          </div>
          <div className="divide-y divide-[rgba(28,31,35,0.06)] text-[10px]">
            <div className="flex items-center justify-between bg-[rgba(0,100,250,0.07)] px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-[#0064fa] text-[8px] font-bold text-[#ffffff]">
                  ✓
                </span>
                <span className="truncate font-semibold text-[#1c1f23]">RBAC-4082 · Prod</span>
              </div>
              <span className="shrink-0 rounded-[3px] bg-[rgba(0,179,101,0.12)] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#007a45]">
                Ready
              </span>
            </div>
            <div className="flex items-center justify-between bg-[rgba(0,100,250,0.07)] px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[3px] bg-[#0064fa] text-[8px] font-bold text-[#ffffff]">
                  ✓
                </span>
                <span className="truncate font-semibold text-[#1c1f23]">DSM-1190 · Tokens</span>
              </div>
              <span className="shrink-0 rounded-[3px] bg-[rgba(0,100,250,0.1)] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#0064fa]">
                Review
              </span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-[3px] border border-[rgba(28,31,35,0.22)] bg-[#ffffff]" />
                <span className="truncate font-medium text-[#52565c]">SSO-0921 · EU-West</span>
              </div>
              <span className="shrink-0 rounded-[3px] bg-[rgba(252,136,0,0.12)] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#b85c00]">
                Pending
              </span>
            </div>
          </div>
        </div>

        {/* 4-Step Translucent Fill Ladder Strip */}
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[8px] text-[#52565c]">
          <div className="rounded-[3px] bg-[rgba(46,50,56,0.05)] px-1.5 py-1 text-center">0.05</div>
          <div className="rounded-[3px] bg-[rgba(46,50,56,0.08)] px-1.5 py-1 text-center">0.08</div>
          <div className="rounded-[3px] bg-[rgba(46,50,56,0.105)] px-1.5 py-1 text-center">
            0.105
          </div>
          <div className="rounded-[3px] bg-[rgba(46,50,56,0.13)] px-1.5 py-1 text-center font-semibold text-[#1c1f23]">
            0.13
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[rgba(28,31,35,0.09)] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6b7078]">
        <span>3PX–6PX · FILL 0..3</span>
        <span>#0064FA</span>
      </div>
    </div>
  );
}
