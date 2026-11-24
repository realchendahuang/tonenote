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
          "radial-gradient(ellipse 85% 55% at 50% -15%, rgba(113,112,255,0.28) 0%, transparent 66%), linear-gradient(180deg, #0d0e11 0%, #08090a 100%)",
        color: "#f7f8f8",
      }}
      className={`${shellClass} ring-1 ring-white/10 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#6e727d]">{catalogNo}</span>
        <span className="rounded-[5px] border border-white/12 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-white/65">
          ⌘K
        </span>
      </div>

      <div className="my-auto space-y-4">
        <div
          style={{
            background: "linear-gradient(180deg, #ffffff 15%, rgba(255,255,255,0.58) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          className="text-[34px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[38px]"
        >
          Built for
          <br />
          velocity.
        </div>

        <div className="relative overflow-hidden rounded-[9px] border border-white/10 bg-[#141516]/90 p-3">
          <span
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #7170ff 45%, rgba(113,112,255,0.2) 80%, transparent 100%)",
            }}
            className="pointer-events-none absolute top-0 right-0 left-0 h-px"
          />
          <div className="flex items-center justify-between font-mono text-[10px] text-[#8a8f98]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border-[1.5px] border-[#7170ff] bg-[#7170ff]/25" />
              <span className="text-white/90">LIN-204</span>
            </span>
            <span className="rounded bg-[#5e6ad2]/20 px-1.5 py-0.5 text-[9px] text-[#a5abff]">
              IN PROGRESS
            </span>
          </div>
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#5e6ad2] to-[#7170ff]" />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6e727d]">
        <span>OBSIDIAN · 1PX</span>
        <span>#08090A</span>
      </div>
    </div>
  );
}
