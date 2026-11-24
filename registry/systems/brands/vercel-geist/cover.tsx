export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#000000", color: "#ededed" }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#777777]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#888888]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#45a557]" />
          READY · 18ms
        </span>
      </div>

      <div className="my-auto py-1">
        <div className="relative border border-white/18 p-4 sm:p-5">
          <span className="pointer-events-none absolute -top-[7px] -left-[5px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
            +
          </span>
          <span className="pointer-events-none absolute -top-[7px] -right-[5px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
            +
          </span>
          <span className="pointer-events-none absolute -bottom-[7px] -left-[5px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
            +
          </span>
          <span className="pointer-events-none absolute -right-[5px] -bottom-[7px] bg-black px-0.5 font-mono text-[11px] leading-none text-white/60">
            +
          </span>

          <div className="text-[30px] leading-[0.98] font-semibold tracking-[-0.045em] text-white sm:text-[34px]">
            Zero
            <br />
            friction.
          </div>

          <div className="mt-3 flex items-center justify-between border border-white/12 bg-[#0a0a0a] px-2.5 py-1 font-mono text-[9px] text-[#a1a1a1]">
            <span className="truncate">apex-edge-9f4c.app</span>
            <span className="shrink-0 text-[#ededed]">sfo1</span>
          </div>

          <div className="mt-3 flex items-center gap-1">
            {["#171717", "#2e2e2e", "#525252", "#737373", "#a3a3a3", "#d4d4d4", "#ffffff"].map(
              (hex) => (
                <span
                  key={hex}
                  style={{ backgroundColor: hex }}
                  className="h-2.5 flex-1 border border-white/10"
                />
              )
            )}
            <span className="h-2.5 w-4 bg-[#0072f5]" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/14 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#777777]">
        <span>CROSSHAIR · MONO</span>
        <span>#000000</span>
      </div>
    </div>
  );
}
