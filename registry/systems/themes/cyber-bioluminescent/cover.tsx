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
        backgroundColor: "#040c17",
        color: "#eaf9ff",
        backgroundImage:
          "radial-gradient(ellipse 84% 58% at 22% 16%, rgba(44, 246, 223, 0.16) 0%, transparent 62%), radial-gradient(ellipse 74% 58% at 84% 84%, rgba(177, 133, 255, 0.18) 0%, transparent 64%)",
      }}
      className={`${shellClass} ring-1 ring-[#1b3857] ring-inset`}
    >
      {/* Pure-SVG Bathypelagic Contour Membranes, Concentric Sonar Rings & Glowing Jellyfish Silhouette */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Undulating deep-ocean topographic contour membranes */}
        <path
          d="M-12 52 C42 36, 86 76, 138 56 C178 40, 212 66, 252 48"
          stroke="#2cf6df"
          strokeWidth="0.9"
          strokeOpacity="0.24"
        />
        <path
          d="M-10 78 C38 62, 92 98, 146 78 C184 64, 214 88, 252 74"
          stroke="#b185ff"
          strokeWidth="0.9"
          strokeOpacity="0.22"
        />
        <path
          d="M-12 184 C44 166, 94 202, 152 182 C192 168, 218 190, 252 178"
          stroke="#2cf6df"
          strokeWidth="0.9"
          strokeOpacity="0.22"
        />
        <path
          d="M-12 204 C48 188, 102 222, 158 202 C196 190, 220 208, 252 198"
          stroke="#b185ff"
          strokeWidth="0.85"
          strokeOpacity="0.2"
        />

        {/* Concentric Sonar Telemetry Graticule (upper right) */}
        <circle cx="176" cy="84" r="52" stroke="#2cf6df" strokeWidth="0.8" strokeOpacity="0.16" />
        <circle
          cx="176"
          cy="84"
          r="36"
          stroke="#2cf6df"
          strokeWidth="0.85"
          strokeOpacity="0.26"
          strokeDasharray="3 3"
        />
        <circle cx="176" cy="84" r="20" stroke="#b185ff" strokeWidth="0.9" strokeOpacity="0.34" />
        <line
          x1="176"
          y1="28"
          x2="176"
          y2="140"
          stroke="#2cf6df"
          strokeWidth="0.6"
          strokeOpacity="0.18"
        />
        <line
          x1="120"
          y1="84"
          x2="232"
          y2="84"
          stroke="#2cf6df"
          strokeWidth="0.6"
          strokeOpacity="0.18"
        />

        {/* Organic Translucent Jellyfish Bell & Bioluminescent Filaments */}
        <path
          d="M148 86 C148 63, 162 50, 176 50 C190 50, 204 63, 204 86 C194 82, 185 88, 176 84 C167 88, 158 82, 148 86 Z"
          fill="#2cf6df"
          fillOpacity="0.14"
          stroke="#2cf6df"
          strokeWidth="1.25"
        />
        <path
          d="M158 78 C163 66, 169 60, 176 60 C183 60, 189 66, 194 78"
          stroke="#c5a3ff"
          strokeWidth="1"
          strokeOpacity="0.85"
        />
        <path
          d="M164 85 C160 102, 168 116, 161 134"
          stroke="#2cf6df"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        <path
          d="M176 84 C178 104, 171 120, 177 142"
          stroke="#b185ff"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeOpacity="0.82"
        />
        <path
          d="M188 85 C192 100, 185 114, 192 130"
          stroke="#2cf6df"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.64"
        />

        {/* Drifting Photophore Spores */}
        <circle cx="176" cy="70" r="2.6" fill="#2cf6df" />
        <circle cx="156" cy="112" r="1.8" fill="#b185ff" />
        <circle cx="198" cy="108" r="1.6" fill="#4df5a9" />
        <circle cx="52" cy="156" r="1.8" fill="#2cf6df" opacity="0.75" />
      </svg>

      {/* Top Bathypelagic Depth Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#94bfd6]">{catalogNo}</span>
        <span className="rounded-full border border-[#2cf6df]/50 bg-[#091728]/90 px-2 py-0.5 text-[8.5px] text-[#2cf6df]">
          3,840 M · 472 NM
        </span>
      </div>

      {/* Centerpiece: Luminous Trench Membrane Telemetry Card */}
      <div
        style={{
          backgroundColor: "#091728",
          borderColor: "#2d5c86",
          boxShadow: "0 0 24px -8px rgba(44, 246, 223, 0.36)",
        }}
        className="relative z-10 my-auto max-w-[78%] rounded-[14px] border p-3.5"
      >
        <div className="flex items-center gap-1.5 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#2cf6df] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2cf6df]" />
          PELAGOS-IV · BATHYPELAGIC
        </div>
        <div
          style={{ fontFamily: '"Syne", sans-serif' }}
          className="mt-1.5 text-[20px] leading-[1.04] font-bold tracking-[-0.02em] text-[#eaf9ff] sm:text-[22px]"
        >
          Cyber
          <br />
          <span className="text-[#c5a3ff]">Bioluminescent</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between border-t border-[#1b3857] pt-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2cf6df]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#b185ff]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#4df5a9]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10243d] ring-1 ring-[#2d5c86]" />
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#94bfd6]">38.9 MPA</span>
        </div>
      </div>

      {/* Bottom Oceanic Spectrum Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#1b3857] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#94bfd6]">SONAR · PHOTOPHORE</span>
        <span className="rounded bg-[#10243d] px-1.5 py-0.5 text-[#2cf6df]">#2CF6DF</span>
      </div>
    </div>
  );
}
