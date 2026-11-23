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
        backgroundColor: "#1a1b26",
        color: "#c0caf5",
        backgroundImage:
          "radial-gradient(circle at 20% 18%, rgba(122, 162, 247, 0.22) 0%, transparent 52%), radial-gradient(circle at 84% 76%, rgba(115, 218, 202, 0.16) 0%, transparent 50%)",
      }}
      className={`${shellClass} ring-1 ring-[#292e42] ring-inset`}
    >
      {/* Top Indigo Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#98a3cb]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#7aa2f7]">NIGHT · STORM · DAY</span>
      </div>

      {/* Centerpiece: Tokyo Skyline Tower Silhouette + Neovim Storm Pane */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#16161e",
            borderColor: "#3b4261",
            borderRadius: "8px",
            boxShadow: "0 16px 32px -18px rgba(10, 12, 24, 0.9)",
          }}
          className="mx-auto max-w-[232px] overflow-hidden border"
        >
          {/* Architectural Skyline Light Bars */}
          <div
            style={{ backgroundColor: "#1f2335", borderColor: "#292e42" }}
            className="flex h-12 items-end justify-between gap-1.5 border-b px-3.5 pt-2.5"
            aria-hidden="true"
          >
            <div className="flex flex-1 items-end gap-1">
              <span className="h-4 w-2.5 rounded-t-[2px] bg-[#292e42]" />
              <span className="h-7 w-3 rounded-t-[2px] bg-[#7aa2f7]" />
              <span className="h-5 w-2.5 rounded-t-[2px] bg-[#3b4261]" />
              <span className="h-9 w-3.5 rounded-t-[2px] bg-[#bb9af7]" />
              <span className="h-6 w-2.5 rounded-t-[2px] bg-[#73daca]" />
              <span className="h-8 w-3 rounded-t-[2px] bg-[#7dcfff]" />
              <span className="h-4 w-2.5 rounded-t-[2px] bg-[#e0af68]" />
            </div>
            <span className="mb-1.5 font-mono text-[9px] font-semibold text-[#73daca]">
              35.68°N
            </span>
          </div>

          {/* Storm Lua Buffer */}
          <div
            style={{ backgroundColor: "#24283b" }}
            className="space-y-1 px-3.5 py-2.5 font-mono text-[10px] leading-[1.45]"
          >
            <div>
              <span className="text-[#bb9af7]">require</span>
              <span className="text-[#c0caf5]">(</span>
              <span className="text-[#9ece6a]">&quot;tokyonight&quot;</span>
              <span className="text-[#c0caf5]">).</span>
              <span className="text-[#7aa2f7]">setup</span>
              <span className="text-[#c0caf5]">({"{"}</span>
            </div>
            <div style={{ backgroundColor: "#292e42" }} className="rounded-[3px] px-1.5 py-0.5">
              <span className="text-[#73daca]">style</span>
              <span className="text-[#98a3cb]"> = </span>
              <span className="text-[#e0af68]">&quot;night&quot;</span>
              <span className="text-[#98a3cb]">,</span>
            </div>
            <div className="text-[#c0caf5]">{"})"}</div>
          </div>

          {/* Title & Skyline Swatch Bar */}
          <div
            style={{ backgroundColor: "#16161e", borderColor: "#292e42" }}
            className="flex items-center justify-between border-t px-3.5 py-2.5"
          >
            <div
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}
              className="text-[15px] font-bold tracking-[-0.02em] text-[#c0caf5]"
            >
              Tokyo Night
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#7aa2f7]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#bb9af7]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#73daca]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e0af68]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Skyline Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#292e42] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#98a3cb]">
        <span>INDIGO · NEOVIM</span>
        <span className="font-semibold text-[#7aa2f7]">#7AA2F7</span>
      </div>
    </div>
  );
}
