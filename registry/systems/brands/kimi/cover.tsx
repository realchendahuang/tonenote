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
        backgroundColor: "#fbfaf9",
        color: "#141414",
      }}
      className={`${shellClass} ring-1 ring-[#e6e4e0] ring-inset`}
    >
      {/* Top catalog bar & long-context badge */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#5b5c61]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#b8d8ff] bg-[#eef6ff] px-2 py-0.5 font-sans text-[9px] font-medium text-[#0f6fe6]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1783ff]" />
          <span>200 万字无损上下文</span>
        </span>
      </div>

      {/* Center brand header + floating pure white composer preview */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex flex-col items-center gap-1 text-center">
          <div className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 28 28" className="h-4.5 w-4.5 shrink-0" fill="none" aria-hidden="true">
              <path
                d="M17.8 5.2A9.2 9.2 0 1 0 22.8 17.6A7.2 7.2 0 1 1 17.8 5.2Z"
                fill="#141414"
              />
              <path
                d="M4.5 22.5H23.5"
                stroke="#141414"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <circle cx="20.4" cy="8.2" r="2.1" fill="#1783ff" />
            </svg>
            <span
              style={{ fontFamily: '"Inter", "Plus Jakarta Sans", sans-serif' }}
              className="text-[14px] font-semibold tracking-[-0.025em] text-[#141414]"
            >
              Kimi
            </span>
          </div>
          <p
            style={{ fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", sans-serif' }}
            className="text-[11px] font-normal text-[#4c4d52]"
          >
            长文深读 · 逐句溯源
          </p>
        </div>

        {/* Floating #ffffff 20px composer preview with PDF pill, [1][2] citations & #141414 CTA */}
        <div className="space-y-2 rounded-[20px] border border-[#e6e4e0] bg-[#ffffff] p-2.5 shadow-[0_8px_24px_rgba(20,20,20,0.06)]">
          {/* File attachment pill */}
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#e6e4e0] bg-[#f3f2f0] px-2 py-1 text-[9.5px] font-medium text-[#141414]">
              <span className="rounded-[5px] bg-[#fff0f2] px-1 py-0.5 font-mono text-[8px] font-semibold text-[#c81e2d]">
                PDF
              </span>
              <span className="truncate">年报.pdf</span>
              <span className="font-mono text-[8.5px] text-[#5b5c61]">148页</span>
            </span>
          </div>

          {/* Citation-anchored synthesis line */}
          <div className="flex items-center justify-between gap-2 px-0.5 pt-0.5">
            <div className="flex min-w-0 items-center gap-1 text-[10px] text-[#222225]">
              <span className="truncate">研发费用同比增长 24.6%</span>
              <span className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#b8d8ff] bg-[#eef6ff] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold leading-none text-[#0f6fe6]">
                [1]
              </span>
              <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#1783ff] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold leading-none text-[#ffffff]">
                [2]
              </span>
            </div>

            {/* Stark monochrome #141414 10px send button */}
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[10px] bg-[#141414] text-[#ffffff]">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
                <path
                  d="M8 12.5V3.5M8 3.5L4.5 7M8 3.5L11.5 7"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#e6e4e0] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5b5c61]">
        <span>PAPER · CITATION</span>
        <span className="text-[#0f6fe6]">#1783FF</span>
      </div>
    </div>
  );
}
