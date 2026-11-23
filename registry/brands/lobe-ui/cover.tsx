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
          "radial-gradient(ellipse 80% 52% at 50% -10%, rgba(255,255,255,0.13) 0%, transparent 68%), radial-gradient(ellipse 46% 36% at 80% 8%, rgba(165,180,252,0.12) 0%, transparent 62%), linear-gradient(180deg, #0b0b0b 0%, #000000 100%)",
        color: "#f5f5f5",
      }}
      className={`${shellClass} ring-1 ring-white/10 ring-inset`}
    >
      {/* Top catalog line */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#949494]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#161616] px-2 py-0.5 font-mono text-[9px] text-[#d4d4d4]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          PRISM-4.5
        </span>
      </div>

      {/* Center obsidian studio centerpiece */}
      <div className="relative z-10 my-auto space-y-3.5 py-1">
        <div className="text-[30px] leading-[1.02] font-semibold tracking-[-0.035em] text-[#f5f5f5] sm:text-[34px]">
          Quiet
          <br />
          <span className="text-[#a3a3a3]">AI studio.</span>
        </div>

        {/* Hairline chat & tool-call card */}
        <div className="space-y-2 rounded-[12px] border border-white/10 bg-[#0e0e0e]/95 p-3">
          <div className="flex items-center justify-between gap-2 rounded-[8px] border border-white/8 bg-[#161616] px-2.5 py-1.5 font-mono text-[9.5px] text-[#b8b8b8]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#93c5fd]" />
              <span className="truncate">tool: vector_search</span>
            </span>
            <span className="shrink-0 text-[#86efac]">142ms</span>
          </div>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between font-mono text-[9px] text-[#949494]">
                <span>CTX 14.8K</span>
                <span>11.5%</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/3 rounded-full bg-[#f5f5f5]" />
              </div>
            </div>
            <span className="shrink-0 rounded-[7px] bg-[#f5f5f5] px-2.5 py-1 text-[10px] font-semibold text-[#0a0a0a]">
              Run ↵
            </span>
          </div>
        </div>
      </div>

      {/* Bottom hairline metadata */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#8a8a8a]">
        <span>OBSIDIAN · 1PX</span>
        <span>#000000</span>
      </div>
    </div>
  );
}
