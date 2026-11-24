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
        backgroundColor: "#2e3440",
        color: "#eceff4",
        backgroundImage:
          "radial-gradient(ellipse 92% 46% at 50% 0%, rgba(136,192,208,0.24) 0%, transparent 62%), radial-gradient(ellipse 68% 34% at 88% 20%, rgba(163,190,140,0.18) 0%, transparent 56%), radial-gradient(ellipse 56% 30% at 14% 86%, rgba(94,129,172,0.18) 0%, transparent 58%)",
      }}
      className={`${shellClass} ring-1 ring-[#4c566a]/80 ring-inset`}
    >
      {/* Top Svalbard Polar Coordinates Rail */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#bec9dc]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#88c0d0]">
          78°55&apos;N · NORD0–15
        </span>
      </div>

      {/* Centerpiece: Polar Night Horizon & 16-Color Arctic Instrument Sheet */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#242933",
            borderColor: "#434c5e",
            borderRadius: "6px",
            boxShadow: "0 16px 32px -18px rgba(15,19,26,0.92)",
          }}
          className="mx-auto max-w-[242px] overflow-hidden border"
        >
          {/* Instrument Viewport: Aurora Borealis Ribbons over Polar Ridges */}
          <div
            style={{ backgroundColor: "#2e3440", borderColor: "#434c5e" }}
            className="relative h-[92px] w-full overflow-hidden border-b"
          >
            <svg viewBox="0 0 242 92" fill="none" className="h-full w-full" aria-hidden="true">
              {/* Faint Scandinavian latitude reticle */}
              <line x1="0" y1="24" x2="242" y2="24" stroke="#3b4252" strokeWidth="0.75" />
              <line x1="0" y1="48" x2="242" y2="48" stroke="#3b4252" strokeWidth="0.75" />
              <line x1="60" y1="0" x2="60" y2="92" stroke="#3b4252" strokeWidth="0.75" />
              <line x1="121" y1="0" x2="121" y2="92" stroke="#3b4252" strokeWidth="0.75" />
              <line x1="182" y1="0" x2="182" y2="92" stroke="#3b4252" strokeWidth="0.75" />

              {/* Aurora Borealis translucent curtain glow */}
              <path
                d="M-6 36C36 12 78 44 128 20C166 2 204 22 248 10V42C206 50 168 34 128 48C78 64 38 40 -6 56Z"
                fill="#88c0d0"
                fillOpacity="0.12"
              />
              {/* Four-ribbon Aurora spectrum (Nord14, Nord7, Nord8, Nord15) */}
              <path
                d="M-6 28C36 10 80 38 128 17C168 0 206 19 248 9"
                stroke="#a3be8c"
                strokeWidth="2"
                strokeOpacity="0.9"
              />
              <path
                d="M-6 37C42 20 88 46 136 25C176 8 210 27 248 17"
                stroke="#8fbcbb"
                strokeWidth="1.8"
                strokeOpacity="0.88"
              />
              <path
                d="M-6 45C46 28 94 54 144 33C184 17 214 34 248 25"
                stroke="#88c0d0"
                strokeWidth="2.3"
                strokeOpacity="0.96"
              />
              <path
                d="M-6 53C52 38 106 59 160 41C196 30 220 42 248 35"
                stroke="#b48ead"
                strokeWidth="1.35"
                strokeOpacity="0.78"
              />

              {/* Polar Night layered glacial ridges (Nord1 / Nord2 / Nord3) */}
              <path d="M0 92L42 60L78 72L126 48L172 68L208 55L242 70V92H0Z" fill="#3b4252" />
              <path d="M0 92L64 70L116 79L166 61L242 80V92H0Z" fill="#434c5e" />
              <path d="M0 92L92 81L152 86L242 83V92H0Z" fill="#4c566a" />

              {/* Snow Storm glacial facets (Nord6 / Nord4) */}
              <path d="M126 48L142 56L131 59L126 48Z" fill="#eceff4" fillOpacity="0.82" />
              <path d="M208 55L218 61L210 63L208 55Z" fill="#d8dee9" fillOpacity="0.65" />
              {/* Polar station beacon dot */}
              <circle cx="126" cy="48" r="2.2" fill="#ebcb8b" />
            </svg>
            <div className="absolute top-2 left-2.5 flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.1em] text-[#a3be8c]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a3be8c]" />
              <span>KP 3.4 · 557.7NM</span>
            </div>
            <span className="absolute top-2 right-2.5 font-mono text-[9px] tracking-[0.1em] text-[#eceff4]">
              -14.2°C
            </span>
          </div>

          {/* Official 4-Family, 16-Color Nord Matrix */}
          <div className="space-y-2 px-3 py-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <div
                style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                className="text-[15.5px] font-bold tracking-[-0.025em] text-[#eceff4]"
              >
                Nord Arctic
              </div>
              <span className="rounded-[3px] bg-[#eceff4] px-1.5 py-0.5 font-mono text-[8px] font-semibold tracking-[0.08em] text-[#2e3440]">
                16 COLORS
              </span>
            </div>

            {/* 4-family micro-strip: Polar Night (4) + Snow Storm (3) + Frost (4) + Aurora (5) */}
            <div className="grid grid-cols-16 gap-[2px]" aria-hidden="true">
              <span className="h-2.5 rounded-[1px] bg-[#2e3440] ring-1 ring-[#4c566a]/70 ring-inset" />
              <span className="h-2.5 rounded-[1px] bg-[#3b4252]" />
              <span className="h-2.5 rounded-[1px] bg-[#434c5e]" />
              <span className="h-2.5 rounded-[1px] bg-[#4c566a]" />
              <span className="h-2.5 rounded-[1px] bg-[#d8dee9]" />
              <span className="h-2.5 rounded-[1px] bg-[#e5e9f0]" />
              <span className="h-2.5 rounded-[1px] bg-[#eceff4]" />
              <span className="h-2.5 rounded-[1px] bg-[#8fbcbb]" />
              <span className="h-2.5 rounded-[1px] bg-[#88c0d0]" />
              <span className="h-2.5 rounded-[1px] bg-[#81a1c1]" />
              <span className="h-2.5 rounded-[1px] bg-[#5e81ac]" />
              <span className="h-2.5 rounded-[1px] bg-[#bf616a]" />
              <span className="h-2.5 rounded-[1px] bg-[#d08770]" />
              <span className="h-2.5 rounded-[1px] bg-[#ebcb8b]" />
              <span className="h-2.5 rounded-[1px] bg-[#a3be8c]" />
              <span className="h-2.5 rounded-[1px] bg-[#b48ead]" />
            </div>

            <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.08em] text-[#bec9dc]">
              <span>POLAR</span>
              <span>SNOW</span>
              <span className="text-[#88c0d0]">FROST</span>
              <span className="text-[#a3be8c]">AURORA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Polar Station Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#434c5e] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#bec9dc]">
        <span>SVALBARD · FROST</span>
        <span className="font-semibold text-[#88c0d0]">#88C0D0</span>
      </div>
    </div>
  );
}
