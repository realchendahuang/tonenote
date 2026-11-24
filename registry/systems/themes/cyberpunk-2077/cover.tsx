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
        backgroundColor: "#0a0a0f",
        color: "#f4f5f9",
        backgroundImage:
          "repeating-linear-gradient(180deg, transparent 0, transparent 3px, rgba(0, 240, 255, 0.045) 3px, rgba(0, 240, 255, 0.045) 4px), radial-gradient(ellipse 80% 60% at 85% 18%, rgba(255, 0, 60, 0.14) 0%, transparent 62%), radial-gradient(ellipse 70% 55% at 15% 84%, rgba(0, 240, 255, 0.11) 0%, transparent 60%)",
      }}
      className={`${shellClass} ring-1 ring-[#fcee0a]/45 ring-inset`}
    >
      {/* Top Industrial Hazard Stripe */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, #fcee0a 0, #fcee0a 6px, #0a0a0f 6px, #0a0a0f 12px)",
        }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 opacity-95"
      />

      {/* Subtle Kiroshi Corner Brackets */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        <path d="M12 28 V14 H28" stroke="#00f0ff" strokeWidth="1.2" />
        <path d="M228 28 V14 H212" stroke="#00f0ff" strokeWidth="1.2" />
        <path d="M12 212 V226 H28" stroke="#fcee0a" strokeWidth="1.2" />
        <path d="M228 212 V226 H212" stroke="#ff003c" strokeWidth="1.2" />
        <circle cx="186" cy="52" r="26" stroke="#00f0ff" strokeWidth="0.9" strokeDasharray="6 4" />
        <circle cx="186" cy="52" r="14" stroke="#fcee0a" strokeWidth="0.8" />
        <line x1="186" y1="20" x2="186" y2="30" stroke="#ff003c" strokeWidth="1.2" />
        <line x1="186" y1="74" x2="186" y2="84" stroke="#ff003c" strokeWidth="1.2" />
        <line x1="154" y1="52" x2="164" y2="52" stroke="#00f0ff" strokeWidth="1.2" />
        <line x1="208" y1="52" x2="218" y2="52" stroke="#00f0ff" strokeWidth="1.2" />
      </svg>

      {/* Top Catalog & Kiroshi Optics Serial Row */}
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
          KIROSHI MK.3
        </span>
      </div>

      {/* Center Dual-Layer 45-Degree Chamfer Netrunner Cyberdeck Frame */}
      <div className="relative z-10 my-auto py-2">
        <div className="relative">
          {/* Crimson Glitch Offset Layer */}
          <div
            aria-hidden="true"
            style={{
              backgroundColor: "#ff003c",
              clipPath: chamferOuter,
              transform: "translate(3px, 3px)",
            }}
            className="pointer-events-none absolute inset-0 opacity-75"
          />
          {/* Cyan Micro Counter-Shear */}
          <div
            aria-hidden="true"
            style={{
              backgroundColor: "#00f0ff",
              clipPath: chamferOuter,
              transform: "translate(-1.5px, -1.5px)",
            }}
            className="pointer-events-none absolute inset-0 opacity-40"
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
                backgroundColor: "#12121c",
                clipPath: chamferInner,
              }}
              className="p-3"
            >
              {/* Deck Top Status Strip */}
              <div className="mb-2 flex items-center justify-between border-b border-[#fcee0a]/30 pb-1.5 font-mono text-[8.5px]">
                <span className="font-bold tracking-[0.14em] text-[#00f0ff]">NIGHTNET // KIRA</span>
                <span className="font-bold text-[#fcee0a]">RAM 18/24</span>
              </div>

              {/* Headline + Interactive-Style Hex Breach Matrix */}
              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <div
                    style={{
                      fontFamily: '"Rajdhani", "Space Grotesk", sans-serif',
                      textShadow: "2px 0 0 #ff003c, -1.5px 0 0 #00f0ff",
                    }}
                    className="text-[28px] leading-[0.86] font-bold tracking-[0.04em] text-[#fcee0a] uppercase sm:text-[31px]"
                  >
                    BREACH
                  </div>
                  <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.12em] text-[#c9cde0]">
                    <span className="inline-block h-1.5 w-1.5 bg-[#00f0ff]" />
                    <span>OPTICS 3.2× · 0xBD55</span>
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
                  ].map((cell) => (
                    <span
                      key={cell.code}
                      style={{
                        backgroundColor: cell.active ? "#fcee0a" : "#1b1b29",
                        color: cell.active ? "#0a0a0f" : "#00f0ff",
                        borderColor: cell.active ? "#fcee0a" : "rgba(0, 240, 255, 0.38)",
                      }}
                      className="flex h-5 w-6 items-center justify-center border"
                    >
                      {cell.code}
                    </span>
                  ))}
                </div>
              </div>

              {/* Segmented Cyberdeck RAM Bar */}
              <div className="mt-2.5 grid grid-cols-12 gap-[2px]" aria-hidden="true">
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span
                    key={idx}
                    style={{
                      backgroundColor:
                        idx < 7 ? "#00f0ff" : idx < 9 ? "#fcee0a" : "rgba(244, 245, 249, 0.12)",
                    }}
                    className="h-1.5"
                  />
                ))}
              </div>

              {/* Action Bar Preview */}
              <div className="mt-2.5 flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "#fcee0a",
                    color: "#0a0a0f",
                    clipPath:
                      "polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))",
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[8.5px] font-extrabold tracking-[0.1em]"
                >
                  <span>JACK IN</span>
                  <span className="opacity-70">_01</span>
                </span>
                <span className="font-mono text-[8px] font-bold tracking-[0.08em] text-[#ff5c82]">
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
                backgroundColor: i % 4 === 0 ? "#fcee0a" : i % 3 === 0 ? "#ff003c" : "#00f0ff",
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
