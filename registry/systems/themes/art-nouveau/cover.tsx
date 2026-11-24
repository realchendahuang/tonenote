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
        background:
          "radial-gradient(circle at 50% 36%, rgba(184,139,50,0.14) 0%, transparent 56%), linear-gradient(155deg, #fbf7ee 0%, #f7f1e3 54%, #ede3cc 100%)",
        color: "#231d16",
      }}
      className={`${shellClass} ring-1 ring-[#9b855c]/35 ring-inset`}
    >
      {/* Top Archival Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#5f5243]">{catalogNo}</span>
        <span className="tracking-[0.14em] text-[#704d0b]">1898 · FLORÉAL</span>
      </div>

      {/* Centerpiece: Curved Organic Whiplash Arch Frame + Botanical Crest + Serif Title */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            background: "linear-gradient(180deg, #fbf7ee 0%, #f5ecda 100%)",
            borderRadius: "999px 999px 14px 14px",
            boxShadow:
              "inset 0 0 0 3px #fbf7ee, inset 0 0 0 4px rgba(184,139,50,0.42), 0 10px 22px -14px rgba(35,29,22,0.28)",
          }}
          className="relative mx-auto flex max-w-[216px] flex-col items-center overflow-hidden border-[1.5px] border-[#9b855c] px-4 pt-4 pb-4 text-center"
        >
          {/* Curved Whiplash Botanical Canopy & Iris Crest SVG */}
          <svg
            viewBox="0 0 180 68"
            fill="none"
            className="h-[54px] w-full max-w-[164px]"
            aria-hidden="true"
          >
            {/* Outer gilded Belle Époque arch */}
            <path
              d="M12 62C22 24 54 8 90 8C126 8 158 24 168 62"
              stroke="#b88b32"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Interlaced sage whiplash stems */}
            <path
              d="M28 60C40 34 62 20 90 20C118 20 140 34 152 60"
              stroke="#4a6b53"
              strokeWidth="1.35"
              strokeLinecap="round"
            />
            {/* Curling botanical tendrils */}
            <path
              d="M36 52C48 44 60 44 65 36C69 30 61 26 57 31C54 35 58 39 63 38"
              stroke="#4a6b53"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M144 52C132 44 120 44 115 36C111 30 119 26 123 31C126 35 122 39 117 38"
              stroke="#4a6b53"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            {/* Mucha circular gilt halo & Venetian terracotta iris blossom */}
            <circle
              cx="90"
              cy="34"
              r="18"
              fill="rgba(184,139,50,0.16)"
              stroke="#b88b32"
              strokeWidth="1.2"
              strokeDasharray="2.5 2.5"
            />
            <path d="M90 19C84 25 84 33 90 40C96 33 96 25 90 19Z" fill="#a64636" opacity="0.9" />
            <path
              d="M90 36C80 31 73 36 76 44C79 50 86 47 90 41C94 47 101 50 104 44C107 36 100 31 90 36Z"
              fill="#a64636"
              opacity="0.68"
            />
            <path d="M90 42V58" stroke="#4a6b53" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="90" cy="31" r="2.3" fill="#f7f1e3" />
          </svg>

          {/* Calligraphic Serif Display Title */}
          <div
            style={{ fontFamily: '"Cormorant Garamond", "Cinzel", Georgia, serif' }}
            className="mt-1 text-[27px] leading-[0.98] font-semibold tracking-[-0.01em] text-[#231d16] sm:text-[30px]"
          >
            Art
            <span className="ml-1.5 text-[#8a2f21] italic">Nouveau</span>
          </div>

          {/* Muted Botanical Pigment Swatch Dots */}
          <div className="mt-2.5 flex items-center gap-2" aria-hidden="true">
            <span className="h-1.5 w-6 rounded-full bg-[#4a6b53]/55" />
            <span className="h-2 w-2 rounded-full bg-[#4a6b53]" />
            <span className="h-2 w-2 rounded-full bg-[#b88b32]" />
            <span className="h-2 w-2 rounded-full bg-[#a64636]" />
            <span className="h-1.5 w-6 rounded-full bg-[#4a6b53]/55" />
          </div>
        </div>
      </div>

      {/* Bottom Catalog Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#cfbe9d] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5f5243]">
        <span>WHIPLASH · VELLUM</span>
        <span className="text-[#2d4c36]">#4A6B53</span>
      </div>
    </div>
  );
}
