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
          Merged
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        {/* Code diff engine panel */}
        <div className="overflow-hidden rounded-[6px] border border-[#30363d] bg-[#161b22] font-mono text-[10px] leading-[1.55]">
          <div className="flex items-center justify-between border-b border-[#30363d] px-2.5 py-1 text-[9px] text-[#8b949e]">
            <span>tokens.css</span>
            <span className="flex items-center gap-1.5">
              <span className="text-[#3fb950]">+12</span>
              <span className="text-[#f85149]">-4</span>
            </span>
          </div>
          <div className="bg-[#f85149]/15 px-2.5 py-0.5 text-[#ffa198]">- radius: 0px;</div>
          <div className="bg-[#2ea043]/18 px-2.5 py-0.5 text-[#7ee787]">+ radius: 6px;</div>
          <div className="bg-[#2ea043]/18 px-2.5 py-0.5 text-[#7ee787]">+ ring: #2f81f7;</div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="rounded-[6px] border border-white/10 bg-[#238636] px-2.5 py-1 text-[10px] font-semibold text-white">
            Merge PR
          </span>
          <span className="font-mono text-[10px] text-[#58a6ff]">3/3 checks</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#21262d] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#8b949e]">
        <span>PRIMER · DIFF</span>
        <span>#0D1117</span>
      </div>
    </div>
  );
}
