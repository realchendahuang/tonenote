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
          "radial-gradient(ellipse 80% 54% at 16% 0%, rgba(82, 196, 67, 0.24) 0%, transparent 65%), linear-gradient(168deg, #1a1a1a 0%, #101010 66%, #0a0a0a 100%)",
        color: "#f3f5f3",
        fontFamily:
          '"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#323632] ring-inset`}
    >
      {/* Top Catalog & Gamerscore (G) Status Pill */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#a4aea4]">{catalogNo}</span>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#323632] bg-[#1a1a1a] px-2 py-0.5 font-mono text-[8.5px] font-bold tabular-nums">
          <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#f2b824] text-[8px] font-black text-[#101010]">
            G
          </span>
          <span className="text-[#ffd975]">48,720</span>
        </div>
      </div>

      {/* Center: Fluent Console Title + Glowing Emerald Focus Game Tile */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[24px] leading-[1.03] font-extrabold tracking-[-0.025em] text-[#f3f5f3] sm:text-[27px]">
          EmeraldBox
          <br />
          <span className="text-[#80e872]">fluent hub.</span>
        </div>

        {/* Glowing Xbox Emerald Focus Rim Tile */}
        <div
          style={{
            boxShadow: "0 0 0 2px #101010, 0 0 0 4px #52c443, 0 0 22px rgba(82, 196, 67, 0.36)",
          }}
          className="space-y-2 rounded-[10px] bg-[#1a1a1a] p-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-[11px] font-bold text-[#f3f5f3]">
                Starfall Horizon 6
              </div>
              <div className="font-mono text-[8px] text-[#a4aea4]">X|S · 120Hz VRR · 4s Resume</div>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-[5px] bg-[#52c443] px-2 py-0.5 text-[8.5px] font-extrabold text-[#091408]">
              RESUME
            </span>
          </div>

          <div className="flex items-center justify-between gap-1.5 border-t border-[#323632] pt-1.5 font-mono text-[7.5px]">
            <div className="flex items-center gap-1">
              <span className="rounded-[3px] bg-[#107c10] px-1.5 py-0.5 font-bold text-[#ffffff]">
                PASS
              </span>
              <span className="rounded-[3px] bg-[#242424] px-1.5 py-0.5 font-semibold text-[#80e872]">
                QUICK RESUME
              </span>
            </div>
            <span className="font-semibold text-[#8ecfff]">CLOUD</span>
          </div>
        </div>
      </div>

      {/* Bottom Living-Room Console Glyph Bar */}
      <div className="flex items-center justify-between border-t border-[#323632] pt-2.5 font-mono text-[9px] text-[#a4aea4]">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#107c10] text-[7.5px] font-bold text-[#ffffff]">
              A
            </span>
            <span>Launch</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#4db2ff] text-[7.5px] font-bold text-[#081421]">
              X
            </span>
            <span>Guide</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#f2b824] text-[7.5px] font-bold text-[#101010]">
              Y
            </span>
            <span>Pass</span>
          </span>
        </div>
        <span className="font-semibold text-[#80e872]">#52C443</span>
      </div>
    </div>
  );
}
