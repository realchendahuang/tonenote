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
        backgroundColor: "#0a2540",
        color: "#f4f9ff",
        backgroundImage: [
          "linear-gradient(to right, rgba(220, 240, 255, 0.25) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgba(220, 240, 255, 0.25) 1px, transparent 1px)",
          "linear-gradient(to right, rgba(173, 218, 255, 0.11) 1px, transparent 1px)",
          "linear-gradient(to bottom, rgba(173, 218, 255, 0.11) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100px 100px, 100px 100px, 20px 20px, 20px 20px",
        backgroundPosition: "-1px -1px",
      }}
      className={`${shellClass} ring-1 ring-[#9ec4e8]/30 ring-inset`}
    >
      {/* 4 Corner Registration Crosshairs */}
      <svg
        viewBox="0 0 12 12"
        className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3"
        aria-hidden="true"
      >
        <line x1="6" y1="0" x2="6" y2="12" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
      </svg>
      <svg
        viewBox="0 0 12 12"
        className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3"
        aria-hidden="true"
      >
        <line x1="6" y1="0" x2="6" y2="12" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
      </svg>
      <svg
        viewBox="0 0 12 12"
        className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3"
        aria-hidden="true"
      >
        <line x1="6" y1="0" x2="6" y2="12" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
      </svg>
      <svg
        viewBox="0 0 12 12"
        className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3"
        aria-hidden="true"
      >
        <line x1="6" y1="0" x2="6" y2="12" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
        <line x1="0" y1="6" x2="12" y2="6" stroke="#f4f9ff" strokeWidth="1" opacity="0.72" />
      </svg>

      {/* Top Catalog & Coordinate Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#7ee8ff]">{catalogNo}</span>
        <span className="tracking-[0.14em] text-[#cfe4fa]">DWG A-101 · ISO A1</span>
      </div>

      {/* Centerpiece Architectural CAD Drafting Plate */}
      <div className="relative z-10 my-auto py-2">
        <div
          style={{
            borderColor: "rgba(244, 249, 255, 0.56)",
            backgroundColor: "rgba(7, 28, 50, 0.72)",
          }}
          className="relative border p-2.5"
        >
          <svg viewBox="0 0 260 132" fill="none" className="block h-auto w-full" aria-hidden="true">
            {/* Axis Grid Lines A, B, C */}
            {[
              { x: 34, label: "A" },
              { x: 118, label: "B" },
              { x: 214, label: "C" },
            ].map((axis) => (
              <g key={axis.label}>
                <line
                  x1={axis.x}
                  y1="20"
                  x2={axis.x}
                  y2="112"
                  stroke="#7ee8ff"
                  strokeWidth="0.75"
                  strokeDasharray="6 3 1.5 3"
                  opacity="0.65"
                />
                <circle
                  cx={axis.x}
                  cy="12"
                  r="7.5"
                  fill="#071c32"
                  stroke="#7ee8ff"
                  strokeWidth="0.9"
                />
                <text
                  x={axis.x}
                  y="15"
                  textAnchor="middle"
                  fill="#7ee8ff"
                  fontSize="7.5"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  fontWeight="600"
                >
                  {axis.label}
                </text>
              </g>
            ))}

            {/* Double-Line Cavity Structural Floorplan Shell */}
            <rect
              x="31"
              y="32"
              width="186"
              height="68"
              fill="rgba(244, 249, 255, 0.08)"
              stroke="#f4f9ff"
              strokeWidth="1.6"
            />
            <rect
              x="36"
              y="37"
              width="176"
              height="58"
              fill="#071c32"
              stroke="#f4f9ff"
              strokeWidth="0.9"
            />

            {/* Interior Partition + 90-Degree Swing Door Arc */}
            <line x1="118" y1="37" x2="118" y2="54" stroke="#f4f9ff" strokeWidth="1.4" />
            <line x1="118" y1="78" x2="118" y2="95" stroke="#f4f9ff" strokeWidth="1.4" />
            <line x1="118" y1="54" x2="142" y2="54" stroke="#f4f9ff" strokeWidth="1.1" />
            <path
              d="M142 54 A24 24 0 0 1 118 78"
              stroke="#f4f9ff"
              strokeWidth="0.85"
              strokeDasharray="3 2"
            />

            {/* Skylight Overhead Cross Projection */}
            <rect
              x="146"
              y="44"
              width="48"
              height="44"
              stroke="#cfe4fa"
              strokeWidth="0.8"
              strokeDasharray="4 2.5"
              opacity="0.8"
            />
            <line
              x1="146"
              y1="44"
              x2="194"
              y2="88"
              stroke="#cfe4fa"
              strokeWidth="0.55"
              opacity="0.45"
            />
            <line
              x1="194"
              y1="44"
              x2="146"
              y2="88"
              stroke="#cfe4fa"
              strokeWidth="0.55"
              opacity="0.45"
            />

            {/* Amber MEP Supply Conduit Trace */}
            <path d="M52 65 H170 V78" stroke="#ffd166" strokeWidth="1.15" strokeDasharray="5 2.5" />
            <rect
              x="164"
              y="59"
              width="12"
              height="12"
              fill="#071c32"
              stroke="#ffd166"
              strokeWidth="1"
            />

            {/* Structural Concrete Columns */}
            {[
              [34, 35],
              [118, 35],
              [214, 35],
              [34, 97],
              [118, 97],
              [214, 97],
            ].map(([cx, cy], idx) => (
              <rect key={idx} x={cx - 3.5} y={cy - 3.5} width="7" height="7" fill="#f4f9ff" />
            ))}

            {/* Signature Callout Bubble D-02 */}
            <circle cx="118" cy="66" r="8.5" fill="#5ce1ff" stroke="#f4f9ff" strokeWidth="1" />
            <text
              x="118"
              y="68.5"
              textAnchor="middle"
              fill="#071c32"
              fontSize="6.5"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontWeight="700"
            >
              D-02
            </text>

            {/* Bottom Dashed CAD Dimension Line: 1240 mm */}
            <line
              x1="34"
              y1="104"
              x2="34"
              y2="124"
              stroke="#5ce1ff"
              strokeWidth="0.75"
              strokeDasharray="2 2"
            />
            <line
              x1="214"
              y1="104"
              x2="214"
              y2="124"
              stroke="#5ce1ff"
              strokeWidth="0.75"
              strokeDasharray="2 2"
            />
            <line
              x1="40"
              y1="118"
              x2="208"
              y2="118"
              stroke="#5ce1ff"
              strokeWidth="1"
              strokeDasharray="4 2.5"
            />
            <polygon points="34,118 41,115.5 41,120.5" fill="#5ce1ff" />
            <polygon points="214,118 207,115.5 207,120.5" fill="#5ce1ff" />
            <rect x="97" y="111" width="54" height="13" fill="#071c32" />
            <text
              x="124"
              y="120.5"
              textAnchor="middle"
              fill="#7ee8ff"
              fontSize="8.5"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              fontWeight="700"
            >
              1240 mm
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom-Right Structured Engineering Title Block */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-1 font-mono">
        <div className="text-[9px] leading-tight tracking-[0.12em] text-[#9ec4e8]">
          <div>VEKTOR CAD</div>
          <div className="text-[#7ee8ff]">#0A2540</div>
        </div>

        <div
          style={{
            borderColor: "rgba(244, 249, 255, 0.65)",
            backgroundColor: "rgba(13, 59, 102, 0.88)",
          }}
          className="border text-[8.5px] leading-tight text-[#f4f9ff]"
        >
          <div
            style={{ borderColor: "rgba(244, 249, 255, 0.45)" }}
            className="flex items-center justify-between gap-3 border-b px-2 py-1"
          >
            <span className="font-semibold tracking-[0.1em]">BLUEPRINT CAD</span>
            <span className="font-bold text-[#ffd166]">REV C</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-2 py-1 text-[8px] text-[#cfe4fa]">
            <span>SCALE 1:50</span>
            <span className="text-[#7ee8ff]">A-101</span>
          </div>
        </div>
      </div>
    </div>
  );
}
