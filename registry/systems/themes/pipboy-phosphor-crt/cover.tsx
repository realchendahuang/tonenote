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
        backgroundColor: "#071409",
        color: "#d6ffe0",
        backgroundImage:
          "radial-gradient(ellipse 84% 72% at 50% 42%, rgba(66, 255, 117, 0.1) 0%, transparent 62%), repeating-linear-gradient(0deg, rgba(66, 255, 117, 0.05) 0px, rgba(66, 255, 117, 0.05) 1px, transparent 1px, transparent 3px)",
      }}
      className={`${shellClass} ring-1 ring-[#1f4d28] ring-inset`}
    >
      {/* Pure-SVG CRT Phosphor Oscilloscope Graticule, Geiger Dial & Wireframe Bio-Silhouette */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Subtle CRT Bezel Corner Reticles */}
        <path d="M12 24 V12 H24" stroke="#42ff75" strokeWidth="1.4" strokeOpacity="0.65" />
        <path d="M216 12 H228 V24" stroke="#42ff75" strokeWidth="1.4" strokeOpacity="0.65" />
        <path d="M12 216 V228 H24" stroke="#42ff75" strokeWidth="1.4" strokeOpacity="0.65" />
        <path d="M216 228 H228 V216" stroke="#42ff75" strokeWidth="1.4" strokeOpacity="0.65" />

        {/* Horizontal Graticule Axes */}
        <line
          x1="14"
          y1="54"
          x2="226"
          y2="54"
          stroke="#42ff75"
          strokeWidth="0.7"
          strokeOpacity="0.22"
          strokeDasharray="3 3"
        />
        <line
          x1="14"
          y1="192"
          x2="226"
          y2="192"
          stroke="#42ff75"
          strokeWidth="0.7"
          strokeOpacity="0.22"
          strokeDasharray="3 3"
        />

        {/* Upper-Right Geiger Radiation Dial */}
        <circle
          cx="186"
          cy="82"
          r="34"
          fill="#040c05"
          fillOpacity="0.78"
          stroke="#368046"
          strokeWidth="1.2"
        />
        <path
          d="M161 94 A28 28 0 1 1 211 94"
          stroke="#1f4d28"
          strokeWidth="4"
          strokeLinecap="butt"
        />
        <path
          d="M161 94 A28 28 0 0 1 198 57"
          stroke="#42ff75"
          strokeWidth="4"
          strokeLinecap="butt"
        />
        <path
          d="M200 58 A28 28 0 0 1 211 94"
          stroke="#ffd83b"
          strokeWidth="4"
          strokeOpacity="0.85"
          strokeLinecap="butt"
        />
        {/* Geiger Needle */}
        <line
          x1="186"
          y1="84"
          x2="201"
          y2="63"
          stroke="#42ff75"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="186" cy="84" r="3.2" fill="#42ff75" />
        <text
          x="186"
          y="104"
          textAnchor="middle"
          fill="#9ef0b2"
          fontSize="6.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          0.42 mSv
        </text>

        {/* Minimal Wireframe Bio-Scan Silhouette Accent */}
        <circle cx="196" cy="148" r="5" stroke="#42ff75" strokeWidth="1.1" strokeOpacity="0.55" />
        <rect
          x="188"
          y="155"
          width="16"
          height="18"
          rx="2"
          stroke="#42ff75"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />
        <line
          x1="183"
          y1="157"
          x2="183"
          y2="171"
          stroke="#42ff75"
          strokeWidth="1.1"
          strokeOpacity="0.45"
        />
        <line
          x1="209"
          y1="157"
          x2="209"
          y2="171"
          stroke="#42ff75"
          strokeWidth="1.1"
          strokeOpacity="0.45"
        />
        <line
          x1="192"
          y1="173"
          x2="192"
          y2="186"
          stroke="#42ff75"
          strokeWidth="1.1"
          strokeOpacity="0.45"
        />
        <line
          x1="200"
          y1="173"
          x2="200"
          y2="186"
          stroke="#42ff75"
          strokeWidth="1.1"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Top Rotary Tab Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.12em]">
        <span className="text-[#75d48d]">{catalogNo}</span>
        <div className="flex items-center gap-1">
          <span className="rounded-[2px] bg-[#42ff75] px-1.5 py-0.5 text-[8px] font-bold text-[#071409]">
            STAT
          </span>
          <span className="rounded-[2px] border border-[#1f4d28] bg-[#0c1e0f] px-1.5 py-0.5 text-[8px] text-[#9ef0b2]">
            INV
          </span>
          <span className="rounded-[2px] border border-[#1f4d28] bg-[#0c1e0f] px-1.5 py-0.5 text-[8px] text-[#9ef0b2]">
            DATA
          </span>
        </div>
      </div>

      {/* Centerpiece: Monochrome P31 Phosphor CRT Readout Card */}
      <div
        style={{
          backgroundColor: "#0c1e0f",
          borderColor: "#368046",
          boxShadow: "0 0 22px -8px rgba(66, 255, 117, 0.36)",
        }}
        className="relative z-10 my-auto max-w-[74%] rounded-[6px] border p-3.5"
      >
        <div className="flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#42ff75] uppercase">
          <span className="h-1.5 w-1.5 rounded-[1px] bg-[#42ff75]" />
          VFM-04 · P31 CRT
        </div>
        <div
          style={{ fontFamily: '"Chakra Petch", sans-serif' }}
          className="mt-1.5 text-[20px] leading-[1.06] font-bold tracking-[0.01em] text-[#d6ffe0] sm:text-[22px]"
        >
          Pip-Boy
          <br />
          <span className="text-[#42ff75]">Phosphor CRT</span>
        </div>

        {/* Chunky Segmented HP & RAD Bar Gauges */}
        <div className="mt-2.5 space-y-1.5 border-t border-[#1f4d28] pt-2">
          <div className="flex items-center gap-1.5">
            <span className="w-6 font-mono text-[7.5px] font-bold text-[#9ef0b2]">HP</span>
            <div className="flex flex-1 gap-[2px]" aria-hidden="true">
              {Array.from({ length: 10 }, (_, idx) => (
                <span
                  key={idx}
                  className="h-2 flex-1 rounded-[1px]"
                  style={{
                    backgroundColor: idx < 8 ? "#42ff75" : "#14331a",
                  }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-6 font-mono text-[7.5px] font-bold text-[#ffe45e]">RAD</span>
            <div className="flex flex-1 gap-[2px]" aria-hidden="true">
              {Array.from({ length: 10 }, (_, idx) => (
                <span
                  key={idx}
                  className="h-2 flex-1 rounded-[1px]"
                  style={{
                    backgroundColor: idx < 3 ? "#ffd83b" : "#14331a",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Survival Terminal Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#1f4d28] pt-2 font-mono text-[9px] font-semibold tracking-[0.1em]">
        <span className="text-[#75d48d]">P31 GREEN · OLIVE</span>
        <span className="rounded-[3px] bg-[#132b17] px-1.5 py-0.5 text-[#42ff75]">#42FF75</span>
      </div>
    </div>
  );
}
