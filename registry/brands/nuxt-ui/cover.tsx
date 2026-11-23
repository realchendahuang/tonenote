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
        backgroundColor: "#020420",
        color: "#f8fafc",
        backgroundImage:
          "radial-gradient(85% 58% at 50% 0%, rgba(0, 220, 130, 0.24) 0%, rgba(2, 4, 32, 0) 100%)",
      }}
      className={`${shellClass} ring-1 ring-[#1e293b] ring-inset`}
    >
      {/* Top Catalog & Tailwind v4 Emerald Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#94a3b8]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#0f5940] bg-[#052e23] px-2 py-0.5 text-[9px] font-bold text-[#4ade9a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00dc82]" />
          <span>VUE · REKA UI</span>
        </span>
      </div>

      {/* Center Luminous Midnight Console & Command Palette Preview */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#00dc82] uppercase">
              VERVEKIT · TAILWIND v4
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.025em] text-[#f8fafc]">
              Nuxt Aurora
            </div>
          </div>
          <span className="rounded-[5px] border border-[#334155] bg-[#0f172a] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#cbd5e1]">
            ⌘K
          </span>
        </div>

        {/* Hairline Command Palette + Edge Telemetry Mini Card */}
        <div
          style={{
            boxShadow: "0 14px 28px -8px rgba(0, 0, 0, 0.72), 0 0 0 1px rgba(0, 220, 130, 0.14)",
          }}
          className="overflow-hidden rounded-[8px] border border-[#1e293b] bg-[#0f172a]"
        >
          <div className="flex items-center justify-between border-b border-[#1e293b] bg-[#131c31] px-2.5 py-1.5 font-mono text-[8px] text-[#94a3b8]">
            <span>&gt; search components, tokens...</span>
            <span className="rounded-[3px] border border-[#334155] bg-[#1e293b] px-1 text-[#cbd5e1]">
              ESC
            </span>
          </div>
          <div className="space-y-1 p-2">
            <div className="flex items-center justify-between rounded-[5px] border border-[#0f5940] bg-[#052e23] px-2 py-1 text-[8.5px] font-semibold text-[#4ade9a]">
              <span>UPageCard · spotlight</span>
              <span className="font-mono text-[7.5px] text-[#00dc82]">11.11:1</span>
            </div>
            <div className="flex items-center justify-between rounded-[5px] bg-[#1e293b] px-2 py-1 text-[8px] text-[#cbd5e1]">
              <span>UDashboardPanel · edge</span>
              <span className="font-mono text-[7.5px] text-[#94a3b8]">14 ms</span>
            </div>
          </div>
        </div>

        {/* 4-Variant Nuxt UI Action Bar */}
        <div className="grid grid-cols-4 gap-1 text-[8.5px] font-bold">
          <div className="rounded-[6px] bg-[#00dc82] py-1 text-center text-[#020420]">Solid</div>
          <div className="rounded-[6px] bg-[#052e23] py-1 text-center text-[#4ade9a]">Soft</div>
          <div className="rounded-[6px] border border-[#0f5940] bg-[#052e23] py-1 text-center text-[#4ade9a]">
            Subtle
          </div>
          <div className="rounded-[6px] border border-[#00dc82] bg-[#0f172a] py-1 text-center text-[#00dc82]">
            Outline
          </div>
        </div>

        {/* Midnight Slate + Electric Emerald Ramp Strip */}
        <div className="grid grid-cols-8 gap-0.5 overflow-hidden rounded-[5px] bg-[#0b1124] p-0.5 ring-1 ring-[#1e293b]">
          <span className="h-2.5 rounded-[1px] bg-[#020420]" />
          <span className="h-2.5 rounded-[1px] bg-[#0f172a]" />
          <span className="h-2.5 rounded-[1px] bg-[#1e293b]" />
          <span className="h-2.5 rounded-[1px] bg-[#052e23]" />
          <span className="h-2.5 rounded-[1px] bg-[#007a4b]" />
          <span className="h-2.5 rounded-[1px] bg-[#00c16a]" />
          <span className="h-2.5 rounded-[1px] bg-[#00dc82]" />
          <span className="h-2.5 rounded-[1px] bg-[#6ee7b7]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#1e293b] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#94a3b8]">
        <span>MIDNIGHT · GLOW</span>
        <span className="font-bold text-[#00dc82]">#00DC82</span>
      </div>
    </div>
  );
}
