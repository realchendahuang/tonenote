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
          "radial-gradient(circle at 82% 16%, rgba(255,99,99,0.34) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(255,155,84,0.22) 0%, transparent 50%), linear-gradient(160deg, #111115 0%, #09090b 100%)",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/12 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-white/55">{catalogNo}</span>
        <span className="rounded-[5px] border border-white/15 bg-white/[0.06] px-1.5 py-0.5 text-[9px] text-white/80">
          ⌥ SPACE
        </span>
      </div>

      <div className="my-auto py-1">
        <div
          style={{
            background: "linear-gradient(165deg, rgba(30,30,36,0.92) 0%, rgba(18,18,22,0.94) 100%)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 18px 34px -12px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.14)",
          }}
          className="relative overflow-hidden rounded-[12px] border border-white/14 p-3"
        >
          <span
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #ff6363 48%, rgba(255,155,84,0.4) 85%, transparent 100%)",
            }}
            className="pointer-events-none absolute top-0 right-0 left-0 h-px"
          />
          <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#ff6363]">›</span>
              <span>Deploy build</span>
              <span className="inline-block h-3 w-[1.5px] bg-[#ff6363]" />
            </span>
            <span className="font-mono text-[8.5px] text-white/40">CMD</span>
          </div>

          <div className="mt-2 space-y-1 text-[10px]">
            <div className="flex items-center justify-between rounded-[7px] bg-white/[0.09] px-2 py-1.5 text-white">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-[3px] bg-gradient-to-br from-[#ff6363] to-[#ff9b54]" />
                <span className="font-medium">Ship Production</span>
              </span>
              <span className="font-mono text-[9px] text-[#ff8a8a]">↵</span>
            </div>
            <div className="flex items-center justify-between px-2 py-1 text-white/55">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-[3px] bg-white/25" />
                <span>Clipboard History</span>
              </span>
              <span className="font-mono text-[8.5px]">⌘⇧V</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/55">
        <span>COMMAND · GLOW</span>
        <span>#FF6363</span>
      </div>
    </div>
  );
}
