function RangefinderFramelineSvg() {
  return (
    <svg viewBox="0 0 220 128" className="h-auto w-full" aria-hidden="true">
      {/* Optical viewfinder chamber */}
      <rect
        x="1"
        y="1"
        width="218"
        height="126"
        rx="3"
        fill="#0b0b0b"
        stroke="#2f2f2c"
        strokeWidth="1"
      />

      {/* Architectural horizon study inside optical finder */}
      <line x1="12" y1="84" x2="208" y2="84" stroke="rgba(255,255,255,0.12)" strokeWidth="0.75" />
      <polygon
        points="24,84 62,38 98,84"
        fill="rgba(255,255,255,0.04)"
        stroke="rgba(255,255,255,0.1)"
        strokeWidth="0.6"
      />
      <rect
        x="126"
        y="46"
        width="48"
        height="38"
        fill="rgba(255,255,255,0.035)"
        stroke="rgba(255,255,255,0.09)"
        strokeWidth="0.6"
      />

      {/* 35mm outer bright-line frameline (subtle reference) */}
      <g stroke="rgba(255,255,255,0.32)" strokeWidth="1" fill="none">
        <path d="M16 26 L16 14 L30 14" />
        <path d="M190 14 L204 14 L204 26" />
        <path d="M16 100 L16 112 L30 112" />
        <path d="M190 112 L204 112 L204 100" />
      </g>
      <text x="20" y="23" fill="rgba(255,255,255,0.38)" fontSize="6.5" fontFamily="monospace">
        35
      </text>

      {/* 50mm active bright-line frameline (crisp luminous white) */}
      <g stroke="#ffffff" strokeWidth="1.5" fill="none">
        <path d="M38 36 L38 22 L56 22" />
        <path d="M164 22 L182 22 L182 36" />
        <path d="M38 90 L38 104 L56 104" />
        <path d="M164 104 L182 104 L182 90" />
        {/* Parallax center ticks */}
        <line x1="106" y1="22" x2="114" y2="22" />
        <line x1="106" y1="104" x2="114" y2="104" />
      </g>
      <text x="43" y="32" fill="#ffffff" fontSize="7" fontFamily="monospace" fontWeight="700">
        50
      </text>

      {/* 90mm inner bright-line frameline (dashed tele pair) */}
      <g stroke="rgba(230,195,115,0.62)" strokeWidth="1" strokeDasharray="3 2" fill="none">
        <path d="M68 46 L68 36 L82 36" />
        <path d="M138 36 L152 36 L152 46" />
        <path d="M68 80 L68 90 L82 90" />
        <path d="M138 90 L152 90 L152 80" />
      </g>
      <text x="140" y="44" fill="#e6c373" fontSize="6.5" fontFamily="monospace">
        90
      </text>

      {/* Central coupled split-image rangefinder focusing patch */}
      <rect
        x="96"
        y="53"
        width="28"
        height="20"
        rx="1.5"
        fill="rgba(255,255,255,0.08)"
        stroke="rgba(255,255,255,0.48)"
        strokeWidth="0.9"
      />
      <line x1="110" y1="53" x2="110" y2="73" stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />
      <circle cx="110" cy="63" r="2.4" fill="#e20612" />

      {/* Bottom illuminated exposure diode readout */}
      <text x="14" y="121" fill="#e20612" fontSize="7" fontFamily="monospace" fontWeight="700">
        ▶ ● ◀
      </text>
      <text
        x="110"
        y="121"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="7"
        fontFamily="monospace"
        fontWeight="600"
      >
        f/1.4 · 1/1000s · ISO 100
      </text>
      <text x="206" y="121" textAnchor="end" fill="#a19e95" fontSize="6.5" fontFamily="monospace">
        0.7m
      </text>
    </svg>
  );
}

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
        backgroundColor: "#0b0b0b",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-[#292927] ring-inset`}
    >
      {/* Top Engraved Catalog & Signature Red Dot Accent */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#a19e95]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#323230] bg-[#161616] px-2 py-0.5 text-[8.5px] font-semibold tracking-[0.14em] text-[#ffffff]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e20612]" />
          <span>WETZLAR · M</span>
        </span>
      </div>

      {/* Center Precision Rangefinder Frameline SVG + Optical Lens Spec */}
      <div className="my-auto space-y-2.5 py-1">
        <RangefinderFramelineSvg />

        {/* Engraved Lens Barrel Designation */}
        <div className="rounded-[3px] border border-[#2a2a28] bg-[#141414] px-2.5 py-2">
          <div className="flex items-center justify-between font-mono text-[8.5px] tracking-[0.1em]">
            <span className="font-semibold text-[#ffffff]">SUMMILUX-M 1:1.4/50 ASPH.</span>
            <span className="text-[#e6c373]">6-BIT</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between border-t border-[#262624] pt-1.5 font-mono text-[8px] text-[#a19e95]">
            <span className="font-bold text-[#ffffff]">f/1.4</span>
            <span>2</span>
            <span>2.8</span>
            <span>4</span>
            <span>5.6</span>
            <span>8</span>
            <span>11</span>
            <span>16</span>
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="flex items-center justify-between border-t border-[#262624] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#a19e95]">
        <span>M RANGEFINDER · 35/50/90</span>
        <span className="font-bold text-[#e20612]">#E20612</span>
      </div>
    </div>
  );
}
