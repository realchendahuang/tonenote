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
        color: "#0a0b0d",
      }}
      className={`${shellClass} ring-1 ring-[#0a0b0d]/10 ring-inset`}
    >
      {/* Top Catalog & Live Delta Pill */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#707885]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f6ef] px-2 py-0.5 font-mono text-[9px] font-bold text-[#076c41] tabular-nums">
          +4.28%
        </span>
      </div>

      {/* Stark Financial Clarity Centerpiece */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#f7931a] font-mono text-[8.5px] font-bold text-white">
                B
              </span>
              <span className="text-[10.5px] font-bold text-[#5b616e]">BTC · USD</span>
            </div>
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
              className="mt-1 text-[27px] leading-[1.0] font-extrabold tracking-[-0.03em] text-[#0a0b0d] tabular-nums sm:text-[30px]"
            >
              $94,280
              <span className="text-[16px] font-bold text-[#707885]">.50</span>
            </div>
          </div>

          {/* Crisp Emerald Price Sparkline */}
          <svg viewBox="0 0 72 28" className="h-7 w-16 shrink-0" fill="none" aria-hidden="true">
            <polyline
              points="2,24 12,21 22,22 32,16 42,17 52,9 62,11 70,4"
              stroke="#098551"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="70" cy="4" r="2.5" fill="#098551" />
          </svg>
        </div>

        {/* Soft #f5f7fb Spot Ticket Well + Full-Pill #0052ff CTA */}
        <div className="space-y-2.5 rounded-[14px] bg-[#f5f7fb] p-2.5">
          <div className="flex items-center justify-between text-[10px] tabular-nums">
            <span className="font-semibold text-[#5b616e]">ETH · $3,412.80</span>
            <span className="font-mono font-bold text-[#cf202f]">-1.14%</span>
          </div>
          <div className="flex items-center justify-center rounded-full bg-[#0052ff] px-3 py-2 text-[10.5px] font-bold text-white">
            Buy BTC · $500
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#dfe3ec] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#707885]">
        <span>CDS · PILL</span>
        <span>#0052FF</span>
      </div>
    </div>
  );
}
