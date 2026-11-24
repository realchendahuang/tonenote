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
        backgroundImage:
          "linear-gradient(to right, rgba(229,224,216,0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(229,224,216,0.55) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
      className={`${shellClass} ring-1 ring-[#e5e0d8] ring-inset`}
    >
      {/* Top 3px Cloudflare Signal Orange Beam */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#f6821f]" />

      {/* Top Catalog & Anycast Status Pill */}
      <div className="relative flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5e5850]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#fdba74] bg-[#fff3eb] px-2 py-0.5 text-[9px] font-semibold text-[#b53c0a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#f6821f]" />
          <span>ANYCAST · 330 PoPs</span>
        </span>
      </div>

      {/* Center Architectural Grotesk Header + Obsidian Workers/R2/WAF Console */}
      <div className="relative my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
              <rect width="28" height="28" rx="6" fill="#c2410c" />
              <path
                d="M6 14L11.5 8.5H21.5L16 14L21.5 19.5H11.5L6 14Z"
                stroke="#ffffff"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <circle cx="13.5" cy="14" r="2" fill="#f6821f" />
            </svg>
            <div>
              <div className="font-mono text-[8px] font-semibold tracking-[0.12em] text-[#5e5850] uppercase">
                CLOUDFLARE KUMO
              </div>
              <div className="text-[19px] leading-[1.06] font-bold tracking-[-0.03em] text-[#161412]">
                Edge Platform
              </div>
            </div>
          </div>
          <span className="rounded-[6px] bg-[#c2410c] px-2.5 py-1 text-[9.5px] font-semibold text-[#ffffff]">
            Deploy
          </span>
        </div>

        {/* Obsidian Dark Workers & Anycast Edge Telemetry Console */}
        <div className="overflow-hidden rounded-[8px] border border-[#282521] bg-[#151412] text-[#f5f3ef] shadow-[0_6px_18px_-8px_rgba(22,20,18,0.4)]">
          <div className="flex items-center justify-between border-b border-[#282521] bg-[#11100e] px-2.5 py-1.5 font-mono text-[8px]">
            <span className="flex items-center gap-1.5 font-semibold text-[#ff9b47]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f6821f]" />
              <span>workers/edge-router</span>
            </span>
            <span className="rounded-[4px] border border-[#1f593d] bg-[#10291d] px-1.5 py-0.5 font-semibold text-[#5ee0a0]">
              PROXIED · H3
            </span>
          </div>

          {/* Mini SVG Anycast Latency Sparkline & Relay Nodes */}
          <div className="border-b border-[#282521] bg-[#0c0b0a] px-2.5 py-2">
            <svg viewBox="0 0 220 34" fill="none" className="h-7 w-full" aria-hidden="true">
              <line x1="0" y1="28" x2="220" y2="28" stroke="#282521" strokeWidth="1" />
              <line
                x1="0"
                y1="14"
                x2="220"
                y2="14"
                stroke="#282521"
                strokeWidth="1"
                strokeDasharray="2 3"
              />
              <path
                d="M4 24 C26 22, 42 10, 68 12 C94 14, 114 6, 142 9 C168 12, 188 5, 216 7"
                stroke="#f6821f"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <circle cx="68" cy="12" r="2.5" fill="#f6821f" />
              <circle cx="142" cy="9" r="2.5" fill="#6ec4ff" />
              <circle cx="216" cy="7" r="2.5" fill="#5ee0a0" />
            </svg>
          </div>

          <div className="divide-y divide-[#282521] font-mono text-[8.5px]">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[#c9c3b8]">NRT · api.edgeloom.dev/*</span>
              <span className="font-semibold text-[#f6821f]">0.9ms</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[#c9c3b8]">R2 · zero-egress-assets</span>
              <span className="font-semibold text-[#6ec4ff]">HIT 99.4%</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <span className="text-[#c9c3b8]">WAF · managed-owasp</span>
              <span className="font-semibold text-[#5ee0a0]">PASS · TLS1.3</span>
            </div>
          </div>
        </div>

        {/* Four-Tone Semantic Swatch Strip */}
        <div className="grid grid-cols-4 gap-1.5 font-mono text-[8px]">
          <div className="rounded-[4px] border border-[#e5e0d8] bg-[#ffffff] py-1 text-center font-medium text-[#45403a]">
            #FAF9F7
          </div>
          <div className="rounded-[4px] border border-[#d4cdc3] bg-[#f2efe9] py-1 text-center font-medium text-[#45403a]">
            #F2EFE9
          </div>
          <div className="rounded-[4px] bg-[#151412] py-1 text-center font-medium text-[#f5f3ef]">
            #151412
          </div>
          <div className="rounded-[4px] bg-[#f6821f] py-1 text-center font-bold text-[#140902]">
            #F6821F
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="relative flex items-center justify-between border-t border-[#d4cdc3] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#5e5850]">
        <span>WORKERS · R2 · WAF</span>
        <span className="font-bold text-[#b53c0a]">#F6821F</span>
      </div>
    </div>
  );
}
