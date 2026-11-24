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
          "radial-gradient(ellipse 90% 42% at 50% 0%, rgba(122, 162, 247, 0.24) 0%, transparent 62%), radial-gradient(ellipse 68% 36% at 82% 84%, rgba(187, 154, 247, 0.18) 0%, transparent 58%)",
      }}
      className={`${shellClass} ring-1 ring-[#292e42] ring-inset`}
    >
      {/* Top Tokyo Transit Rail Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
        <span className="tracking-[0.14em] text-[#98a3cb]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#7aa2f7]">
          NIGHT · STORM · MOON · DAY
        </span>
      </div>

      {/* Centerpiece: Midnight Tokyo Skyline SVG + Neovim Telescope Floating Pane */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#16161e",
            borderColor: "#3b4261",
            borderRadius: "8px",
            boxShadow: "0 18px 34px -18px rgba(8, 10, 22, 0.96)",
          }}
          className="mx-auto max-w-[244px] overflow-hidden border"
        >
          {/* Shinjuku Midnight Skyline Horizon SVG */}
          <div
            style={{ backgroundColor: "#1a1b26", borderColor: "#292e42" }}
            className="relative h-[68px] w-full overflow-hidden border-b"
          >
            <svg viewBox="0 0 244 68" fill="none" className="h-full w-full" aria-hidden="true">
              {/* Distant indigo skyscrapers */}
              <rect x="8" y="28" width="22" height="40" fill="#24283b" />
              <rect x="34" y="16" width="26" height="52" fill="#292e42" />
              <rect x="64" y="24" width="20" height="44" fill="#24283b" />
              <rect
                x="90"
                y="10"
                width="28"
                height="58"
                fill="#1f2335"
                stroke="#3b4261"
                strokeWidth="1"
              />
              <rect x="124" y="20" width="24" height="48" fill="#292e42" />
              <rect x="154" y="14" width="30" height="54" fill="#24283b" />
              <rect x="190" y="26" width="22" height="42" fill="#1f2335" />
              <rect x="216" y="18" width="20" height="50" fill="#292e42" />
              {/* Lit Tokyo skyline neon windows */}
              <rect x="14" y="34" width="4" height="2" fill="#7aa2f7" />
              <rect x="40" y="22" width="5" height="2" fill="#7dcfff" />
              <rect x="49" y="28" width="4" height="2" fill="#bb9af7" />
              <rect x="96" y="18" width="6" height="2" fill="#73daca" />
              <rect x="106" y="24" width="5" height="2" fill="#ff9e64" />
              <rect x="98" y="32" width="6" height="2" fill="#7aa2f7" />
              <rect x="130" y="28" width="5" height="2" fill="#f7768e" />
              <rect x="162" y="22" width="6" height="2" fill="#bb9af7" />
              <rect x="172" y="30" width="5" height="2" fill="#9ece6a" />
              <rect x="222" y="26" width="5" height="2" fill="#e0af68" />
              {/* Commuter rail light streak */}
              <line
                x1="0"
                y1="62"
                x2="244"
                y2="62"
                stroke="#7aa2f7"
                strokeWidth="1.5"
                strokeOpacity="0.8"
              />
              <line
                x1="20"
                y1="65"
                x2="170"
                y2="65"
                stroke="#ff007c"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
            </svg>
            <span className="absolute top-2 right-2.5 rounded-[3px] bg-[#24283b]/90 px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#73daca]">
              NVIM · LSP
            </span>
          </div>

          {/* Floating Neovim Storm Buffer + Lualine */}
          <div
            style={{ backgroundColor: "#24283b" }}
            className="space-y-1 px-3 py-2 font-mono text-[9px] leading-[1.45]"
          >
            <div>
              <span className="text-[#bb9af7]">require</span>
              <span className="text-[#c0caf5]">(</span>
              <span className="text-[#9ece6a]">&quot;tokyonight&quot;</span>
              <span className="text-[#c0caf5]">).</span>
              <span className="text-[#7aa2f7]">setup</span>
              <span className="text-[#c0caf5]">({"{"}</span>
            </div>
            <div style={{ backgroundColor: "#292e42" }} className="rounded-[2px] px-1">
              <span className="text-[#73daca]"> style</span>
              <span className="text-[#98a3cb]"> = </span>
              <span className="text-[#ff9e64]">&quot;storm&quot;</span>
              <span className="text-[#98a3cb]">,</span>
            </div>
            <div>
              <span className="text-[#c0caf5]">{"})"}</span>
            </div>
          </div>

          {/* Lualine Mode Strip + 4 Flavour Chips */}
          <div
            style={{ backgroundColor: "#16161e", borderColor: "#292e42" }}
            className="flex items-center justify-between border-t px-2.5 py-1.5 font-mono text-[8px]"
          >
            <div className="flex items-center gap-1">
              <span className="rounded-[2px] bg-[#7aa2f7] px-1.5 py-0.5 font-bold text-[#16161e]">
                NORMAL
              </span>
              <span className="text-[#bb9af7]">main</span>
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-[2px] border border-[#3b4261] bg-[#1a1b26]" />
              <span className="h-2.5 w-2.5 rounded-[2px] border border-[#3b4261] bg-[#24283b]" />
              <span className="h-2.5 w-2.5 rounded-[2px] border border-[#3b4261] bg-[#222436]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#e1e2e7]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Skyline Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#292e42] pt-2 font-mono text-[9.5px] tracking-[0.1em] text-[#98a3cb]">
        <span>#1A1B26 · #24283B</span>
        <span className="font-semibold text-[#7aa2f7]">#7AA2F7</span>
      </div>
    </div>
  );
}
