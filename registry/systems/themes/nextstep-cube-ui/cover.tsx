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
        backgroundColor: "#d6d6d6",
        color: "#000000",
      }}
      className={`${shellClass} ring-1 ring-[#000000] ring-inset`}
    >
      {/* Top Architectural Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.12em] text-[#1f1f1f]">{catalogNo}</span>
        <span className="bg-[#000000] px-1.5 py-0.5 font-bold tracking-[0.1em] text-[#ffffff]">
          NEXTSTEP · 1989
        </span>
      </div>

      {/* Centerpiece: Floating Vertical Menu + Chiseled Black-Titlebar Window + 64x64 Dock Tiles */}
      <div className="relative z-10 my-auto flex items-stretch justify-center gap-2 py-1">
        {/* Stacked Floating Vertical Titlebar Menu */}
        <div
          style={{
            backgroundColor: "#e4e4e4",
            borderColor: "#000000",
            boxShadow: "2px 2px 0px #000000",
          }}
          className="flex w-[64px] shrink-0 flex-col border"
          aria-hidden="true"
        >
          <div className="bg-[#000000] px-1.5 py-1 text-center font-sans text-[8.5px] font-bold text-[#ffffff]">
            Menu
          </div>
          {["Info ▸", "File ▸", "Edit ▸", "Tools ▸", "Quit"].map((label, idx) => (
            <div
              key={label}
              style={{
                backgroundColor: idx === 1 ? "#ffffff" : "#e4e4e4",
                borderColor: "#8a8a8a",
              }}
              className="border-t px-1.5 py-1 font-sans text-[8px] font-semibold text-[#000000]"
            >
              {label}
            </div>
          ))}
        </div>

        {/* Central Architectural Chiseled Window */}
        <div
          style={{
            backgroundColor: "#e4e4e4",
            borderColor: "#000000",
            boxShadow: "2px 2px 0px #000000",
          }}
          className="flex min-w-0 flex-1 flex-col border"
        >
          {/* Iconic Pure Black Centered Titlebar w/ Miniaturize & Close */}
          <div className="flex items-center justify-between bg-[#000000] px-1.5 py-1 text-[#ffffff]">
            <span className="flex h-3 w-3 items-center justify-center border border-[#8a8a8a] bg-[#000000] text-[7px]">
              ▀
            </span>
            <span className="truncate font-sans text-[8.5px] font-bold tracking-[0.02em]">
              CubeStep 3.3
            </span>
            <span className="flex h-3 w-3 items-center justify-center border border-[#8a8a8a] bg-[#000000] text-[7px]">
              ×
            </span>
          </div>

          {/* Sunken White Display PostScript Well + Chiseled Bevel Return Button */}
          <div className="flex flex-1 flex-col justify-between gap-2 p-2">
            <div
              style={{
                backgroundColor: "#ffffff",
                borderTop: "2px solid #525252",
                borderLeft: "2px solid #525252",
                borderRight: "2px solid #ffffff",
                borderBottom: "2px solid #ffffff",
              }}
              className="p-2"
            >
              <div className="font-sans text-[12px] leading-tight font-bold tracking-[-0.02em] text-[#000000]">
                NeXTSTEP
              </div>
              <div className="mt-0.5 font-mono text-[8px] text-[#3a3a3a]">4-SHADE · DPS</div>
            </div>

            <div className="flex items-center justify-end">
              <span
                style={{
                  backgroundColor: "#e4e4e4",
                  borderTop: "2px solid #ffffff",
                  borderLeft: "2px solid #ffffff",
                  borderRight: "2px solid #525252",
                  borderBottom: "2px solid #525252",
                  boxShadow: "0 0 0 1px #000000",
                }}
                className="inline-flex items-center gap-1 px-2 py-0.5 font-sans text-[8.5px] font-bold text-[#000000]"
              >
                <span>Open</span>
                <span className="font-mono text-[8px]">↵</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right-Docked Square App Tiles Column */}
        <div className="flex shrink-0 flex-col gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((tile) => (
            <div
              key={tile}
              style={{
                backgroundColor: tile === 0 ? "#ffffff" : "#e4e4e4",
                borderTop: "2px solid #ffffff",
                borderLeft: "2px solid #ffffff",
                borderRight: "2px solid #525252",
                borderBottom: "2px solid #525252",
                boxShadow: "0 0 0 1px #000000",
              }}
              className="flex h-8 w-8 flex-col items-center justify-center"
            >
              {tile === 0 ? (
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                  <polygon points="8,1 14,4.5 14,11.5 8,15 2,11.5 2,4.5" fill="#000000" />
                  <polygon points="8,1 14,4.5 8,8 2,4.5" fill="#8a8a8a" />
                </svg>
              ) : tile === 1 ? (
                <span className="font-mono text-[9px] font-bold text-[#000000]">&gt;_</span>
              ) : (
                <span className="h-3.5 w-3.5 border border-[#000000] bg-[#8a8a8a]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom 4-Shade Architectural Grayscale Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#000000] pt-2.5 font-mono text-[10px] tracking-[0.08em] text-[#1f1f1f]">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-2.5 w-2.5 border border-[#000000] bg-[#ffffff]" />
          <span className="h-2.5 w-2.5 border border-[#000000] bg-[#d6d6d6]" />
          <span className="h-2.5 w-2.5 border border-[#000000] bg-[#8a8a8a]" />
          <span className="h-2.5 w-2.5 border border-[#000000] bg-[#000000]" />
        </div>
        <span className="font-bold text-[#000000]">#D6D6D6</span>
      </div>
    </div>
  );
}
