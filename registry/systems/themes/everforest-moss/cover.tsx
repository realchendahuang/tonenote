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
          "radial-gradient(ellipse 82% 48% at 18% 8%, rgba(167,192,128,0.17) 0%, transparent 58%), radial-gradient(ellipse 68% 46% at 88% 86%, rgba(131,192,146,0.14) 0%, transparent 56%)",
      }}
      className={`${shellClass} ring-1 ring-[#475258]/90 ring-inset`}
    >
      {/* Top Botanical Catalog Rail */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#b1bbb1]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.11em] text-[#a7c080]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#a7c080]" aria-hidden="true" />
          HERBARIUM · MOSS
        </span>
      </div>

      {/* Centerpiece: Museum-Grade Pressed-Fern Herbarium Specimen Plate */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#232a2e",
            borderColor: "#475258",
            borderRadius: "8px",
            boxShadow: "0 16px 32px -18px rgba(14,18,20,0.92)",
          }}
          className="relative mx-auto max-w-[244px] overflow-hidden border p-1.5"
        >
          {/* Inner Archival Double-Rule Specimen Frame */}
          <div
            style={{
              backgroundColor: "#2e383c",
              borderColor: "#58656b",
              borderRadius: "6px",
            }}
            className="relative overflow-hidden border"
          >
            {/* Corner Registration Marks */}
            <span
              className="pointer-events-none absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-[#a7c080]/60"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 border-t border-r border-[#a7c080]/60"
              aria-hidden="true"
            />

            {/* Botanical Plate Header + Pressed Fern Frond SVG */}
            <div
              style={{
                backgroundColor: "#343f44",
                borderColor: "#475258",
              }}
              className="relative flex h-[92px] items-center justify-between border-b px-3.5"
            >
              <div className="min-w-0 space-y-1">
                <div className="inline-flex items-center gap-1 rounded-full border border-[#475258] bg-[#232a2e] px-2 py-0.5 font-mono text-[8px] tracking-[0.1em] text-[#83c092]">
                  <span>PL. IV</span>
                  <span className="text-[#58656b]">·</span>
                  <span className="text-[#dbbc7f]">1,420M</span>
                </div>
                <div
                  style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                  className="text-[18px] font-medium leading-none tracking-[-0.015em] text-[#d3c6aa]"
                >
                  Everforest
                </div>
                <div
                  style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                  className="text-[9.5px] italic text-[#b1bbb1]"
                >
                  Sphagnum palustre
                </div>
              </div>

              {/* Refined Pressed Fern Frond with Linen Mounting Strips */}
              <svg
                viewBox="0 0 72 80"
                fill="none"
                className="h-[78px] w-[66px] shrink-0"
                aria-hidden="true"
              >
                {/* Faint botanical grid lines */}
                <line x1="12" y1="68" x2="62" y2="68" stroke="#475258" strokeWidth="0.6" />
                <line
                  x1="36"
                  y1="8"
                  x2="36"
                  y2="72"
                  stroke="#475258"
                  strokeWidth="0.5"
                  strokeDasharray="2 2"
                />

                {/* Curved fern rachis */}
                <path
                  d="M34 71C33 54 34 34 39 10"
                  stroke="#d3c6aa"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />

                {/* Left pinnae */}
                <path
                  d="M33.5 59C22 57 14 51 9 44C18 46 26 50 33.5 55Z"
                  fill="#a7c080"
                  fillOpacity="0.92"
                />
                <path
                  d="M34 47C23.5 45 16.5 39.5 12.5 33C20.5 35 27.5 39 34 43.5Z"
                  fill="#83c092"
                  fillOpacity="0.88"
                />
                <path
                  d="M35 35.5C26.5 33.5 20.5 28.5 17.5 23C24 24.8 30 28.5 35 32.5Z"
                  fill="#a7c080"
                  fillOpacity="0.82"
                />
                <path
                  d="M37 24.5C30.5 23 26.5 19.5 24.5 15.5C29.5 17 33.5 19.8 37 22.5Z"
                  fill="#7fbbb3"
                  fillOpacity="0.82"
                />

                {/* Right pinnae */}
                <path
                  d="M34 56C45 53 53 47 58 40C49 42 41 46.5 34 52Z"
                  fill="#83c092"
                  fillOpacity="0.9"
                />
                <path
                  d="M34.5 44C44.5 41 51.5 35.5 55.5 29C47.5 31 40.5 35.5 34.5 40.5Z"
                  fill="#a7c080"
                  fillOpacity="0.88"
                />
                <path
                  d="M36 33C44 30.5 49.5 25.5 52.5 20C46 21.8 40.5 25.5 36 29.8Z"
                  fill="#dbbc7f"
                  fillOpacity="0.88"
                />
                <path
                  d="M37.5 22.5C43.5 20.8 47.5 17.2 49.5 13.5C44.8 15 41 17.8 37.5 20.2Z"
                  fill="#e69875"
                  fillOpacity="0.82"
                />

                {/* Pressed linen paper tape across lower stem */}
                <rect
                  x="25"
                  y="62"
                  width="18"
                  height="4.2"
                  rx="1"
                  transform="rotate(-7 25 62)"
                  fill="#fdf6e3"
                  fillOpacity="0.84"
                />

                {/* Apical terracotta spore tip */}
                <circle cx="39.5" cy="9.5" r="2.3" fill="#e67e80" />
                <circle
                  cx="39.5"
                  cy="9.5"
                  r="4.2"
                  stroke="#e67e80"
                  strokeOpacity="0.35"
                  strokeWidth="0.8"
                />
              </svg>
            </div>

            {/* Dual Polarity & Hard/Med/Soft Swatch Ledger */}
            <div className="space-y-2 bg-[#272e33] px-3 py-2">
              <div className="flex items-center justify-between gap-2">
                {/* Hard / Med / Soft Density Chips */}
                <div className="flex items-center gap-1 font-mono text-[7.5px] tracking-[0.06em]">
                  <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#414b50] bg-[#272e33] px-1.5 py-0.5 text-[#b1bbb1]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#272e33] ring-1 ring-[#a7c080]" />
                    HARD
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#58656b] bg-[#2d353b] px-1.5 py-0.5 text-[#d3c6aa]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2d353b] ring-1 ring-[#83c092]" />
                    MED
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-[3px] border border-[#4d5960] bg-[#333c43] px-1.5 py-0.5 text-[#b1bbb1]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#333c43] ring-1 ring-[#dbbc7f]" />
                    SOFT
                  </span>
                </div>

                {/* Soft Parchment Light Polarity Chip */}
                <span className="rounded-[3px] border border-[#ded8be] bg-[#fdf6e3] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#374248]">
                  #FDF6E3
                </span>
              </div>

              {/* 7 Botanical Pigment Dots */}
              <div className="flex items-center justify-between border-t border-[#3d484d] pt-1.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[#a7c080]" />
                  <span className="h-2 w-2 rounded-full bg-[#83c092]" />
                  <span className="h-2 w-2 rounded-full bg-[#7fbbb3]" />
                  <span className="h-2 w-2 rounded-full bg-[#dbbc7f]" />
                  <span className="h-2 w-2 rounded-full bg-[#e69875]" />
                  <span className="h-2 w-2 rounded-full bg-[#e67e80]" />
                  <span className="h-2 w-2 rounded-full bg-[#d699b6]" />
                </div>
                <span className="font-mono text-[8px] tracking-[0.08em] text-[#a7c080]">
                  7 PIGMENTS
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Forest Floor Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#475258] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#b1bbb1]">
        <span>PINE · PARCHMENT</span>
        <span className="font-semibold text-[#a7c080]">#2D353B / #A7C080</span>
      </div>
    </div>
  );
}
