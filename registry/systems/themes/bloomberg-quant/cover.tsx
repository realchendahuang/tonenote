export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const asks = [
    { px: "4.294", sz: "14.2M", pct: 84 },
    { px: "4.291", sz: "9.8M", pct: 58 },
    { px: "4.288", sz: "6.4M", pct: 38 },
  ];
  const bids = [
    { px: "4.285", sz: "11.5M", pct: 68 },
    { px: "4.282", sz: "15.6M", pct: 92 },
    { px: "4.279", sz: "8.1M", pct: 48 },
  ];

  return (
    <div
      style={{
        backgroundColor: "#000000",
        color: "#eef2f6",
        fontFamily: '"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace',
      }}
      className={`${shellClass} ring-1 ring-[#252c38] ring-inset`}
    >
      {/* Top Amber Terminal Command Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#252c38] pb-2 text-[9.5px] tabular-nums">
        <div className="flex items-center gap-1.5">
          <span className="bg-[#ff9900] px-1.5 py-0.5 font-bold text-[#000000]">QUANTWIRE</span>
          <span className="tracking-[0.12em] text-[#8a97aa]">{catalogNo}</span>
        </div>
        <span className="border border-[#ff9900] bg-[#14181f] px-1.5 py-0.5 font-bold text-[#ffaa2b]">
          &lt;GO&gt;
        </span>
      </div>

      {/* Live <GO> Command Strip + Split Orderbook & Yield Curve */}
      <div className="relative z-10 my-auto space-y-2 py-2 tabular-nums">
        {/* Command Ticker Line */}
        <div className="flex items-center justify-between border border-[#3e495c] bg-[#0c0e12] px-2 py-1 text-[9.5px]">
          <span className="truncate font-semibold text-[#ffaa2b]">US10Y GOVT YCRV &lt;GO&gt;</span>
          <span className="shrink-0 text-[#20e382]">LIVE 4.286%</span>
        </div>

        {/* Yield Curve Telemetry Mini Plate */}
        <div className="border border-[#252c38] bg-[#0c0e12] p-2">
          <div className="mb-1 flex items-center justify-between text-[8.5px] tracking-[0.08em] uppercase">
            <span className="font-semibold text-[#ffaa2b]">YIELD CURVE 1M-30Y</span>
            <span className="text-[#60cbfa]">2S10S +18.4BP</span>
          </div>
          <svg viewBox="0 0 240 54" fill="none" className="block h-12 w-full" aria-hidden="true">
            <line x1="0" y1="14" x2="240" y2="14" stroke="#1e2530" strokeWidth="1" />
            <line x1="0" y1="30" x2="240" y2="30" stroke="#1e2530" strokeWidth="1" />
            <line x1="0" y1="46" x2="240" y2="46" stroke="#1e2530" strokeWidth="1" />
            <polyline
              points="4,42 36,36 72,30 112,26 156,22 198,17 236,12"
              stroke="#ff9900"
              strokeWidth="1.2"
              strokeDasharray="3 2"
              opacity="0.75"
            />
            <polyline
              points="4,36 36,32 72,28 112,21 156,16 198,12 236,8"
              stroke="#38bdf8"
              strokeWidth="1.8"
            />
            {[
              [4, 36],
              [72, 28],
              [156, 16],
              [236, 8],
            ].map(([cx, cy], idx) => (
              <rect key={idx} x={cx - 2} y={cy - 2} width="4" height="4" fill="#38bdf8" />
            ))}
          </svg>
        </div>

        {/* L2 Bid / Ask Orderbook Depth */}
        <div className="grid grid-cols-2 gap-1.5 text-[8.5px]">
          <div className="border border-[#252c38] bg-[#0c0e12] p-1.5">
            <div className="mb-1 flex items-center justify-between border-b border-[#1f2632] pb-0.5 text-[8px] text-[#20e382]">
              <span>BID</span>
              <span>QTY</span>
            </div>
            <div className="space-y-0.5">
              {bids.map((row) => (
                <div
                  key={row.px}
                  className="relative flex items-center justify-between px-1 py-0.5"
                >
                  <div
                    style={{ width: `${row.pct}%`, backgroundColor: "rgba(0, 210, 106, 0.18)" }}
                    className="absolute inset-y-0 left-0"
                  />
                  <span className="relative z-10 font-semibold text-[#20e382]">{row.px}</span>
                  <span className="relative z-10 text-[#bcc6d4]">{row.sz}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-[#252c38] bg-[#0c0e12] p-1.5">
            <div className="mb-1 flex items-center justify-between border-b border-[#1f2632] pb-0.5 text-[8px] text-[#ff6b61]">
              <span>ASK</span>
              <span>QTY</span>
            </div>
            <div className="space-y-0.5">
              {asks.map((row) => (
                <div
                  key={row.px}
                  className="relative flex items-center justify-between px-1 py-0.5"
                >
                  <div
                    style={{ width: `${row.pct}%`, backgroundColor: "rgba(255, 59, 48, 0.18)" }}
                    className="absolute inset-y-0 right-0"
                  />
                  <span className="relative z-10 font-semibold text-[#ff6b61]">{row.px}</span>
                  <span className="relative z-10 text-[#bcc6d4]">{row.sz}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Terminal Status Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#252c38] pt-2 text-[9px] tracking-[0.1em] tabular-nums">
        <span className="text-[#8a97aa]">0PX · L2 DEPTH</span>
        <div className="flex items-center gap-2">
          <span className="text-[#20e382]">#00D26A</span>
          <span className="font-bold text-[#ff9900]">#FF9900</span>
        </div>
      </div>
    </div>
  );
}
