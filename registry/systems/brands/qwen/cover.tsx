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
          "radial-gradient(68% 58% at 14% 22%, rgba(162, 158, 255, 0.22), transparent 72%), radial-gradient(60% 50% at 88% 18%, rgba(97, 92, 237, 0.14), transparent 70%)",
        color: "#14151f",
      }}
      className={`${shellClass} ring-1 ring-[#e3e5f0] ring-inset`}
    >
      {/* Top catalog bar & Qwen3-Max model pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#5a5d72]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c8c5fb] bg-[#f0efff] px-2 py-0.5 text-[9px] font-medium text-[#514bd8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#615ced]" />
          <span>Qwen3-Max</span>
        </span>
      </div>

      {/* Center crisp white + lavender-neutral split Artifact card */}
      <div className="my-auto py-1">
        <div className="grid grid-cols-[1.08fr_0.92fr] overflow-hidden rounded-[16px] border border-[#e3e5f0] bg-[#ffffff] shadow-[0_8px_24px_rgba(20,21,31,0.06)]">
          {/* Left: Prism mark, prompt & thinking-budget bar */}
          <div className="flex flex-col justify-between gap-2.5 p-3">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <svg viewBox="0 0 28 28" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
                  <polygon
                    points="14,2.5 24,8.25 24,19.75 14,25.5 4,19.75 4,8.25"
                    stroke="#615ced"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 2.5V14M14 14L24 19.75M14 14L4 19.75"
                    stroke="#615ced"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polygon points="14,9.5 18,11.8 18,16.4 14,18.7 10,16.4 10,11.8" fill="#615ced" />
                </svg>
                <span
                  style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
                  className="text-[12px] font-semibold tracking-[-0.02em] text-[#14151f]"
                >
                  通义千问
                </span>
              </div>
              <p className="line-clamp-2 text-[10px] leading-[1.45] text-[#474a5e]">
                生成交互式指标看板并联动代码预览
              </p>
            </div>

            {/* Thinking-budget control strip */}
            <div className="space-y-1">
              <div className="flex items-center justify-between font-mono text-[8.5px] text-[#5a5d72]">
                <span>BUDGET</span>
                <span className="font-semibold text-[#514bd8]">16K tok</span>
              </div>
              <div className="grid grid-cols-4 gap-1 rounded-[8px] bg-[#f2f3f9] p-0.5 font-mono text-[8px]">
                <span className="rounded-[6px] py-0.5 text-center text-[#5a5d72]">0K</span>
                <span className="rounded-[6px] py-0.5 text-center text-[#5a5d72]">4K</span>
                <span className="rounded-[6px] bg-[#615ced] py-0.5 text-center font-semibold text-[#ffffff]">
                  16K
                </span>
                <span className="rounded-[6px] py-0.5 text-center text-[#5a5d72]">32K</span>
              </div>
            </div>
          </div>

          {/* Right: Lavender-neutral Live HTML/Code Artifact tile */}
          <div className="flex flex-col justify-between border-l border-[#e3e5f0] bg-[#f7f8fc] p-2.5">
            <div className="flex items-center justify-between gap-1">
              <span className="rounded-[6px] bg-[#f0efff] px-1.5 py-0.5 font-mono text-[8px] font-medium text-[#514bd8]">
                Preview
              </span>
              <span className="font-mono text-[8px] text-[#5a5d72]">HTML</span>
            </div>

            {/* Mini live telemetry preview bars */}
            <div className="my-1.5 rounded-[10px] border border-[#e3e5f0] bg-[#ffffff] p-2">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[8.5px] font-semibold text-[#14151f]">TPS</span>
                <span className="font-mono text-[8.5px] font-semibold text-[#15803d]">+18.4%</span>
              </div>
              <div className="flex h-9 items-end gap-1">
                <span className="h-4 flex-1 rounded-t-[3px] bg-[#eaeaf4]" />
                <span className="h-6 flex-1 rounded-t-[3px] bg-[#c8c5fb]" />
                <span className="h-5 flex-1 rounded-t-[3px] bg-[#c8c5fb]" />
                <span className="h-8 flex-1 rounded-t-[3px] bg-[#615ced]" />
                <span className="h-9 flex-1 rounded-t-[3px] bg-[#514bd8]" />
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-[8px] text-[#5a5d72]">
              <span>&lt;Artifact /&gt;</span>
              <span className="text-[#514bd8]">v2</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#e3e5f0] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5a5d72]">
        <span>PRISM · ARTIFACTS</span>
        <span className="text-[#514bd8]">#615CED</span>
      </div>
    </div>
  );
}
