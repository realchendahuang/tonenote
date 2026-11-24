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
        backgroundColor: "#14120b",
        color: "#edecec",
      }}
      className={`${shellClass} ring-1 ring-[#edecec]/12 ring-inset`}
    >
      {/* Top catalog bar & diff stats */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#827f75]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#edecec]/12 bg-[#1c1a14] px-1.5 py-0.5 text-[9px] tabular-nums">
          <span className="text-[#4ade80]">+14</span>
          <span className="text-[#fb7185]">−4</span>
        </span>
      </div>

      {/* Center warm obsidian code diff + floating ⌘K pill */}
      <div className="my-auto space-y-2.5 py-1">
        {/* Floating ⌘K Inline Composer Pill */}
        <div className="flex items-center justify-between gap-2 rounded-[10px] border border-[#edecec]/16 bg-[#26231b] px-2.5 py-1.5 shadow-[0_12px_28px_rgba(0,0,0,0.55)]">
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="rounded-[4px] border border-[#edecec]/18 bg-[#14120b] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#edecec]">
              ⌘K
            </span>
            <span className="truncate text-[10px] text-[#b5b2a8]">Add AbortSignal timeout…</span>
          </div>
          <span className="shrink-0 rounded-[4px] bg-[#edecec] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#14120b]">
            Tab
          </span>
        </div>

        {/* Inline Monospace Diff Ribbon Card */}
        <div className="overflow-hidden rounded-[8px] border border-[#edecec]/12 bg-[#1c1a14] font-mono text-[9.5px] leading-[1.55]">
          <div className="flex items-center justify-between border-b border-[#edecec]/10 bg-[#26231b]/70 px-2.5 py-1 text-[8.5px] text-[#827f75]">
            <span>src/stream.ts</span>
            <span className="text-[#e8844c]">Agent · 2 files</span>
          </div>
          <div className="space-y-0.5 py-1.5">
            <div className="flex items-center gap-1.5 border-l-2 border-[#f43f5e] bg-[#f43f5e]/14 px-2 py-0.5 text-[#fb7185]">
              <span className="w-3.5 shrink-0 text-right text-[8px] text-[#827f75] tabular-nums">
                41
              </span>
              <span className="w-2.5 shrink-0 text-[#fb7185]">−</span>
              <span className="truncate">const res = await fetch(url);</span>
            </div>
            <div className="flex items-center gap-1.5 border-l-2 border-[#22c55e] bg-[#22c55e]/14 px-2 py-0.5 text-[#4ade80]">
              <span className="w-3.5 shrink-0 text-right text-[8px] text-[#827f75] tabular-nums">
                42
              </span>
              <span className="w-2.5 shrink-0 text-[#4ade80]">+</span>
              <span className="truncate">const res = await fetch(url, {"{ signal }"});</span>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-0.5 text-[#66635a] italic">
              <span className="w-3.5 shrink-0 text-right text-[8px] not-italic text-[#827f75] tabular-nums">
                43
              </span>
              <span className="w-2.5 shrink-0 not-italic text-[#827f75]">·</span>
              <span className="truncate">return parseFrames(res.body); // Tab</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#edecec]/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#827f75]">
        <span>⌘K · DIFF</span>
        <span>#14120B</span>
      </div>
    </div>
  );
}
