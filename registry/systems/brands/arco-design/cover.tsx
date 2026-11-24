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
        backgroundColor: "#f7f8fa",
        color: "#1d2129",
      }}
      className={`${shellClass} ring-1 ring-[#1d2129]/10 ring-inset`}
    >
      {/* Top Arco Pro Header Strip */}
      <div className="flex items-center justify-between border-b border-[#e5e6eb] pb-2 font-mono text-[9.5px]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#165dff] text-[8px] font-bold text-[#ffffff]">
            A
          </span>
          <span className="font-semibold tracking-[0.12em] text-[#556072]">{catalogNo}</span>
        </div>
        <span className="rounded-[2px] bg-[#165dff] px-2 py-0.5 font-sans text-[8.5px] font-semibold text-[#ffffff]">
          + 新建分发
        </span>
      </div>

      {/* Center Arco Pro Sidebar + Trend Sparkline + Table Plate */}
      <div className="my-auto grid grid-cols-12 gap-1.5 py-1.5">
        {/* Mini Sidebar */}
        <div className="col-span-3 space-y-1 rounded-[4px] border border-[#e5e6eb] bg-[#ffffff] p-1.5 text-[7.5px] font-medium">
          <div className="rounded-[2px] bg-[#e8f3ff] px-1.5 py-1 font-bold text-[#165dff]">
            工作台
          </div>
          <div className="px-1.5 py-0.5 text-[#4e5969]">数据看板</div>
          <div className="px-1.5 py-0.5 text-[#4e5969]">分发列表</div>
          <div className="px-1.5 py-0.5 text-[#4e5969]">审核中心</div>
        </div>

        {/* Main Workspace Card */}
        <div className="col-span-9 space-y-1.5">
          {/* Mini Traffic Trend Chart */}
          <div className="rounded-[4px] border border-[#e5e6eb] bg-[#ffffff] p-2">
            <div className="flex items-center justify-between text-[8px]">
              <span className="font-bold text-[#1d2129]">内容曝光趋势</span>
              <span className="font-mono font-bold text-[#006e26]">+18.4%</span>
            </div>
            <svg viewBox="0 0 140 34" className="mt-1 h-8 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="arc-cov-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#165dff" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#165dff" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M2 28 C22 24, 34 12, 54 16 C74 20, 92 7, 114 9 C126 10, 134 5, 138 4 L138 33 L2 33 Z"
                fill="url(#arc-cov-fill)"
              />
              <path
                d="M2 28 C22 24, 34 12, 54 16 C74 20, 92 7, 114 9 C126 10, 134 5, 138 4"
                fill="none"
                stroke="#165dff"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="114" cy="9" r="2.5" fill="#ffffff" stroke="#165dff" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Crisp 2px ProTable Preview */}
          <div className="divide-y divide-[#e5e6eb] overflow-hidden rounded-[4px] border border-[#e5e6eb] bg-[#ffffff] text-[8.5px]">
            <div className="flex items-center justify-between bg-[#e8f3ff]/55 px-2 py-1">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-[2px] bg-[#165dff] text-[7px] text-[#ffffff]">
                  ✓
                </span>
                <span className="font-semibold text-[#1d2129]">AST-9042 · APAC</span>
              </div>
              <span className="rounded-[2px] bg-[#e8ffea] px-1 py-0.2 text-[7.5px] font-semibold text-[#006e26]">
                已上线
              </span>
            </div>
            <div className="flex items-center justify-between px-2 py-1">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] border border-[#c9cdd4]" />
                <span className="text-[#4e5969]">CRE-4410 · 审核</span>
              </div>
              <span className="rounded-[2px] bg-[#e8f3ff] px-1 py-0.2 text-[7.5px] font-semibold text-[#124ce0]">
                复核中
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#e5e6eb] pt-2 font-mono text-[9px] tracking-[0.12em] text-[#556072]">
        <span>ARCO PRO · 2PX–4PX</span>
        <span className="font-bold text-[#165dff]">#165DFF</span>
      </div>
    </div>
  );
}
