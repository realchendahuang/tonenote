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
        backgroundColor: "#fafafa",
        color: "#18181b",
      }}
      className={`${shellClass} ring-1 ring-[#e4e4e7] ring-inset`}
    >
      {/* Top Catalog & Calm Chakra Teal Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#52525b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#5eead4] bg-[#f0fdfa] px-2 py-0.5 text-[9px] font-bold text-[#115e59]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0d9488]" />
          <span>ARK · RECIPES v3</span>
        </span>
      </div>

      {/* Center Modular Accessible Drawer + Composable Recipe Matrix */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#52525b] uppercase">
              KINETIX MODULAR UI
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.025em] text-[#18181b]">
              Chakra Craft
            </div>
          </div>
          <span
            style={{
              boxShadow: "0 0 0 2px #ffffff, 0 0 0 3.5px #0d9488",
            }}
            className="rounded-[6px] bg-[#f0fdfa] px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-[#115e59]"
          >
            FOCUS
          </span>
        </div>

        {/* Accessible Drawer & Popover Ergonomics Mini Preview */}
        <div
          style={{
            boxShadow: "0 6px 18px -6px rgba(24, 24, 27, 0.12), 0 1px 3px rgba(24, 24, 27, 0.05)",
          }}
          className="grid grid-cols-12 overflow-hidden rounded-[8px] border border-[#e4e4e7] bg-[#ffffff]"
        >
          <div className="col-span-7 space-y-1.5 border-r border-[#e4e4e7] bg-[#fafafa] p-2">
            <div className="flex items-center justify-between text-[8.5px] font-semibold text-[#52525b]">
              <span>defineRecipe</span>
              <span className="rounded-[4px] bg-[#ccfbf1] px-1 py-0.5 font-mono text-[7.5px] text-[#115e59]">
                teal
              </span>
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-4/5 rounded-full bg-[#e4e4e7]" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#f4f4f5]" />
            </div>
            <div className="rounded-[5px] border border-[#5eead4] bg-[#f0fdfa] px-1.5 py-1 font-mono text-[8px] font-semibold text-[#115e59]">
              aria-expanded=&quot;true&quot;
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between bg-[#ffffff] p-2">
            <div className="flex items-center justify-between">
              <span className="text-[8.5px] font-bold text-[#18181b]">Drawer</span>
              <span className="rounded-[3px] bg-[#f4f4f5] px-1 font-mono text-[7.5px] text-[#52525b]">
                ESC
              </span>
            </div>
            <div className="space-y-1 py-1">
              <div className="rounded-[4px] bg-[#f0fdfa] px-1.5 py-0.5 text-[8px] font-semibold text-[#115e59]">
                Focus Trap
              </div>
              <div className="rounded-[4px] bg-[#f4f4f5] px-1.5 py-0.5 text-[8px] text-[#3f3f46]">
                Ark State
              </div>
            </div>
          </div>
        </div>

        {/* Composable 4-Variant Recipe Strip: solid / subtle / surface / outline */}
        <div className="grid grid-cols-4 gap-1 text-[8.5px] font-semibold">
          <div className="rounded-[6px] bg-[#0f766e] py-1 text-center text-[#ffffff]">Solid</div>
          <div className="rounded-[6px] bg-[#f0fdfa] py-1 text-center text-[#115e59]">Subtle</div>
          <div className="rounded-[6px] border border-[#5eead4] bg-[#f0fdfa] py-1 text-center text-[#115e59]">
            Surface
          </div>
          <div className="rounded-[6px] border border-[#0d9488] bg-[#ffffff] py-1 text-center text-[#0f766e]">
            Outline
          </div>
        </div>

        {/* Chakra Teal Heritage + v3 Ramp Strip */}
        <div className="grid grid-cols-8 gap-0.5 overflow-hidden rounded-[5px] p-0.5 ring-1 ring-[#e4e4e7]">
          <span className="h-2.5 rounded-[1px] bg-[#f0fdfa]" />
          <span className="h-2.5 rounded-[1px] bg-[#ccfbf1]" />
          <span className="h-2.5 rounded-[1px] bg-[#5eead4]" />
          <span className="h-2.5 rounded-[1px] bg-[#2dd4bf]" />
          <span className="h-2.5 rounded-[1px] bg-[#319795]" />
          <span className="h-2.5 rounded-[1px] bg-[#0d9488]" />
          <span className="h-2.5 rounded-[1px] bg-[#0f766e]" />
          <span className="h-2.5 rounded-[1px] bg-[#115e59]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#e4e4e7] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#52525b]">
        <span>4 RECIPES · A11Y</span>
        <span className="font-bold text-[#0f766e]">#319795</span>
      </div>
    </div>
  );
}
