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
        backgroundColor: "#f4f4f2",
        color: "#101112",
        fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d4d4cf] ring-inset`}
    >
      {/* Top Gallery Header with Single Swedish Gold Datum Bar */}
      <div className="flex items-center justify-between border-b border-[#d4d4cf] pb-2.5">
        <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#54565b]">
          {catalogNo}
        </span>
        <div className="flex items-center gap-2">
          <span className="h-[2px] w-4 bg-[#d4a017]" />
          <span className="font-mono text-[9px] font-semibold tracking-[0.12em] text-[#755000]">
            GOTHENBURG · 0PX
          </span>
        </div>
      </div>

      {/* Center: Stark Gallery Display + Zero-Radius Architectural Spec Matrix */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-medium tracking-[0.16em] text-[#54565b] uppercase">
              NS-04 · DUAL MOTOR
            </div>
            <div className="mt-0.5 text-[26px] leading-[1.02] font-semibold tracking-[-0.035em] text-[#101112] sm:text-[28px]">
              Pure form.
            </div>
          </div>

          {/* Clean-room NordAxisMark Surveyor Emblem */}
          <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8 shrink-0" aria-hidden="true">
            <rect x="0.5" y="0.5" width="35" height="35" fill="#ffffff" stroke="#d4d4cf" />
            <path d="M9 17V9H17" stroke="#101112" strokeWidth="1.6" />
            <path d="M27 19V27H19" stroke="#101112" strokeWidth="1.6" />
            <rect x="16" y="16" width="4" height="4" fill="#d4a017" />
          </svg>
        </div>

        {/* Strict 0px Hairline Technical Spec Matrix */}
        <div className="border border-[#101112] bg-[#ffffff]">
          <div className="grid grid-cols-3 divide-x divide-[#d4d4cf] border-b border-[#d4d4cf] font-mono tabular-nums">
            <div className="p-2">
              <div className="text-[7.5px] tracking-[0.1em] text-[#54565b]">WLTP</div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#101112]">610 km</div>
            </div>
            <div className="p-2">
              <div className="text-[7.5px] tracking-[0.1em] text-[#54565b]">0–100</div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#101112]">3.8 s</div>
            </div>
            <div className="p-2">
              <div className="text-[7.5px] tracking-[0.1em] text-[#54565b]">LCA CO2</div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#101112]">19.4 t</div>
            </div>
          </div>

          {/* Single Swedish Gold Performance Caliper Strip + 0px Graphite CTA */}
          <div className="flex items-center justify-between gap-2 px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-1 bg-[#d4a017]" />
              <span className="font-mono text-[8px] font-semibold tracking-[0.08em] text-[#755000]">
                SWEDISH GOLD PACK
              </span>
            </div>
            <span className="inline-flex h-[20px] items-center bg-[#101112] px-2 font-mono text-[8px] font-medium tracking-[0.08em] text-[#ffffff]">
              CONFIGURE →
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Metadata */}
      <div className="flex items-center justify-between border-t border-[#d4d4cf] pt-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[#54565b]">
        <span>HAIRLINE · GRAPHITE</span>
        <span className="font-semibold text-[#755000]">#946600</span>
      </div>
    </div>
  );
}
