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
          "radial-gradient(68% 55% at 50% 0%, rgba(110, 160, 255, 0.16), transparent 72%), radial-gradient(48% 44% at 88% 24%, rgba(0, 87, 255, 0.08), transparent 70%)",
        color: "#14161a",
      }}
      className={`${shellClass} ring-1 ring-[#e8ecf2] ring-inset`}
    >
      {/* Top catalog bar & stark #000000 login badge */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#5c6370]">{catalogNo}</span>
        <span className="inline-flex items-center rounded-[10px] bg-[#000000] px-2.5 py-0.5 font-sans text-[9px] font-medium text-[#ffffff]">
          登录豆包
        </span>
      </div>

      {/* Center friendly voice orb greeting + skill pills + rounded multimodal composer */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex flex-col items-center gap-1.5 text-center">
          <div className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5" fill="#edf3ff" stroke="#0057ff" strokeWidth="1.6" />
              <path
                d="M7.8 10.6C9.1 8.8 11.2 8.2 13.5 8.8"
                stroke="#0057ff"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M16.2 13.4C14.9 15.2 12.8 15.8 10.5 15.2"
                stroke="#0057ff"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <circle cx="12" cy="12" r="2.1" fill="#0057ff" />
            </svg>
            <span
              style={{ fontFamily: '"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", sans-serif' }}
              className="text-[14px] font-semibold tracking-[-0.02em] text-[#14161a]"
            >
              你好，我是豆包
            </span>
          </div>
        </div>

        {/* Multi-skill companion pill row */}
        <div className="flex flex-wrap items-center justify-center gap-1">
          <span className="rounded-full border border-[#bfd4ff] bg-[#edf3ff] px-2 py-0.5 text-[9px] font-medium text-[#0057ff]">
            帮我写作
          </span>
          <span className="rounded-full border border-[#e8ecf2] bg-[#f5f6f8] px-2 py-0.5 text-[9px] font-medium text-[#484f5c]">
            图像生成
          </span>
          <span className="rounded-full border border-[#e8ecf2] bg-[#f5f6f8] px-2 py-0.5 text-[9px] font-medium text-[#484f5c]">
            AI 搜索
          </span>
          <span className="rounded-full border border-[#e8ecf2] bg-[#f5f6f8] px-2 py-0.5 text-[9px] font-medium text-[#484f5c]">
            录音纪要
          </span>
        </div>

        {/* Friendly 18px multimodal & voice-call composer */}
        <div className="space-y-2 rounded-[18px] border border-[#e8ecf2] bg-[#ffffff] p-2.5 shadow-[0_6px_20px_rgba(20,22,26,0.06)]">
          <div className="truncate px-1 text-[10.5px] text-[#5c6370]">
            发消息、传文件，或直接打语音电话…
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#edf3ff] px-2 py-0.5 text-[9px] font-medium text-[#0057ff]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0057ff]" />
                语音通话
              </span>
              <span className="rounded-full bg-[#f2f4f7] px-2 py-0.5 text-[9px] text-[#484f5c]">
                深度思考
              </span>
            </div>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0057ff] text-[#ffffff]">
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
      <div className="flex items-center justify-between border-t border-[#e8ecf2] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5c6370]">
        <span>SOFT · COMPANION</span>
        <span className="text-[#0057ff]">#0057FF</span>
      </div>
    </div>
  );
}
