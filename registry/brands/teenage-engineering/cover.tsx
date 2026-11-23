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
        backgroundColor: "#eaeae6",
        color: "#141416",
      }}
      className={`${shellClass} ring-1 ring-[#babab2] ring-inset`}
    >
      {/* Top Silk-Screen Catalog & Field Hardware Tag */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#54545b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#babab2] bg-[#f6f6f3] px-2 py-0.5 text-[8.5px] font-semibold tracking-[0.1em] text-[#141416]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff5719]" />
          <span>FIELD · 4-ENC</span>
        </span>
      </div>

      {/* Center Flush OLED Oscilloscope + Quad Color-Coded Encoders + Step Strip */}
      <div className="my-auto space-y-2.5 py-1">
        {/* Flush Pitch-Black OLED Synth Display */}
        <div className="overflow-hidden rounded-[4px] border border-[#141416] bg-[#09090b] p-2.5 text-[#f4f4f1]">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[7.5px] tracking-[0.12em]">
            <span className="font-semibold text-[#ff6b35]">SYNTH · 01 / PULSE</span>
            <span className="text-[#a1a1aa]">124.0 BPM</span>
          </div>
          <svg viewBox="0 0 220 44" fill="none" className="h-10 w-full" aria-hidden="true">
            <line x1="0" y1="22" x2="220" y2="22" stroke="#1e1e24" strokeWidth="1" />
            <line x1="55" y1="0" x2="55" y2="44" stroke="#1e1e24" strokeWidth="1" />
            <line x1="110" y1="0" x2="110" y2="44" stroke="#1e1e24" strokeWidth="1" />
            <line x1="165" y1="0" x2="165" y2="44" stroke="#1e1e24" strokeWidth="1" />
            <path
              d="M4 22 L20 22 L28 8 L44 36 L58 14 L74 30 L88 6 L104 38 L120 12 L138 32 L154 9 L170 35 L186 16 L200 22 L216 22"
              stroke="#5ca8ff"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M4 28 C38 28, 48 11, 88 11 C128 11, 146 33, 216 33"
              stroke="#ff6b35"
              strokeWidth="1.35"
              strokeDasharray="3 2"
            />
            <circle cx="88" cy="11" r="2.6" fill="#f5c242" />
            <circle cx="154" cy="24" r="2.6" fill="#3ee0a4" />
          </svg>
        </div>

        {/* Four Iconic Color-Coded Rotary Encoder Dials */}
        <div className="grid grid-cols-4 gap-2 rounded-[4px] border border-[#d0d0c9] bg-[#f6f6f3] px-2.5 py-2">
          {[
            { ring: "#ff5719", label: "CUT", angle: "-35deg" },
            { ring: "#1456b8", label: "RES", angle: "22deg" },
            { ring: "#8a5a00", label: "DRV", angle: "55deg" },
            { ring: "#0f6e4a", label: "LFO", angle: "-12deg" },
          ].map((enc) => (
            <div key={enc.label} className="flex flex-col items-center gap-1">
              <div
                style={{ borderColor: enc.ring, backgroundColor: "#ffffff" }}
                className="relative flex h-8 w-8 items-center justify-center rounded-full border-[2.5px]"
              >
                <span
                  style={{
                    backgroundColor: enc.ring,
                    transform: `rotate(${enc.angle}) translateY(-6px)`,
                  }}
                  className="h-2.5 w-0.5 rounded-full"
                />
              </div>
              <span className="font-mono text-[7.5px] font-semibold tracking-[0.12em] text-[#3d3d42]">
                {enc.label}
              </span>
            </div>
          ))}
        </div>

        {/* 8-Step Tactile Sequencer Pad Row */}
        <div className="grid grid-cols-8 gap-1">
          {[true, false, false, true, false, true, false, true].map((active, i) => (
            <div
              key={i}
              style={{
                backgroundColor: active ? "#cc3d00" : "#f6f6f3",
                borderColor: active ? "#a83200" : "#babab2",
                color: active ? "#ffffff" : "#54545b",
              }}
              className="flex h-5 items-center justify-center rounded-[2px] border font-mono text-[7.5px] font-bold"
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Silk-Screen Colophon */}
      <div className="flex items-center justify-between border-t border-[#babab2] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#54545b]">
        <span>STOCKHOLM · SYNTH</span>
        <span className="font-bold text-[#a83000]">#CC3D00</span>
      </div>
    </div>
  );
}
