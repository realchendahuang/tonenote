const BEZEL_TICKS = Array.from({ length: 36 }, (_, idx) => {
  const angle = (idx * 10 * Math.PI) / 180;
  const isCardinal = idx % 9 === 0;
  const isMajor = idx % 3 === 0;
  const rOuter = 66;
  const rInner = isCardinal ? 54 : isMajor ? 58 : 61.5;
  return {
    idx,
    isCardinal,
    isMajor,
    x1: Number((172 + Math.cos(angle) * rInner).toFixed(2)),
    y1: Number((112 + Math.sin(angle) * rInner).toFixed(2)),
    x2: Number((172 + Math.cos(angle) * rOuter).toFixed(2)),
    y2: Number((112 + Math.sin(angle) * rOuter).toFixed(2)),
  };
});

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
        backgroundColor: "#0f1317",
        color: "#f2f5f8",
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.024) 0px, rgba(255, 255, 255, 0.024) 1px, rgba(0, 0, 0, 0.05) 1px, rgba(0, 0, 0, 0.05) 2.5px), radial-gradient(ellipse 76% 52% at 18% 12%, rgba(124, 188, 255, 0.14) 0%, transparent 60%), radial-gradient(ellipse 68% 54% at 84% 82%, rgba(78, 242, 200, 0.13) 0%, transparent 62%)",
      }}
      className={`${shellClass} ring-1 ring-[#2c3640] ring-inset`}
    >
      {/* Pure-SVG Brushed Titanium Watch Bezel, Sapphire AR Glint & Recessed Super-LumiNova Subdial */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Outer machined Grade-5 titanium case bezel ring */}
        <circle cx="172" cy="112" r="82" fill="#181e24" stroke="#475666" strokeWidth="1.4" />
        <circle cx="172" cy="112" r="74" fill="#222a32" stroke="#2c3640" strokeWidth="1" />
        <circle
          cx="172"
          cy="112"
          r="70"
          fill="#090c0f"
          stroke="rgba(236, 242, 248, 0.24)"
          strokeWidth="1"
        />

        {/* Engine-turned concentric guilloche snailing grooves */}
        <circle cx="172" cy="112" r="50" stroke="#222a32" strokeWidth="0.9" />
        <circle
          cx="172"
          cy="112"
          r="38"
          stroke="#2c3640"
          strokeWidth="0.85"
          strokeDasharray="2 3"
        />
        <circle cx="172" cy="112" r="24" stroke="#222a32" strokeWidth="0.9" />

        {/* Radial chapter-ring bezel ticks & Super-LumiNova cardinal markers */}
        {BEZEL_TICKS.map((tick) => (
          <line
            key={tick.idx}
            x1={tick.x1}
            y1={tick.y1}
            x2={tick.x2}
            y2={tick.y2}
            stroke={tick.isCardinal ? "#4ef2c8" : tick.isMajor ? "#ccd4dc" : "#475666"}
            strokeWidth={tick.isCardinal ? "2.4" : tick.isMajor ? "1.25" : "0.8"}
            strokeLinecap="round"
          />
        ))}

        {/* Anti-reflective sapphire crystal diagonal sheen arc */}
        <path
          d="M118 72 A66 66 0 0 1 214 66"
          stroke="#7cbcff"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M126 80 A56 56 0 0 1 204 74"
          stroke="#f2f5f8"
          strokeWidth="0.9"
          strokeOpacity="0.22"
          strokeLinecap="round"
        />

        {/* Machined knurled crown silhouette on 3-o'clock case flank */}
        <rect
          x="232"
          y="96"
          width="8"
          height="32"
          rx="2"
          fill="#222a32"
          stroke="#475666"
          strokeWidth="1"
        />
        <line x1="232" y1="103" x2="240" y2="103" stroke="#0f1317" strokeWidth="1.2" />
        <line x1="232" y1="110" x2="240" y2="110" stroke="#0f1317" strokeWidth="1.2" />
        <line x1="232" y1="117" x2="240" y2="117" stroke="#0f1317" strokeWidth="1.2" />
        <line x1="232" y1="124" x2="240" y2="124" stroke="#0f1317" strokeWidth="1.2" />

        {/* Chronograph baton hour & luminous teal sweep hand */}
        <line
          x1="172"
          y1="112"
          x2="148"
          y2="88"
          stroke="#ccd4dc"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <line
          x1="172"
          y1="124"
          x2="172"
          y2="56"
          stroke="#4ef2c8"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="172" cy="112" r="4.5" fill="#181e24" stroke="#4ef2c8" strokeWidth="1.6" />
        <circle cx="172" cy="112" r="1.6" fill="#4ef2c8" />

        {/* 12-o'clock Super-LumiNova triangle pip */}
        <polygon points="172,41 168.5,35 175.5,35" fill="#4ef2c8" />
      </svg>

      {/* Top Chronometer Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#aeb9c5]">{catalogNo}</span>
        <span className="rounded-full border border-[#4ef2c8]/55 bg-[#181e24] px-2 py-0.5 text-[8.5px] text-[#4ef2c8]">
          GRADE-5 · COSC
        </span>
      </div>

      {/* Centerpiece: Machined Titanium Dial Plaque */}
      <div
        style={{
          backgroundColor: "#181e24",
          borderColor: "#475666",
          borderTopColor: "rgba(236, 242, 248, 0.28)",
          borderLeftColor: "rgba(236, 242, 248, 0.24)",
          boxShadow:
            "0 20px 36px -18px rgba(0, 0, 0, 0.84), inset 1px 1px 0 rgba(236, 242, 248, 0.16)",
        }}
        className="relative z-10 my-auto max-w-[76%] rounded-[14px] border p-3.5"
      >
        <div className="flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#4ef2c8] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ef2c8]" />
          CALIBRE-V · TI-6AL-4V
        </div>
        <div
          style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          className="mt-1.5 text-[20px] leading-[1.05] font-bold tracking-[-0.025em] text-[#f2f5f8] sm:text-[22px]"
        >
          Brushed
          <br />
          <span className="text-[#4ef2c8]">Titanium</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-[#2c3640] pt-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4ef2c8]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7cbcff]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f0be67]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#222a32] ring-1 ring-[#475666]" />
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#aeb9c5]">28,800 VPH</span>
        </div>
      </div>

      {/* Bottom Horology Specification Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#2c3640] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#aeb9c5]">SAPPHIRE · LUME X1</span>
        <span className="rounded bg-[#181e24] px-1.5 py-0.5 text-[#4ef2c8]">#4EF2C8</span>
      </div>
    </div>
  );
}
