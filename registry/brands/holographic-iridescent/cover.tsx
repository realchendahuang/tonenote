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
          "radial-gradient(ellipse 84% 58% at 18% 14%, rgba(71, 220, 255, 0.14) 0%, transparent 62%), radial-gradient(ellipse 76% 56% at 84% 84%, rgba(183, 143, 255, 0.16) 0%, transparent 64%), radial-gradient(ellipse 56% 42% at 78% 24%, rgba(255, 126, 210, 0.12) 0%, transparent 60%)",
      }}
      className={`${shellClass} ring-1 ring-[#283152] ring-inset`}
    >
      {/* Pure-SVG Dispersive Spectral Prism, Optical Rays & Micro-Guilloché Auth Seal */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="hlg-cov-rim"
            x1="0"
            y1="0"
            x2="240"
            y2="240"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#47dcff" />
            <stop offset="38%" stopColor="#b78fff" />
            <stop offset="72%" stopColor="#ff7ed2" />
            <stop offset="100%" stopColor="#42ebb0" />
          </linearGradient>
          <linearGradient
            id="hlg-cov-beam"
            x1="126"
            y1="68"
            x2="236"
            y2="112"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#47dcff" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#b78fff" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#ff7ed2" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Subtle Refractive Diagonal Optical Axis */}
        <line
          x1="8"
          y1="54"
          x2="148"
          y2="74"
          stroke="#f3f6ff"
          strokeWidth="0.9"
          strokeOpacity="0.32"
        />
        {/* Dispersed Spectral Rays */}
        <line
          x1="186"
          y1="74"
          x2="238"
          y2="54"
          stroke="#47dcff"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
        <line
          x1="186"
          y1="78"
          x2="238"
          y2="78"
          stroke="#b78fff"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
        <line
          x1="186"
          y1="82"
          x2="238"
          y2="104"
          stroke="#ff7ed2"
          strokeWidth="1.2"
          strokeOpacity="0.75"
        />
        <line
          x1="186"
          y1="86"
          x2="238"
          y2="124"
          stroke="#42ebb0"
          strokeWidth="1.1"
          strokeOpacity="0.65"
        />

        {/* Upper-Right Optical Authentication Seal + Prism */}
        <circle
          cx="176"
          cy="78"
          r="38"
          stroke="url(#hlg-cov-rim)"
          strokeWidth="1.3"
          strokeOpacity="0.72"
          strokeDasharray="4 3"
        />
        <circle cx="176" cy="78" r="29" stroke="#47dcff" strokeWidth="0.8" strokeOpacity="0.4" />
        <polygon
          points="176,53 198,92 154,92"
          fill="url(#hlg-cov-beam)"
          fillOpacity="0.18"
          stroke="url(#hlg-cov-rim)"
          strokeWidth="1.5"
        />
        <circle cx="176" cy="78" r="2.6" fill="#47dcff" />

        {/* Fine Bottom Diffraction Grating Waves */}
        <path
          d="M-8 194 Q58 176, 120 194 T248 194"
          stroke="url(#hlg-cov-rim)"
          strokeWidth="0.95"
          strokeOpacity="0.34"
        />
        <path
          d="M-8 206 Q58 188, 120 206 T248 206"
          stroke="url(#hlg-cov-rim)"
          strokeWidth="0.85"
          strokeOpacity="0.24"
        />
      </svg>

      {/* Top Optical Seal Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] font-semibold tracking-[0.12em]">
        <span className="text-[#a4b3db]">{catalogNo}</span>
        <span className="rounded-full border border-[#47dcff]/50 bg-[#121626]/90 px-2 py-0.5 text-[8px] text-[#5ce6ff]">
          SPC-200 · 485 NM
        </span>
      </div>

      {/* Centerpiece: Prismatic Refractive Border Card with Crisp Opaque Ink Plane */}
      <div
        style={{
          border: "1.5px solid transparent",
          background:
            "linear-gradient(#121626, #121626) padding-box, linear-gradient(130deg, #47dcff 0%, #b78fff 38%, #ff7ed2 72%, #42ebb0 100%) border-box",
          boxShadow: "0 0 26px -8px rgba(71, 220, 255, 0.34)",
        }}
        className="relative z-10 my-auto max-w-[78%] rounded-[14px] p-3.5"
      >
        <div className="flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#5ce6ff] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#47dcff]" />
          SPECTRA-200 · THIN-FILM
        </div>
        <div
          style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          className="mt-1.5 text-[20px] leading-[1.04] font-bold tracking-[-0.02em] text-[#f3f6ff] sm:text-[22px]"
        >
          Holographic
          <br />
          <span className="text-[#c8a8ff]">Iridescent</span>
        </div>
        {/* Thin-Film Spectral Dispersion Strip */}
        <div
          style={{
            background:
              "linear-gradient(90deg, #47dcff 0%, #b78fff 36%, #ff7ed2 70%, #42ebb0 100%)",
          }}
          className="mt-2.5 h-1.5 w-full rounded-full opacity-90"
          aria-hidden="true"
        />
        <div className="mt-2 flex items-center justify-between font-mono text-[8px] font-semibold text-[#a4b3db]">
          <span>n = 1.54 · 45°</span>
          <span className="text-[#5ef2be]">ISOLATE AA</span>
        </div>
      </div>

      {/* Bottom Prismatic Optical Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#283152] pt-2 font-mono text-[9px] font-semibold tracking-[0.1em]">
        <span className="text-[#a4b3db]">OBSIDIAN · PEARL</span>
        <span className="rounded bg-[#1a2036] px-1.5 py-0.5 text-[#5ce6ff]">#47DCFF</span>
      </div>
    </div>
  );
}
