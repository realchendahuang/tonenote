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
        backgroundColor: "#111019",
        color: "#f4f1ff",
        fontFamily: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
      }}
      className={`${shellClass} ring-1 ring-[#8b68d6]/45 ring-inset`}
    >
      {/* Top Terminal Title Chrome */}
      <div className="relative z-10 flex items-center justify-between text-[9.5px]">
        <span className="font-semibold tracking-[0.12em] text-[#c3a3ff]">{catalogNo}</span>
        <span
          style={{
            backgroundColor: "#ff6bc4",
            color: "#1b0915",
          }}
          className="rounded-[3px] px-1.5 py-0.5 text-[8px] font-bold tracking-[0.06em]"
        >
          GLAM CLI
        </span>
      </div>

      {/* Center Rounded Unicode Lipgloss Frame (╭──╮) */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#181624",
            border: "1.5px solid #8b68d6",
            borderRadius: "8px",
          }}
          className="relative p-3"
        >
          {/* Top Inline Lipgloss Title Pill */}
          <div className="mb-2 flex items-center justify-between text-[8.5px]">
            <span className="font-bold text-[#ff94d4]">╭─ VelvetCLI v2.4 ─╮</span>
            <span className="text-[#6ef0c2]">⠋ live</span>
          </div>

          {/* Active ┃ ▸ Bubbletea List Rows */}
          <div className="space-y-1.5 text-[9px]">
            <div
              style={{
                backgroundColor: "#36182c",
                borderLeft: "3px solid #ff6bc4",
              }}
              className="flex items-center justify-between rounded-r-[3px] px-2 py-1"
            >
              <span className="font-bold text-[#ff94d4]">▸ deploy-edge</span>
              <span className="text-[8px] text-[#6ef0c2]">READY</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-0.5 text-[#cdc5e6]">
              <span> lint-tokens</span>
              <span className="text-[8px] text-[#a399c4]">120ms</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-0.5 text-[#a399c4]">
              <span> sync-bundle</span>
              <span className="text-[8px] text-[#ffd099]">QUEUE</span>
            </div>
          </div>

          {/* Vivid Orchid -> Violet -> Mint Gradient Progress Bar */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center justify-between text-[8px]">
              <span className="text-[#cdc5e6]">building bundle...</span>
              <span className="font-bold text-[#6ef0c2]">82%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-[3px] border border-[#36304f] bg-[#0c0b12] p-[1px]">
              <div
                style={{
                  width: "82%",
                  background: "linear-gradient(90deg, #ff6bc4 0%, #a06dff 52%, #35e5a8 100%)",
                }}
                className="h-full rounded-[2px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive-Style Keycap Help Footer */}
      <div
        style={{
          backgroundColor: "#201d30",
          borderColor: "#36304f",
        }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-1 rounded-[4px] border px-2 py-1 text-[8px]"
      >
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-[#ff94d4]">↑/↓</span>
          <span className="text-[#a399c4]">nav</span>
          <span className="text-[#514773]">•</span>
          <span className="font-bold text-[#c3a3ff]">enter</span>
          <span className="text-[#a399c4]">run</span>
          <span className="text-[#514773]">•</span>
          <span className="font-bold text-[#6ef0c2]">?</span>
          <span className="text-[#a399c4]">help</span>
        </div>
        <span className="font-bold text-[#ff94d4]">#FF6BC4</span>
      </div>
    </div>
  );
}
