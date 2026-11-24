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
        backgroundColor: "#f5efe2",
        color: "#1a1613",
        backgroundImage:
          "repeating-linear-gradient(0deg, transparent 0px, transparent 19px, rgba(56,48,41,0.07) 19px, rgba(56,48,41,0.07) 20px)",
      }}
      className={`${shellClass} ring-2 ring-[#3b322b] ring-inset`}
    >
      {/* Pure-SVG 19th-Century Broadside Chase Border, Corner Fleuron Rosettes & Woodtype Specimen Trays */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        {/* Outer iron-chase & crimson colophon rule border */}
        <rect x="8" y="8" width="224" height="224" stroke="#3b322b" strokeWidth="1.6" />
        <rect x="13" y="13" width="214" height="214" stroke="#a8201a" strokeWidth="1.1" />

        {/* Corner printer's registration diamonds */}
        <polygon points="13,13 18,13 13,18" fill="#a8201a" />
        <polygon points="227,13 222,13 227,18" fill="#a8201a" />
        <polygon points="13,227 18,227 13,222" fill="#a8201a" />
        <polygon points="227,227 222,227 227,222" fill="#a8201a" />

        {/* Background woodtype specimen compartment grid (right edge) */}
        <rect
          x="166"
          y="42"
          width="52"
          height="154"
          fill="#ebe2d0"
          stroke="#6e6050"
          strokeWidth="1"
        />
        <line x1="166" y1="80" x2="218" y2="80" stroke="#cbbda6" strokeWidth="0.9" />
        <line x1="166" y1="118" x2="218" y2="118" stroke="#cbbda6" strokeWidth="0.9" />
        <line x1="166" y1="156" x2="218" y2="156" stroke="#cbbda6" strokeWidth="0.9" />
        <line x1="192" y1="42" x2="192" y2="196" stroke="#cbbda6" strokeWidth="0.9" />

        {/* Debossed woodblock letter sorts inside right tray */}
        <text
          x="179"
          y="69"
          textAnchor="middle"
          fill="#7c4f13"
          fillOpacity="0.46"
          fontSize="24"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          W
        </text>
        <text
          x="205"
          y="69"
          textAnchor="middle"
          fill="#a8201a"
          fillOpacity="0.48"
          fontSize="24"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          &amp;
        </text>
        <text
          x="179"
          y="107"
          textAnchor="middle"
          fill="#1a1613"
          fillOpacity="0.34"
          fontSize="24"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          B
        </text>
        <text
          x="205"
          y="107"
          textAnchor="middle"
          fill="#27485c"
          fillOpacity="0.4"
          fontSize="22"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          ¶
        </text>
        <text
          x="179"
          y="145"
          textAnchor="middle"
          fill="#1a1613"
          fillOpacity="0.32"
          fontSize="22"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          M
        </text>
        <text
          x="205"
          y="145"
          textAnchor="middle"
          fill="#a8201a"
          fillOpacity="0.44"
          fontSize="20"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          ✦
        </text>
        <text
          x="179"
          y="184"
          textAnchor="middle"
          fill="#7c4f13"
          fillOpacity="0.42"
          fontSize="20"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          12
        </text>
        <text
          x="205"
          y="184"
          textAnchor="middle"
          fill="#255941"
          fillOpacity="0.45"
          fontSize="18"
          fontWeight="900"
          fontFamily="Georgia, serif"
        >
          PT
        </text>
      </svg>

      {/* Top Foundry Measure Header */}
      <div className="relative z-10 flex items-center justify-between border-b-2 border-[#a8201a] pb-1.5 font-mono text-[9.5px] font-semibold tracking-[0.12em]">
        <span className="text-[#1a1613]">{catalogNo}</span>
        <span className="bg-[#a8201a] px-1.5 py-0.5 text-[8.5px] text-[#fbf8f0]">12-LINE PICA</span>
      </div>

      {/* Central Debossed Broadside Cartouche */}
      <div className="relative z-10 my-auto max-w-[85%] border-2 border-[#3b322b] bg-[#fbf8f0]/96 p-3 shadow-[inset_0_2px_4px_rgba(26,22,19,0.09),0_10px_22px_-16px_rgba(26,22,19,0.34)]">
        <div className="flex items-center justify-between font-mono text-[8px] font-semibold tracking-[0.14em] uppercase">
          <span className="text-[#941b16]">★ BROADSIDE NO. 187</span>
          <span className="text-[#54493e]">AWB · 1884</span>
        </div>

        {/* Crimson Colophon Double Rule */}
        <div className="my-1.5 h-[4px] border-t-2 border-b border-t-[#a8201a] border-b-[#6e6050]" />

        <div
          style={{ fontFamily: '"Alfa Slab One", Georgia, serif' }}
          className="text-[21px] leading-[1.04] tracking-[0.01em] text-[#1a1613] sm:text-[23px]"
        >
          LETTERPRESS
          <br />
          <span className="text-[#a8201a]">WOODTYPE</span>
        </div>

        <div
          style={{ fontFamily: '"Libre Baskerville", Georgia, serif' }}
          className="mt-1 text-[10.5px] text-[#383029] italic"
        >
          Cotton Rag, Carbon Ink &amp; Colophon
        </div>

        {/* Specimen Point Bar */}
        <div className="mt-2 flex items-center justify-between border-t border-[#cbbda6] pt-1.5 font-mono text-[8px] font-semibold tracking-[0.1em]">
          <span className="text-[#69410d]">PEARWOOD · 450GSM</span>
          <span className="text-[#1a1613]">DEBOSS</span>
        </div>
      </div>

      {/* Bottom Colophon Swatch Strip */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#3b322b] pt-1.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]">
        <span className="bg-[#ebe2d0] px-1.5 py-0.5 text-[#941b16]">COLOPHON RULE</span>
        <span className="bg-[#181512] px-1.5 py-0.5 text-[#ff7870]">#A8201A</span>
      </div>
    </div>
  );
}
