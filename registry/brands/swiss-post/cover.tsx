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
        fontFamily: '"Inter", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#050505]/14 ring-inset`}
    >
      {/* Iconic Swiss Signal Yellow top wayfinding header band (#ffcc00 + #050505 jet black) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 flex h-9 items-center justify-between bg-[#ffcc00] px-4 text-[#050505]"
      >
        <span className="font-mono text-[10px] font-bold tracking-[0.14em]">{catalogNo}</span>
        <span className="rounded-[2px] bg-[#050505] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.08em] text-[#ffcc00]">
          13.4:1 AAA
        </span>
      </div>

      {/* Spacer for yellow signage header */}
      <div className="h-5" aria-hidden="true" />

      {/* Centerpiece: Sharp 2px Parcel Consignment Card & Swiss Grid Signage */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9.5px] font-bold tracking-[0.12em] text-[#474642] uppercase">
              HELVETIA PARCEL · CH
            </div>
            <div className="mt-0.5 text-[23px] leading-[1.04] font-black tracking-[-0.03em] text-[#050505] sm:text-[26px]">
              Zürich HB
              <span className="ml-1.5 inline-block rounded-[2px] bg-[#ffcc00] px-1.5 py-0.5 align-middle font-mono text-[10px] font-extrabold text-[#050505]">
                24/7
              </span>
            </div>
          </div>

          {/* Clean-room geometric parcel arrow emblem (zero cross trademark) */}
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

        {/* Crisp 2px Sharp Parcel Consignment Card */}
        <div className="rounded-[2px] border-2 border-[#050505] bg-[#ffffff] p-2.5">
          <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] tabular-nums">
            <span className="font-extrabold text-[#050505]">HP-99.40.8214.03</span>
            <span className="rounded-[2px] bg-[#e6f5ec] px-1.5 py-0.5 text-[8.5px] font-bold text-[#0f542d]">
              MYBOX READY
            </span>
          </div>

          {/* Swiss Route Progress Rail */}
          <div className="mt-2.5 grid grid-cols-4 gap-1" aria-hidden="true">
            <span className="h-1.5 rounded-[1px] bg-[#050505]" />
            <span className="h-1.5 rounded-[1px] bg-[#050505]" />
            <span className="h-1.5 rounded-[1px] bg-[#ffcc00]" />
            <span className="h-1.5 rounded-[1px] bg-[#e4e3df]" />
          </div>

          <div className="mt-2 flex items-center justify-between border-t border-[#e4e3df] pt-2 font-mono text-[9px] text-[#474642] tabular-nums">
            <span>HÄRKINGEN → CH-8001</span>
            <span className="font-bold text-[#050505]">CHF 11.50</span>
          </div>
        </div>
      </div>

      {/* Crisp Swiss Grid Footer */}
      <div className="flex items-center justify-between border-t-2 border-[#050505] pt-2.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#050505]">
        <span>SWISS · 2PX GRID</span>
        <span className="rounded-[2px] bg-[#ffcc00] px-1.5 py-0.5 text-[9.5px] text-[#050505]">
          #FFCC00
        </span>
      </div>
    </div>
  );
}
