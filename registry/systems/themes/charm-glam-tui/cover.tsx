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
        backgroundColor: "#17151f",
        color: "#fffdf5",
        fontFamily: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
      }}
      className={`${shellClass} ring-1 ring-[#7d56f4]/55 ring-inset`}
    >
      {/* Top Terminal Chrome Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[9px]">
        <div className="flex items-center gap-1.5">
          <span
            style={{ backgroundColor: "#7d56f4", color: "#fffdf5" }}
            className="rounded-[3px] px-1.5 py-0.5 text-[8px] font-bold tracking-[0.06em]"
          >
            ╭V╮
          </span>
          <span className="font-semibold tracking-[0.12em] text-[#b89bff]">{catalogNo}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-[#56ebb1]">⠋ live</span>
          <span
            style={{
              backgroundColor: "#ff75b5",
              color: "#17151f",
            }}
            className="rounded-[3px] px-1.5 py-0.5 text-[8px] font-bold tracking-[0.06em]"
          >
            GLAM TUI
          </span>
        </div>
      </div>

      {/* Center Lip Gloss Rounded Unicode Frame (╭─ charm · glam ─╮) */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#1f1c2b",
            border: "1.5px solid #7d56f4",
            borderRadius: "8px",
          }}
          className="relative overflow-hidden p-2.5"
        >
          {/* Top Unicode Title Rail */}
          <div className="mb-2 flex items-center justify-between border-b border-[#3d3657] pb-1.5 text-[8.5px]">
            <span className="font-bold text-[#ff99c9]">
              <span className="text-[#7d56f4]">╭─</span> charm · glam{" "}
              <span className="text-[#7d56f4]">─╮</span>
            </span>
            <span
              style={{
                backgroundColor: "#391627",
                borderColor: "#f25d94",
                color: "#ff96bc",
              }}
              className="rounded-[3px] border px-1.5 py-0.5 text-[7.5px] font-bold"
            >
              lipgloss
            </span>
          </div>

          {/* Active ┃ ▸ Bubbletea Fuzzy List Rows */}
          <div className="space-y-1 text-[8.5px]">
            <div
              style={{
                backgroundColor: "#38182c",
                borderLeft: "3px solid #ff75b5",
              }}
              className="flex items-center justify-between rounded-r-[3px] px-2 py-1"
            >
              <span className="font-bold text-[#ff99c9]">┃ ▸ gum choose --glam</span>
              <span className="font-bold text-[#56ebb1]">READY</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-0.5 text-[#d5cde6]">
              <span>&nbsp;&nbsp;&nbsp;lipgloss border rounded</span>
              <span className="text-[7.5px] text-[#b89bff]">#7D56F4</span>
            </div>
            <div className="flex items-center justify-between px-2.5 py-0.5 text-[#ada4c9]">
              <span>&nbsp;&nbsp;&nbsp;huh form --adaptive</span>
              <span className="text-[7.5px] text-[#ffd099]">QUEUE</span>
            </div>
          </div>

          {/* Canonical Charm Pink -> Violet -> Mint Truecolor Progress Bar */}
          <div className="mt-2.5 space-y-1">
            <div className="flex items-center justify-between text-[7.5px]">
              <span className="text-[#d5cde6]">⠋ compiling glamour.md...</span>
              <span className="font-bold text-[#56ebb1]">86%</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-[3px] border border-[#3d3657] bg-[#110f17] p-[1px]">
              <div
                style={{
                  width: "86%",
                  background: "linear-gradient(90deg, #ff75b5 0%, #7d56f4 52%, #04b575 100%)",
                }}
                className="h-full rounded-[2px]"
              />
            </div>
          </div>

          {/* Canonical Palette Strip */}
          <div className="mt-2 flex items-center justify-between text-[7px] text-[#ada4c9]">
            <div className="flex items-center gap-1">
              {[
                { hex: "#7d56f4", ring: "#b89bff" },
                { hex: "#ff75b5", ring: "#ff99c9" },
                { hex: "#f25d94", ring: "#ff96bc" },
                { hex: "#04b575", ring: "#56ebb1" },
                { hex: "#fffdf5", ring: "#d5cde6" },
              ].map((dot) => (
                <span
                  key={dot.hex}
                  style={{ backgroundColor: dot.hex, borderColor: dot.ring }}
                  className="inline-block h-2 w-3 rounded-[2px] border"
                />
              ))}
            </div>
            <span className="text-[#fffdf5]">╰─ AdaptiveColor ─╯</span>
          </div>
        </div>
      </div>

      {/* Bottom Interactive-Style Keycap Help Footer */}
      <div
        style={{
          backgroundColor: "#282438",
          borderColor: "#3d3657",
        }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-1 rounded-[4px] border px-2 py-1 text-[7.5px]"
      >
        <div className="flex items-center gap-1.5">
          <span
            style={{ backgroundColor: "#2e2942", borderColor: "#594f7d", color: "#ff99c9" }}
            className="rounded-[2px] border px-1 font-bold"
          >
            ↑/↓
          </span>
          <span className="text-[#ada4c9]">•</span>
          <span
            style={{ backgroundColor: "#2e2942", borderColor: "#594f7d", color: "#b89bff" }}
            className="rounded-[2px] border px-1 font-bold"
          >
            enter
          </span>
          <span className="text-[#ada4c9]">•</span>
          <span
            style={{ backgroundColor: "#2e2942", borderColor: "#594f7d", color: "#ff96bc" }}
            className="rounded-[2px] border px-1 font-bold"
          >
            /
          </span>
          <span className="text-[#ada4c9]">•</span>
          <span
            style={{ backgroundColor: "#2e2942", borderColor: "#594f7d", color: "#56ebb1" }}
            className="rounded-[2px] border px-1 font-bold"
          >
            ?
          </span>
        </div>
        <span className="font-bold text-[#b89bff]">#7D56F4</span>
      </div>
    </div>
  );
}
