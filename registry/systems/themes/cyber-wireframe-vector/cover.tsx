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
        backgroundColor: "#020508",
        color: "#ebfeff",
        backgroundImage:
          "linear-gradient(to right, rgba(59, 244, 251, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 244, 251, 0.08) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
      className={`${shellClass} ring-1 ring-[#306a80] ring-inset`}
    >
      {/* Top Vector CRT Telemetry Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
        <span className="tracking-[0.14em] text-[#91bdca]">{catalogNo}</span>
        <span className="flex items-center gap-1.5 font-semibold tracking-[0.12em] text-[#47f58b]">
          <span className="inline-block h-1.5 w-1.5 border border-[#47f58b] bg-[#47f58b]" />
          VECTRA-82 · 60HZ
        </span>
      </div>

      {/* Centerpiece: Pure 1px Hollow CRT Viewport + Octahedron + Perspective Horizon + XY Coordinates */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#05080c",
            borderColor: "#3bf4fb",
            boxShadow: "0 0 18px -4px rgba(59, 244, 251, 0.36)",
          }}
          className="relative mx-auto max-w-[244px] overflow-hidden border"
        >
          {/* Four Corner [+] Vertex Registration Crosshairs */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0.5 left-1 font-mono text-[8.5px] leading-none text-[#47f58b]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0.5 right-1 font-mono text-[8.5px] leading-none text-[#47f58b]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0.5 left-1 font-mono text-[8.5px] leading-none text-[#3bf4fb]"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 bottom-0.5 font-mono text-[8.5px] leading-none text-[#3bf4fb]"
          >
            +
          </span>

          {/* Pure-Outline 3D Vector Stage */}
          <div
            style={{
              backgroundColor: "#030508",
              borderColor: "#1d3c4d",
            }}
            className="relative h-[112px] overflow-hidden border-b"
            aria-hidden="true"
          >
            <svg viewBox="0 0 228 104" fill="none" className="relative z-10 h-full w-full">
              {/* Subtle Radial Reticle */}
              <circle
                cx="114"
                cy="40"
                r="30"
                stroke="#1d3c4d"
                strokeWidth="0.75"
                strokeDasharray="2 3"
              />
              <line x1="114" y1="6" x2="114" y2="66" stroke="#1d3c4d" strokeWidth="0.7" />
              <line x1="56" y1="40" x2="172" y2="40" stroke="#1d3c4d" strokeWidth="0.7" />

              {/* Distant Wireframe Ridge */}
              <polyline
                points="0,66 28,48 56,60 88,36 126,56 164,38 196,54 228,44"
                stroke="#47f58b"
                strokeWidth="0.85"
                strokeOpacity="0.65"
              />

              {/* Floating Pure-Outline 3D Octahedron */}
              <polygon points="114,10 144,39 114,62 84,39" stroke="#3bf4fb" strokeWidth="1.3" />
              <polyline points="114,10 114,62" stroke="#3bf4fb" strokeWidth="0.95" />
              <polyline points="84,39 114,31 144,39" stroke="#47f58b" strokeWidth="1" />
              <polyline
                points="84,39 114,47 144,39"
                stroke="#3bf4fb"
                strokeWidth="0.85"
                strokeDasharray="2 2"
              />
              {/* Vertex Target Crosshairs */}
              <circle cx="114" cy="10" r="2" stroke="#ffd15c" strokeWidth="1" />
              <circle cx="144" cy="39" r="2" stroke="#3bf4fb" strokeWidth="1" />
              <circle cx="84" cy="39" r="2" stroke="#3bf4fb" strokeWidth="1" />
              <circle cx="114" cy="62" r="2" stroke="#47f58b" strokeWidth="1" />

              {/* Mini Corner Lissajous 2:3 Trace */}
              <path
                d="M196,20 C206,12 214,28 204,34 C194,40 186,24 196,20 Z"
                stroke="#ffd15c"
                strokeWidth="0.9"
              />
              {/* Razor Horizon Line */}
              <line x1="0" y1="67" x2="228" y2="67" stroke="#47f58b" strokeWidth="1.15" />
            </svg>

            {/* Perspective 3D Wire Mesh Floor */}
            <div
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(59, 244, 251, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(71, 245, 139, 0.45) 1px, transparent 1px)",
                backgroundSize: "16px 8px",
                transform: "perspective(82px) rotateX(64deg)",
                transformOrigin: "50% 0%",
              }}
              className="absolute inset-x-[-24px] top-[68px] h-[56px]"
            />
          </div>

          {/* Oscilloscope Coordinate & Opcode Strip */}
          <div className="space-y-1 px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <div
                style={{ fontFamily: '"Orbitron", sans-serif' }}
                className="text-[11.5px] font-bold tracking-[0.06em] text-[#ebfeff]"
              >
                WIREFRAME 82
              </div>
              <span className="border border-[#ffd15c] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#ffd15c]">
                1PX BEAM
              </span>
            </div>
            <div className="flex items-center justify-between font-mono text-[8.5px] text-[#91bdca]">
              <span>X:+000 Y:+042 Z:-120</span>
              <span className="text-[#47f58b]">48µs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Cathode Coordinate Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#1d3c4d] pt-2 font-mono text-[9.5px] tracking-[0.1em] text-[#91bdca]">
        <span>CALLIGRAPHIC CRT</span>
        <div className="flex items-center gap-2">
          <span className="text-[#47f58b]">#47F58B</span>
          <span className="font-semibold text-[#3bf4fb]">#3BF4FB</span>
        </div>
      </div>
    </div>
  );
}
