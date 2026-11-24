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
        backgroundColor: "#070a08",
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(51,255,102,0.04) 0px, rgba(51,255,102,0.04) 1px, transparent 1px, transparent 3px)",
        color: "#33ff66",
      }}
      className={`${shellClass} ring-1 ring-[#33ff66]/25 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#33ff66]/70">{catalogNo}</span>
        <span className="tracking-[0.1em] text-[#ffb000]">[P31 · TTY]</span>
      </div>

      <div className="my-auto py-1">
        <div
          style={{ textShadow: "0 0 8px rgba(51,255,102,0.42)" }}
          className="border border-[#33ff66]/45 bg-[#0c120e]/85 p-3 font-mono text-[11px] leading-[1.55] sm:p-3.5 sm:text-[12px]"
        >
          <div className="flex items-center justify-between border-b border-[#33ff66]/30 pb-1.5 text-[10px] text-[#33ff66]/70">
            <span>┌─ TTY0</span>
            <span>80x24 ─┐</span>
          </div>
          <div className="mt-2 space-y-1">
            <div>
              <span className="text-[#33ff66]/65">$ </span>
              <span>tonenote --tui</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#ffb000]">[OK]</span>
              <span className="text-[#33ff66]/90">PHOSPHOR 60Hz</span>
            </div>
            <div className="text-[#33ff66]">████████░░ 84%</div>
            <div className="flex items-center gap-1">
              <span className="text-[#33ff66]/65">&gt;</span>
              <span className="inline-block h-3.5 w-2 bg-[#33ff66]" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#33ff66]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#33ff66]/70">
        <span>PHOSPHOR · TUI</span>
        <span>#33FF66</span>
      </div>
    </div>
  );
}
