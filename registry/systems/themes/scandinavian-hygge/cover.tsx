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
        backgroundColor: "#f5efe6",
        color: "#1f1c18",
        backgroundImage:
          "radial-gradient(ellipse 76% 54% at 84% 18%, rgba(166, 85, 20, 0.14) 0%, transparent 64%), radial-gradient(ellipse 68% 52% at 14% 86%, rgba(59, 93, 71, 0.12) 0%, transparent 62%)",
      }}
      className={`${shellClass} ring-1 ring-[#d4c6b2] ring-inset`}
    >
      {/* Pure-SVG Beeswax Taper Candle Glow, Knit-Stitch Pattern & Stoneware Silhouette */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Dashed Danish Wool-Knit Seam Lines */}
        <line
          x1="0"
          y1="44"
          x2="240"
          y2="44"
          stroke="#d4c6b2"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <line
          x1="0"
          y1="196"
          x2="240"
          y2="196"
          stroke="#d4c6b2"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Soft Candle Halo & Beeswax Taper Silhouettes on Right */}
        <circle cx="188" cy="86" r="36" fill="#f0a85b" fillOpacity="0.22" />
        <path d="M188 64 C193 74, 195 81, 188 89 C181 81, 183 74, 188 64 Z" fill="#a65514" />
        <path d="M188 73 C190.5 78, 191 82, 188 86 C185 82, 185.5 78, 188 73 Z" fill="#f0a85b" />
        <rect
          x="180"
          y="91"
          width="16"
          height="68"
          rx="4"
          fill="#fcf9f3"
          stroke="#a29078"
          strokeWidth="1.2"
        />
        <rect x="172" y="159" width="32" height="7" rx="3.5" fill="#3b5d47" />

        {/* Speckled Sage Stoneware Mug Silhouette */}
        <path
          d="M150 132 H174 V156 C174 162, 169 166, 162 166 C155 166, 150 162, 150 156 Z"
          fill="#dde4dc"
          stroke="#3b5d47"
          strokeWidth="1.3"
        />
        <path
          d="M174 139 C181 139, 181 155, 174 155"
          stroke="#3b5d47"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>

      {/* Top Nordic Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#595044]">{catalogNo}</span>
        <span className="rounded-full border border-[#a65514]/45 bg-[#fcf9f3] px-2 py-0.5 text-[8.5px] text-[#803d0a]">
          21.5°C · HYGGE
        </span>
      </div>

      {/* Centerpiece: Knit-Stitched Pinewood & Linen Atelier Card */}
      <div
        style={{
          backgroundColor: "#1f1c18",
          borderColor: "#484035",
          boxShadow: "0 16px 32px -18px rgba(31, 28, 24, 0.45)",
        }}
        className="relative z-10 my-auto max-w-[172px] rounded-[12px] border p-3.5 text-[#f5efe6]"
      >
        <div className="font-mono text-[7.5px] font-semibold tracking-[0.14em] text-[#f4b066] uppercase">
          LYNG &amp; ARNE · AARHUS
        </div>
        <div
          style={{ fontFamily: '"Fraunces", Georgia, serif' }}
          className="mt-1.5 text-[19px] leading-[1.08] font-bold tracking-[-0.01em] text-[#f5efe6]"
        >
          Hygge
          <span className="mt-0.5 block text-[13px] font-medium text-[#96cba5]">丹麦炉火织物</span>
        </div>

        {/* Dashed Wool Seam & Material Swatch Strip */}
        <div className="mt-2.5 border-t border-dashed border-[#6b5f4f] pt-2">
          <div className="flex items-center justify-between font-mono text-[7.5px] font-semibold text-[#bfb2a0]">
            <span>WOOL</span>
            <span>BEESWAX</span>
            <span className="text-[#96cba5]">SAGE</span>
          </div>
          <div className="mt-1.5 flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 flex-1 rounded-full bg-[#f5efe6]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#f0a85b]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#8fc49e]" />
          </div>
        </div>
      </div>

      {/* Bottom Oatmeal Linen Swatch Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-dashed border-[#a29078] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="text-[#595044]">WOOL · HEARTH · CLAY</span>
        <span className="rounded bg-[#a65514] px-1.5 py-0.5 text-[#fcf9f3]">#A65514</span>
      </div>
    </div>
  );
}
