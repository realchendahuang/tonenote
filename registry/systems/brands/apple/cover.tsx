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
          "radial-gradient(circle at 20% 20%, #38bdf8 0%, transparent 48%), radial-gradient(circle at 82% 76%, #fb923c 0%, transparent 50%), linear-gradient(140deg, #0b1324 0%, #1d4ed8 46%, #f59e0b 100%)",
      }}
      className={`${shellClass} ring-1 ring-white/20 ring-inset`}
    >
      <div className="relative z-10 flex items-center justify-between text-white/80">
        <span className="font-mono text-[10px] tracking-[0.14em]">{catalogNo}</span>
        <span className="font-mono text-[10px] tracking-[0.12em]">HIG · 26</span>
      </div>

      <div className="relative z-10 my-auto space-y-2.5 py-1">
        {/* Concentric Liquid Glass Control Sheet */}
        <div
          style={{
            background:
              "linear-gradient(155deg, rgba(255,255,255,0.44) 0%, rgba(246,246,252,0.2) 55%, rgba(255,255,255,0.32) 100%)",
            backdropFilter: "blur(24px) saturate(2)",
            WebkitBackdropFilter: "blur(24px) saturate(2)",
            boxShadow:
              "inset 0 1px 1px rgba(255,255,255,0.88), inset 0 -1px 1px rgba(255,255,255,0.3), 0 16px 32px -10px rgba(0,0,0,0.36), 0 0 0 1px rgba(255,255,255,0.36)",
          }}
          className="relative overflow-hidden rounded-[22px] p-3 text-white"
        >
          <span
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 24% 16%, rgba(255,255,255,0.58) 0%, transparent 58%)",
            }}
            className="pointer-events-none absolute inset-0 rounded-[22px]"
          />

          <div className="relative flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {/* Concentric Squircle App Tile */}
              <span
                aria-hidden="true"
                style={{
                  background: "linear-gradient(145deg, #38bdf8 0%, #007aff 100%)",
                  boxShadow: "inset 0 1px 1px rgba(255,255,255,0.65)",
                }}
                className="flex h-7 w-7 items-center justify-center rounded-[9px]"
              >
                <span className="h-3 w-3 rounded-full border-[1.8px] border-white/95" />
              </span>
              <div>
                <div className="text-[12.5px] leading-tight font-semibold tracking-[-0.02em] drop-shadow-[0_1px_4px_rgba(0,0,0,0.22)]">
                  Liquid Glass
                </div>
                <div className="font-mono text-[8.5px] text-white/80">OPTICAL LAYER</div>
              </div>
            </div>

            {/* Active HIG System Blue Pill Toggle */}
            <span
              aria-hidden="true"
              className="flex h-4.5 w-8 items-center justify-end rounded-full bg-[#007aff] p-0.5 shadow-inner"
            >
              <span className="h-3.5 w-3.5 rounded-full bg-white shadow-sm" />
            </span>
          </div>

          {/* Nested Concentric Optical Metrics Strip */}
          <div className="relative mt-2.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-[12px] bg-white/18 px-2.5 py-1.5 ring-1 ring-white/25">
              <div className="font-mono text-[8px] text-white/75 uppercase">Refraction</div>
              <div className="text-[11px] font-semibold tabular-nums">1.52 nD</div>
            </div>
            <div className="rounded-[12px] bg-white/18 px-2.5 py-1.5 ring-1 ring-white/25">
              <div className="font-mono text-[8px] text-white/75 uppercase">Display</div>
              <div className="text-[11px] font-semibold tabular-nums">120 Hz</div>
            </div>
          </div>
        </div>

        {/* Floating Liquid Glass Capsule Tab Bar */}
        <div
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.18) 100%)",
            backdropFilter: "blur(18px) saturate(1.8)",
            WebkitBackdropFilter: "blur(18px) saturate(1.8)",
            boxShadow:
              "inset 0 1px 0.5px rgba(255,255,255,0.75), 0 8px 18px -8px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.3)",
          }}
          className="mx-auto flex max-w-[188px] items-center justify-between rounded-full p-1 text-[9.5px] font-semibold text-white"
        >
          <span className="rounded-full bg-white/30 px-2.5 py-0.5 shadow-xs">Today</span>
          <span className="px-2 py-0.5 text-white/80">Apps</span>
          <span className="px-2 py-0.5 text-white/80">Search</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/80">
        <span>OPTICAL · GLASS</span>
        <span>REGULAR / CLEAR</span>
      </div>
    </div>
  );
}
