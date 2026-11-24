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
        backgroundColor: "#fafafa",
        color: "#141a21",
        fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#dde3ea] ring-inset`}
    >
      {/* Top Serene Editorial Header */}
      <div className="flex items-center justify-between border-b border-[#dde3ea] pb-2.5">
        <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#515e6d]">
          {catalogNo}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6eef8] px-2.5 py-0.5 font-mono text-[8.5px] font-semibold tracking-[0.08em] text-[#164c8e]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#186f4c]" />
          <span>SAFESPACE · NORDIC</span>
        </span>
      </div>

      {/* Center: Editorial Typography + Calm Safety Telemetry & Birch Swatch */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-medium tracking-[0.14em] text-[#515e6d] uppercase">
              SH-90 SANCTUARY · LIDAR
            </div>
            <div
              style={{ fontFamily: '"Newsreader", "Noto Serif SC", Georgia, serif' }}
              className="mt-0.5 text-[24px] leading-[1.08] font-medium tracking-[-0.02em] text-[#141a21]"
            >
              Calm safety.
            </div>
          </div>

          {/* Clean-room HavenCompassMark Horizon Emblem */}
          <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8 shrink-0" aria-hidden="true">
            <circle cx="18" cy="18" r="16" fill="#ffffff" stroke="#1c5ba8" strokeWidth="1.5" />
            <circle cx="18" cy="18" r="9.5" stroke="#d7cab8" strokeWidth="1.4" />
            <line x1="7" y1="18" x2="29" y2="18" stroke="#1c5ba8" strokeWidth="1.3" />
            <circle cx="18" cy="18" r="2.5" fill="#1c5ba8" />
          </svg>
        </div>

        {/* Serene Frost & Warm Birch Sanctuary Card */}
        <div className="space-y-2 rounded-[10px] border border-[#dde3ea] bg-[#ffffff] p-2.5 shadow-[0_8px_20px_-14px_rgba(20,26,33,0.14)]">
          <div className="grid grid-cols-3 gap-1.5 font-mono tabular-nums">
            <div className="rounded-[6px] bg-[#f2f4f6] px-2 py-1.5">
              <div className="text-[7px] tracking-[0.08em] text-[#515e6d]">LIDAR</div>
              <div className="mt-0.5 text-[10.5px] font-semibold text-[#141a21]">250 m</div>
            </div>
            <div className="rounded-[6px] bg-[#f5f1ea] px-2 py-1.5">
              <div className="text-[7px] tracking-[0.08em] text-[#664a28]">CABIN</div>
              <div className="mt-0.5 text-[10.5px] font-semibold text-[#664a28]">Birch</div>
            </div>
            <div className="rounded-[6px] bg-[#f2f4f6] px-2 py-1.5">
              <div className="text-[7px] tracking-[0.08em] text-[#515e6d]">PM2.5</div>
              <div className="mt-0.5 text-[10.5px] font-semibold text-[#145e40]">4 µg</div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full border border-[#d7cab8] bg-[#f5f1ea]" />
              <span className="h-3 w-3 rounded-full border border-[#b9c5d3] bg-[#182029]" />
              <span className="font-mono text-[8px] font-medium text-[#515e6d]">FROST · FJORD</span>
            </div>
            <span className="inline-flex h-[22px] items-center rounded-[6px] bg-[#1c5ba8] px-2.5 text-[8.5px] font-semibold text-[#ffffff]">
              Explore Safety
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Quiet Luxury Metadata */}
      <div className="flex items-center justify-between border-t border-[#dde3ea] pt-2.5 font-mono text-[9.5px] font-medium tracking-[0.11em] text-[#515e6d]">
        <span>NORDIC BLUE · BIRCH</span>
        <span className="font-semibold text-[#164c8e]">#1C5BA8</span>
      </div>
    </div>
  );
}
