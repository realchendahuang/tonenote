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
        backgroundColor: "#282c34",
        color: "#dfe4ed",
        backgroundImage:
          "radial-gradient(circle at 18% 16%, rgba(97, 175, 239, 0.15) 0%, transparent 48%), radial-gradient(circle at 86% 84%, rgba(198, 120, 221, 0.14) 0%, transparent 46%)",
      }}
      className={`${shellClass} ring-1 ring-[#3b4048] ring-inset`}
    >
      {/* Top Cool-Slate Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#abb2bf]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#91ccfa]">ATOM · ONE DARK</span>
      </div>

      {/* Centerpiece: Iconic Atom Hackable Editor Shell (Tree-View + 2px Sky Tab + ⌘⇧P Palette + Status Bar) */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#21252b",
            borderColor: "#4f5666",
            borderRadius: "6px",
            boxShadow: "0 18px 34px -18px rgba(10, 12, 16, 0.92)",
          }}
          className="relative mx-auto max-w-[248px] overflow-hidden border"
        >
          {/* Atom Tab Bar w/ 2px Sky Blue Top Indicator */}
          <div
            style={{ backgroundColor: "#21252b", borderColor: "#3b4048" }}
            className="flex items-center justify-between border-b pr-2"
          >
            <div className="flex items-center">
              <span
                style={{
                  backgroundColor: "#282c34",
                  borderTopColor: "#61afef",
                  borderRightColor: "#3b4048",
                }}
                className="inline-flex items-center gap-1 border-t-2 border-r px-2 py-1 font-mono text-[8.5px] font-semibold text-[#dfe4ed]"
              >
                <span>editor.tsx</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#61afef]" aria-hidden="true" />
              </span>
              <span className="px-2 py-1 font-mono text-[8.5px] text-[#abb2bf]">config.cson</span>
            </div>
            <span
              style={{ backgroundColor: "#333842", borderColor: "#4f5666" }}
              className="rounded-[3px] border px-1 py-0.5 font-mono text-[7.5px] font-semibold text-[#91ccfa]"
            >
              ⌘⇧P
            </span>
          </div>

          {/* Floating Mini Command Palette Strip */}
          <div
            style={{ backgroundColor: "#333842", borderColor: "#4f5666" }}
            className="flex items-center justify-between border-b px-2.5 py-1 font-mono text-[8px]"
            aria-hidden="true"
          >
            <span className="truncate text-[#dfe4ed]">
              <span className="text-[#61afef]">&gt;</span> One Dark: Toggle Italics
            </span>
            <span className="shrink-0 text-[#abb2bf]">⌥⇧I</span>
          </div>

          {/* Tree-View Sidebar + Code Buffer w/ 3px Git Gutter Indicators */}
          <div style={{ backgroundColor: "#282c34" }} className="flex items-stretch">
            {/* Compact Atom Tree-View */}
            <div
              style={{ backgroundColor: "#21252b", borderColor: "#3b4048" }}
              className="flex w-[64px] shrink-0 flex-col gap-1 border-r px-2 py-2 font-mono text-[8px]"
              aria-hidden="true"
            >
              <span className="font-semibold text-[#abb2bf]">▾ src/</span>
              <span className="truncate font-semibold text-[#91ccfa]">editor.tsx</span>
              <span className="truncate text-[#f0d69e]">ui.less M</span>
              <span className="truncate text-[#b5da99]">diff.ts A</span>
            </div>

            {/* Code Buffer w/ 3px Git Gutter Diff Indicators */}
            <div className="min-w-0 flex-1 space-y-1 px-2.5 py-2 font-mono text-[8.5px] leading-[1.45]">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-[2.5px] shrink-0 bg-[#98c379]" aria-hidden="true" />
                <span className="truncate">
                  <span className="text-[#c678dd] italic">export</span>{" "}
                  <span className="text-[#61afef]">boot</span>
                  <span className="text-[#dfe4ed]">(</span>
                  <span className="text-[#e06c75]">pane</span>
                  <span className="text-[#dfe4ed]">)</span>
                </span>
              </div>
              <div
                style={{ backgroundColor: "#3e4451" }}
                className="flex items-center gap-1.5 rounded-[2px] py-0.5 pr-1"
              >
                <span className="h-3 w-[2.5px] shrink-0 bg-[#e5c07b]" aria-hidden="true" />
                <span className="truncate">
                  <span className="text-[#e06c75]">slate</span>
                  <span className="text-[#56b6c2]">:</span>{" "}
                  <span className="text-[#98c379]">&quot;#282c34&quot;</span>
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-[2.5px] shrink-0 bg-[#e06c75]" aria-hidden="true" />
                <span className="truncate text-[#5c6370] italic">{"// hackable editor"}</span>
              </div>
            </div>
          </div>

          {/* Docked Atom Bottom Status Bar & 6-Hue Syntax Dots */}
          <div
            style={{ backgroundColor: "#21252b", borderColor: "#3b4048" }}
            className="flex items-center justify-between border-t px-2.5 py-1.5"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[8px] font-semibold text-[#91ccfa]">main*</span>
              <span className="text-[12.5px] font-bold tracking-[-0.02em] text-[#dfe4ed]">
                One Dark Atom
              </span>
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#61afef]" />
              <span className="h-2 w-2 rounded-full bg-[#e06c75]" />
              <span className="h-2 w-2 rounded-full bg-[#98c379]" />
              <span className="h-2 w-2 rounded-full bg-[#c678dd]" />
              <span className="h-2 w-2 rounded-full bg-[#e5c07b]" />
              <span className="h-2 w-2 rounded-full bg-[#56b6c2]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cool-Slate Status Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#3b4048] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#abb2bf]">
        <span>ONE DARK · ONE LIGHT</span>
        <span className="font-semibold text-[#91ccfa]">#282C34</span>
      </div>
    </div>
  );
}
