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
        backgroundColor: "#ededed",
        color: "#191919",
      }}
      className={`${shellClass} ring-1 ring-[#191919]/10 ring-inset`}
    >
      {/* Top WeUI Mobile Nav Bar */}
      <div className="flex items-center justify-between border-b border-[#dcdcdc] pb-2">
        <span className="font-mono text-[9.5px] font-semibold tracking-[0.12em] text-[#555555]">
          {catalogNo}
        </span>
        <span className="text-[10px] font-bold text-[#191919]">BambooTalk (3)</span>
        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#191919]/25 text-[10px] leading-none font-bold text-[#191919]">
          +
        </span>
      </div>

      {/* Center Authentic Chat Bubbles + Hairline Grouped Cells */}
      <div className="my-auto space-y-2 py-1.5">
        {/* Outgoing & Incoming Bubbles */}
        <div className="space-y-1.5">
          <div className="flex items-start gap-1.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#435680] text-[8px] font-bold text-[#ffffff]">
              林
            </span>
            <div className="rounded-[6px] border border-[#e5e5e5] bg-[#ffffff] px-2 py-1 text-[9px] font-medium text-[#191919]">
              会议室 3B 已经预约好了吗？
            </div>
          </div>
          <div className="flex items-start justify-end gap-1.5">
            <div className="rounded-[6px] bg-[#95ec69] px-2 py-1 text-[9px] font-semibold text-[#111111]">
              搞定了，15:00 直接扫码签到
            </div>
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#07c160] text-[8px] font-bold text-[#052614]">
              我
            </span>
          </div>
        </div>

        {/* Hairline Grouped Cells */}
        <div className="divide-y divide-[#e5e5e5] overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-[#ffffff] text-[9.5px]">
          <div className="flex items-center justify-between px-2.5 py-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#07c160] text-[8px] font-bold text-[#052614]">
                ¥
              </span>
              <span className="font-semibold text-[#191919]">服务与收付</span>
            </div>
            <span className="font-mono text-[8.5px] text-[#555555]">¥18,420 ›</span>
          </div>
          <div className="flex items-center justify-between px-2.5 py-1.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#fa9d3b] text-[8px] font-bold text-[#191919]">
                ●
              </span>
              <span className="font-medium text-[#191919]">消息免打扰</span>
            </div>
            <span className="inline-flex h-3.5 w-6 items-center justify-end rounded-full bg-[#07c160] p-0.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffffff]" />
            </span>
          </div>
        </div>

        {/* Bottom 4-Tab Super-App Bar */}
        <div className="grid grid-cols-4 rounded-[6px] border border-[#e5e5e5] bg-[#f7f7f7] py-1 text-center text-[7.5px] font-semibold">
          <div className="flex flex-col items-center text-[#057a3d]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#07c160]" />
            <span className="mt-0.5">消息</span>
          </div>
          <div className="flex flex-col items-center text-[#555555]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b8b8b8]" />
            <span className="mt-0.5">通讯录</span>
          </div>
          <div className="flex flex-col items-center text-[#555555]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c92a2a]" />
            <span className="mt-0.5">发现</span>
          </div>
          <div className="flex flex-col items-center text-[#555555]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b8b8b8]" />
            <span className="mt-0.5">我</span>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Colophon */}
      <div className="flex items-center justify-between border-t border-[#d8d8d8] pt-2 font-mono text-[9px] tracking-[0.12em] text-[#555555]">
        <span>WEUI · #EDEDED</span>
        <span className="font-bold text-[#057a3d]">#07C160</span>
      </div>
    </div>
  );
}
