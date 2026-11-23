export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#f4f4f4", color: "#161616" }}
      className={`${shellClass} ring-1 ring-[#161616]/12 ring-inset`}
    >
      {/* Subtle 2x architectural vertical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-4 divide-x divide-black/[0.05]"
      >
        <div />
        <div />
        <div />
        <div />
      </div>

      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#525252]">{catalogNo}</span>
        <span className="border border-[#0f62fe] bg-gradient-to-br from-[#edf5ff] to-white px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#0f62fe]">
          AI
        </span>
      </div>

      <div className="relative z-10 my-auto space-y-4">
        <div className="text-[32px] leading-[1.04] font-normal tracking-[-0.03em] text-[#161616] sm:text-[36px]">
          2x Grid
          <br />
          System.
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-4 gap-1">
            <div className="h-4 border border-[#c6c6c6] bg-[#ffffff]" />
            <div className="h-4 bg-[#e0e0e0]" />
            <div className="h-4 bg-[#525252]" />
            <div className="h-4 bg-[#161616]" />
          </div>
          <div className="flex items-center justify-between bg-[#0f62fe] px-3 py-2 text-[11px] font-medium text-white">
            <span>Deploy Cluster</span>
            <span className="font-mono">→</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#d4d4d4] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#525252]">
        <span>2X GRID · 0PX</span>
        <span>#0F62FE</span>
      </div>
    </div>
  );
}
