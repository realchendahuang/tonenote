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
          "radial-gradient(circle at 20% 18%, rgba(97, 175, 239, 0.14) 0%, transparent 48%), radial-gradient(circle at 84% 82%, rgba(198, 120, 221, 0.14) 0%, transparent 46%)",
      }}
      className={`${shellClass} ring-1 ring-[#3b4048] ring-inset`}
    >
      {/* Top Cool-Slate Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#abb2bf]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#91ccfa]">ATOM · ONE DARK</span>
      </div>

      {/* Centerpiece: Classic Atom One Dark Split IDE Window (Tree-View + 2px Sky Tab + Git Gutter) */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#21252b",
            borderColor: "#4f5666",
            borderRadius: "6px",
            boxShadow: "0 16px 32px -18px rgba(10, 12, 16, 0.9)",
          }}
          className="mx-auto max-w-[242px] overflow-hidden border"
        >
          {/* Atom Tab Bar w/ 2px Sky Top Accent */}
          <div
            style={{ backgroundColor: "#21252b", borderColor: "#3b4048" }}
            className="flex items-center justify-between border-b pr-2.5"
          >
            <div className="flex items-center">
              <span
                style={{
                  backgroundColor: "#282c34",
                  borderTopColor: "#61afef",
                  borderRightColor: "#3b4048",
                }}
                className="border-t-2 border-r px-2.5 py-1.5 font-mono text-[9px] font-semibold text-[#dfe4ed]"
              >
                editor.tsx
              </span>
              <span className="px-2 py-1.5 font-mono text-[9px] text-[#abb2bf]">onedark.yml</span>
            </div>
            <span className="h-2 w-2 rounded-full bg-[#61afef]" aria-hidden="true" />
          </div>

          {/* Tree-View Sidebar + Syntax Buffer w/ Git Gutter Bars */}
          <div style={{ backgroundColor: "#282c34" }} className="flex items-stretch">
            {/* Compact Atom Tree-View */}
            <div
              style={{ backgroundColor: "#21252b", borderColor: "#3b4048" }}
              className="flex w-[60px] shrink-0 flex-col gap-1 border-r px-2 py-2.5 font-mono text-[8px]"
              aria-hidden="true"
            >
              <span className="font-semibold text-[#abb2bf]">src/</span>
              <span className="truncate text-[#91ccfa]">editor.tsx</span>
              <span className="truncate text-[#f0d69e]">theme.less</span>
              <span className="truncate text-[#b5da99]">diff.ts</span>
            </div>

            {/* Code Buffer w/ 3px Git Gutter Diff Indicators */}
            <div className="min-w-0 flex-1 space-y-1 px-2.5 py-2.5 font-mono text-[9px] leading-[1.45]">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-[2.5px] shrink-0 bg-[#98c379]" aria-hidden="true" />
                <span className="truncate">
                  <span className="text-[#e7b9f5] italic">export</span>{" "}
                  <span className="text-[#91ccfa]">mount</span>
                  <span className="text-[#dfe4ed]">()</span>
                </span>
              </div>
              <div
                style={{ backgroundColor: "#3e4451" }}
                className="flex items-center gap-1.5 rounded-[2px] py-0.5 pr-1"
              >
                <span className="h-3 w-[2.5px] shrink-0 bg-[#e5c07b]" aria-hidden="true" />
                <span className="truncate">
                  <span className="text-[#ffb0b7]">slate</span>
                  <span className="text-[#8cd9e3]">:</span>{" "}
                  <span className="text-[#b5da99]">&quot;#282C34&quot;</span>
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-[2.5px] shrink-0 bg-[#e06c75]" aria-hidden="true" />
                <span className="truncate text-[#abb2bf] italic">{"// one-dark-pro"}</span>
              </div>
            </div>
          </div>

          {/* Docked Atom Status Bar & 6-Hue Syntax Dots */}
          <div
            style={{ backgroundColor: "#21252b", borderColor: "#3b4048" }}
            className="flex items-center justify-between border-t px-3 py-2"
          >
            <div className="text-[13.5px] font-bold tracking-[-0.02em] text-[#dfe4ed]">
              One Dark Atom
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#61afef]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e06c75]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#98c379]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c678dd]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e5c07b]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cool-Slate Status Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#3b4048] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#abb2bf]">
        <span>SLATE · ONE DARK PRO</span>
        <span className="font-semibold text-[#91ccfa]">#282C34</span>
      </div>
    </div>
  );
}
