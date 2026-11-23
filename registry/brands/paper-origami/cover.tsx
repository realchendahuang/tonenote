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
        backgroundColor: "#f7f5f0",
        color: "#1c1a17",
        backgroundImage:
          "radial-gradient(rgba(28, 26, 23, 0.08) 1px, transparent 0), linear-gradient(135deg, rgba(255, 255, 255, 0.65) 0%, rgba(237, 233, 224, 0.45) 100%)",
        backgroundSize: "16px 16px, 100% 100%",
      }}
      className={`${shellClass} ring-1 ring-[#d4cdc0] ring-inset`}
    >
      {/* Top Catalog & GSM Stationery Bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#635c51]">{catalogNo}</span>
        <span className="border border-[#cc3d2e] bg-[#cc3d2e]/10 px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-[#a82c1f]">
          240 GSM · 1:1
        </span>
      </div>

      {/* Centerpiece Layered Folded Dog-Ear Cardstock & Crease Diagram */}
      <div className="relative z-10 my-auto py-2">
        {/* Back kraft shadow sheet */}
        <div
          style={{
            backgroundColor: "#ede9e0",
            borderColor: "#c7bfb0",
            transform: "translate(5px, 5px)",
          }}
          className="absolute inset-x-1 top-3 bottom-1 border"
          aria-hidden="true"
        />

        {/* Front clipped dog-ear cotton cardstock sheet */}
        <div
          style={{
            filter: "drop-shadow(0 8px 14px rgba(28, 26, 23, 0.14))",
          }}
          className="relative"
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              clipPath: "polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 0 100%)",
            }}
            className="relative border border-[#d4cdc0] p-3.5"
          >
            {/* Pure-CSS turned-back dog-ear flap triangle */}
            <span
              style={{
                width: "26px",
                height: "26px",
                background:
                  "linear-gradient(225deg, transparent 49%, #c7bfb0 49%, #c7bfb0 53%, #ded8cb 53%)",
                boxShadow: "-2px 2px 5px rgba(28, 26, 23, 0.14)",
              }}
              className="pointer-events-none absolute top-0 right-0 block"
              aria-hidden="true"
            />

            {/* Architectural Relief Origami Crease Diagram SVG */}
            <svg
              viewBox="0 0 220 124"
              fill="none"
              className="block h-auto w-full"
              aria-hidden="true"
            >
              {/* Outer 1:1 fold square framing */}
              <rect
                x="14"
                y="8"
                width="108"
                height="108"
                fill="#f7f5f0"
                stroke="#c7bfb0"
                strokeWidth="1"
              />

              {/* Shaded relief facets */}
              <polygon points="14,8 68,62 14,116" fill="#ede9e0" />
              <polygon points="122,8 68,62 122,116" fill="#e5dfd3" />
              <polygon points="68,8 95,35 68,62 41,35" fill="#ffffff" stroke="#d4cdc0" />
              <polygon points="68,62 95,89 68,116 41,89" fill="#f3efe6" stroke="#d4cdc0" />

              {/* Vermilion mountain folds (dash-dot) */}
              <line
                x1="14"
                y1="8"
                x2="122"
                y2="116"
                stroke="#cc3d2e"
                strokeWidth="1.25"
                strokeDasharray="8 3 2 3"
              />
              <line
                x1="122"
                y1="8"
                x2="14"
                y2="116"
                stroke="#cc3d2e"
                strokeWidth="1.25"
                strokeDasharray="8 3 2 3"
              />

              {/* Indigo valley folds (dashed) */}
              <line
                x1="68"
                y1="8"
                x2="68"
                y2="116"
                stroke="#24477a"
                strokeWidth="1.15"
                strokeDasharray="5 3.5"
              />
              <line
                x1="14"
                y1="62"
                x2="122"
                y2="62"
                stroke="#24477a"
                strokeWidth="1.15"
                strokeDasharray="5 3.5"
              />

              {/* Folded diamond center node */}
              <polygon
                points="68,48 82,62 68,76 54,62"
                fill="#ffffff"
                stroke="#1c1a17"
                strokeWidth="1.1"
              />
              <circle cx="68" cy="62" r="2.6" fill="#cc3d2e" />

              {/* Right-side folded crane silhouette + stamp */}
              <polygon points="146,72 172,30 184,64" fill="#24477a" />
              <polygon points="146,72 184,64 208,42" fill="#cc3d2e" />
              <polygon points="146,72 184,64 176,94" fill="#ded8cb" stroke="#a79e8e" />
              <polygon points="184,64 208,42 200,82" fill="#ede9e0" stroke="#a79e8e" />

              {/* Hanko vermilion square seal */}
              <rect x="184" y="94" width="22" height="22" rx="2" fill="#cc3d2e" />
              <text
                x="195"
                y="109"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                折
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Atelier Footer */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-1 font-mono">
        <div className="leading-tight">
          <div className="text-[9px] font-semibold tracking-[0.14em] text-[#24477a]">
            ORU PAPER LAB
          </div>
          <div className="text-[11px] font-bold tracking-[0.06em] text-[#1c1a17]">
            PAPER ORIGAMI
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[9.5px] font-semibold text-[#635c51]">
          <span className="h-2.5 w-2.5 bg-[#cc3d2e]" aria-hidden="true" />
          <span className="h-2.5 w-2.5 bg-[#24477a]" aria-hidden="true" />
          <span className="text-[#a82c1f]">#CC3D2E</span>
        </div>
      </div>
    </div>
  );
}
