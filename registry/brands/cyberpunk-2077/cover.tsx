export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const chamferOuter =
    "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))";
  const chamferInner =
    "polygon(0 0, calc(100% - 13px) 0, 100% 13px, 100% 100%, 13px 100%, 0 calc(100% - 13px))";

  return (
    <div
      style={{
        backgroundColor: "#09090e",
        color: "#f4f5f9",
        backgroundImage:
          "repeating-linear-gradient(180deg, transparent 0, transparent 3px, rgba(0, 240, 255, 0.045) 3px, rgba(0, 240, 255, 0.045) 4px)",
      }}
      className={`${shellClass} ring-1 ring-[#fcee0a]/45 ring-inset`}
    >
      {/* Top Hazard Stripe Accent */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #fcee0a 0, #fcee0a 6px, #09090e 6px, #09090e 12px)",
        }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 opacity-90"
      />

      {/* Top Catalog & Serial Row */}
      <div className="relative z-10 flex items-center justify-between pt-1 font-mono text-[10px]">
        <span className="font-bold tracking-[0.14em] text-[#fcee0a]">{catalogNo}</span>
        <span
          style={{
            backgroundColor: "#ff003c",
            color: "#ffffff",
            clipPath:
              "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
          }}
          className="px-2 py-0.5 text-[8.5px] font-bold tracking-[0.12em]"
        >
          V-2077 // BREACH
        </span>
      </div>

      {/* Center Dual-Layer 45-Degree Chamfer Netrunner Frame */}
      <div className="relative z-10 my-auto py-2">
        {/* Glitch Offset Shadow Layer */}
        <div className="relative">
          <div
            aria-hidden="true"
            style={{
              backgroundColor: "#ff003c",
              clipPath: chamferOuter,
              transform: "translate(3px, 3px)",
            }}
            className="pointer-events-none absolute inset-0 opacity-75"
          />
          <div
            style={{
              backgroundColor: "#fcee0a",
              clipPath: chamferOuter,
            }}
            className="relative p-[1.5px]"
          >
            <div
              style={{
                backgroundColor: "#13131d",
                clipPath: chamferInner,
              }}
              className="p-3"
            >
              <div className="mb-2 flex items-center justify-between border-b border-[#fcee0a]/30 pb-1.5 font-mono text-[8.5px]">
                <span className="font-bold tracking-[0.14em] text-[#00f0ff]">NIGHTNET // KIRA</span>
                <span className="text-[#fcee0a]">RAM 18/24</span>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div
                    style={{
                      fontFamily: '"Rajdhani", "Space Grotesk", sans-serif',
                      textShadow: "2px 0 0 #ff003c, -1.5px 0 0 #00f0ff",
                    }}
                    className="text-[28px] leading-[0.88] font-bold tracking-[0.04em] text-[#fcee0a] uppercase sm:text-[31px]"
                  >
                    BREACH
                  </div>
                  <div className="mt-1.5 font-mono text-[8.5px] font-semibold tracking-[0.14em] text-[#c9cde0]">
                    CHAMFER · 45° CUT
                  </div>
                </div>

                {/* Mini 3x2 Hex Breach Protocol Grid */}
                <div className="grid shrink-0 grid-cols-3 gap-1 font-mono text-[8px] font-bold">
                  {[
                    { code: "BD", active: true },
                    { code: "1C", active: false },
                    { code: "E9", active: true },
                    { code: "55", active: true },
                    { code: "7A", active: false },
                    { code: "FF", active: false },
                  ].map((cell, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: cell.active ? "#fcee0a" : "#1b1b29",
                        color: cell.active ? "#09090e" : "#00f0ff",
                        borderColor: cell.active ? "#fcee0a" : "rgba(0, 240, 255, 0.35)",
                      }}
                      className="flex h-5 w-6 items-center justify-center border"
                    >
                      {cell.code}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar Preview */}
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "#fcee0a",
                    color: "#09090e",
                    clipPath:
                      "polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))",
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[8.5px] font-extrabold tracking-[0.1em]"
                >
                  <span>JACK IN</span>
                  <span className="opacity-70">_01</span>
                </span>
                <span className="font-mono text-[8px] font-semibold text-[#ff5c82]">
                  ICE: BYPASSED
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Barcode & Acid Swatch Footer */}
      <div className="relative z-10 flex items-end justify-between border-t border-[#fcee0a]/30 pt-2 font-mono text-[9.5px]">
        <div className="flex items-center gap-[2px]" aria-hidden="true">
          {[3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3].map((w, i) => (
            <span
              key={i}
              style={{
                width: `${w}px`,
                backgroundColor: i % 4 === 0 ? "#fcee0a" : "#00f0ff",
              }}
              className="block h-3.5"
            />
          ))}
        </div>
        <div className="flex items-center gap-2 font-bold">
          <span className="text-[#fcee0a]">#FCEE0A</span>
          <span className="text-[#ff003c]">#FF003C</span>
          <span className="text-[#00f0ff]">#00F0FF</span>
        </div>
      </div>
    </div>
  );
}
