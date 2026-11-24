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
        backgroundColor: "#101923",
        backgroundImage:
          "linear-gradient(rgba(77,172,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77,172,255,0.06) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#4dacff]/25 ring-inset`}
    >
      {/* Top Global Status Bar Strip */}
      <div className="flex items-center justify-between font-mono text-[9.5px]">
        <span className="tracking-[0.14em] text-[#93acc4]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#4dacff]/40 bg-[#172635] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#4dacff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#56f000]" />
          DOY 328 · 14:22Z
        </span>
      </div>

      {/* Center Aerospace Telemetry Deck with Sinusoidal Ground-Track + 6 Geometric Shapes */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="rounded-[3px] border border-[#2a4259] bg-[#172635]/95 p-3 shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono text-[8.5px] tracking-[0.12em] text-[#93acc4] uppercase">
                OTN · LEO PASS
              </div>
              <div className="mt-0.5 text-[21px] leading-[1.05] font-bold tracking-[-0.02em] text-white">
                Ground Ops
              </div>
            </div>

            {/* Orbital Ground-Track Sinusoid + Elevation Pass Arc SVG */}
            <svg viewBox="0 0 88 50" className="h-12 w-22 shrink-0" aria-hidden="true">
              <rect
                x="1"
                y="1"
                width="86"
                height="48"
                rx="2"
                fill="#101923"
                stroke="#2a4259"
                strokeWidth="1"
              />
              <line
                x1="2"
                y1="25"
                x2="86"
                y2="25"
                stroke="#1b2d3e"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <line
                x1="44"
                y1="2"
                x2="44"
                y2="48"
                stroke="#1b2d3e"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {/* Sinusoidal LEO ground track */}
              <path
                d="M4 34 C18 8, 30 8, 44 25 C58 42, 70 42, 84 16"
                fill="none"
                stroke="#4dacff"
                strokeWidth="1.4"
                strokeDasharray="3 2"
              />
              <path d="M4 34 C18 8, 30 8, 44 25" fill="none" stroke="#56f000" strokeWidth="1.8" />
              {/* Polar ground station cone */}
              <circle
                cx="44"
                cy="25"
                r="9"
                fill="#4dacff"
                fillOpacity="0.14"
                stroke="#4dacff"
                strokeWidth="0.8"
              />
              <circle cx="44" cy="25" r="2.8" fill="#56f000" />
              <circle cx="20" cy="14" r="2" fill="#2dccff" />
            </svg>
          </div>

          {/* Canonical 6-Tier Astro Geometric Status Symbols (distinct shapes for colorblind triage) */}
          <div className="mt-2.5 grid grid-cols-6 gap-1 rounded-[2px] border border-[#2a4259] bg-[#101923] px-1.5 py-1.5">
            {/* Critical: Diamond/Octagon */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                <polygon points="6,1 11,6 6,11 1,6" fill="#ff3838" />
              </svg>
              <span className="font-mono text-[7px] text-[#93acc4]">CRI</span>
            </div>
            {/* Serious: Square */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                <rect x="2" y="2" width="8" height="8" rx="1" fill="#ffb302" />
              </svg>
              <span className="font-mono text-[7px] text-[#93acc4]">SER</span>
            </div>
            {/* Caution: Triangle */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                <polygon points="6,1.5 11,10.5 1,10.5" fill="#fce83a" />
              </svg>
              <span className="font-mono text-[7px] text-[#93acc4]">CAU</span>
            </div>
            {/* Normal: Circle */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                <circle cx="6" cy="6" r="4.5" fill="#56f000" />
              </svg>
              <span className="font-mono text-[7px] text-[#93acc4]">NOR</span>
            </div>
            {/* Standby: Slotted Circle */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                <circle cx="6" cy="6" r="4.2" fill="none" stroke="#2dccff" strokeWidth="1.8" />
                <line x1="3.5" y1="6" x2="8.5" y2="6" stroke="#2dccff" strokeWidth="1.6" />
              </svg>
              <span className="font-mono text-[7px] text-[#93acc4]">STB</span>
            </div>
            {/* Off: Hollow Ring */}
            <div className="flex flex-col items-center gap-1">
              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" aria-hidden="true">
                <circle cx="6" cy="6" r="4" fill="none" stroke="#9ea7b0" strokeWidth="1.6" />
              </svg>
              <span className="font-mono text-[7px] text-[#93acc4]">OFF</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between font-mono text-[9.5px] tabular-nums">
            <span className="text-[#d4e1ed]">EL 62.4° · X-BAND</span>
            <span className="rounded-[3px] bg-[#4dacff] px-2 py-0.5 text-[8.5px] font-bold text-[#08121c]">
              LOCK
            </span>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#2a4259] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#93acc4]">
        <span>ASTRO · 6-TIER</span>
        <span className="text-[#4dacff]">#101923</span>
      </div>
    </div>
  );
}
