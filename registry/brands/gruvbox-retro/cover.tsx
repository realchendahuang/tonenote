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
        backgroundColor: "#282828",
        color: "#ebdbb2",
        backgroundImage:
          "radial-gradient(circle at 18% 18%, rgba(254, 128, 25, 0.16) 0%, transparent 52%), radial-gradient(circle at 86% 82%, rgba(184, 187, 38, 0.14) 0%, transparent 50%)",
      }}
      className={`${shellClass} ring-1 ring-[#504945] ring-inset`}
    >
      {/* Top Retro Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#bdae93]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#fabd2f]">70S ANALOG</span>
      </div>

      {/* Centerpiece: 1970s Cassette Deck & Vim Groove Console */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#1d2021",
            borderColor: "#665c54",
            borderRadius: "4px",
            boxShadow: "0 4px 0 #141617",
          }}
          className="mx-auto max-w-[232px] overflow-hidden border"
        >
          {/* Iconic 4-Stripe 1970s Cassette Band */}
          <div className="grid h-2 grid-cols-4" aria-hidden="true">
            <span style={{ backgroundColor: "#cc241d" }} />
            <span style={{ backgroundColor: "#fe8019" }} />
            <span style={{ backgroundColor: "#fabd2f" }} />
            <span style={{ backgroundColor: "#b8bb26" }} />
          </div>

          {/* Warm Charcoal Deck Body */}
          <div style={{ backgroundColor: "#32302f" }} className="px-3.5 pt-3 pb-2.5">
            <div className="mb-2 flex items-center justify-between">
              <div
                style={{ fontFamily: '"Space Grotesk", sans-serif', color: "#ebdbb2" }}
                className="text-[18px] leading-none font-bold tracking-[-0.02em]"
              >
                Gruvbox
              </div>
              <span
                style={{ backgroundColor: "#282828", color: "#8ec07c", borderColor: "#504945" }}
                className="rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] font-semibold"
              >
                C-90
              </span>
            </div>

            {/* Dual Tape Reels + Warm Code Line */}
            <div
              style={{ backgroundColor: "#282828", borderColor: "#504945" }}
              className="rounded-[3px] border px-2.5 py-2 font-mono text-[10px] leading-[1.5]"
            >
              <div>
                <span className="text-[#fb4934]">let</span>{" "}
                <span className="text-[#83a598]">g:contrast</span>{" "}
                <span className="text-[#bdae93]">=</span>{" "}
                <span className="text-[#b8bb26]">&quot;hard&quot;</span>
              </div>
              <div>
                <span className="text-[#fe8019]">set</span>{" "}
                <span className="text-[#ebdbb2]">bg</span>
                <span className="text-[#bdae93]">=</span>
                <span className="text-[#fabd2f]">dark</span>{" "}
                <span className="text-[#928374]">#fbf1c7</span>
              </div>
            </div>
          </div>

          {/* Authentic Vim Statusline Footer */}
          <div
            style={{ backgroundColor: "#1d2021", borderColor: "#504945" }}
            className="flex items-center justify-between border-t font-mono text-[9px]"
          >
            <span
              style={{ backgroundColor: "#fe8019", color: "#1d2021" }}
              className="px-2 py-1 font-bold tracking-[0.08em]"
            >
              NORMAL
            </span>
            <span className="px-2 text-[#d5c4a1]">groove.vim</span>
            <span
              style={{ backgroundColor: "#b8bb26", color: "#1d2021" }}
              className="px-2 py-1 font-bold"
            >
              100%
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Analog Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#3c3836] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#bdae93]">
        <span>DARK · CREAM</span>
        <span className="font-semibold text-[#fe8019]">#FE8019</span>
      </div>
    </div>
  );
}
