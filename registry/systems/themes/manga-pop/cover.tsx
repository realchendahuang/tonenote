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
        backgroundColor: "#fffdf7",
        backgroundImage: "radial-gradient(rgba(17,17,20,0.16) 1.25px, transparent 1.25px)",
        backgroundSize: "9px 9px",
        color: "#111114",
      }}
      className={`${shellClass} ring-2 ring-[#111114] ring-inset`}
    >
      {/* Top Catalog Folio Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-bold">
        <span className="tracking-[0.14em] text-[#111114]">{catalogNo}</span>
        <span className="border-[2px] border-[#111114] bg-[#ffd500] px-1.5 py-0.5 text-[9px] font-extrabold tracking-[0.1em] text-[#111114] shadow-[2px_2px_0_#111114]">
          60 LPI · POP
        </span>
      </div>

      {/* Center Heavy 2.5px Ink Comic Panel + Starburst + Skewed -3deg Ribbon */}
      <div className="relative z-10 my-auto py-2">
        <div
          style={{
            border: "2.5px solid #111114",
            backgroundColor: "#ffffff",
            boxShadow: "4px 4px 0 #111114",
          }}
          className="relative overflow-hidden px-3.5 py-3.5"
        >
          {/* Corner dense halftone patch */}
          <div
            aria-hidden="true"
            style={{
              backgroundImage: "radial-gradient(rgba(230,25,56,0.22) 1.3px, transparent 1.3px)",
              backgroundSize: "6px 6px",
              clipPath: "polygon(35% 0, 100% 0, 100% 100%, 0 100%)",
            }}
            className="pointer-events-none absolute top-0 right-0 h-full w-24"
          />

          {/* Converging Manga Speed Lines */}
          <svg
            viewBox="0 0 220 120"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          >
            <line x1="0" y1="0" x2="54" y2="34" stroke="#111114" strokeWidth="1.8" />
            <line x1="0" y1="120" x2="50" y2="86" stroke="#111114" strokeWidth="1.5" />
            <line x1="220" y1="0" x2="164" y2="36" stroke="#111114" strokeWidth="1.8" />
            <line x1="220" y1="120" x2="162" y2="82" stroke="#111114" strokeWidth="1.5" />
            <line x1="220" y1="54" x2="174" y2="58" stroke="#e61938" strokeWidth="1.6" />
          </svg>

          {/* Skewed -3deg Dynamic Vermilion Ribbon */}
          <div className="relative z-10 mb-2">
            <span
              style={{
                backgroundColor: "#e61938",
                color: "#fffdf7",
                border: "2px solid #111114",
                boxShadow: "2px 2px 0 #111114",
                transform: "rotate(-3deg) skewX(-3deg)",
              }}
              className="inline-block px-2 py-0.5 font-mono text-[9px] font-extrabold tracking-[0.12em] uppercase"
            >
              ISSUE #060 · DON!!
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div
                style={{ fontFamily: '"Bangers", "Space Grotesk", sans-serif' }}
                className="text-[32px] leading-[0.9] font-black tracking-[0.04em] text-[#111114] uppercase sm:text-[36px]"
              >
                KOMA!
              </div>
              <div
                style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                className="mt-1 inline-block bg-[#111114] px-1.5 py-0.5 text-[10px] font-extrabold tracking-[0.16em] text-[#ffd500] uppercase"
              >
                MANGA POP
              </div>
            </div>

            {/* SVG Speed-Line Starburst Badge */}
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <polygon
                  points="50,4 60,22 79,12 75,32 95,35 81,50 95,65 75,68 79,88 60,78 50,96 40,78 21,88 25,68 5,65 19,50 5,35 25,32 21,12 40,22"
                  transform="translate(2.5,2.5)"
                  fill="#111114"
                />
                <polygon
                  points="50,4 60,22 79,12 75,32 95,35 81,50 95,65 75,68 79,88 60,78 50,96 40,78 21,88 25,68 5,65 19,50 5,35 25,32 21,12 40,22"
                  fill="#ffd500"
                  stroke="#111114"
                  strokeWidth="3"
                />
              </svg>
              <span className="relative z-10 font-mono text-[9px] leading-none font-black tracking-[0.06em] text-[#111114]">
                POW!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Color & Movement Footer */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#111114] pt-2.5 font-mono text-[10px] font-bold tracking-[0.12em] text-[#111114]">
        <span>HALFTONE · POP</span>
        <span className="text-[#c4102b]">#E61938</span>
      </div>
    </div>
  );
}
