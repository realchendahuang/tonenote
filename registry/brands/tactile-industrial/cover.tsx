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
        background: "linear-gradient(155deg, #eeece7 0%, #e4e1da 55%, #dad6ce 100%)",
        color: "#1c1e1c",
      }}
      className={`${shellClass} ring-1 ring-black/12 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#63615b]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#63615b]">
          <span>CH-01</span>
          <span className="h-2 w-2 rounded-full bg-[#2e8b57] shadow-[0_0_6px_rgba(46,139,87,0.65)]" />
        </span>
      </div>

      <div className="my-auto space-y-3.5 py-1">
        {/* Machined grille + recessed LCD readout */}
        <div className="flex items-center justify-between gap-3">
          <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
            {Array.from({ length: 15 }).map((_, i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-[#1c1e1c]/45 shadow-[inset_0_1px_1px_rgba(0,0,0,0.5)]"
              />
            ))}
          </div>

          <div
            style={{ boxShadow: "inset 0 2px 5px rgba(0,0,0,0.65)" }}
            className="flex items-center gap-2 rounded-[5px] bg-[#1c201e] px-2.5 py-1.5 font-mono text-[11px] text-[#d7e5c6] tabular-nums ring-1 ring-black/20"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4f00]" />
            <span>44.1 kHz</span>
          </div>
        </div>

        {/* Knurled rotary dial + 3D beveled keycaps */}
        <div className="flex items-center justify-between gap-3 pt-1">
          <div
            style={{
              background: "linear-gradient(145deg, #f3f1ec, #cbc7be)",
              boxShadow: "0 4px 10px rgba(0,0,0,0.16), inset 0 1px 1px rgba(255,255,255,0.85)",
            }}
            className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#b9b4aa]"
          >
            <div className="h-10 w-10 rounded-full border border-black/10 bg-[#e6e3dc]" />
            <span className="absolute top-2.5 h-3 w-[2px] rounded-full bg-[#ff4f00]" />
          </div>

          <div className="flex items-center gap-2">
            <div
              style={{
                boxShadow: "0 3px 0 #b8b3a8, 0 5px 10px rgba(0,0,0,0.12)",
              }}
              className="flex h-11 w-11 items-center justify-center rounded-[7px] border border-white/70 bg-[#f2f0eb] font-mono text-[10px] font-semibold text-[#3a3935]"
            >
              SET
            </div>
            <div
              style={{
                boxShadow: "0 3px 0 #c23c00, 0 6px 12px rgba(255,79,0,0.28)",
              }}
              className="flex h-11 w-14 items-center justify-center rounded-[7px] border border-white/25 bg-[#ff4f00] font-mono text-[10px] font-semibold text-white"
            >
              REC
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#c9c5bc] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#63615b]">
        <span>ALUMINUM · DIAL</span>
        <span>#FF4F00</span>
      </div>
    </div>
  );
}
