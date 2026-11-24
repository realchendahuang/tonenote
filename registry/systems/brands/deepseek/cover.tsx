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
          "radial-gradient(75% 65% at 15% 35%, rgba(183, 200, 254, 0.34), transparent 72%), radial-gradient(65% 55% at 88% 20%, rgba(156, 193, 231, 0.32), transparent 70%), linear-gradient(to right, rgba(57, 100, 254, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(57, 100, 254, 0.045) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 100% 100%, 28px 28px, 28px 28px",
        color: "#0f1115",
      }}
      className={`${shellClass} ring-1 ring-[#e1e5ee] ring-inset`}
    >
      {/* Top catalog bar & reasoning indicator */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#61666b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b7c8fe] bg-[#edf3fe] px-2 py-0.5 text-[9px] font-medium text-[#3964fe]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3964fe]" />
          <span>DeepThink</span>
        </span>
      </div>

      {/* Center misty horizon slogan + signature DeepSeek composer capsule */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex flex-col items-center gap-1.5 text-center">
          <div className="inline-flex items-center gap-1.5">
            <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9.5" stroke="#3964fe" strokeWidth="1.8" />
              <path
                d="M7.2 13.8C8.8 10.2 11.4 8.2 15.8 7.8C15.2 12.2 13.1 14.9 9.2 16.2"
                stroke="#3964fe"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="14.2" cy="9.8" r="1.4" fill="#3964fe" />
            </svg>
            <span
              style={{ fontFamily: '"DM Sans", "Inter", sans-serif' }}
              className="text-[12px] font-semibold tracking-[-0.02em] text-[#3964fe]"
            >
              deepseek
            </span>
          </div>
          <p
            style={{ fontFamily: '"DM Sans", "PingFang SC", "Noto Sans SC", sans-serif' }}
            className="text-[16px] font-normal tracking-[0.2em] text-[#152443]"
          >
            探索未至之境
          </p>
        </div>

        {/* Signature 22px DeepSeek composer capsule with ice-blue DeepThink pill + #3964FE send disc */}
        <div className="space-y-2.5 rounded-[20px] border border-[#e1e5ee] bg-[#ffffff]/90 p-2.5 shadow-[0_8px_24px_rgba(21,36,67,0.06)]">
          <div className="truncate px-1 text-[11px] text-[#61666b]">问点什么，一起探索…</div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#b7c8fe] bg-[#edf3fe] px-2 py-0.5 text-[9px] font-medium text-[#3964fe]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3964fe]" />
                深度思考
              </span>
              <span className="rounded-full border border-[#e1e5ee] bg-[#f5f6f7] px-2 py-0.5 text-[9px] font-medium text-[#545960]">
                智能搜索
              </span>
            </div>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#3964fe] text-[#ffffff]">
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
      <div className="flex items-center justify-between border-t border-[#e1e5ee] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#61666b]">
        <span>MIST · BLUISH</span>
        <span className="text-[#3964fe]">#3964FE</span>
      </div>
    </div>
  );
}
