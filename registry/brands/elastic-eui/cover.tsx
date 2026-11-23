export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const bars = [
    { mint: 22, blue: 14, pink: 4 },
    { mint: 28, blue: 18, pink: 3 },
    { mint: 24, blue: 15, pink: 5 },
    { mint: 32, blue: 20, pink: 8 },
    { mint: 19, blue: 12, pink: 24 },
    { mint: 16, blue: 14, pink: 31 },
    { mint: 26, blue: 16, pink: 11 },
    { mint: 30, blue: 18, pink: 4 },
    { mint: 34, blue: 15, pink: 3 },
    { mint: 29, blue: 17, pink: 5 },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f7f8fc",
        color: "#1a1c21",
      }}
      className={`${shellClass} ring-1 ring-[#d3dae6] ring-inset`}
    >
      {/* Top catalog & triad dots */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#5a6375]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#006bb4]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#017d73]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#d36086]" />
        </div>
      </div>

      {/* Center observability panel */}
      <div className="my-auto space-y-3 py-1">
        <div className="text-[28px] leading-[1.04] font-semibold tracking-[-0.03em] text-[#1a1c21] sm:text-[31px]">
          Metric
          <br />
          clarity.
        </div>

        {/* Compact 6px KQL + SVG histogram card */}
        <div className="space-y-2.5 rounded-[6px] border border-[#d3dae6] bg-white p-3 shadow-[0_2px_6px_rgba(26,28,33,0.05)]">
          <div className="flex items-center justify-between gap-1.5 rounded-[4px] border border-[#d3dae6] bg-[#f5f7fb] px-2 py-1 font-mono text-[9px]">
            <span className="truncate text-[#1a1c21]">
              <span className="font-semibold text-[#9f2751]">status:500</span>{" "}
              <span className="text-[#5a6375]">AND</span>{" "}
              <span className="font-semibold text-[#006bb4]">service:checkout</span>
            </span>
            <span className="shrink-0 rounded-[3px] bg-[#006bb4] px-1.5 py-0.5 text-[8px] font-semibold text-white">
              KQL
            </span>
          </div>

          {/* Stacked SVG Time-Series Log Histogram */}
          <svg viewBox="0 0 180 48" className="h-12 w-full" aria-hidden="true">
            <line x1="0" y1="46" x2="180" y2="46" stroke="#d3dae6" strokeWidth="1" />
            {bars.map((b, i) => {
              const x = i * 18 + 3;
              const totalH = Math.min(44, Math.round((b.mint + b.blue + b.pink) * 0.68));
              const pinkH = Math.max(2, Math.round(b.pink * 0.68));
              const blueH = Math.max(3, Math.round(b.blue * 0.68));
              const mintH = Math.max(4, totalH - pinkH - blueH);
              const yMint = 46 - mintH;
              const yBlue = yMint - blueH;
              const yPink = yBlue - pinkH;
              return (
                <g key={i}>
                  <rect x={x} y={yMint} width="12" height={mintH} rx="1.5" fill="#017d73" />
                  <rect x={x} y={yBlue} width="12" height={blueH} rx="1.5" fill="#006bb4" />
                  <rect x={x} y={yPink} width="12" height={pinkH} rx="1.5" fill="#d36086" />
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#d3dae6] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5a6375]">
        <span>KQL · 6PX</span>
        <span>#006BB4</span>
      </div>
    </div>
  );
}
