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
        backgroundColor: "#f4e6d8",
        color: "#1e1713",
        backgroundImage:
          "radial-gradient(ellipse 76% 54% at 82% 20%, rgba(158, 62, 28, 0.14) 0%, transparent 62%), radial-gradient(ellipse 68% 52% at 14% 86%, rgba(18, 101, 110, 0.13) 0%, transparent 62%)",
      }}
      className={`${shellClass} ring-1 ring-[#d4bca4] ring-inset`}
    >
      {/* Pure-SVG Stepped Pueblo Adobe Parapet, Viga Beams & Turquoise Silver Cabochon */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* High-Desert Sun Disc */}
        <circle cx="186" cy="70" r="24" fill="#9e3e1c" fillOpacity="0.16" />
        <circle cx="186" cy="70" r="13" fill="#9e3e1c" />

        {/* Stepped Pueblo Adobe Terraces on Right */}
        <path
          d="M124 196 V136 H152 V114 H196 V98 H240 V196 Z"
          fill="#e9d6c3"
          stroke="#9f846a"
          strokeWidth="1.3"
        />
        {/* Protruding Cedar Viga Timber Beam Ends */}
        <circle cx="164" cy="126" r="3" fill="#6e4e37" />
        <circle cx="182" cy="126" r="3" fill="#6e4e37" />
        <circle cx="208" cy="110" r="3" fill="#6e4e37" />
        <circle cx="224" cy="110" r="3" fill="#6e4e37" />

        {/* Turquoise & Stamped-Silver Inlay Cabochon Medallion */}
        <ellipse
          cx="188"
          cy="160"
          rx="18"
          ry="22"
          fill="#fbf4ec"
          stroke="#8b8f94"
          strokeWidth="2.4"
        />
        <ellipse cx="188" cy="160" rx="13" ry="17" fill="#12656e" />
        <path
          d="M180 156 C185 153, 191 159, 196 154"
          stroke="#6bd6df"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M182 167 C186 164, 191 168, 195 165"
          stroke="#1e1713"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Carved Timber Base Line */}
        <line x1="0" y1="196" x2="240" y2="196" stroke="#6e4e37" strokeWidth="2.5" />
      </svg>

      {/* Top Santa Fe Elevation Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px] font-bold tracking-[0.12em]">
        <span className="text-[#5a473c]">{catalogNo}</span>
        <span className="rounded-full border border-[#12656e]/45 bg-[#fbf4ec] px-2 py-0.5 text-[8.5px] text-[#0d535b]">
          7,199 FT · SANTA FE
        </span>
      </div>

      {/* Centerpiece: Canyon Dusk Adobe Card with Viga Top Beam */}
      <div
        style={{
          backgroundColor: "#1e1713",
          borderColor: "#4e3e33",
          boxShadow: "0 16px 32px -18px rgba(30, 23, 19, 0.5)",
        }}
        className="relative z-10 my-auto max-w-[172px] overflow-hidden rounded-[10px] border border-t-[3px] border-t-[#f28a63] p-3.5 text-[#f4e6d8]"
      >
        <div className="font-mono text-[7.5px] font-bold tracking-[0.14em] text-[#6bd6df] uppercase">
          MESA &amp; VIGA · NM
        </div>
        <div
          style={{ fontFamily: '"Newsreader", Georgia, serif' }}
          className="mt-1 text-[19px] leading-[1.08] font-bold text-[#f4e6d8]"
        >
          Adobe Clay
          <span className="mt-0.5 block text-[13px] font-semibold text-[#f79c7b]">
            圣菲沙漠土坯
          </span>
        </div>

        <div className="mt-2.5 border-t border-[#4e3e33] pt-2">
          <div className="flex items-center justify-between font-mono text-[7.5px] font-bold text-[#c2ae9d]">
            <span>SIENNA</span>
            <span className="text-[#6bd6df]">TURQUOISE</span>
          </div>
          <div className="mt-1.5 flex gap-1.5" aria-hidden="true">
            <span className="h-1.5 flex-1 rounded-full bg-[#f4e6d8]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#f28a63]" />
            <span className="h-1.5 flex-1 rounded-full bg-[#6bd6df]" />
          </div>
        </div>
      </div>

      {/* Bottom Adobe & Turquoise Swatch Footer */}
      <div className="relative z-10 flex items-center justify-between pt-2 font-mono text-[9.5px] font-bold tracking-[0.1em]">
        <span className="text-[#5a473c]">ADOBE · VIGA · SILVER</span>
        <span className="rounded bg-[#9e3e1c] px-1.5 py-0.5 text-[#fbf4ec]">#9E3E1C</span>
      </div>
    </div>
  );
}
