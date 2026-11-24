// Programmatic 5x7 circular dot-matrix glyphs for Nothing OS cover ("09:41")
const DOT_GLYPHS: Record<string, string[]> = {
  "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "10001", "01110"],
  ":": ["000", "010", "010", "000", "010", "010", "000"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
};

function DotMatrixClockSvg() {
  const chars = ["0", "9", ":", "4", "1"];
  const dots: Array<{ cx: number; cy: number; active: boolean; isColon: boolean }> = [];
  let cursorX = 0;

  for (const ch of chars) {
    const rows = DOT_GLYPHS[ch];
    const width = rows[0].length;
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < width; c++) {
        dots.push({
          cx: (cursorX + c) * 6 + 3,
          cy: r * 6 + 3,
          active: rows[r][c] === "1",
          isColon: ch === ":",
        });
      }
    }
    cursorX += width + 1;
  }

  const totalW = (cursorX - 1) * 6;
  const totalH = 7 * 6;

  return (
    <svg
      viewBox={`0 0 ${totalW} ${totalH}`}
      className="h-auto w-full max-w-[156px]"
      aria-hidden="true"
    >
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={d.cx}
          cy={d.cy}
          r={d.active ? 2.15 : 1.05}
          fill={d.active ? (d.isColon ? "#d71921" : "#ffffff") : "rgba(255,255,255,0.12)"}
        />
      ))}
    </svg>
  );
}

function GlyphBackplateMiniSvg() {
  return (
    <svg viewBox="0 0 88 122" className="h-[74px] w-auto shrink-0" aria-hidden="true">
      {/* Transparent industrial chassis shell */}
      <rect
        x="4"
        y="4"
        width="80"
        height="114"
        rx="16"
        fill="#0a0a0c"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.25"
      />
      {/* Internal ribbon & hex screw hints */}
      <circle cx="13" cy="14" r="1.4" fill="rgba(255,255,255,0.22)" />
      <circle cx="75" cy="14" r="1.4" fill="rgba(255,255,255,0.22)" />
      <circle cx="13" cy="108" r="1.4" fill="rgba(255,255,255,0.22)" />
      <circle cx="75" cy="108" r="1.4" fill="rgba(255,255,255,0.22)" />

      {/* Camera module & Zone A C-Halo LED */}
      <rect
        x="15"
        y="15"
        width="16"
        height="29"
        rx="8"
        fill="#161618"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
      />
      <circle
        cx="23"
        cy="23"
        r="4.2"
        fill="#050506"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1"
      />
      <circle
        cx="23"
        cy="36"
        r="4.2"
        fill="#050506"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="1"
      />
      <path
        d="M36 16 A15 15 0 0 1 36 43"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Zone B Essential Diagonal LED + Signal Red live dot */}
      <line
        x1="56"
        y1="17"
        x2="70"
        y2="31"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="72" cy="19" r="2.6" fill="#d71921" />

      {/* Zone C/D Central Qi Coil + Segmented Glyph Ring */}
      <circle cx="44" cy="66" r="19" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="3" />
      <path
        d="M30 53 A19 19 0 0 1 58 53"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M62 60 A19 19 0 0 1 56 81"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="3.5 4.5"
      />
      <path
        d="M32 81 A19 19 0 0 1 26 60"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Zone E Lower Charging Bar & Exclamation Dot */}
      <line
        x1="44"
        y1="93"
        x2="44"
        y2="105"
        stroke="#ffffff"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="44" cy="111" r="1.8" fill="#ffffff" />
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
        backgroundColor: "#000000",
        backgroundImage: "radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px)",
        backgroundSize: "12px 12px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#8c8c94]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[9px] tracking-[0.12em] text-white/60">OS 3.0</span>
          <span className="h-2.5 w-2.5 rounded-full bg-[#d71921]" />
        </div>
      </div>

      <div className="my-auto space-y-2.5">
        <div className="flex items-center justify-between gap-2.5 rounded-[20px] border border-white/12 bg-[#111113]/95 px-3.5 py-3.5">
          <div className="min-w-0 flex-1 space-y-2">
            <DotMatrixClockSvg />
            <div className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.12em] text-[#8c8c94]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#d71921]" />
              <span>GLYPH · 33 LED</span>
            </div>
          </div>
          <GlyphBackplateMiniSvg />
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-1 items-center justify-between rounded-full border border-white/12 bg-[#111113]/95 px-3 py-1.5">
            <span className="font-mono text-[9px] tracking-[0.12em] text-white/75">ESSENTIAL</span>
            <span className="h-2 w-2 rounded-full bg-[#d71921]" />
          </div>
          <div className="flex items-center gap-1 rounded-full border border-white/12 bg-[#111113]/95 px-3 py-1.5">
            {[0.3, 0.72, 1, 0.55, 0.88].map((op, i) => (
              <span key={i} style={{ opacity: op }} className="h-2.5 w-1 rounded-full bg-white" />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/14 pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#8c8c94]">
        <span>DOT MATRIX · GLYPH</span>
        <span>#D71921</span>
      </div>
    </div>
  );
}
