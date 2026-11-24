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
        backgroundColor: "#101014",
        color: "#f2f2f5",
      }}
      className={`${shellClass} ring-1 ring-[#2d2d33] ring-inset`}
    >
      {/* Top Naive UI Hairline Header */}
      <div className="flex items-center justify-between border-b border-[#25252b] pb-2 font-mono text-[9.5px]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#63e2b7] text-[8px] font-bold text-[#081c14]">
            N
          </span>
          <span className="font-semibold tracking-[0.12em] text-[#9ea2ad]">{catalogNo}</span>
        </div>
        <span className="rounded-[3px] border border-[#255d4a] bg-[#112720] px-1.5 py-0.5 text-[8px] font-semibold text-[#63e2b7]">
          H100 · LIVE
        </span>
      </div>

      {/* Center Circular GPU Gauge + Crisp 1px Hairline Cluster Table */}
      <div className="my-auto space-y-2 py-1.5">
        <div className="flex items-center justify-between gap-2 rounded-[3px] border border-[#2d2d33] bg-[#18181c] p-2">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 36 36" className="h-9 w-9 shrink-0 -rotate-90" aria-hidden="true">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#2d2d33" strokeWidth="3.2" />
              <circle
                cx="18"
                cy="18"
                r="14"
                fill="none"
                stroke="#63e2b7"
                strokeWidth="3.2"
                strokeDasharray="88"
                strokeDashoffset="16"
                strokeLinecap="round"
              />
            </svg>
            <div>
              <div className="font-mono text-[8px] text-[#9ea2ad]">APAC COMPUTE</div>
              <div className="font-mono text-[13px] leading-tight font-bold text-[#f2f2f5]">
                82.4% <span className="text-[9px] font-normal text-[#63e2b7]">482k/s</span>
              </div>
            </div>
          </div>
          <span className="rounded-[3px] bg-[#63e2b7] px-2 py-1 font-sans text-[8.5px] font-bold text-[#081c14]">
            Scale +
          </span>
        </div>

        {/* Crisp #18181C Hairline DataTable */}
        <div className="divide-y divide-[#25252b] overflow-hidden rounded-[3px] border border-[#2d2d33] bg-[#18181c] text-[9px]">
          <div className="flex items-center justify-between bg-[#1d1d22] px-2.5 py-1 font-mono text-[7.5px] font-semibold text-[#9ea2ad]">
            <span>NODE / POOL</span>
            <span>P99 LATENCY</span>
          </div>
          <div className="flex items-center justify-between bg-[#112720]/70 px-2.5 py-1.5">
            <span className="font-mono font-semibold text-[#f2f2f5]">sh-east-04</span>
            <span className="rounded-[3px] border border-[#255d4a] bg-[#112720] px-1.5 py-0.2 font-mono text-[8px] font-semibold text-[#7fe7c4]">
              16.8ms
            </span>
          </div>
          <div className="flex items-center justify-between px-2.5 py-1.5">
            <span className="font-mono text-[#c8c9d0]">tyo-core-02</span>
            <span className="rounded-[3px] border border-[#254b73] bg-[#13253a] px-1.5 py-0.2 font-mono text-[8px] font-semibold text-[#70c0e8]">
              19.2ms
            </span>
          </div>
          <div className="flex items-center justify-between px-2.5 py-1.5">
            <span className="font-mono text-[#c8c9d0]">sg-edge-09</span>
            <span className="rounded-[3px] border border-[#614820] bg-[#302411] px-1.5 py-0.2 font-mono text-[8px] font-semibold text-[#f2c97d]">
              27.4ms
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Whisper-Thin Footer */}
      <div className="flex items-center justify-between border-t border-[#2d2d33] pt-2 font-mono text-[9px] tracking-[0.12em] text-[#9ea2ad]">
        <span>NAIVE UI · 3PX</span>
        <span className="font-bold text-[#63e2b7]">#18A058 / #63E2B7</span>
      </div>
    </div>
  );
}
