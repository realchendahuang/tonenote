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
        backgroundColor: "#f0efed",
        color: "#050505",
        fontFamily: '"DM Sans", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#050505]/14 ring-inset`}
    >
      {/* Iconic Swiss Signal Yellow top wayfinding header band (#ffcc00 + #050505 jet black ONLY) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 flex h-9 items-center justify-between border-b-2 border-[#050505] bg-[#ffcc00] px-4 text-[#050505]"
      >
        <span className="font-mono text-[10px] font-bold tracking-[0.14em]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-extrabold tracking-[0.06em]">
          <span className="rounded-[2px] bg-[#050505] px-1.5 py-0.5 text-[#ffcc00]">DE</span>
          <span className="px-0.5 text-[#050505]">FR</span>
          <span className="px-0.5 text-[#050505]">IT</span>
          <span className="px-0.5 text-[#050505]">EN</span>
        </span>
      </div>

      {/* Spacer for yellow signage header */}
      <div className="h-5" aria-hidden="true" />

      {/* Centerpiece: Sharp 2px Parcel Consignment Card & Swiss Corridor Schematic */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-bold tracking-[0.12em] text-[#474642] uppercase">
              HELVETIA PARCEL · CH-8001
            </div>
            <div className="mt-0.5 text-[22px] leading-[1.04] font-black tracking-[-0.03em] text-[#050505] sm:text-[25px]">
              Zürich HB
              <span className="ml-1.5 inline-block rounded-[2px] bg-[#ffcc00] px-1.5 py-0.5 align-middle font-mono text-[9.5px] font-extrabold text-[#050505]">
                24/7
              </span>
            </div>
          </div>

          {/* Geometric directional parcel emblem */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <rect width="28" height="28" rx="2" fill="#ffcc00" />
            <path d="M6 10H18L14.5 6.5H18.5L23 11L18.5 15.5H14.5L18 12H6V10Z" fill="#050505" />
            <rect x="6" y="18" width="16" height="3.5" fill="#050505" />
          </svg>
        </div>

        {/* Swiss National Sorting Corridor Mini SVG */}
        <div className="rounded-[2px] border-2 border-[#050505] bg-[#ffffff] p-2.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[9px] tabular-nums">
            <span className="font-extrabold text-[#050505]">HP-99.40.8214.03</span>
            <span className="rounded-[2px] bg-[#e6f5ec] px-1.5 py-0.5 text-[8px] font-bold text-[#0f542d]">
              MYBOX READY
            </span>
          </div>

          <svg viewBox="0 0 240 44" fill="none" className="mt-2 h-11 w-full" aria-hidden="true">
            {/* Subtle Swiss alpine contour line */}
            <path
              d="M4 36 C42 29, 76 14, 120 18 C164 22, 198 11, 236 16"
              stroke="#e4e3df"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* National sorting trunk rail */}
            <path d="M22 20 L82 20 L132 20 L182 14 L220 24" stroke="#050505" strokeWidth="2.2" />
            <path d="M22 20 L132 20" stroke="#ffcc00" strokeWidth="4" strokeOpacity="0.65" />
            <path d="M132 20 L182 14" stroke="#050505" strokeWidth="2.2" />

            {/* Station Nodes: Genève -> Bern -> Härkingen -> Basel / Zürich */}
            <circle cx="22" cy="20" r="3.5" fill="#050505" />
            <circle cx="82" cy="20" r="3.5" fill="#050505" />
            <rect
              x="126.5"
              y="14.5"
              width="11"
              height="11"
              rx="1.5"
              fill="#ffcc00"
              stroke="#050505"
              strokeWidth="2"
            />
            <circle cx="182" cy="14" r="3.5" fill="#050505" />
            <circle cx="220" cy="24" r="4" fill="#ffcc00" stroke="#050505" strokeWidth="2" />

            <text x="10" y="37" fill="#474642" fontSize="7" fontFamily="monospace" fontWeight="700">
              GE
            </text>
            <text x="74" y="37" fill="#474642" fontSize="7" fontFamily="monospace" fontWeight="700">
              BE
            </text>
            <text
              x="118"
              y="37"
              fill="#050505"
              fontSize="7"
              fontFamily="monospace"
              fontWeight="800"
            >
              HÄRK
            </text>
            <text x="174" y="9" fill="#474642" fontSize="7" fontFamily="monospace" fontWeight="700">
              BS
            </text>
            <text
              x="210"
              y="39"
              fill="#050505"
              fontSize="7.5"
              fontFamily="monospace"
              fontWeight="800"
            >
              ZH
            </text>
          </svg>

          <div className="mt-1 flex items-center justify-between border-t border-[#e4e3df] pt-1.5 font-mono text-[8.5px] text-[#474642] tabular-nums">
            <span>HÄRKINGEN → ZÜRICH HB</span>
            <span className="font-bold text-[#050505]">CHF 10.50</span>
          </div>
        </div>
      </div>

      {/* Crisp Swiss Wayfinding Footer */}
      <div className="flex items-center justify-between border-t-2 border-[#050505] pt-2.5 font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#050505]">
        <span>POSTAL WAYFINDING</span>
        <span className="rounded-[2px] bg-[#ffcc00] px-1.5 py-0.5 text-[9.5px] text-[#050505]">
          #FFCC00
        </span>
      </div>
    </div>
  );
}
