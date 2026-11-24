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
          "radial-gradient(92% 62% at 50% 0%, rgba(0, 220, 130, 0.28) 0%, rgba(2, 4, 32, 0) 100%)",
      }}
      className={`${shellClass} ring-1 ring-[#1e293b] ring-inset`}
    >
      {/* Top Catalog & Version Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#94a3b8]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0f5940] bg-[#052e23] px-2 py-0.5 text-[9px] font-semibold text-[#4ade9a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00dc82]" />
          <span>UI v3 · REKA</span>
        </span>
      </div>

      {/* Centered Aurora Title + Live Command Modal + Dashboard Split */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-center">
          <div className="font-mono text-[8.5px] font-semibold tracking-[0.14em] text-[#00dc82] uppercase">
            TAILWIND v4 · VUE
          </div>
          <div className="mt-0.5 text-[21px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#f8fafc]">
            Nuxt UI
          </div>
        </div>

        {/* Floating Midnight Command Palette */}
        <div
          style={{
            boxShadow: "0 18px 34px -10px rgba(0, 0, 0, 0.78), 0 0 0 1px rgba(0, 220, 130, 0.2)",
          }}
          className="overflow-hidden rounded-[10px] border border-[#1e293b] bg-[#0f172a]"
        >
          <div className="flex items-center justify-between border-b border-[#1e293b] bg-[#0b1124] px-2.5 py-1.5 font-mono text-[8px] text-[#94a3b8]">
            <span className="text-[#cbd5e1]">&gt; UCommandPalette</span>
            <span className="rounded-[4px] border border-[#334155] bg-[#1e293b] px-1.5 py-0.5 text-[7.5px] text-[#f8fafc]">
              ⌘K
            </span>
          </div>
          <div className="grid grid-cols-12">
            <div className="col-span-5 space-y-1 border-r border-[#1e293b] bg-[#0b1124] p-1.5 text-[7.5px]">
              <div className="rounded-[4px] bg-[#052e23] px-1.5 py-0.5 font-semibold text-[#4ade9a]">
                Dashboard
              </div>
              <div className="px-1.5 py-0.5 text-[#94a3b8]">Components</div>
              <div className="px-1.5 py-0.5 text-[#94a3b8]">app.config</div>
            </div>
            <div className="col-span-7 space-y-1.5 p-2">
              <div className="flex items-center justify-between text-[7.5px]">
                <span className="font-semibold text-[#f8fafc]">Edge PoPs</span>
                <span className="rounded-full bg-[#052e23] px-1.5 py-0.5 font-mono text-[7px] text-[#00dc82]">
                  38 LIVE
                </span>
              </div>
              <div className="flex gap-1 text-[7.5px] font-bold">
                <span className="flex-1 rounded-[5px] bg-[#00dc82] py-1 text-center text-[#020420]">
                  Solid
                </span>
                <span className="flex-1 rounded-[5px] border border-[#0f5940] bg-[#052e23] py-1 text-center text-[#4ade9a]">
                  Subtle
                </span>
                <span className="flex-1 rounded-[5px] border border-[#334155] bg-[#1e293b] py-1 text-center text-[#cbd5e1]">
                  Ghost
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Midnight Slate -> Electric Emerald Swatch Rail */}
        <div className="grid grid-cols-6 gap-1">
          <span className="h-2 rounded-full bg-[#0f172a] ring-1 ring-[#1e293b]" />
          <span className="h-2 rounded-full bg-[#1e293b]" />
          <span className="h-2 rounded-full bg-[#052e23]" />
          <span className="h-2 rounded-full bg-[#007a4b]" />
          <span className="h-2 rounded-full bg-[#00dc82]" />
          <span className="h-2 rounded-full bg-[#6ee7b7]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#1e293b] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#94a3b8]">
        <span>#020420 · SLATE</span>
        <span className="font-bold text-[#00dc82]">#00DC82</span>
      </div>
    </div>
  );
}
