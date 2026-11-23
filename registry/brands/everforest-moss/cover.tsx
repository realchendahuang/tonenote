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
        backgroundColor: "#2d353b",
        color: "#d3c6aa",
        backgroundImage:
          "radial-gradient(ellipse 84% 48% at 20% 10%, rgba(167,192,128,0.18) 0%, transparent 60%), radial-gradient(ellipse 68% 42% at 86% 84%, rgba(131,192,146,0.15) 0%, transparent 56%)",
      }}
      className={`${shellClass} ring-1 ring-[#475258]/80 ring-inset`}
    >
      {/* Top Botanical Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#b1bbb1]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#a7c080]">MOSS · PARCHMENT</span>
      </div>

      {/* Centerpiece: Pressed Fern Herbarium Plate */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#232a2e",
            borderColor: "#475258",
            borderRadius: "8px",
            boxShadow: "0 14px 28px -18px rgba(14,18,20,0.92)",
          }}
          className="mx-auto max-w-[234px] overflow-hidden border"
        >
          {/* Pressed Botanical Frond SVG */}
          <div
            style={{ backgroundColor: "#343f44", borderColor: "#475258" }}
            className="relative flex h-[86px] items-center justify-between border-b px-3.5"
          >
            <div className="space-y-1">
              <span className="inline-block rounded-full bg-[#232a2e] px-2 py-0.5 font-mono text-[8.5px] text-[#83c092]">
                BRYOPHYTA · 04
              </span>
              <div
                style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                className="text-[17px] font-medium leading-tight text-[#d3c6aa]"
              >
                Everforest
              </div>
              <div className="font-mono text-[9px] text-[#b1bbb1]">EYE-COMFORT MOSS</div>
            </div>

            <svg
              viewBox="0 0 64 72"
              fill="none"
              className="h-[70px] w-[58px] shrink-0"
              aria-hidden="true"
            >
              {/* Central fern rachis */}
              <path
                d="M32 66C32 46 33 28 36 8"
                stroke="#d3c6aa"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Left & right sage pinnae */}
              <path
                d="M32 54C22 52 16 46 12 40C20 42 26 46 32 50Z"
                fill="#a7c080"
                fillOpacity="0.88"
              />
              <path
                d="M33 42C24 40 18 34 15 28C22 30 28 34 33 38Z"
                fill="#83c092"
                fillOpacity="0.85"
              />
              <path
                d="M34 30C27 28 22 23 20 18C26 20 30 24 34 27Z"
                fill="#a7c080"
                fillOpacity="0.78"
              />
              <path
                d="M32 52C42 49 48 44 52 38C44 40 38 44 32 48Z"
                fill="#83c092"
                fillOpacity="0.88"
              />
              <path
                d="M33 40C42 37 47 32 50 26C43 28 38 32 33 36Z"
                fill="#a7c080"
                fillOpacity="0.85"
              />
              <path
                d="M35 28C41 26 45 21 47 16C42 18 38 22 35 25Z"
                fill="#dbbc7f"
                fillOpacity="0.85"
              />
              <circle cx="36" cy="8" r="2.2" fill="#e67e80" />
            </svg>
          </div>

          {/* Dual Polarity Parchment vs Pine Ledger */}
          <div className="flex items-center justify-between gap-2 px-3.5 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#a7c080]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#83c092]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#7fbbb3]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#dbbc7f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e67e80]" />
            </div>
            <span className="rounded-[4px] bg-[#fdf6e3] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#374248]">
              #FDF6E3
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Forest Floor Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#475258] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#b1bbb1]">
        <span>CHARCOAL · SAGE</span>
        <span className="font-semibold text-[#a7c080]">#A7C080</span>
      </div>
    </div>
  );
}
