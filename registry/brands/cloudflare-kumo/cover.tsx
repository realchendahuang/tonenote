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
        backgroundColor: "#faf9f7",
        color: "#161412",
      }}
      className={`${shellClass} ring-1 ring-[#e5e0d8] ring-inset`}
    >
      {/* Top Catalog & Edge Signal Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5e5850]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#fdba74] bg-[#fff3eb] px-2 py-0.5 text-[9px] font-semibold text-[#b53c0a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#f38020]" />
          <span>EDGE · 1PX GRID</span>
        </span>
      </div>

      {/* Center Warm-Stone Header + Obsidian Workers Telemetry Console */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#5e5850] uppercase">
              EDGELOOM NETWORK
            </div>
            <div className="text-[20px] leading-[1.08] font-bold tracking-[-0.025em] text-[#161412]">
              Kumo Edge
            </div>
          </div>
          <span className="rounded-[6px] bg-[#c2410c] px-2.5 py-1 text-[9.5px] font-semibold text-[#ffffff]">
            Deploy
          </span>
        </div>

        {/* Obsidian Dark Edge Telemetry Card Demonstrating Dual-Polarity Grammar */}
        <div className="overflow-hidden rounded-[8px] border border-[#282521] bg-[#151412] text-[#f5f3ef]">
          <div className="h-[2.5px] w-full bg-[#f38020]" />
          <div className="flex items-center justify-between border-b border-[#282521] bg-[#11100e] px-2.5 py-1.5 font-mono text-[8px]">
            <span className="font-semibold text-[#ff9b47]">workers/edge-router</span>
            <span className="rounded-[4px] border border-[#1f593d] bg-[#10291d] px-1.5 py-0.5 font-semibold text-[#5ee0a0]">
              PROXIED · 200
            </span>
          </div>

          <div className="divide-y divide-[#282521] font-mono text-[8.5px]">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[#c9c3b8]">NRT · api.edgeloom.dev/*</span>
              <span className="font-semibold text-[#f38020]">1.4ms</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[#c9c3b8]">FRA · waf.zero-trust</span>
              <span className="font-semibold text-[#6ec4ff]">TLS 1.3</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[#c9c3b8]">SJC · kv-cache-hit</span>
              <span className="font-semibold text-[#5ee0a0]">99.4%</span>
            </div>
          </div>
        </div>

        {/* Three-Tier Semantic Surface & Signal Strip */}
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[8px]">
          <div className="rounded-[4px] border border-[#e5e0d8] bg-[#ffffff] py-1 text-center font-medium text-[#45403a]">
            base
          </div>
          <div className="rounded-[4px] border border-[#d4cdc3] bg-[#f2efe9] py-1 text-center font-medium text-[#45403a]">
            recess
          </div>
          <div className="rounded-[4px] bg-[#151412] py-1 text-center font-medium text-[#f5f3ef]">
            #151412
          </div>
          <div className="rounded-[4px] bg-[#f38020] py-1 text-center font-bold text-[#140902]">
            #F38020
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="flex items-center justify-between border-t border-[#d4cdc3] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#5e5850]">
        <span>WORKERS · DNS · WAF</span>
        <span className="font-bold text-[#b53c0a]">#F38020</span>
      </div>
    </div>
  );
}
