// Clean-room 5x7 dot-matrix glyphs for Nothing OS album sleeve ("09:41")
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
      className="h-auto w-full max-w-[176px]"
      aria-hidden="true"
    >
      {dots.map((d, idx) => (
        <circle
          key={idx}
          cx={d.cx}
          cy={d.cy}
          r={d.active ? 2.15 : 1.15}
          fill={d.active ? (d.isColon ? "#d71921" : "#ffffff") : "rgba(255,255,255,0.12)"}
        />
      ))}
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
        backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
        backgroundSize: "12px 12px",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#888888]">{catalogNo}</span>
        <span className="h-2.5 w-2.5 rounded-full bg-[#d71921] shadow-[0_0_10px_rgba(215,25,33,0.9)]" />
      </div>

      <div className="my-auto space-y-3">
        <div className="flex items-center justify-center rounded-[20px] border border-white/12 bg-[#111113]/95 px-4 py-5">
          <DotMatrixClockSvg />
        </div>

        <div className="flex items-center justify-between gap-2.5">
          <div className="flex flex-1 items-center justify-between rounded-full border border-white/12 bg-[#111113]/95 px-3 py-2">
            <span className="font-mono text-[10px] tracking-[0.1em] text-white/70">REC</span>
            <span className="h-2 w-2 rounded-full bg-[#d71921]" />
          </div>
          <div className="flex items-center gap-1 rounded-full border border-white/12 bg-[#111113]/95 px-3 py-2">
            {[0.35, 0.75, 1, 0.55, 0.85].map((op, i) => (
              <span key={i} style={{ opacity: op }} className="h-2.5 w-1 rounded-full bg-white" />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/14 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#888888]">
        <span>DOT MATRIX · LED</span>
        <span>#D71921</span>
      </div>
    </div>
  );
}
