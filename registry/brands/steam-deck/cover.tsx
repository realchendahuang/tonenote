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
        background:
          "radial-gradient(ellipse 80% 56% at 18% 0%, rgba(26, 159, 255, 0.28) 0%, transparent 66%), linear-gradient(168deg, #1b2838 0%, #0e141b 64%, #0a0f15 100%)",
        color: "#f0f6fc",
        fontFamily: '"Barlow", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#2d435e] ring-inset`}
    >
      {/* Top Catalog & Live Gamescope Telemetry Strip */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#b2c6dc]">{catalogNo}</span>
        <div className="flex items-center gap-1.5 rounded-[4px] border border-[#2d435e] bg-[#111a24] px-2 py-0.5 font-mono text-[8.5px] tabular-nums">
          <span className="font-semibold text-[#7ee69e]">60 FPS</span>
          <span className="text-[#46658a]">|</span>
          <span className="text-[#84cdff]">11W TDP</span>
        </div>
      </div>

      {/* Center: Handheld Title + Focused Library Card + Compatibility Pills */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[25px] leading-[1.02] font-extrabold tracking-[-0.02em] text-[#f0f6fc] sm:text-[28px]">
          DeckCore
          <br />
          <span className="text-[#84cdff]">handheld.</span>
        </div>

        {/* Focused Slate-Navy Library Tile */}
        <div
          style={{
            boxShadow: "0 0 0 2px #5cc0ff, 0 10px 24px rgba(0, 0, 0, 0.5)",
          }}
          className="space-y-2 rounded-[10px] bg-[#1b2838] p-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-[11px] font-bold text-[#f0f6fc]">Valkyrie Drift EX</div>
              <div className="font-mono text-[8px] text-[#b2c6dc]">
                NVMe · Proton 9.0 · 90Hz OLED
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-[5px] bg-[#1a9fff] px-2 py-0.5 text-[8.5px] font-bold text-[#08131e]">
              PLAY
            </span>
          </div>

          {/* Compatibility Pills & Frametime Spark */}
          <div className="flex items-center justify-between gap-1.5 border-t border-[#2d435e] pt-1.5 font-mono text-[7.5px]">
            <div className="flex items-center gap-1">
              <span className="rounded-[3px] bg-[#1c3d2e] px-1.5 py-0.5 font-semibold text-[#7ee69e]">
                ✓ VERIFIED
              </span>
              <span className="rounded-[3px] bg-[#3b3320] px-1.5 py-0.5 font-semibold text-[#fbd06b]">
                i PLAYABLE
              </span>
            </div>
            <span className="text-[#6ce5f5] tabular-nums">16.6ms</span>
          </div>
        </div>
      </div>

      {/* Bottom Controller Glyph Prompt Bar */}
      <div className="flex items-center justify-between border-t border-[#2d435e] pt-2.5 font-mono text-[9px] text-[#b2c6dc]">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1f7a3b] text-[7.5px] font-bold text-[#ffffff]">
              A
            </span>
            <span>Launch</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#cf3641] text-[7.5px] font-bold text-[#ffffff]">
              B
            </span>
            <span>Back</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1a9fff] text-[7.5px] font-bold text-[#08131e]">
              X
            </span>
            <span>HUD</span>
          </span>
        </div>
        <span className="font-semibold text-[#84cdff]">#1A9FFF</span>
      </div>
    </div>
  );
}
