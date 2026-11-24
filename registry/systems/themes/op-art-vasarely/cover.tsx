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
        backgroundColor: "#ffffff",
        color: "#0c0d10",
        backgroundImage:
          "linear-gradient(45deg, rgba(12,13,16,0.08) 25%, transparent 25%), linear-gradient(-45deg, rgba(12,13,16,0.08) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(12,13,16,0.08) 75%), linear-gradient(-45deg, transparent 75%, rgba(12,13,16,0.08) 75%)",
        backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0",
        backgroundSize: "16px 16px",
      }}
      className={`${shellClass} ring-2 ring-[#0c0d10] ring-inset`}
    >
      {/* Pure-SVG 1960s Op Art Stepped-Checker Wave & Vasarely Focal Squares */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Top-right Bridget Riley optical sine-wave moire grating */}
        <g stroke="#0c0d10" strokeWidth="2.4">
          <path d="M132 18 Q154 34 138 56 T146 96" />
          <path d="M144 18 Q166 34 150 56 T158 96" />
          <path d="M156 18 Q178 34 162 56 T170 96" />
          <path d="M168 18 Q190 34 174 56 T182 96" />
          <path d="M180 18 Q202 34 186 56 T194 96" />
          <path d="M192 18 Q214 34 198 56 T206 96" />
          <path d="M204 18 Q226 34 210 56 T218 96" />
        </g>

        {/* Bottom stepped-checker Vasarely parity band */}
        <g>
          <rect x="14" y="176" width="22" height="16" fill="#0c0d10" />
          <rect
            x="36"
            y="176"
            width="16"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="52" y="176" width="12" height="16" fill="#0c0d10" />
          <rect
            x="64"
            y="176"
            width="10"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="74" y="176" width="12" height="16" fill="#0c0d10" />
          <rect
            x="86"
            y="176"
            width="16"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="102" y="176" width="22" height="16" fill="#0c0d10" />
          <rect x="124" y="176" width="16" height="16" fill="#1240a8" />
          <rect x="140" y="176" width="16" height="16" fill="#0c0d10" />
          <rect x="156" y="176" width="16" height="16" fill="#c21c18" />
          <rect x="172" y="176" width="22" height="16" fill="#0c0d10" />
          <rect
            x="194"
            y="176"
            width="32"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />

          <rect
            x="14"
            y="192"
            width="22"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="36" y="192" width="16" height="16" fill="#0c0d10" />
          <rect
            x="52"
            y="192"
            width="12"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="64" y="192" width="10" height="16" fill="#0c0d10" />
          <rect
            x="74"
            y="192"
            width="12"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="86" y="192" width="16" height="16" fill="#0c0d10" />
          <rect
            x="102"
            y="192"
            width="22"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="124" y="192" width="16" height="16" fill="#0c0d10" />
          <rect x="140" y="192" width="16" height="16" fill="#f2c21a" />
          <rect x="156" y="192" width="16" height="16" fill="#0c0d10" />
          <rect
            x="172"
            y="192"
            width="22"
            height="16"
            fill="#ffffff"
            stroke="#0c0d10"
            strokeWidth="1.5"
          />
          <rect x="194" y="192" width="32" height="16" fill="#0c0d10" />
        </g>

        {/* Vasarely Nested Cobalt & Vermilion Optical Focal Squares */}
        <rect
          x="176"
          y="112"
          width="48"
          height="48"
          fill="#0c0d10"
          stroke="#0c0d10"
          strokeWidth="2"
        />
        <rect x="184" y="120" width="32" height="32" fill="#1240a8" />
        <rect x="192" y="128" width="16" height="16" fill="#c21c18" />
        <rect x="197" y="133" width="6" height="6" fill="#ffffff" />
      </svg>

      {/* Top Optical Telemetry Header */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#0c0d10] bg-[#ffffff] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.1em]">
        <span className="text-[#0c0d10]">{catalogNo}</span>
        <span className="bg-[#0c0d10] px-1.5 py-0.5 text-[8.5px] font-bold text-[#ffffff]">
          MOIRE · 18 HZ
        </span>
      </div>

      {/* Central Sharp Optical Title Plaque with Vasarely Cobalt Offset Shadow */}
      <div className="relative z-10 my-auto max-w-[82%] border-2 border-[#0c0d10] bg-[#ffffff] p-3 shadow-[5px_5px_0_#1240a8]">
        <div className="flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.12em] uppercase">
          <span className="text-[#0f3794]">ACL-65 · PARIS</span>
          <span className="text-[#ad1713]">VEGA PARITY</span>
        </div>
        <div
          style={{ fontFamily: '"Syne", "Plus Jakarta Sans", sans-serif' }}
          className="mt-1 text-[21px] leading-[1.02] font-extrabold tracking-[-0.02em] text-[#0c0d10] uppercase sm:text-[23px]"
        >
          Op Art
          <br />
          <span className="text-[#1240a8]">Vasarely</span>
        </div>
        {/* Optical Focal Square Strip */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t-2 border-[#0c0d10] pt-2">
          <div className="flex h-2.5 flex-1 overflow-hidden border border-[#0c0d10]">
            <span className="flex-1 bg-[#0c0d10]" />
            <span className="flex-1 bg-[#ffffff]" />
            <span className="flex-1 bg-[#1240a8]" />
            <span className="flex-1 bg-[#c21c18]" />
            <span className="flex-1 bg-[#f2c21a]" />
          </div>
          <span className="font-mono text-[8px] font-bold text-[#0c0d10]">PHASE 45°</span>
        </div>
      </div>

      {/* Bottom Optical Index Strip */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#0c0d10] bg-[#ffffff] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.08em]">
        <span className="bg-[#1240a8] px-1.5 py-0.5 text-[#ffffff]">KINETIC</span>
        <span className="bg-[#f2c21a] px-1.5 py-0.5 text-[#0c0d10]">#1240A8</span>
      </div>
    </div>
  );
}
