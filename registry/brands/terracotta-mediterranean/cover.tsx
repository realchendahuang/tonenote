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
        backgroundColor: "#f6efe6",
        color: "#261d16",
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 18% 12%, rgba(255,247,232,0.82) 0%, transparent 62%), radial-gradient(ellipse 70% 55% at 88% 86%, rgba(179,64,34,0.12) 0%, transparent 64%)",
      }}
      className={`${shellClass} ring-1 ring-[#9b8772]/80 ring-inset`}
    >
      {/* Pure-SVG Architectural Mediterranean Archway, Aegean Sea Horizon, Kiln Amphora & Olive Branch */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Warm sun-baked travertine side plaster wall */}
        <rect x="0" y="0" width="240" height="240" fill="#efe5d8" opacity="0.52" />

        {/* Architectural Arched Courtyard Alcove (right side) */}
        <path
          d="M126 240 L126 86 C126 52, 152 28, 182 28 C212 28, 234 52, 234 86 L234 240 Z"
          fill="#e5d8c7"
        />
        {/* Inner vaulted arch opening revealing Aegean cobalt sky & sea */}
        <path
          d="M138 206 L138 90 C138 62, 158 42, 182 42 C206 42, 224 62, 224 90 L224 206 Z"
          fill="#fbf7f1"
        />
        {/* Sun disk inside arch */}
        <circle cx="196" cy="78" r="14" fill="#e0b05e" opacity="0.52" />
        {/* Aegean Cobalt Sea Band */}
        <path d="M138 142 L224 142 L224 206 L138 206 Z" fill="#1d549b" opacity="0.88" />
        <path
          d="M148 158 Q166 154 182 158 T216 158"
          stroke="#fbf7f1"
          strokeWidth="1.2"
          opacity="0.55"
        />
        <path
          d="M144 172 Q164 168 184 172 T218 172"
          stroke="#fbf7f1"
          strokeWidth="1"
          opacity="0.4"
        />

        {/* Hand-thrown Kiln Terracotta Amphora Vessel resting on sill */}
        <path
          d="M174 146 L190 146 L187 156 C198 164, 200 184, 191 198 L173 198 C164 184, 166 164, 177 156 Z"
          fill="#b34022"
        />
        {/* Amphora handles */}
        <path
          d="M175 152 C164 152, 163 166, 171 170"
          stroke="#943219"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M189 152 C200 152, 201 166, 193 170"
          stroke="#943219"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Terracotta rim highlight */}
        <ellipse cx="182" cy="146" rx="9" ry="2.5" fill="#d96b4b" />

        {/* Sun-Cured Olive Branch Silhouette (top-left) */}
        <path d="M10 66 Q44 52 78 58" stroke="#3f5c36" strokeWidth="1.6" strokeLinecap="round" />
        <ellipse
          cx="32"
          cy="54"
          rx="9"
          ry="3.5"
          transform="rotate(-24 32 54)"
          fill="#3f5c36"
          opacity="0.86"
        />
        <ellipse
          cx="52"
          cy="49"
          rx="9"
          ry="3.5"
          transform="rotate(-14 52 49)"
          fill="#3f5c36"
          opacity="0.78"
        />
        <ellipse
          cx="44"
          cy="64"
          rx="8.5"
          ry="3.2"
          transform="rotate(20 44 64)"
          fill="#3f5c36"
          opacity="0.82"
        />
        <ellipse
          cx="66"
          cy="63"
          rx="8.5"
          ry="3.2"
          transform="rotate(14 66 63)"
          fill="#3f5c36"
          opacity="0.74"
        />
      </svg>

      {/* Top Artisan Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#d7c8b6] pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#261d16]">{catalogNo}</span>
        <span className="rounded-full bg-[#3f5c36] px-2 py-0.5 text-[8.5px] text-[#fbf7f1]">
          LIMEWASH
        </span>
      </div>

      {/* Central Tactile Travertine & Terracotta Plaque */}
      <div className="relative z-10 my-auto max-w-[76%] rounded-[12px] border border-[#d7c8b6] bg-[#fbf7f1]/95 p-3.5 shadow-[0_14px_26px_-18px_rgba(38,29,22,0.34)]">
        <div className="font-mono text-[8px] font-semibold tracking-[0.15em] text-[#37522f] uppercase">
          CALCE · ARGILLA · 1,020°C
        </div>
        <div
          style={{ fontFamily: '"Fraunces", Georgia, serif' }}
          className="mt-1 text-[23px] leading-[1.02] font-semibold tracking-[-0.015em] text-[#261d16] sm:text-[25px]"
        >
          Terracotta
          <br />
          <span className="italic text-[#912e14]">Mediterranean</span>
        </div>
        {/* Triad Glaze Swatch Dots */}
        <div className="mt-2.5 flex items-center justify-between border-t border-[#d7c8b6] pt-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#b34022]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1d549b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3f5c36]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#efe5d8] ring-1 ring-[#9b8772]" />
          </div>
          <span className="font-mono text-[8px] font-semibold text-[#5c4d40]">CS-08</span>
        </div>
      </div>

      {/* Bottom Courtyard Swatch Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#d7c8b6] pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="rounded bg-[#efe5d8] px-1.5 py-0.5 text-[#912e14]">AEGEAN CLAY</span>
        <span className="rounded bg-[#1c1814] px-1.5 py-0.5 text-[#f07c5b]">#B34022</span>
      </div>
    </div>
  );
}
