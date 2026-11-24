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
        color: "#010205",
      }}
      className={`${shellClass} ring-1 ring-[#010205]/12 ring-inset`}
    >
      {/* Top Precision Header */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#555861]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#010205] px-2 py-0.5 text-[9px] font-semibold tracking-[0.06em] text-[#fbfcff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d5001c]" />
          SD-91 GT
        </span>
      </div>

      {/* Center Dark Studio Showcase Card + Kinetic Specs */}
      <div className="my-auto space-y-2.5 py-1">
        {/* Miniature Dark Studio Stage */}
        <div
          style={{
            background: "linear-gradient(180deg, #17181e 0%, #0e0e12 100%)",
          }}
          className="rounded-[4px] border border-[#2c2e36] p-3 text-[#fbfcff]"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-mono text-[8px] tracking-[0.14em] text-[#a3a6b2] uppercase">
                0–100 KM/H
              </div>
              <div className="font-mono text-[30px] leading-[0.95] font-bold tracking-[-0.04em] text-[#fbfcff] tabular-nums">
                2.8<span className="ml-0.5 text-[14px] font-medium text-[#a3a6b2]">s</span>
              </div>
            </div>
            <div className="text-right font-mono text-[8px] text-[#a3a6b2] tabular-nums">
              <div className="text-[#fbfcff] font-bold">9,000 RPM</div>
              <div>860 KG AERO</div>
            </div>
          </div>

          {/* Sculpted Coupe Silhouette SVG with Rear LED Bar & Swan-Neck Wing */}
          <svg viewBox="0 0 220 66" className="mt-2 h-14 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="prsCovBody" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#f4f5f8" />
                <stop offset="55%" stopColor="#d5d8e0" />
                <stop offset="100%" stopColor="#aeb3bf" />
              </linearGradient>
            </defs>
            <ellipse cx="112" cy="54" rx="88" ry="4" fill="#000000" fillOpacity="0.65" />
            <line x1="12" y1="54" x2="208" y2="54" stroke="#2c2e36" strokeWidth="1" />
            {/* Swan-neck rear wing */}
            <path d="M174 22 L201 18 L200 22 L176 25 Z" fill="#fbfcff" />
            <line x1="184" y1="24" x2="181" y2="31" stroke="#a3a6b2" strokeWidth="1.5" />
            {/* Fastback body */}
            <path
              d="M20 44 C26 35, 44 31, 66 25 C88 15, 118 14, 148 24 C168 29, 187 31, 198 39 C202 42, 202 47, 196 49 L174 49 C172 38, 152 38, 150 49 L70 49 C68 38, 48 38, 46 49 L25 49 C19 49, 18 47, 20 44 Z"
              fill="url(#prsCovBody)"
            />
            {/* Cabin greenhouse */}
            <path d="M72 26 C92 17, 118 16, 143 26 L138 32 L68 32 Z" fill="#111217" />
            {/* Signature thin red LED taillight */}
            <line
              x1="186"
              y1="37"
              x2="199"
              y2="39"
              stroke="#d5001c"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Front & Rear Centerlock Wheels */}
            {[58, 162].map((cx) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="48"
                  r="10.5"
                  fill="#0b0c10"
                  stroke="#555861"
                  strokeWidth="1.2"
                />
                <circle cx={cx} cy="48" r="7" fill="#212225" stroke="#d8d9de" strokeWidth="1" />
                <path
                  d={`M${cx + 2} 44 A 4.5 4.5 0 0 1 ${cx + 4} 50`}
                  fill="none"
                  stroke="#d5001c"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx={cx} cy="48" r="1.8" fill="#d5001c" />
              </g>
            ))}
          </svg>
        </div>

        {/* Crisp 4px Spec Strip */}
        <div className="rounded-[4px] bg-[#eeeff2] px-2.5 py-2">
          <div className="grid grid-cols-3 gap-2 font-mono text-[9px] tabular-nums">
            <div>
              <div className="text-[7.5px] text-[#555861]">POWER</div>
              <div className="font-bold text-[#010205]">478 kW</div>
            </div>
            <div>
              <div className="text-[7.5px] text-[#555861]">TOP</div>
              <div className="font-bold text-[#010205]">330 km/h</div>
            </div>
            <div className="flex items-center justify-end">
              <span className="rounded-[4px] bg-[#010205] px-2 py-1 text-[8.5px] font-semibold text-[#fbfcff]">
                Configure →
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#d8d9de] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#555861]">
        <span>4PX · OBSIDIAN</span>
        <span className="font-bold text-[#010205]">#010205</span>
      </div>
    </div>
  );
}
