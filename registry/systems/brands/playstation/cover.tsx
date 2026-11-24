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
          "radial-gradient(ellipse 84% 58% at 22% -8%, rgba(0,112,209,0.58) 0%, transparent 66%), radial-gradient(ellipse 70% 52% at 88% 82%, rgba(0,67,156,0.5) 0%, transparent 68%), linear-gradient(165deg, #0c1426 0%, #080b12 58%, #05070d 100%)",
        color: "#f8fafc",
      }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      {/* Top PS5-style Games / Media bar + Clock */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#98a6bc]">
            {catalogNo}
          </span>
          <span className="text-[10px] font-semibold text-white">Games</span>
          <span className="text-[10px] font-normal text-white/45">Media</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-2 py-0.5 font-mono text-[9px] text-[#7dd3fc] tabular-nums">
          4K · 120HZ
        </span>
      </div>

      {/* Horizontal Square Tile Rail (middle tile in 2px luminous white focus ring) */}
      <div className="relative z-10 my-auto space-y-3 py-1">
        <div className="flex items-center gap-2">
          {/* Tile 1 (unfocused) */}
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-[9px] border border-white/15 bg-[#121722] opacity-70">
            <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
              <rect width="36" height="36" fill="#0f1b2e" />
              <path
                d="M0 28 L14 14 L24 22 L36 10 L36 36 L0 36 Z"
                fill="#0ea5e9"
                fillOpacity="0.6"
              />
              <circle cx="27" cy="10" r="3.5" fill="#7dd3fc" />
            </svg>
          </div>

          {/* Tile 2 (focused with iconic 2px luminous white ring + cobalt glow) */}
          <div
            style={{
              boxShadow:
                "0 0 0 2px #ffffff, 0 0 0 5px rgba(0, 112, 209, 0.65), 0 10px 20px -4px rgba(0, 112, 209, 0.55)",
            }}
            className="h-11 w-11 shrink-0 overflow-hidden rounded-[11px] bg-[#0c1a36]"
          >
            <svg viewBox="0 0 44 44" className="h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="psx-cov-orb" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0070d1" />
                  <stop offset="100%" stopColor="#09152b" />
                </linearGradient>
              </defs>
              <rect width="44" height="44" fill="url(#psx-cov-orb)" />
              <circle cx="22" cy="21" r="10" fill="#7cc4ff" fillOpacity="0.28" />
              <ellipse
                cx="22"
                cy="22"
                rx="17"
                ry="5.5"
                transform="rotate(-22 22 22)"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeOpacity="0.9"
              />
              <circle cx="22" cy="21" r="5.5" fill="#e0f2fe" />
            </svg>
          </div>

          {/* Tile 3 (unfocused) */}
          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-[9px] border border-white/15 bg-[#121722] opacity-70">
            <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
              <rect width="36" height="36" fill="#211218" />
              <circle cx="18" cy="14" r="7" fill="#d53b00" fillOpacity="0.85" />
              <path d="M4 34 L16 18 L24 27 L32 20 L36 34 Z" fill="#080b12" />
            </svg>
          </div>

          {/* SST-inspired Light Display Title beside focused tile */}
          <div className="min-w-0 pl-1">
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
              className="truncate text-[18px] leading-[1.08] font-light tracking-[-0.02em] text-white"
            >
              Starfall <span className="font-semibold text-[#7cc4ff]">Odyssey</span>
            </div>
            <div className="mt-0.5 font-mono text-[9px] text-[#98a6bc]">
              Ch. 07 · Orbital Meridian
            </div>
          </div>
        </div>

        {/* Smoked-Glass Activity Card + White Pill Play CTA */}
        <div
          style={{
            backgroundColor: "rgba(18, 23, 34, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
          }}
          className="space-y-2.5 rounded-[16px] p-3 backdrop-blur-md"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="font-mono text-[8.5px] font-semibold tracking-[0.08em] text-[#7cc4ff] uppercase">
                ACTIVITY CARD · ~18 MIN
              </div>
              <div className="truncate text-[11px] font-medium text-white">
                Cross the Refraction Ring
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-white px-3 py-1 text-[9.5px] font-semibold text-[#080b12]">
              Play
            </span>
          </div>

          {/* 4-tier trophy counts + progress bar */}
          <div className="space-y-1.5">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/12">
              <div className="h-full w-[84%] rounded-full bg-[#0070d1]" />
            </div>
            <div className="flex items-center justify-between font-mono text-[8.5px] tabular-nums">
              <span className="text-[#7dd3fc]">◆ 1 PLT</span>
              <span className="text-[#ffce21]">● 6 GLD</span>
              <span className="text-[#dbe4f0]">● 14 SLV</span>
              <span className="text-[#ff9c73]">STORE -35%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom spatial spec line */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/12 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#98a6bc]">
        <span>SST LIGHT · 2PX RING</span>
        <span className="text-[#7cc4ff]">#0070D1</span>
      </div>
    </div>
  );
}
