export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const indexRows = [
    { label: "BREAKING NEWS", page: "101", color: "#ffff00" },
    { label: "CITY & MARKETS", page: "200", color: "#00ff00" },
    { label: "SPORT SCORES", page: "300", color: "#00ffff" },
    { label: "REGIONAL WEATHER", page: "400", color: "#00ffff" },
    { label: "LIVE SUBTITLES", page: "888", color: "#ff5cff" },
  ];

  return (
    <div
      style={{
        backgroundColor: "#000000",
        color: "#ffffff",
        fontFamily: '"IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace',
        backgroundImage:
          "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(255,255,255,0.04) 2px, rgba(255,255,255,0.04) 4px)",
      }}
      className={`${shellClass} ring-1 ring-[#2e3347] ring-inset`}
    >
      {/* Classic P100 Broadcast Header Line */}
      <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#2e3347] pb-1.5 text-[9.5px] font-bold tabular-nums">
        <div className="flex items-center gap-1.5">
          <span className="bg-[#ffff00] px-1.5 py-0.5 text-[#000000]">P100</span>
          <span className="text-[#ffffff]">TELEFAX 800</span>
        </div>
        <span className="text-[#00ff00]">16:42:08</span>
      </div>

      {/* Block-Mosaic Blue/Yellow Header Banner + Cyan Index */}
      <div className="relative z-10 my-auto space-y-2 py-2 tabular-nums">
        <div className="flex items-stretch border border-[#2255ff] bg-[#2255ff]">
          <div
            style={{
              backgroundImage:
                "linear-gradient(45deg, #ffff00 25%, transparent 25%), linear-gradient(-45deg, #ffff00 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ffff00 75%), linear-gradient(-45deg, transparent 75%, #ffff00 75%)",
              backgroundSize: "6px 6px",
              backgroundPosition: "0 0, 0 3px, 3px -3px, -3px 0",
            }}
            className="w-3 shrink-0"
          />
          <div className="flex-1 px-2.5 py-1.5 text-center">
            <div
              style={{ fontFamily: '"Silkscreen", "IBM Plex Mono", monospace' }}
              className="text-[15px] leading-none font-bold tracking-[0.06em] text-[#ffff00]"
            >
              TELEFAX 800
            </div>
            <div className="mt-1 text-[8px] font-bold tracking-[0.14em] text-[#ffffff]">
              BROADCAST MAGAZINE · {catalogNo}
            </div>
          </div>
          <div
            style={{
              backgroundImage:
                "linear-gradient(45deg, #ffff00 25%, transparent 25%), linear-gradient(-45deg, #ffff00 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ffff00 75%), linear-gradient(-45deg, transparent 75%, #ffff00 75%)",
              backgroundSize: "6px 6px",
              backgroundPosition: "0 0, 0 3px, 3px -3px, -3px 0",
            }}
            className="w-3 shrink-0"
          />
        </div>

        {/* Numbered 40-Col Directory */}
        <div className="space-y-1 border border-[#2e3347] bg-[#0a0b12] px-2.5 py-2 text-[9px] font-bold">
          {indexRows.map((row) => (
            <div key={row.page} className="flex items-center justify-between gap-2">
              <span style={{ color: row.color }} className="truncate">
                {row.label}
              </span>
              <span className="shrink-0 text-[#ffff00]">{row.page}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Iconic 4-Color Fastext Remote Footer Keys */}
      <div className="relative z-10 space-y-1.5 pt-1">
        <div className="grid grid-cols-4 gap-1 text-center text-[8px] font-bold tracking-[0.05em]">
          <span className="bg-[#cc1f1f] px-1 py-1 text-[#ffffff]">NEWS</span>
          <span className="bg-[#00ff00] px-1 py-1 text-[#000000]">CITY</span>
          <span className="bg-[#ffff00] px-1 py-1 text-[#000000]">WTHR</span>
          <span className="bg-[#2255ff] px-1 py-1 text-[#ffffff]">SUBS</span>
        </div>
        <div className="flex items-center justify-between text-[8.5px] tracking-[0.1em] text-[#9aa3b5]">
          <span>8-COLOR · FASTEXT</span>
          <span className="text-[#ffff00]">#000000</span>
        </div>
      </div>
    </div>
  );
}
