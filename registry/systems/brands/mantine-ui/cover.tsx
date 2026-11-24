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
      {/* Top Catalog & Hooks Badge */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#5c646d]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#74c0fc] bg-[#e7f5ff] px-2 py-0.5 text-[9px] font-bold text-[#1864ab]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#228be6]" />
          <span>70+ HOOKS · v7</span>
        </span>
      </div>

      {/* Authentic Mantine Primary Color + Radius Configurator Micro-Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.08em] text-[#1971c2] uppercase">
              OPEN COLOR · REACT
            </div>
            <div className="text-[20px] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#212529]">
              Mantine UI
            </div>
          </div>
          {/* Multi-Hue Open Color Swatch Selector */}
          <div className="flex items-center gap-1 rounded-[6px] border border-[#dee2e6] bg-[#ffffff] p-1">
            <span className="h-3 w-3 rounded-full bg-[#228be6] ring-2 ring-[#74c0fc]" />
            <span className="h-3 w-3 rounded-full bg-[#12b886]" />
            <span className="h-3 w-3 rounded-full bg-[#15aabf]" />
            <span className="h-3 w-3 rounded-full bg-[#ae3ec9]" />
            <span className="h-3 w-3 rounded-full bg-[#fd7e14]" />
          </div>
        </div>

        {/* Live Theme & Radius Panel */}
        <div
          style={{
            boxShadow: "0 6px 16px -6px rgba(33, 37, 41, 0.12), 0 1px 3px rgba(33, 37, 41, 0.05)",
          }}
          className="space-y-2 rounded-[8px] border border-[#dee2e6] bg-[#ffffff] p-2.5"
        >
          {/* Segmented Radius Control */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[8px] font-semibold text-[#5c646d]">RADIUS</span>
            <div className="flex rounded-[4px] bg-[#f1f3f5] p-0.5 font-mono text-[7.5px] font-semibold">
              <span className="px-1.5 py-0.5 text-[#5c646d]">xs</span>
              <span className="rounded-[3px] bg-[#ffffff] px-1.5 py-0.5 text-[#212529] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                sm
              </span>
              <span className="px-1.5 py-0.5 text-[#5c646d]">md</span>
              <span className="px-1.5 py-0.5 text-[#5c646d]">lg</span>
            </div>
          </div>

          {/* 4-Variant Mantine Button Grammar */}
          <div className="grid grid-cols-4 gap-1 text-[8px] font-semibold">
            <div className="rounded-[4px] bg-[#1971c2] py-1 text-center text-[#ffffff]">Filled</div>
            <div className="rounded-[4px] bg-[#e7f5ff] py-1 text-center text-[#1864ab]">Light</div>
            <div className="rounded-[4px] border border-[#228be6] bg-[#ffffff] py-1 text-center text-[#1971c2]">
              Outline
            </div>
            <div className="rounded-[4px] bg-[#f1f3f5] py-1 text-center text-[#1971c2]">Subtle</div>
          </div>

          {/* Spotlight Micro Row */}
          <div className="flex items-center justify-between rounded-[4px] border border-[#dee2e6] bg-[#f8f9fa] px-2 py-1 text-[8px]">
            <span className="font-mono text-[#495057]">useDisclosure · useHotkeys</span>
            <span className="rounded-[3px] border border-[#dee2e6] bg-[#ffffff] px-1 font-mono text-[7px] font-semibold text-[#495057]">
              ⌘K
            </span>
          </div>
        </div>

        {/* Open Color Blue 0..9 Ramp */}
        <div className="grid grid-cols-10 gap-0.5 overflow-hidden rounded-[4px] p-0.5 ring-1 ring-[#dee2e6]">
          <span className="h-2 rounded-[1px] bg-[#e7f5ff]" />
          <span className="h-2 rounded-[1px] bg-[#d0ebff]" />
          <span className="h-2 rounded-[1px] bg-[#a5d8ff]" />
          <span className="h-2 rounded-[1px] bg-[#74c0fc]" />
          <span className="h-2 rounded-[1px] bg-[#4dabf7]" />
          <span className="h-2 rounded-[1px] bg-[#339af0]" />
          <span className="h-2 rounded-[1px] bg-[#228be6]" />
          <span className="h-2 rounded-[1px] bg-[#1c7ed6]" />
          <span className="h-2 rounded-[1px] bg-[#1971c2]" />
          <span className="h-2 rounded-[1px] bg-[#1864ab]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#dee2e6] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#5c646d]">
        <span>OPEN COLOR · ⌘K</span>
        <span className="font-bold text-[#1971c2]">#228BE6</span>
      </div>
    </div>
  );
}
