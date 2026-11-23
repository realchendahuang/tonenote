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
        backgroundColor: "#1e1e1e",
        backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
        backgroundSize: "14px 14px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/12 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#9b9b9b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 rounded-[5px] border border-[#9747ff]/45 bg-[#9747ff]/18 px-1.5 py-0.5 font-mono text-[9px] text-[#d6b4ff]">
          ❖ UI3
        </span>
      </div>

      <div className="my-auto space-y-3 py-1">
        {/* Selected Frame with #0d99ff bounding box & corner handles */}
        <div className="relative mx-auto max-w-[205px] border-[1.5px] border-[#0d99ff] bg-[#2c2c2c]/95 px-4 py-4">
          <span className="pointer-events-none absolute -top-[4px] -left-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
          <span className="pointer-events-none absolute -top-[4px] -right-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
          <span className="pointer-events-none absolute -bottom-[4px] -left-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />
          <span className="pointer-events-none absolute -right-[4px] -bottom-[4px] h-2 w-2 border-[1.5px] border-[#0d99ff] bg-white" />

          <div className="flex items-center justify-between font-mono text-[9px] text-[#0d99ff]">
            <span>Frame 1</span>
            <span className="text-[#9b9b9b]">R 12</span>
          </div>
          <div className="mt-1.5 text-[24px] leading-[1.02] font-semibold tracking-[-0.03em] text-white sm:text-[26px]">
            Canvas
            <br />
            UI3.
          </div>

          {/* Dimension pill */}
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-[3px] bg-[#0d99ff] px-1.5 py-0.5 font-mono text-[9px] font-medium whitespace-nowrap text-white">
            240 × 120
          </span>

          {/* Multiplayer cursor tag */}
          <span
            aria-hidden="true"
            className="absolute -top-3 right-2 inline-flex items-center gap-1 rounded-full bg-[#9747ff] px-2 py-0.5 font-mono text-[8px] font-medium text-white shadow-[0_4px_10px_rgba(0,0,0,0.4)]"
          >
            ▸ Lin
          </span>
        </div>

        {/* Floating compact bottom tool dock */}
        <div className="mx-auto flex w-fit items-center gap-2 rounded-[10px] border border-white/12 bg-[#2c2c2c] px-3 py-1.5 shadow-[0_8px_18px_rgba(0,0,0,0.45)]">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-[#0d99ff]" />
          <span className="h-2.5 w-2.5 rounded-[2px] border border-white/55" />
          <span className="h-2.5 w-2.5 rounded-full border border-white/55" />
          <span className="font-mono text-[10px] leading-none text-white/75">T</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/12 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#9b9b9b]">
        <span>INSPECTOR · 240</span>
        <span>#0D99FF</span>
      </div>
    </div>
  );
}
