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
        backgroundColor: "#ffffff",
        color: "#111111",
      }}
      className={`${shellClass} ring-1 ring-[#111111]/12 ring-inset`}
    >
      {/* Top catalog & Just In indicator */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#707072]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-2.5 py-0.5 text-[9px] font-bold tracking-[0.06em] text-[#ffffff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#fa5400]" />
          JUST IN
        </span>
      </div>

      {/* Thunderous Condensed Display + Gallery Plinth */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[10px] font-bold tracking-[0.14em] text-[#9e3500] uppercase">
          ALPHA CARBON · MEMBER DROP
        </div>
        <div
          style={{ fontFamily: '"Anton", "Oswald", sans-serif' }}
          className="text-[32px] leading-[0.92] font-normal tracking-[0.02em] text-[#111111] uppercase sm:text-[36px]"
        >
          BREAK PACE.
        </div>

        {/* #f5f5f5 Gallery Product Plinth */}
        <div className="rounded-[12px] bg-[#f5f5f5] p-3">
          <div className="flex items-center justify-between gap-2">
            {/* Carbon Runner Silhouette */}
            <svg viewBox="0 0 130 50" className="h-11 w-28 shrink-0" aria-hidden="true">
              <path
                d="M12 36 C16 25, 32 16, 48 16 C60 16, 70 22, 86 24 C102 26, 114 28, 120 35 L116 40 C94 42, 48 42, 14 40 Z"
                fill="#111111"
              />
              <path
                d="M14 39 C48 41, 92 41, 118 37 L116 43 C90 46, 44 46, 14 43 Z"
                fill="#ceff00"
              />
              <path d="M52 21 L76 26" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M58 25 L78 29" stroke="#fa5400" strokeWidth="2.4" strokeLinecap="round" />
            </svg>

            <div className="min-w-0 text-right">
              <div className="font-mono text-[8.5px] font-semibold text-[#707072]">
                US 10 · EU 44
              </div>
              <div className="font-mono text-[13px] font-extrabold text-[#111111] tabular-nums">
                $245
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ceff00] ring-1 ring-[#111111]" />
              <span className="h-3 w-3 rounded-full bg-[#111111]" />
              <span className="h-3 w-3 rounded-full bg-[#fa5400]" />
            </div>
            <span className="rounded-full bg-[#111111] px-3 py-1 text-[9.5px] font-bold text-[#ffffff]">
              Shop Drop →
            </span>
          </div>
        </div>
      </div>

      {/* Footer hairline spec */}
      <div className="flex items-center justify-between border-t border-[#e5e5e5] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#707072]">
        <span>GALLERY · VOLT · ORANGE</span>
        <span className="font-bold text-[#111111]">#111111</span>
      </div>
    </div>
  );
}
