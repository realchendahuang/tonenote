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
        color: "#111111",
        backgroundImage:
          "radial-gradient(circle, rgba(20,75,184,0.22) 1.65px, transparent 1.85px), radial-gradient(circle, rgba(20,75,184,0.22) 1.65px, transparent 1.85px)",
        backgroundPosition: "0 0, 5px 5px",
        backgroundSize: "10px 10px",
      }}
      className={`${shellClass} ring-[3px] ring-[#111111] ring-inset`}
    >
      {/* Pure-SVG 1960s Lichtenstein / Warhol Screenprint Composition */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Top-right Canary Yellow screen block with bold 3px India ink outline */}
        <rect
          x="148"
          y="22"
          width="74"
          height="74"
          fill="#f6c90e"
          stroke="#111111"
          strokeWidth="3"
        />
        {/* Oversized Pop Art Ben-Day dot cluster inside Canary block */}
        <circle cx="164" cy="38" r="4.5" fill="#c81d1d" />
        <circle cx="184" cy="38" r="4.5" fill="#c81d1d" />
        <circle cx="204" cy="38" r="4.5" fill="#c81d1d" />
        <circle cx="174" cy="54" r="4.5" fill="#c81d1d" />
        <circle cx="194" cy="54" r="4.5" fill="#c81d1d" />
        <circle cx="164" cy="70" r="4.5" fill="#c81d1d" />
        <circle cx="184" cy="70" r="4.5" fill="#c81d1d" />
        <circle cx="204" cy="70" r="4.5" fill="#c81d1d" />

        {/* Sweeping Pop Art Vermilion & Cobalt Brushstroke Ribbon (bottom) */}
        <path
          d="M16 184 C62 152, 118 158, 168 184 C194 196, 212 190, 228 176 L228 206 C206 216, 178 214, 152 202 C108 182, 62 184, 16 208 Z"
          fill="#c81d1d"
          stroke="#111111"
          strokeWidth="3"
        />
        <path
          d="M36 178 C78 158, 126 164, 172 186"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Lower-right Primary Cobalt Accent Square + Registration Crosshair */}
        <rect
          x="184"
          y="148"
          width="38"
          height="38"
          fill="#144bb8"
          stroke="#111111"
          strokeWidth="3"
        />
        <circle cx="203" cy="167" r="9" stroke="#ffffff" strokeWidth="2" />
        <line x1="203" y1="154" x2="203" y2="180" stroke="#ffffff" strokeWidth="2" />
        <line x1="190" y1="167" x2="216" y2="167" stroke="#ffffff" strokeWidth="2" />
      </svg>

      {/* Top Silkscreen Edition Bar */}
      <div className="relative z-10 flex items-center justify-between border-b-[3px] border-[#111111] bg-[#ffffff] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.1em]">
        <span className="text-[#111111]">{catalogNo}</span>
        <span className="bg-[#f6c90e] px-1.5 py-0.5 text-[8.5px] font-bold text-[#111111] ring-1 ring-[#111111]">
          4-SCREEN · 45°
        </span>
      </div>

      {/* Central 3px India Ink Gallery Plaque with Cobalt Offset Shadow */}
      <div className="relative z-10 my-auto max-w-[84%] border-[3px] border-[#111111] bg-[#ffffff] p-3 shadow-[5px_5px_0_#144bb8]">
        <div className="flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.12em] uppercase">
          <span className="text-[#1242a3]">MERCER GALLERY · 1964</span>
          <span className="text-[#b31919]">ED. 14/50</span>
        </div>
        <div
          style={{ fontFamily: '"Archivo Black", "Work Sans", sans-serif' }}
          className="mt-1 text-[22px] leading-[1.0] font-black tracking-[-0.02em] text-[#111111] uppercase sm:text-[24px]"
        >
          Pop Art
          <br />
          <span className="text-[#144bb8]">Ben-Day</span>
        </div>
        {/* 4-Channel Screenprint Proof Swatch Bar */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t-2 border-[#111111] pt-2">
          <div className="flex h-2.5 flex-1 overflow-hidden border-2 border-[#111111]">
            <span className="flex-1 bg-[#144bb8]" />
            <span className="flex-1 bg-[#c81d1d]" />
            <span className="flex-1 bg-[#f6c90e]" />
            <span className="flex-1 bg-[#ad1457]" />
          </div>
          <span className="font-mono text-[8px] font-bold text-[#111111]">HALFTONE</span>
        </div>
      </div>

      {/* Bottom Gallery Footer Strip */}
      <div className="relative z-10 flex items-center justify-between border-t-[3px] border-[#111111] bg-[#ffffff] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.08em]">
        <span className="bg-[#c81d1d] px-1.5 py-0.5 text-[#ffffff]">SERIGRAPH</span>
        <span className="bg-[#111318] px-1.5 py-0.5 text-[#f6c90e]">#F6C90E</span>
      </div>
    </div>
  );
}
