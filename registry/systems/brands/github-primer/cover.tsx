export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#0d1117", color: "#e6edf3" }}
      className={`${shellClass} ring-1 ring-[#30363d] ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#8b949e]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#8957e5]/50 bg-[#8957e5]/20 px-2 py-0.5 font-mono text-[9px] font-medium text-[#d2a8ff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a371f7]" />
          Merged #418
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        {/* Branch comparison pill */}
        <div className="flex items-center justify-between font-mono text-[9px] text-[#8b949e]">
          <span className="inline-flex items-center gap-1 truncate">
            <span className="rounded bg-[#1f6feb]/20 px-1.5 py-0.5 text-[#58a6ff]">main</span>
            <span>←</span>
            <span className="truncate rounded bg-[#21262d] px-1.5 py-0.5 text-[#c9d1d9]">
              feat/primer-v8
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1">
            <span className="h-2 w-2 rounded-full border border-[#30363d] bg-[#0d1117]" />
            <span className="h-2 w-2 rounded-full border border-[#3d444d] bg-[#212830]" />
            <span className="h-2 w-2 rounded-full border border-[#b7bdc8] bg-[#010409]" />
          </span>
        </div>

        {/* Code diff engine panel */}
        <div className="overflow-hidden rounded-[6px] border border-[#30363d] bg-[#161b22] font-mono text-[9.5px] leading-[1.55]">
          <div className="flex items-center justify-between border-b border-[#30363d] px-2.5 py-1 text-[8.5px] text-[#8b949e]">
            <span>primitives/tokens.css</span>
            <span className="flex items-center gap-1.5 tabular-nums">
              <span className="text-[#3fb950]">+12</span>
              <span className="text-[#f85149]">−4</span>
            </span>
          </div>
          <div className="flex items-center gap-2 bg-[#f85149]/15 px-2.5 py-0.5 text-[#ffa198]">
            <span className="w-4 shrink-0 text-right text-[8px] text-[#8b949e] tabular-nums">
              18
            </span>
            <span className="truncate">- radius: 0px;</span>
          </div>
          <div className="flex items-center gap-2 bg-[#2ea043]/18 px-2.5 py-0.5 text-[#7ee787]">
            <span className="w-4 shrink-0 text-right text-[8px] text-[#8b949e] tabular-nums">
              19
            </span>
            <span className="truncate">+ radius: 6px;</span>
          </div>
          <div className="flex items-center gap-2 bg-[#2ea043]/18 px-2.5 py-0.5 text-[#7ee787]">
            <span className="w-4 shrink-0 text-right text-[8px] text-[#8b949e] tabular-nums">
              20
            </span>
            <span className="truncate">+ focus-ring: #2f81f7;</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="rounded-[6px] border border-white/10 bg-[#238636] px-2.5 py-1 text-[10px] font-semibold text-white">
            Squash &amp; merge
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#3fb950]">
            <span>✓</span>
            <span>3/3 checks</span>
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#21262d] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#8b949e]">
        <span>PRIMER · DIFF</span>
        <span>#0D1117</span>
      </div>
    </div>
  );
}
