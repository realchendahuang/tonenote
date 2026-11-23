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
        backgroundColor: "#f8f9fa",
        color: "#212529",
      }}
      className={`${shellClass} ring-1 ring-[#dee2e6] ring-inset`}
    >
      {/* Top Catalog & Mantine Open Color Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5c646d]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#74c0fc] bg-[#e7f5ff] px-2 py-0.5 text-[9px] font-bold text-[#1864ab]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#228be6]" />
          <span>OPEN COLOR · 10-STEP</span>
        </span>
      </div>

      {/* Center Spotlight Command Bar + 4 Iconic Button Variants */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#5c646d] uppercase">
              OPENFORGE REACT
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.025em] text-[#212529]">
              Mantine Craft
            </div>
          </div>
          <span className="rounded-[4px] border border-[#dee2e6] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#495057] shadow-[0_1px_0_#dee2e6]">
            ⌘ K
          </span>
        </div>

        {/* Spotlight Command Palette Mini Card */}
        <div
          style={{
            boxShadow: "0 6px 16px -6px rgba(33, 37, 41, 0.14), 0 1px 3px rgba(33, 37, 41, 0.06)",
          }}
          className="overflow-hidden rounded-[8px] border border-[#dee2e6] bg-[#ffffff]"
        >
          <div className="flex items-center justify-between border-b border-[#dee2e6] px-2.5 py-1.5 text-[9.5px]">
            <span className="font-medium text-[#495057]">Search hooks, themes...</span>
            <span className="rounded-[3px] bg-[#f1f3f5] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#5c646d]">
              ESC
            </span>
          </div>
          <div className="space-y-1 p-1.5 text-[9.5px]">
            <div className="flex items-center justify-between rounded-[4px] bg-[#e7f5ff] px-2 py-1 font-semibold text-[#1864ab]">
              <span className="truncate">useSpotlight · Command Hub</span>
              <span className="shrink-0 font-mono text-[8px]">↵</span>
            </div>
            <div className="flex items-center justify-between rounded-[4px] px-2 py-1 text-[#495057]">
              <span className="truncate">useForm · Schema Validator</span>
              <span className="shrink-0 font-mono text-[8px] text-[#5c646d]">v7</span>
            </div>
          </div>
        </div>

        {/* Iconic 4-Variant Button Strip: filled / light / outline / subtle */}
        <div className="grid grid-cols-4 gap-1 text-[8.5px] font-semibold">
          <div className="rounded-[4px] bg-[#1971c2] py-1 text-center text-[#ffffff]">Filled</div>
          <div className="rounded-[4px] bg-[#e7f5ff] py-1 text-center text-[#1864ab]">Light</div>
          <div className="rounded-[4px] border border-[#228be6] bg-[#ffffff] py-1 text-center text-[#1971c2]">
            Outline
          </div>
          <div className="rounded-[4px] bg-transparent py-1 text-center text-[#1971c2]">Subtle</div>
        </div>

        {/* Open Color Blue 10-Step Gradient Swatch Bar */}
        <div className="grid grid-cols-10 gap-0.5 overflow-hidden rounded-[4px] p-0.5 ring-1 ring-[#dee2e6]">
          <span className="h-2.5 rounded-[1px] bg-[#e7f5ff]" />
          <span className="h-2.5 rounded-[1px] bg-[#d0ebff]" />
          <span className="h-2.5 rounded-[1px] bg-[#a5d8ff]" />
          <span className="h-2.5 rounded-[1px] bg-[#74c0fc]" />
          <span className="h-2.5 rounded-[1px] bg-[#4dabf7]" />
          <span className="h-2.5 rounded-[1px] bg-[#339af0]" />
          <span className="h-2.5 rounded-[1px] bg-[#228be6]" />
          <span className="h-2.5 rounded-[1px] bg-[#1c7ed6]" />
          <span className="h-2.5 rounded-[1px] bg-[#1971c2]" />
          <span className="h-2.5 rounded-[1px] bg-[#1864ab]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#dee2e6] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#5c646d]">
        <span>4 VARIANTS · ⌘K</span>
        <span className="font-bold text-[#1971c2]">#228BE6</span>
      </div>
    </div>
  );
}
