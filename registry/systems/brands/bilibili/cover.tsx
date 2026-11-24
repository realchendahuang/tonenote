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
        backgroundColor: "#f1f2f3",
        color: "#18191c",
      }}
      className={`${shellClass} ring-1 ring-[#e3e5e7] ring-inset`}
    >
      {/* Top catalog bar & dual-accent Bilibili indicator */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#61666d]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#a9e2f8] bg-[#e6f7fd] px-2 py-0.5 text-[9px] font-semibold text-[#0073a3]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00aeec]" />
          <span>弹幕剧场</span>
        </span>
      </div>

      {/* Center Mini Cinema Player with Floating Danmaku + 6px Channel Chips */}
      <div className="my-auto space-y-2.5 py-1">
        {/* Brand Row + 6px Channel Pills */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
              <path
                d="M9.5 4.5L12.6 8M18.5 4.5L15.4 8"
                stroke="#fb7299"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <rect x="3.5" y="8" width="21" height="15.5" rx="4.5" stroke="#00aeec" strokeWidth="2" />
              <path d="M9.5 14.2v2.8M18.5 14.2v2.8" stroke="#fb7299" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
            <span
              style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
              className="text-[12px] font-bold tracking-[-0.02em] text-[#18191c]"
            >
              bilibili
            </span>
          </div>

          <div className="flex items-center gap-1">
            {["番剧", "科技", "游戏"].map((ch, i) => (
              <span
                key={ch}
                className="rounded-[6px] px-1.5 py-0.5 text-[8.5px] font-medium"
                style={{
                  backgroundColor: i === 0 ? "#fff0f5" : "#ffffff",
                  color: i === 0 ? "#c93864" : "#61666d",
                  border: `1px solid ${i === 0 ? "#f9bfd1" : "#e3e5e7"}`,
                }}
              >
                {ch}
              </span>
            ))}
          </div>
        </div>

        {/* Mini Dark 16:10 Player Stage with Crisp Danmaku Stream */}
        <div className="overflow-hidden rounded-[8px] border border-[#e3e5e7] bg-[#ffffff] shadow-[0_2px_10px_rgba(24,25,28,0.05)]">
          <div
            className="relative h-[86px] overflow-hidden px-2.5 py-2"
            style={{
              background:
                "linear-gradient(135deg, #131b2e 0%, #1d2945 55%, #2a1f36 100%)",
            }}
          >
            {/* Danmaku Overlay Rows */}
            <div className="space-y-1.5 text-[9px] font-semibold">
              <div className="flex items-center justify-between">
                <span className="text-[#ffffff]">前方高能预警！！</span>
                <span className="text-[#fb7299]">一键三连支持 UP 主</span>
              </div>
              <div className="flex items-center justify-around">
                <span className="text-[#38c6f8]">233333 细节拉满</span>
                <span className="text-[#fde047]">下次一定（这次一定）</span>
              </div>
            </div>

            {/* Bottom Progress Bar & Timecode */}
            <div className="absolute right-2.5 bottom-2 left-2.5 space-y-1">
              <div className="h-1 w-full overflow-hidden rounded-full bg-[#ffffff]/20">
                <div className="h-full w-3/5 rounded-full bg-[#fb7299]" />
              </div>
              <div className="flex items-center justify-between font-mono text-[8px] text-[#ffffff]/80">
                <span>04:18 / 07:12</span>
                <span className="rounded-[4px] bg-[#00aeec]/25 px-1 text-[#7dd3fc]">1080P60</span>
              </div>
            </div>
          </div>

          {/* Sanlian Micro Strip */}
          <div className="flex items-center justify-between px-2.5 py-1.5 text-[9px]">
            <div className="flex items-center gap-2 font-medium">
              <span className="text-[#c93864]">👍 4.8w</span>
              <span className="text-[#a15c00]">🪙 2.1w</span>
              <span className="text-[#0073a3]">★ 3.4w</span>
            </div>
            <span className="rounded-[4px] bg-[#e04a77] px-1.5 py-0.5 text-[8px] font-semibold text-[#ffffff]">
              一键三连
            </span>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#e3e5e7] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#61666d]">
        <span>PINK · CYAN</span>
        <span>
          <span className="font-semibold text-[#c93864]">#FB7299</span>
          <span className="mx-1 text-[#9499a0]">/</span>
          <span className="font-semibold text-[#0073a3]">#00AEEC</span>
        </span>
      </div>
    </div>
  );
}
