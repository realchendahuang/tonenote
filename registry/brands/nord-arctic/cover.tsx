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
        backgroundColor: "#2e3440",
        color: "#eceff4",
        backgroundImage:
          "radial-gradient(ellipse 90% 45% at 50% 0%, rgba(136,192,208,0.22) 0%, transparent 62%), radial-gradient(ellipse 70% 35% at 85% 24%, rgba(163,190,140,0.16) 0%, transparent 58%)",
      }}
      className={`${shellClass} ring-1 ring-[#4c566a]/75 ring-inset`}
    >
      {/* Top Arctic Coordinates Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#bec9dc]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#88c0d0]">78°55&apos;N · NORD</span>
      </div>

      {/* Centerpiece: Polar Night Horizon & Frost Telemetry Card */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#242933",
            borderColor: "#434c5e",
            borderRadius: "6px",
            boxShadow: "0 14px 28px -18px rgba(15,19,26,0.9)",
          }}
          className="mx-auto max-w-[234px] overflow-hidden border"
        >
          {/* Glacial Horizon SVG Illustration */}
          <div
            style={{ backgroundColor: "#2e3440", borderColor: "#434c5e" }}
            className="relative h-[86px] w-full overflow-hidden border-b"
          >
            <svg viewBox="0 0 240 88" fill="none" className="h-full w-full" aria-hidden="true">
              {/* Aurora ribbons */}
              <path
                d="M-8 34C38 14 78 44 128 22C168 4 206 24 248 12"
                stroke="#a3be8c"
                strokeWidth="2"
                strokeOpacity="0.85"
              />
              <path
                d="M-8 44C44 26 92 52 142 30C182 14 212 32 248 22"
                stroke="#88c0d0"
                strokeWidth="2.2"
                strokeOpacity="0.95"
              />
              <path
                d="M-8 52C52 38 104 58 158 40C194 28 218 40 248 34"
                stroke="#b48ead"
                strokeWidth="1.4"
                strokeOpacity="0.7"
              />
              {/* Arctic glacial ridge silhouettes */}
              <path d="M0 88L46 58L82 70L132 46L176 66L212 54L240 68V88H0Z" fill="#3b4252" />
              <path d="M0 88L68 68L118 76L164 60L240 78V88H0Z" fill="#434c5e" />
              {/* Crisp snow-ridge highlight */}
              <path d="M132 46L146 53L136 56L132 46Z" fill="#d8dee9" fillOpacity="0.7" />
            </svg>
            <span className="absolute top-2 right-2.5 font-mono text-[9px] tracking-[0.12em] text-[#d8dee9]">
              -14.2°C
            </span>
          </div>

          {/* Four-Family Swatch Matrix */}
          <div className="px-3.5 py-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <div
                style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                className="text-[16px] font-bold tracking-[-0.025em] text-[#eceff4]"
              >
                Nord Arctic
              </div>
              <span className="font-mono text-[9.5px] text-[#88c0d0]">BASE16</span>
            </div>
            <div className="mt-2 grid grid-cols-8 gap-1" aria-hidden="true">
              <span className="h-2.5 rounded-[2px] bg-[#3b4252]" />
              <span className="h-2.5 rounded-[2px] bg-[#eceff4]" />
              <span className="h-2.5 rounded-[2px] bg-[#88c0d0]" />
              <span className="h-2.5 rounded-[2px] bg-[#5e81ac]" />
              <span className="h-2.5 rounded-[2px] bg-[#a3be8c]" />
              <span className="h-2.5 rounded-[2px] bg-[#ebcb8b]" />
              <span className="h-2.5 rounded-[2px] bg-[#d08770]" />
              <span className="h-2.5 rounded-[2px] bg-[#bf616a]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Polar Night Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#434c5e] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#bec9dc]">
        <span>POLAR · FROST</span>
        <span className="font-semibold text-[#88c0d0]">#88C0D0</span>
      </div>
    </div>
  );
}
