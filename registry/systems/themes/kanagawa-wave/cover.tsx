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
        backgroundColor: "#1f1f28",
        color: "#dcd7ba",
        backgroundImage:
          "radial-gradient(ellipse 84% 44% at 18% 12%, rgba(126,156,216,0.24) 0%, transparent 62%), radial-gradient(ellipse 64% 38% at 86% 84%, rgba(230,195,132,0.16) 0%, transparent 58%)",
      }}
      className={`${shellClass} ring-1 ring-[#54546d]/80 ring-inset`}
    >
      {/* Top Woodblock Kento Registration Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
        <span className="flex items-center gap-1.5 tracking-[0.14em] text-[#c8c093]">
          <span className="text-[#7e9cd8]">┼</span>
          {catalogNo}
        </span>
        <span className="font-semibold tracking-[0.12em] text-[#e6c384]">
          WAVE · DRAGON · LOTUS
        </span>
      </div>

      {/* Centerpiece: Edo Woodblock Print Plate with Fuji, Great Wave & Carved Hanko Seal */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#16161d",
            borderColor: "#54546d",
            borderRadius: "4px",
            boxShadow: "0 18px 34px -18px rgba(8,8,14,0.96)",
          }}
          className="mx-auto max-w-[244px] overflow-hidden border"
        >
          {/* Hokusai Mineral Print Plate */}
          <div
            style={{
              background: "linear-gradient(180deg, #223249 0%, #2a2a37 56%, #1f1f28 100%)",
              borderColor: "#363646",
            }}
            className="relative h-[106px] w-full overflow-hidden border-b"
          >
            <svg viewBox="0 0 244 106" fill="none" className="h-full w-full" aria-hidden="true">
              {/* Subtle Edo sky wash bands */}
              <rect x="0" y="0" width="244" height="22" fill="#2d4f67" fillOpacity="0.45" />
              <rect x="0" y="22" width="244" height="16" fill="#e6c384" fillOpacity="0.08" />

              {/* Carp-yellow Edo harvest moon */}
              <circle cx="196" cy="26" r="13" fill="#e6c384" fillOpacity="0.9" />
              <circle
                cx="196"
                cy="26"
                r="18"
                stroke="#e6c384"
                strokeOpacity="0.22"
                strokeWidth="1"
              />

              {/* Distant Mount Fuji with Fuji-White snow cap */}
              <path
                d="M126 106L164 50L178 50L218 106H126Z"
                fill="#2a2a37"
                stroke="#54546d"
                strokeWidth="1"
              />
              <path d="M164 50L178 50L188 64L176 59L170 66L163 60L155 64L164 50Z" fill="#dcd7ba" />

              {/* Secondary background swell */}
              <path
                d="M84 106C110 72 146 66 184 78C208 86 226 80 248 76V106H84Z"
                fill="#16161d"
                fillOpacity="0.65"
                stroke="#7fb4ca"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />

              {/* Great Prussian Wave crest */}
              <path
                d="M-8 106C16 44 54 14 100 18C124 20 136 35 124 47C112 34 90 35 76 50C64 63 80 80 112 85C150 91 194 74 252 84V106H-8Z"
                fill="#223249"
                stroke="#7e9cd8"
                strokeWidth="1.9"
              />
              {/* Inner indigo woodblock carving lines */}
              <path
                d="M12 100C28 60 56 36 92 34"
                stroke="#7fb4ca"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeOpacity="0.8"
              />
              <path
                d="M28 102C48 72 72 64 106 76"
                stroke="#7e9cd8"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
              {/* Clawing white wave spray */}
              <path
                d="M44 36C66 22 92 18 118 26"
                stroke="#dcd7ba"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx="122" cy="30" r="2" fill="#dcd7ba" />
              <circle cx="130" cy="36" r="1.5" fill="#dcd7ba" />
              <circle cx="116" cy="38" r="1.4" fill="#c8c093" />
              <circle cx="94" cy="24" r="1.4" fill="#dcd7ba" />
            </svg>

            {/* Edo Title Cartouche (Left) */}
            <div
              style={{
                backgroundColor: "#f2ecbc",
                color: "#1f1f28",
                borderColor: "#1f1f28",
                boxShadow: "inset 0 0 0 1px #b8ae7a",
              }}
              className="absolute top-2.5 left-2.5 border px-1.5 py-1 text-[8px] font-bold leading-tight tracking-[0.06em]"
            >
              <div>富岳</div>
              <div>浪墨</div>
            </div>

            {/* Carved Autumn-Red Hanko Stamp (Bottom-Left) */}
            <div
              style={{
                backgroundColor: "#b3383b",
                color: "#faf7eb",
                border: "1px solid #faf7eb",
                outline: "1.5px solid #b3383b",
                borderRadius: "2px",
              }}
              className="absolute bottom-2.5 left-2.5 px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.08em]"
            >
              朱印
            </div>

            {/* Kento corner tick (Bottom-Right) */}
            <span className="absolute right-2 bottom-1.5 font-mono text-[9px] text-[#c8c093]/80">
              ┘
            </span>
          </div>

          {/* Edition Bar + Six Canonical Mineral Swatches */}
          <div className="space-y-2 px-3 py-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <div
                style={{ fontFamily: '"Spectral", Georgia, serif' }}
                className="text-[16px] font-semibold tracking-[-0.015em] text-[#dcd7ba]"
              >
                Kanagawa Wave
              </div>
              <div className="flex items-center gap-1 font-mono text-[7.5px] font-bold">
                <span className="rounded-[2px] border border-[#54546d] bg-[#1f1f28] px-1 py-0.5 text-[#7e9cd8]">
                  WAVE
                </span>
                <span className="rounded-[2px] border border-[#3d3a3a] bg-[#181616] px-1 py-0.5 text-[#c5c9c5]">
                  DRGN
                </span>
                <span className="rounded-[2px] bg-[#f2ecbc] px-1 py-0.5 text-[#1f1f28]">LOTUS</span>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-1.5" aria-hidden="true">
              <span className="h-2.5 rounded-[2px] bg-[#7e9cd8]" />
              <span className="h-2.5 rounded-[2px] bg-[#7fb4ca]" />
              <span className="h-2.5 rounded-[2px] bg-[#e6c384]" />
              <span className="h-2.5 rounded-[2px] bg-[#c34043]" />
              <span className="h-2.5 rounded-[2px] bg-[#98bb6c]" />
              <span className="h-2.5 rounded-[2px] bg-[#957fb8]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sumi & Lotus Colophon */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#363646] pt-2 font-mono text-[9.5px] tracking-[0.1em] text-[#aca8a0]">
        <span>SUMI #1F1F28 · LOTUS #F2ECBC</span>
        <span className="font-semibold text-[#7e9cd8]">#7E9CD8</span>
      </div>
    </div>
  );
}
