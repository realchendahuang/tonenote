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
        backgroundColor: "#f5f1e6",
        color: "#141924",
        backgroundImage:
          "linear-gradient(to right, rgba(20,25,36,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,25,36,0.1) 1px, transparent 1px)",
        backgroundSize: "16px 16px",
      }}
      className={`${shellClass} ring-2 ring-[#141924] ring-inset`}
    >
      {/* Pure-SVG Mid-Century Cosmonaut Smalt Tile Mosaic & Sputnik Orbital Arc */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Cosmic Cobalt Smalt Tile Corner Cluster (top-right) */}
        <g stroke="#f5f1e6" strokeWidth="1.4">
          <rect x="148" y="20" width="22" height="22" fill="#14428a" />
          <rect x="170" y="20" width="22" height="22" fill="#1b54ad" />
          <rect x="192" y="20" width="22" height="22" fill="#14428a" />
          <rect x="148" y="42" width="22" height="22" fill="#1b54ad" />
          <rect x="170" y="42" width="22" height="22" fill="#d9a426" />
          <rect x="192" y="42" width="22" height="22" fill="#14428a" />
          <rect x="170" y="64" width="22" height="22" fill="#b82218" />
          <rect x="192" y="64" width="22" height="22" fill="#14428a" />
        </g>

        {/* Angular Elliptical Sputnik Orbital Trajectory Sweep */}
        <ellipse
          cx="126"
          cy="144"
          rx="108"
          ry="44"
          transform="rotate(-24 126 144)"
          stroke="#14428a"
          strokeWidth="3"
        />
        <ellipse
          cx="126"
          cy="144"
          rx="96"
          ry="34"
          transform="rotate(-24 126 144)"
          stroke="#d9a426"
          strokeWidth="2"
          strokeDasharray="6 4"
        />

        {/* Sputnik Brass Sphere & Swept Vermilion Plume (bottom-right) */}
        <path d="M128 196 L216 142 L206 164 L144 206 Z" fill="#b82218" />
        <circle cx="206" cy="146" r="11" fill="#d9a426" stroke="#141924" strokeWidth="2.2" />
        <line x1="198" y1="152" x2="174" y2="176" stroke="#141924" strokeWidth="2" />
        <line x1="204" y1="156" x2="188" y2="188" stroke="#141924" strokeWidth="2" />
        <polygon points="181,47 183,51 187,53 183,55 181,59 179,55 175,53 179,51" fill="#141924" />
      </svg>

      {/* Top Pavilion Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#141924] bg-[#fdfbf5] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.1em]">
        <span className="text-[#141924]">{catalogNo}</span>
        <span className="bg-[#14428a] px-1.5 py-0.5 text-[8.5px] font-bold text-[#fdfbf5]">
          SMALT · 1961
        </span>
      </div>

      {/* Central Architectural Stone Slab Title Plaque */}
      <div className="relative z-10 my-auto max-w-[84%] rounded-[2px] border-2 border-[#141924] bg-[#fdfbf5] p-3 shadow-[5px_5px_0_#14428a]">
        <div className="flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.1em] uppercase">
          <span className="text-[#14428a]">ZOP-61 · ORBITAL</span>
          <span className="text-[#a61e14]">INC 64.9°</span>
        </div>
        <div
          style={{ fontFamily: '"Chakra Petch", "IBM Plex Sans", sans-serif' }}
          className="mt-1 text-[20px] leading-[1.04] font-bold tracking-[0.01em] text-[#141924] uppercase sm:text-[22px]"
        >
          Soviet Space
          <br />
          <span className="text-[#14428a]">Mosaic</span>
        </div>
        {/* Glazed Smalt Tile Swatch Frieze */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t-2 border-[#141924] pt-2">
          <div className="flex h-2.5 flex-1 overflow-hidden border border-[#141924]">
            <span className="flex-1 bg-[#14428a]" />
            <span className="flex-1 bg-[#b82218]" />
            <span className="flex-1 bg-[#d9a426]" />
            <span className="flex-1 bg-[#126152]" />
          </div>
          <span className="font-mono text-[8px] font-bold text-[#7a4f00]">TESSERAE</span>
        </div>
      </div>

      {/* Bottom Architectural Footer Strip */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#141924] bg-[#fdfbf5] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.08em]">
        <span className="bg-[#b82218] px-1.5 py-0.5 text-[#fdfbf5]">COSMONAUT</span>
        <span className="bg-[#d9a426] px-1.5 py-0.5 text-[#141924]">#14428A</span>
      </div>
    </div>
  );
}
