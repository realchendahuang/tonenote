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
          "radial-gradient(ellipse 80% 56% at 24% -6%, rgba(0,112,209,0.52) 0%, transparent 66%), radial-gradient(ellipse 68% 50% at 88% 82%, rgba(0,67,156,0.48) 0%, transparent 68%), linear-gradient(165deg, #0c1426 0%, #090d16 58%, #060911 100%)",
        color: "#f8fafc",
      }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      {/* Top catalog & spatial HDR tag */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#94a3b8]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-2 py-0.5 font-mono text-[9px] text-[#7dd3fc]">
          4K · 120HZ
        </span>
      </div>

      {/* Spatial Hero Title + 2px Luminous Focused Smoked-Glass Tile */}
      <div className="relative z-10 my-auto space-y-3 py-1">
        <div
          style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
          className="text-[28px] leading-[1.03] font-extrabold tracking-[-0.03em] text-white sm:text-[32px]"
        >
          Spatial
          <br />
          <span className="text-[#7cc4ff]">cobalt.</span>
        </div>

        {/* Focused Game Activity Card with 2px luminous ring */}
        <div
          style={{
            backgroundColor: "rgba(17, 24, 39, 0.78)",
            boxShadow:
              "0 0 0 2px #ffffff, 0 0 0 5px rgba(0, 112, 209, 0.58), 0 14px 28px -8px rgba(0, 112, 209, 0.55)",
          }}
          className="space-y-2.5 rounded-[16px] p-3 backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-[11px] font-bold text-white">Starfall Odyssey</div>
              <div className="font-mono text-[9px] text-[#94a3b8]">Ch. 07 · 84% Trophies</div>
            </div>
            <span className="shrink-0 rounded-full bg-[#0070d1] px-2.5 py-1 text-[9.5px] font-bold text-white">
              Play
            </span>
          </div>

          {/* 4-tier trophy counts */}
          <div className="flex items-center justify-between border-t border-white/10 pt-2 font-mono text-[9px] tabular-nums">
            <span className="text-[#7dd3fc]">◆ 1 PLT</span>
            <span className="text-[#fde047]">● 6 GLD</span>
            <span className="text-[#dbe4f0]">● 14 SLV</span>
            <span className="text-[#f0a868]">● 28 BRZ</span>
          </div>
        </div>
      </div>

      {/* Bottom geometric action legend + metadata */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#94a3b8]">
        <span>COBALT · 2PX RING</span>
        <span>#0070D1</span>
      </div>
    </div>
  );
}
