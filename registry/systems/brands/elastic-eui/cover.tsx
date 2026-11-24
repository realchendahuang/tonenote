export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const bars = [
    { teal: 20, blue: 14, pink: 4 },
    { teal: 26, blue: 16, pink: 3 },
    { teal: 22, blue: 15, pink: 6 },
    { teal: 30, blue: 19, pink: 9 },
    { teal: 18, blue: 12, pink: 24 },
    { teal: 15, blue: 13, pink: 32 },
    { teal: 25, blue: 15, pink: 11 },
    { teal: 29, blue: 18, pink: 4 },
    { teal: 32, blue: 16, pink: 3 },
    { teal: 27, blue: 17, pink: 5 },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f7f8fc",
        color: "#1a1c21",
      }}
      className={`${shellClass} ring-1 ring-[#d3dae6] ring-inset`}
    >
      {/* Authentic Kibana Breadcrumb Header Bar */}
      <div className="-mx-5 -mt-5 mb-3 flex items-center justify-between border-b border-[#d3dae6] bg-[#ffffff] px-4 py-2">
        <div className="flex items-center gap-1.5 font-mono text-[9px]">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0b64dd] text-[8px] font-bold text-[#ffffff]">
            E
          </span>
          <span className="text-[#576071]">Observability</span>
          <span className="text-[#b6c2d6]">/</span>
          <span className="font-semibold text-[#1a1c21]">Discover</span>
        </div>
        <span className="font-mono text-[9px] tracking-[0.12em] text-[#576071]">{catalogNo}</span>
      </div>

      {/* Center Borealis KQL & Lens Histogram Card */}
      <div className="my-auto space-y-2.5">
        {/* Borealis Signal Bar */}
        <div className="flex items-center justify-between gap-1.5">
          <div className="flex items-center gap-1">
            <span className="rounded-[4px] bg-[#0b64dd] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#ffffff]">
              BOREALIS
            </span>
            <span className="rounded-[4px] bg-[#facb3d] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#1a1400]">
              p99 184ms
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-[2px] bg-[#0b64dd]" />
            <span className="h-2 w-2 rounded-[2px] bg-[#bc1e70]" />
            <span className="h-2 w-2 rounded-[2px] bg-[#008b87]" />
          </div>
        </div>

        {/* Light Panel + Dark ES|QL Ribbon Dual Accent */}
        <div
          style={{
            boxShadow: "0 1px 2px rgba(26, 28, 33, 0.06), 0 4px 12px rgba(26, 28, 33, 0.06)",
          }}
          className="overflow-hidden rounded-[6px] border border-[#d3dae6] bg-[#ffffff]"
        >
          <div className="space-y-2 p-2.5">
            {/* KQL Filter Bar */}
            <div className="flex items-center justify-between gap-1.5 rounded-[4px] border border-[#b6c2d6] bg-[#f4f6fa] px-2 py-1 font-mono text-[8.5px]">
              <span className="truncate text-[#1a1c21]">
                <span className="font-semibold text-[#9b165b]">status:500</span>{" "}
                <span className="text-[#576071]">AND</span>{" "}
                <span className="font-semibold text-[#0952b8]">service:checkout</span>
              </span>
              <span className="shrink-0 rounded-[3px] bg-[#0b64dd] px-1.5 py-0.5 text-[7.5px] font-bold text-[#ffffff]">
                KQL
              </span>
            </div>

            {/* Stacked Lens SVG Histogram */}
            <svg viewBox="0 0 180 46" className="h-11 w-full" aria-hidden="true">
              <line x1="0" y1="44" x2="180" y2="44" stroke="#d3dae6" strokeWidth="1" />
              {bars.map((b, i) => {
                const x = i * 18 + 3;
                const totalH = Math.min(42, Math.round((b.teal + b.blue + b.pink) * 0.66));
                const pinkH = Math.max(2, Math.round(b.pink * 0.66));
                const blueH = Math.max(3, Math.round(b.blue * 0.66));
                const tealH = Math.max(4, totalH - pinkH - blueH);
                const yTeal = 44 - tealH;
                const yBlue = yTeal - blueH;
                const yPink = yBlue - pinkH;
                return (
                  <g key={i}>
                    <rect x={x} y={yTeal} width="12" height={tealH} rx="1.5" fill="#008b87" />
                    <rect x={x} y={yBlue} width="12" height={blueH} rx="1.5" fill="#0b64dd" />
                    <rect x={x} y={yPink} width="12" height={pinkH} rx="1.5" fill="#bc1e70" />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Dark Mode Accent Strip */}
          <div className="flex items-center justify-between border-t border-[#343741] bg-[#141519] px-2.5 py-1.5 font-mono text-[8px] text-[#dfe5ef]">
            <span className="truncate text-[#7cb7ff]">FROM logs-* | STATS err = COUNT()</span>
            <span className="shrink-0 font-semibold text-[#67ded9]">18ms</span>
          </div>
        </div>
      </div>

      {/* Bottom Metadata */}
      <div className="mt-2.5 flex items-center justify-between border-t border-[#d3dae6] pt-2 font-mono text-[9.5px] tracking-[0.12em] text-[#576071]">
        <span>EUI · KIBANA</span>
        <span className="font-semibold text-[#0b64dd]">#0B64DD</span>
      </div>
    </div>
  );
}
