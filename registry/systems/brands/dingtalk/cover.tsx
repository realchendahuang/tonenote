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
        backgroundImage:
          "radial-gradient(66% 54% at 86% 18%, rgba(0, 127, 255, 0.12), transparent 72%), radial-gradient(52% 46% at 12% 82%, rgba(0, 112, 232, 0.08), transparent 72%), linear-gradient(to right, rgba(0, 112, 232, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 112, 232, 0.045) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 100% 100%, 28px 28px, 28px 28px",
        color: "#171a1d",
      }}
      className={`${shellClass} ring-1 ring-[#e2e6ed] ring-inset`}
    >
      {/* Top catalog bar & DING signal pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#555c66]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a8d1ff] bg-[#e8f3ff] px-2 py-0.5 text-[9px] font-medium text-[#0066e6]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#007fff]" />
          <span>AI 助理 · DING</span>
        </span>
      </div>

      {/* Center dingtalk.com bold black hero + stark black pill + DING receipt card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-[#007fff] text-[#ffffff]">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
                <path
                  d="M12 2.5L21 12L12 21.5L3 12L12 2.5Z"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeOpacity="0.45"
                />
                <path
                  d="M13.2 5.8L7.6 13.1H11.9L10.8 18.2L16.4 10.9H12.1L13.2 5.8Z"
                  fill="#ffffff"
                />
              </svg>
            </span>
            <span
              style={{ fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", sans-serif' }}
              className="text-[11.5px] font-semibold tracking-[-0.015em] text-[#171a1d]"
            >
              钉钉 DingTalk
            </span>
          </div>

          <p
            style={{ fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", sans-serif' }}
            className="text-[14.5px] leading-[1.25] font-semibold tracking-[-0.025em] text-[#000000]"
          >
            每一项工作，都配一个会干活的 AI
          </p>

          <div className="flex items-center gap-1.5 pt-0.5">
            <span className="inline-flex items-center rounded-full bg-[#000000] px-2.5 py-1 text-[9.5px] font-medium text-[#ffffff]">
              免费使用钉钉
            </span>
            <span className="inline-flex items-center rounded-full border border-[#a8d1ff] bg-[#e8f3ff] px-2 py-1 text-[9.5px] font-medium text-[#0066e6]">
              /总结纪要
            </span>
          </div>
        </div>

        {/* Mini OA Approval + DING Read-Receipt Card */}
        <div className="space-y-1.5 rounded-[12px] border border-[#e2e6ed] bg-[#f5f7fa]/95 p-2.5 shadow-[0_2px_10px_rgba(23,26,29,0.045)]">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[10.5px] font-semibold text-[#171a1d]">
              Q4 华东区采购审批
            </span>
            <span className="shrink-0 rounded-full bg-[#e6f8ef] px-1.5 py-0.5 text-[8.5px] font-medium text-[#007a45]">
              已通过
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 text-[9.5px]">
            <span className="font-mono text-[#0066e6]">已读 18/20 · 2人未读</span>
            <span className="rounded-[6px] bg-[#0070e8] px-1.5 py-0.5 font-medium text-[#ffffff]">
              DING 一下
            </span>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#e2e6ed] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#555c66]">
        <span>WORKBENCH · DING</span>
        <span className="text-[#007fff]">#007FFF</span>
      </div>
    </div>
  );
}
