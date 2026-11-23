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
      {/* Top Catalog & Emerald-Mint 3px Micro-Radius Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#9ea2ad]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#255d4a] bg-[#112720] px-2 py-0.5 text-[9px] font-bold text-[#63e2b7]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#63e2b7]" />
          <span>NAIVE · 3PX RADIUS</span>
        </span>
      </div>

      {/* Center Precision Vue 3 Data Table & Emerald Polarity Showcase */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#9ea2ad] uppercase">
              QINGLIAN OPS · VUE 3
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.02em] text-[#f2f2f5]">
              Emerald Precision
            </div>
          </div>
          <span className="rounded-[3px] bg-[#63e2b7] px-2.5 py-1 text-[10px] font-bold text-[#081c14]">
            + Deploy
          </span>
        </div>

        {/* Crisp #18181C Card with Whisper-Thin 1px Hairlines */}
        <div className="overflow-hidden rounded-[3px] border border-[#2d2d33] bg-[#18181c]">
          <div className="flex items-center justify-between border-b border-[#25252b] bg-[#1d1d22] px-2.5 py-1.5 font-mono text-[8.5px] font-semibold text-[#9ea2ad]">
            <span>CLUSTER / GPU</span>
            <span>QPS · P99</span>
          </div>
          <div className="divide-y divide-[#25252b] text-[10px]">
            <div className="flex items-center justify-between bg-[#112720]/70 px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] bg-[#63e2b7] text-[8px] font-bold text-[#081c14]">
                  ✓
                </span>
                <span className="truncate font-semibold text-[#f2f2f5]">sh-east-04 · H100</span>
              </div>
              <span className="shrink-0 rounded-[3px] border border-[#255d4a] bg-[#112720] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#7fe7c4]">
                18.4ms
              </span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-[2px] border border-[#3f3f47] bg-[#101014]" />
                <span className="truncate font-medium text-[#c8c9d0]">tyo-core-02 · A100</span>
              </div>
              <span className="shrink-0 rounded-[3px] border border-[#254b73] bg-[#13253a] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#70c0e8]">
                24.1ms
              </span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-3 w-3 shrink-0 rounded-[2px] border border-[#3f3f47] bg-[#101014]" />
                <span className="truncate font-medium text-[#c8c9d0]">sg-edge-09 · L40S</span>
              </div>
              <span className="shrink-0 rounded-[3px] border border-[#614820] bg-[#302411] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#f2c97d]">
                39.0ms
              </span>
            </div>
          </div>
        </div>

        {/* Light / Dark Emerald-Mint Polarity Pair Strip */}
        <div className="grid grid-cols-4 gap-1 font-mono text-[8px] font-semibold">
          <div className="rounded-[3px] bg-[#18a058] py-1 text-center text-[#081c14]">#18A058</div>
          <div className="rounded-[3px] bg-[#63e2b7] py-1 text-center text-[#081c14]">#63E2B7</div>
          <div className="rounded-[3px] border border-[#e0e0e6] bg-[#ffffff] py-1 text-center text-[#1f2225]">
            LIGHT
          </div>
          <div className="rounded-[3px] border border-[#2d2d33] bg-[#18181c] py-1 text-center text-[#f2f2f5]">
            #18181C
          </div>
        </div>
      </div>

      {/* Bottom Whisper-Thin Footer */}
      <div className="flex items-center justify-between border-t border-[#2d2d33] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#9ea2ad]">
        <span>1PX HAIRLINE · CJK</span>
        <span className="font-bold text-[#63e2b7]">#18A058 / #63E2B7</span>
      </div>
    </div>
  );
}
