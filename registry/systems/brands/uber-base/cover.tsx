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
        color: "#000000",
      }}
      className={`${shellClass} overflow-hidden ring-1 ring-black/12 ring-inset`}
    >
      {/* Signature Pure Black Top Navigation Strip */}
      <div className="-mx-5 -mt-5 mb-2 flex items-center justify-between bg-[#000000] px-5 py-2.5 text-white">
        <div className="flex items-center gap-2">
          <span
            style={{ fontFamily: '"DM Sans", "Plus Jakarta Sans", sans-serif' }}
            className="text-[12px] font-bold tracking-[-0.03em]"
          >
            MetroRide
          </span>
          <span className="font-mono text-[9px] text-[#9e9e9e]">{catalogNo}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#1f1f1f] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#7ea8ff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#276ef1]" />3 MIN
          </span>
          <span className="rounded-full bg-white px-2 py-0.5 text-[9px] font-bold text-black">
            Sign up
          </span>
        </div>
      </div>

      {/* Stark Monochrome Mobility Centerpiece */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div
            style={{ fontFamily: '"DM Sans", "Plus Jakarta Sans", sans-serif' }}
            className="text-[28px] leading-[1.0] font-bold tracking-[-0.04em] text-black sm:text-[31px]"
          >
            Go anywhere.
          </div>
          {/* Minimalist Sedan Silhouette */}
          <svg viewBox="0 0 84 30" className="h-7 w-18 shrink-0" fill="none" aria-hidden="true">
            <path
              d="M10 21 L16 12 C18 9 23 7 30 7 H52 C59 7 64 10 68 13 L75 15 C78 16 80 18 80 21 V23 H8 V21 Z"
              fill="#000000"
            />
            <path d="M23 13 L28 9 H49 L56 13 H23 Z" fill="#ffffff" />
            <circle cx="24" cy="23" r="4.5" fill="#141414" stroke="#ffffff" strokeWidth="1.6" />
            <circle cx="62" cy="23" r="4.5" fill="#141414" stroke="#ffffff" strokeWidth="1.6" />
          </svg>
        </div>

        {/* Route timeline card in #f6f6f6 well */}
        <div className="space-y-2.5 rounded-[10px] bg-[#f6f6f6] p-3">
          <div className="flex items-stretch gap-2.5">
            <div className="flex flex-col items-center py-1">
              <span className="h-2 w-2 rounded-full bg-black" />
              <span className="my-0.5 w-[2px] flex-1 bg-[#276ef1]" />
              <span className="h-2 w-2 bg-black" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5 text-[10.5px] leading-tight">
              <div className="truncate font-semibold text-black">Midtown Transit Gate 3</div>
              <div className="truncate font-medium text-[#5e5e5e]">Airport Terminal 2</div>
            </div>
            <div className="shrink-0 text-right font-mono text-[11px] font-bold text-black tabular-nums">
              $24.80
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[8px] bg-black px-3 py-2 text-[10.5px] font-semibold text-white">
            <span>See prices</span>
            <span className="font-mono">→</span>
          </div>
        </div>
      </div>

      {/* Bottom hairline metadata */}
      <div className="flex items-center justify-between border-t border-[#e2e2e2] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5e5e5e]">
        <span>BASE · 4PX GRID</span>
        <span className="text-[#276ef1]">#276EF1</span>
      </div>
    </div>
  );
}
