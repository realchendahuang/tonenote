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
        backgroundColor: "#111217",
        color: "#ccccdc",
      }}
      className={`${shellClass} ring-1 ring-[#2c3235] ring-inset`}
    >
      {/* Top catalog & telemetry spectrum dots */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#828899]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#ff9830]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#5794f2]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#73bf69]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#f2495c]" />
        </div>
      </div>

      {/* Center observability hero & dense 4px panel */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[26px] leading-[1.04] font-semibold tracking-[-0.03em] text-[#f2f4f8] sm:text-[29px]">
          Signal
          <br />
          <span className="text-[#ff9830]">telemetry.</span>
        </div>

        {/* Sharp 4px dense telemetry panel card */}
        <div className="space-y-2 rounded-[4px] border border-[#2c3235] bg-[#181b1f] p-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate font-mono text-[9px] text-[#a4a9b8]">
              rate(http_req_total[5m])
            </span>
            <span className="shrink-0 rounded-[2px] bg-[#22252b] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#ff9830]">
              PromQL
            </span>
          </div>

          <div className="grid grid-cols-12 items-end gap-2">
            {/* Multi-series SVG Time-Series Graph */}
            <svg viewBox="0 0 132 52" className="col-span-8 h-13 w-full" aria-hidden="true">
              <line x1="0" y1="12" x2="132" y2="12" stroke="#2c3235" strokeWidth="0.8" />
              <line x1="0" y1="28" x2="132" y2="28" stroke="#2c3235" strokeWidth="0.8" />
              <line x1="0" y1="44" x2="132" y2="44" stroke="#2c3235" strokeWidth="0.8" />
              {/* Threshold line */}
              <line
                x1="0"
                y1="16"
                x2="132"
                y2="16"
                stroke="#f2495c"
                strokeOpacity="0.65"
                strokeDasharray="3 2"
                strokeWidth="0.9"
              />
              {/* Emerald baseline area + curve */}
              <path
                d="M0 44 L0 35 L18 33 L36 31 L54 34 L72 29 L90 27 L108 30 L132 28 L132 44 Z"
                fill="#73bf69"
                fillOpacity="0.14"
              />
              <polyline
                fill="none"
                stroke="#73bf69"
                strokeWidth="1.5"
                points="0,35 18,33 36,31 54,34 72,29 90,27 108,30 132,28"
              />
              {/* Sky primary series */}
              <polyline
                fill="none"
                stroke="#5794f2"
                strokeWidth="1.6"
                points="0,29 18,26 36,24 54,27 72,18 90,14 108,21 132,19"
              />
              {/* Flame orange spike series */}
              <polyline
                fill="none"
                stroke="#ff9830"
                strokeWidth="1.6"
                points="0,38 18,36 36,32 54,22 72,11 90,17 108,25 132,23"
              />
            </svg>

            {/* Mini Semi-Circle Threshold Gauge */}
            <div className="col-span-4 flex flex-col items-center justify-end rounded-[2px] border border-[#2c3235] bg-[#14161b] px-1 py-1.5">
              <svg viewBox="0 0 64 38" className="h-9 w-full" aria-hidden="true">
                {/* Outer threshold arc: emerald / flame / crimson */}
                <path d="M8 34 A24 24 0 0 1 32 10" fill="none" stroke="#73bf69" strokeWidth="2" />
                <path d="M32 10 A24 24 0 0 1 48 16" fill="none" stroke="#ff9830" strokeWidth="2" />
                <path d="M48 16 A24 24 0 0 1 56 34" fill="none" stroke="#f2495c" strokeWidth="2" />
                {/* Inner track & active value */}
                <path d="M14 34 A18 18 0 0 1 50 34" fill="none" stroke="#262a31" strokeWidth="5" />
                <path d="M14 34 A18 18 0 0 1 45 21" fill="none" stroke="#ff9830" strokeWidth="5" />
                <text
                  x="32"
                  y="33"
                  textAnchor="middle"
                  fill="#ff9830"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  78%
                </text>
              </svg>
              <span className="font-mono text-[7px] tracking-wider text-[#828899] uppercase">
                CPU P99
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#2c3235] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#828899]">
        <span>GRAPHITE · 4PX</span>
        <span className="text-[#ff9830]">#FF9830</span>
      </div>
    </div>
  );
}
