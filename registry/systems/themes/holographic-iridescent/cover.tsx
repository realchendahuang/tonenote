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
        backgroundColor: "#0b0d16",
        color: "#f3f6ff",
        backgroundImage:
          "radial-gradient(ellipse 84% 58% at 16% 14%, rgba(71, 220, 255, 0.14) 0%, transparent 62%), radial-gradient(ellipse 74% 56% at 86% 82%, rgba(183, 143, 255, 0.16) 0%, transparent 64%), radial-gradient(ellipse 56% 44% at 80% 28%, rgba(255, 126, 210, 0.12) 0%, transparent 60%)",
      }}
      className={`${shellClass} ring-1 ring-[#283152] ring-inset`}
    >
      {/* Pure-SVG Holographic Collector Vinyl Disc, Iridescent Grooves & Spatial Spectrum Rings */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="hlg-cov-foil"
            x1="0"
            y1="0"
            x2="240"
            y2="240"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#47dcff" />
            <stop offset="36%" stopColor="#b78fff" />
            <stop offset="72%" stopColor="#ff7ed2" />
            <stop offset="100%" stopColor="#42ebb0" />
          </linearGradient>
          <linearGradient
            id="hlg-cov-sheen-a"
            x1="138"
            y1="62"
            x2="232"
            y2="178"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#47dcff" stopOpacity="0.45" />
            <stop offset="48%" stopColor="#b78fff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ff7ed2" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient
            id="hlg-cov-sheen-b"
            x1="230"
            y1="64"
            x2="132"
            y2="174"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#42ebb0" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#47dcff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ff7ed2" stopOpacity="0.34" />
          </linearGradient>
          <radialGradient id="hlg-cov-disc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1a2036" />
            <stop offset="68%" stopColor="#0f1324" />
            <stop offset="100%" stopColor="#080a12" />
          </radialGradient>
        </defs>

        {/* Outer Spatial Audio Spectrum Rings */}
        <circle
          cx="180"
          cy="120"
          r="76"
          stroke="url(#hlg-cov-foil)"
          strokeWidth="0.9"
          strokeOpacity="0.3"
          strokeDasharray="3 4"
        />
        <circle
          cx="180"
          cy="120"
          r="68"
          stroke="#47dcff"
          strokeWidth="0.7"
          strokeOpacity="0.22"
          strokeDasharray="12 6"
        />

        {/* Peeking Iridescent 180g Vinyl Record */}
        <circle
          cx="180"
          cy="120"
          r="59"
          fill="url(#hlg-cov-disc)"
          stroke="url(#hlg-cov-foil)"
          strokeWidth="1.4"
        />
        {/* Specular Foil Bow-Tie Reflections Across Grooves */}
        <path d="M180 120 L142 75 A59 59 0 0 1 196 63 Z" fill="url(#hlg-cov-sheen-a)" />
        <path d="M180 120 L218 165 A59 59 0 0 1 164 177 Z" fill="url(#hlg-cov-sheen-a)" />
        <path d="M180 120 L234 98 A59 59 0 0 1 234 142 Z" fill="url(#hlg-cov-sheen-b)" />

        {/* Concentric Micro-Grooves */}
        <circle cx="180" cy="120" r="52" stroke="#47dcff" strokeWidth="0.65" strokeOpacity="0.34" />
        <circle cx="180" cy="120" r="46" stroke="#b78fff" strokeWidth="0.6" strokeOpacity="0.3" />
        <circle cx="180" cy="120" r="40" stroke="#ff7ed2" strokeWidth="0.6" strokeOpacity="0.28" />
        <circle cx="180" cy="120" r="34" stroke="#42ebb0" strokeWidth="0.6" strokeOpacity="0.3" />
        <circle cx="180" cy="120" r="28" stroke="#435282" strokeWidth="0.7" strokeOpacity="0.55" />

        {/* Central Holographic Vinyl Spindle Label */}
        <circle
          cx="180"
          cy="120"
          r="20"
          fill="#121626"
          stroke="url(#hlg-cov-foil)"
          strokeWidth="1.3"
        />
        <polygon
          points="180,108 190,126 170,126"
          fill="#47dcff"
          fillOpacity="0.16"
          stroke="url(#hlg-cov-foil)"
          strokeWidth="1.1"
        />
        <circle cx="180" cy="120" r="3" fill="#0b0d16" stroke="#5ce6ff" strokeWidth="1" />

        {/* Lower Spatial Audio Harmonic Dispersion Waves */}
        <path
          d="M-6 196 Q54 178, 118 196 T246 196"
          stroke="url(#hlg-cov-foil)"
          strokeWidth="1"
          strokeOpacity="0.36"
        />
        <path
          d="M-6 207 Q54 191, 118 207 T246 207"
          stroke="url(#hlg-cov-foil)"
          strokeWidth="0.85"
          strokeOpacity="0.22"
        />
      </svg>

      {/* Top Edition Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.11em]">
        <span className="text-[#a4b3db]">{catalogNo}</span>
        <span className="rounded-full border border-[#47dcff]/50 bg-[#121626]/95 px-2 py-0.5 text-[8px] text-[#5ce6ff]">
          ED. 042/500 · 180G FOIL
        </span>
      </div>

      {/* Centerpiece: Holographic Foil Collector Vinyl Sleeve */}
      <div
        style={{
          border: "1.5px solid transparent",
          background:
            "linear-gradient(#121626, #121626) padding-box, linear-gradient(130deg, #47dcff 0%, #b78fff 38%, #ff7ed2 72%, #42ebb0 100%) border-box",
          boxShadow:
            "0 0 28px -8px rgba(71, 220, 255, 0.36), 10px 14px 28px -14px rgba(3, 4, 10, 0.9)",
        }}
        className="relative z-10 my-auto max-w-[68%] rounded-[14px] p-3.5"
      >
        <div className="flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#5ce6ff] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#47dcff]" />
          PRISMA PRESS · VOL. IV
        </div>
        <div
          style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          className="mt-1.5 text-[19px] leading-[1.04] font-bold tracking-[-0.02em] text-[#f3f6ff] sm:text-[21px]"
        >
          Holographic
          <br />
          <span className="text-[#c8a8ff]">Iridescent</span>
        </div>

        {/* Foil Spectral Strip */}
        <div
          style={{
            background:
              "linear-gradient(90deg, #47dcff 0%, #b78fff 36%, #ff7ed2 70%, #42ebb0 100%)",
          }}
          className="mt-2.5 h-1.5 w-full rounded-full opacity-95"
          aria-hidden="true"
        />

        {/* Mini Spatial Audio Bars + Edition Readout */}
        <div className="mt-2.5 flex items-end justify-between gap-2">
          <div className="flex items-end gap-[2.5px]" aria-hidden="true">
            <span className="h-2 w-1 rounded-full bg-[#47dcff]" />
            <span className="h-3.5 w-1 rounded-full bg-[#5ce6ff]" />
            <span className="h-4.5 w-1 rounded-full bg-[#b78fff]" />
            <span className="h-3 w-1 rounded-full bg-[#ff7ed2]" />
            <span className="h-4 w-1 rounded-full bg-[#42ebb0]" />
            <span className="h-2.5 w-1 rounded-full bg-[#47dcff]" />
          </div>
          <div className="font-mono text-[8px] font-semibold text-[#5ef2be]">45 RPM · SPATIAL</div>
        </div>
      </div>

      {/* Bottom Collector Studio Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#283152] pt-2 font-mono text-[9px] font-semibold tracking-[0.1em]">
        <span className="text-[#a4b3db]">PRISMA PRESS · VINYL</span>
        <span className="rounded bg-[#1a2036] px-1.5 py-0.5 text-[#5ce6ff]">#47DCFF</span>
      </div>
    </div>
  );
}
