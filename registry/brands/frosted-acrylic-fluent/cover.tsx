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
        backgroundColor: "#e6eef7",
        color: "#0f1824",
        backgroundImage:
          "radial-gradient(ellipse 76% 52% at 16% 12%, rgba(255, 255, 255, 0.92) 0%, transparent 62%), radial-gradient(ellipse 68% 50% at 86% 84%, rgba(0, 90, 158, 0.16) 0%, transparent 64%), linear-gradient(150deg, #eef4fa 0%, #e1ebf5 56%, #d4e1ef 100%)",
      }}
      className={`${shellClass} ring-1 ring-[#b8cadc] ring-inset`}
    >
      {/* Pure-SVG Procedural Micro-Noise Grain & Subtle Architectural Grid */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <filter id="acr-cover-noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="2"
              stitchTiles="stitch"
            />
          </filter>
        </defs>
        <rect width="240" height="240" filter="url(#acr-cover-noise)" opacity="0.045" />
        <line x1="20" y1="54" x2="220" y2="54" stroke="#8fa6bf" strokeWidth="0.6" opacity="0.34" />
        <line
          x1="20"
          y1="194"
          x2="220"
          y2="194"
          stroke="#8fa6bf"
          strokeWidth="0.6"
          opacity="0.34"
        />
        <circle cx="190" cy="72" r="42" fill="#005a9e" fillOpacity="0.1" />
        <circle cx="58" cy="176" r="34" fill="#0b6b63" fillOpacity="0.09" />
      </svg>

      {/* Top Acrylic Catalog Ribbon */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#354659]">{catalogNo}</span>
        <span className="rounded-md border border-[#b4c6d9] bg-[#f7fafd]/90 px-2 py-0.5 text-[8.5px] text-[#004e8c]">
          ACRYLIC · 22PX
        </span>
      </div>

      {/* Centerpiece: Layered Sculpted Frosted Acrylic Pane + 1px Reveal Highlight Rim */}
      <div className="relative z-10 my-auto flex flex-col items-center py-1">
        {/* Back Offset Twilight-Slate Acrylic Depth Sheet */}
        <div
          aria-hidden="true"
          style={{
            backgroundColor: "rgba(27, 39, 54, 0.88)",
            border: "1px solid rgba(98, 184, 255, 0.45)",
            borderRadius: "10px",
          }}
          className="pointer-events-none absolute -top-2 right-1 h-16 w-32 shadow-[0_12px_24px_-12px_rgba(15,24,36,0.45)]"
        />

        {/* Primary Frosted Acrylic Pane with Crisp 1px Specular Top-Left Rim */}
        <div
          style={{
            backgroundColor: "rgba(250, 252, 255, 0.86)",
            border: "1px solid rgba(0, 90, 158, 0.34)",
            borderTopColor: "rgba(255, 255, 255, 0.98)",
            borderLeftColor: "rgba(255, 255, 255, 0.96)",
            borderRadius: "12px",
            boxShadow:
              "0 20px 36px -18px rgba(15, 24, 36, 0.24), inset 1px 1px 0 rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(22px) saturate(145%)",
            WebkitBackdropFilter: "blur(22px) saturate(145%)",
          }}
          className="relative w-full max-w-[234px] overflow-hidden p-3.5"
        >
          {/* Active Fluent Reveal Accent Top Hairline */}
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, #005a9e 0%, #0b6b63 54%, rgba(0, 90, 158, 0.1) 100%)",
            }}
            className="absolute inset-x-0 top-0 h-[2px]"
          />

          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-semibold tracking-[0.12em] text-[#004e8c] uppercase">
              VERO · Z1 PANE
            </span>
            <span className="h-2 w-2 rounded-full bg-[#0b6b63]" />
          </div>

          <div
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="mt-2 text-[17px] leading-[1.08] font-bold tracking-[-0.02em] text-[#0f1824]"
          >
            Frosted Acrylic
          </div>
          <div className="mt-0.5 text-[10px] font-medium text-[#354659]">
            Micro-Noise · 1px Reveal Rim
          </div>

          {/* Nested Z2 Acrylic Layer Tile */}
          <div
            style={{
              backgroundColor: "rgba(232, 240, 249, 0.88)",
              border: "1px solid #bfd0e2",
              borderTopColor: "#ffffff",
              borderRadius: "8px",
            }}
            className="mt-3 flex items-center justify-between px-2.5 py-2"
          >
            <div>
              <div className="font-mono text-[8px] font-semibold tracking-[0.08em] text-[#354659]">
                NOISE · RIM
              </div>
              <div className="font-mono text-[10.5px] font-semibold text-[#0f1824]">3.2% · 1px</div>
            </div>
            <div className="rounded-[6px] bg-[#005a9e] px-2.5 py-1 font-mono text-[9px] font-semibold text-[#ffffff]">
              Reveal
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#bccde0] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#354659]">FLUENT · DEPTH</span>
        <span className="rounded bg-[#1b2736] px-1.5 py-0.5 text-[#ffffff]">#005A9E</span>
      </div>
    </div>
  );
}
