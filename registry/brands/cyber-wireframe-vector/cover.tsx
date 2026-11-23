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
        backgroundColor: "#05080c",
        color: "#ebfeff",
        backgroundImage:
          "linear-gradient(to right, rgba(59, 244, 251, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 244, 251, 0.07) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
      className={`${shellClass} ring-1 ring-[#1d3c4d] ring-inset`}
    >
      {/* Top Vector CRT Telemetry Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#91bdca]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.14em] text-[#47f58b]">VECTRA · 1982</span>
      </div>

      {/* Centerpiece: Pure 1px Hollow Wireframe Viewport + 3D Octahedron + Perspective Horizon Wire Mesh */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#0a1118",
            borderColor: "#3bf4fb",
            boxShadow: "0 0 18px -4px rgba(59, 244, 251, 0.32)",
          }}
          className="relative mx-auto max-w-[238px] overflow-hidden border"
        >
          {/* Corner [+] Vertex Crosshair Ticks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 left-1.5 font-mono text-[9px] leading-none text-[#47f58b]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1 right-1.5 font-mono text-[9px] leading-none text-[#47f58b]"
          >
            +
          </span>

          {/* Pure-Outline 3D Vector Stage */}
          <div
            style={{
              backgroundColor: "#05080c",
              borderColor: "#1d3c4d",
            }}
            className="relative h-[106px] overflow-hidden border-b"
            aria-hidden="true"
          >
            {/* Wireframe 3D Octahedron + Oscilloscope Wave SVG (ZERO solid fills) */}
            <svg viewBox="0 0 220 96" fill="none" className="relative z-10 h-full w-full">
              {/* Distant Wireframe Mountain Skyline */}
              <polyline
                points="0,60 34,42 64,54 96,34 134,52 168,38 198,51 220,44"
                stroke="#47f58b"
                strokeWidth="0.9"
                strokeOpacity="0.68"
              />
              {/* Floating Pure-Outline 3D Octahedron */}
              <polygon points="110,12 138,38 110,58 82,38" stroke="#3bf4fb" strokeWidth="1.25" />
              <polyline
                points="110,12 110,58"
                stroke="#3bf4fb"
                strokeWidth="0.9"
                strokeOpacity="0.85"
              />
              <polyline points="82,38 110,31 138,38" stroke="#47f58b" strokeWidth="0.95" />
              <polyline
                points="82,38 110,45 138,38"
                stroke="#3bf4fb"
                strokeWidth="0.85"
                strokeDasharray="2 2"
              />
              {/* Vertex Target Dots */}
              <circle cx="110" cy="12" r="1.8" stroke="#47f58b" strokeWidth="1" />
              <circle cx="138" cy="38" r="1.8" stroke="#3bf4fb" strokeWidth="1" />
              <circle cx="82" cy="38" r="1.8" stroke="#3bf4fb" strokeWidth="1" />
              {/* Razor Horizon Beam */}
              <line x1="0" y1="62" x2="220" y2="62" stroke="#47f58b" strokeWidth="1.1" />
            </svg>

            {/* Perspective 3D Wire Mesh Floor */}
            <div
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(59, 244, 251, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(71, 245, 139, 0.42) 1px, transparent 1px)",
                backgroundSize: "18px 9px",
                transform: "perspective(86px) rotateX(62deg)",
                transformOrigin: "50% 0%",
              }}
              className="absolute inset-x-[-22px] top-[63px] h-[54px]"
            />
          </div>

          {/* Pure-Outline Display-List Header & Vector Coordinates */}
          <div className="space-y-1.5 px-3.5 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <div
                style={{ fontFamily: '"Orbitron", sans-serif' }}
                className="text-[12.5px] font-bold tracking-[0.06em] text-[#ebfeff]"
              >
                WIREFRAME 82
              </div>
              <span className="border border-[#47f58b] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#47f58b]">
                1PX BEAM
              </span>
            </div>
            <div className="flex items-center justify-between font-mono text-[9px] text-[#91bdca]">
              <span>DRAW_VEC · 60HZ</span>
              <span className="text-[#3bf4fb]">FILL: NONE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cathode Coordinate Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#1d3c4d] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#91bdca]">
        <span>CRT · PURE OUTLINE</span>
        <span className="font-semibold text-[#3bf4fb]">#3BF4FB</span>
      </div>
    </div>
  );
}
