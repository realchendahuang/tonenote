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
        color: "#09090b",
      }}
      className={`${shellClass} antialiased ring-1 ring-[#e4e4e7] ring-inset`}
    >
      {/* Top Catalog Number & Pure Neutral Indicator */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-medium tracking-[0.14em] text-[#52525b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#e4e4e7] bg-[#ffffff] px-2 py-0.5 text-[8px] font-medium tracking-[0.06em] text-[#3f3f46]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0b7fff]" />
          <span>v11.0</span>
        </span>
      </div>

      {/* Pure White Component System Preview */}
      <div className="my-auto space-y-2 py-1">
        {/* Clean Geometric Obsidian T. Mark & Liquid Glass Tag */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              className="h-5 w-5 shrink-0"
              aria-hidden="true"
            >
              <rect width="32" height="32" rx="7.5" fill="#09090b" />
              <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.5" fill="#ffffff" />
              <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.5" fill="#ffffff" />
              <circle cx="22.1" cy="21.1" r="2.4" fill="#ffffff" />
            </svg>
            <div className="text-[18.5px] leading-[1.08] font-semibold tracking-[-0.03em] text-[#09090b]">
              Tone UI
            </div>
          </div>
          <span className="rounded-[5px] border border-[#e4e4e7] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[7px] font-medium tracking-[0.04em] text-[#52525b]">
            LIQUID GLASS
          </span>
        </div>

        {/* Pure White 1px Hairline Showcase Frame */}
        <div className="space-y-1.5 rounded-[10px] border border-[#e4e4e7] bg-[#ffffff] p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          {/* Inverted Monochrome Segmented Pill */}
          <div className="grid grid-cols-3 gap-0.5 rounded-[6px] border border-[#e4e4e7] bg-[#ffffff] p-0.5 text-center text-[7.5px] font-medium">
            <span className="rounded-[4px] bg-[#09090b] py-0.5 text-[#ffffff]">
              Overview
            </span>
            <span className="py-0.5 text-[#52525b]">Data</span>
            <span className="py-0.5 text-[#52525b]">AI</span>
          </div>

          <div className="grid grid-cols-12 gap-1.5">
            {/* Left: Sans-Serif Tabular KPI + Pure Neutral Bar Chart (1 Functional Blue Highlight) */}
            <div className="col-span-7 flex flex-col justify-between rounded-[7px] border border-[#e4e4e7] bg-[#ffffff] p-2">
              <div className="flex items-center justify-between text-[7px]">
                <span className="font-medium text-[#52525b]">Throughput</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#15803d] [font-variant-numeric:tabular-nums]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16a34a]" />
                  <span>+18.4%</span>
                </span>
              </div>
              <div className="mt-0.5 text-[13px] leading-tight font-semibold tracking-[-0.025em] text-[#09090b] [font-variant-numeric:tabular-nums]">
                12,840
              </div>
              <div className="mt-1.5 flex h-5 items-end gap-1">
                <span className="h-[38%] flex-1 rounded-t-[2px] bg-[#e4e4e7]" />
                <span className="h-[62%] flex-1 rounded-t-[2px] bg-[#a1a1aa]" />
                <span className="h-[50%] flex-1 rounded-t-[2px] bg-[#d4d4d8]" />
                <span className="h-[84%] flex-1 rounded-t-[2px] bg-[#09090b]" />
                <span className="h-[68%] flex-1 rounded-t-[2px] bg-[#52525b]" />
                <span className="h-[100%] flex-1 rounded-t-[2px] bg-[#0b7fff]" />
              </div>
            </div>

            {/* Right: Spring Toggle + Borderless Dot Status + Monochrome Primary CTA */}
            <div className="col-span-5 flex flex-col justify-between rounded-[7px] border border-[#e4e4e7] bg-[#ffffff] p-2">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[7px] font-medium text-[#3f3f46]">Active</span>
                  <span className="inline-flex h-3 w-5.5 items-center justify-end rounded-full bg-[#09090b] p-0.5">
                    <span className="h-2 w-2 rounded-full bg-[#ffffff]" />
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#f4f4f5] pt-1.5">
                  <span className="inline-flex items-center gap-1 text-[7px] font-medium text-[#09090b]">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#16a34a]" />
                    <span>Healthy</span>
                  </span>
                  <span className="text-[6.5px] text-[#63636b] [font-variant-numeric:tabular-nums]">
                    99.9%
                  </span>
                </div>
              </div>
              <div className="mt-1.5 rounded-[5px] bg-[#09090b] py-0.5 text-center text-[7px] font-medium text-[#ffffff]">
                Deploy
              </div>
            </div>
          </div>
        </div>

        {/* Floating Crystal Liquid Glass Capsule overlapping the data plane */}
        <div
          style={{
            background:
              "linear-gradient(166deg, rgba(255,255,255,0.78) 0%, rgba(246,248,252,0.42) 48%, rgba(222,228,238,0.52) 100%)",
            boxShadow:
              "0 8px 20px -6px rgba(9,9,11,0.2), 0 2px 6px -1px rgba(9,9,11,0.08), inset 0 1.5px 1.5px rgba(255,255,255,0.96), inset 0 -1.5px 3px rgba(9,9,11,0.1)",
            backdropFilter: "blur(6px) saturate(190%)",
            WebkitBackdropFilter: "blur(6px) saturate(190%)",
          }}
          className="relative z-10 mx-auto -mt-3 flex w-[84%] items-center justify-between rounded-full border border-[#09090b]/15 px-2.5 py-1"
        >
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#09090b]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#0b7fff]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#a1a1aa]" />
          </div>
          <span className="font-mono text-[6.5px] font-medium tracking-[0.08em] text-[#09090b]">
            ⌘K
          </span>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#e4e4e7] pt-2.5 font-mono text-[8.5px] tracking-[0.09em] text-[#52525b]">
        <span>TONE UI · v11</span>
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#0b7fff]" />
      </div>
    </div>
  );
}
