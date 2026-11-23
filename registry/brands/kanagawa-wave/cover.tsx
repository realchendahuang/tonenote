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
          "radial-gradient(ellipse 84% 44% at 22% 10%, rgba(126,156,216,0.22) 0%, transparent 60%), radial-gradient(ellipse 68% 36% at 84% 82%, rgba(230,195,132,0.16) 0%, transparent 56%)",
      }}
      className={`${shellClass} ring-1 ring-[#54546d]/75 ring-inset`}
    >
      {/* Top Woodblock Registration Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#aca8a0]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#e6c384]">WAVE · LOTUS</span>
      </div>

      {/* Centerpiece: Ukiyo-e Wave Plate with Vermilion Hanko Stamp */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#16161d",
            borderColor: "#363646",
            borderRadius: "4px",
            boxShadow: "0 16px 32px -18px rgba(8,8,14,0.95)",
          }}
          className="mx-auto max-w-[234px] overflow-hidden border"
        >
          {/* Hokusai-Inspired Indigo Wave & Fuji Silhouette SVG */}
          <div
            style={{ backgroundColor: "#2a2a37", borderColor: "#363646" }}
            className="relative h-[92px] w-full overflow-hidden border-b"
          >
            <svg viewBox="0 0 240 94" fill="none" className="h-full w-full" aria-hidden="true">
              {/* Carp-yellow Edo moon */}
              <circle cx="196" cy="24" r="11" fill="#e6c384" fillOpacity="0.88" />
              {/* Distant Fuji silhouette */}
              <path d="M120 94L154 50L166 50L202 94H120Z" fill="#363646" />
              <path d="M154 50L166 50L174 61L162 57L155 62L147 59L154 50Z" fill="#dcd7ba" />
              {/* Great indigo wave swell */}
              <path
                d="M-6 94C18 42 54 18 96 22C118 24 128 38 118 48C106 36 86 38 74 52C64 64 78 78 106 82C144 86 188 70 246 80V94H-6Z"
                fill="#223249"
                stroke="#7e9cd8"
                strokeWidth="1.8"
              />
              {/* Crest foam arcs */}
              <path
                d="M44 38C64 26 88 22 112 28"
                stroke="#dcd7ba"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M18 68C48 56 82 62 118 76"
                stroke="#7fb4ca"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            {/* Autumn Red Hanko Stamp */}
            <div
              style={{ backgroundColor: "#b3383b", color: "#faf7eb", borderRadius: "2px" }}
              className="absolute top-2.5 left-2.5 px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.1em]"
            >
              浪墨
            </div>
          </div>

          {/* Title & Mineral Pigment Swatch Bar */}
          <div className="px-3.5 py-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <div
                style={{ fontFamily: '"Spectral", Georgia, serif' }}
                className="text-[16px] font-semibold tracking-[-0.015em] text-[#dcd7ba]"
              >
                Kanagawa
              </div>
              <span className="rounded-[2px] bg-[#f2ecbc] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#1f1f28]">
                LOTUS
              </span>
            </div>
            <div className="mt-2 flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#7e9cd8]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#7fb4ca]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#e6c384]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#c34043]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#98bb6c]" />
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#957fb8]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sumi Colophon Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#363646] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#aca8a0]">
        <span>SUMI · WASHI</span>
        <span className="font-semibold text-[#7e9cd8]">#7E9CD8</span>
      </div>
    </div>
  );
}
