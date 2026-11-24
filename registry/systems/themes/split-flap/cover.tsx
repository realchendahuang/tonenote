function CoverTile({
  char,
  tone = "white",
}: {
  char: string;
  tone?: "white" | "yellow" | "emerald" | "coral";
}) {
  const color =
    tone === "yellow"
      ? "#f5c518"
      : tone === "emerald"
        ? "#4ade80"
        : tone === "coral"
          ? "#ff7878"
          : "#f4f6fa";

  return (
    <span
      style={{
        background:
          "linear-gradient(180deg, #1b1e25 0%, #1b1e25 49%, #050607 49%, #050607 52%, #12141a 52%, #12141a 100%)",
        borderColor: "#2e333e",
        color,
      }}
      className="relative inline-flex h-7 w-[22px] items-center justify-center rounded-[3px] border font-mono text-[13px] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_1px_2px_rgba(0,0,0,0.6)]"
    >
      {/* Left & right metallic hinge pins */}
      <span
        style={{ backgroundColor: "#757c8c" }}
        className="pointer-events-none absolute top-1/2 left-0 h-1 w-[2px] -translate-y-1/2"
        aria-hidden="true"
      />
      <span
        style={{ backgroundColor: "#757c8c" }}
        className="pointer-events-none absolute top-1/2 right-0 h-1 w-[2px] -translate-y-1/2"
        aria-hidden="true"
      />
      {/* 1px horizontal hinge seam */}
      <span
        style={{ backgroundColor: "#050607" }}
        className="pointer-events-none absolute inset-x-0 top-1/2 h-px"
        aria-hidden="true"
      />
      <span className="relative z-10 leading-none">{char}</span>
    </span>
  );
}

export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const row1 = ["S", "O", "L", "A", "R", "I", " ", "0", "4"];
  const row2 = ["T", "Y", "O", " ", "0", "9", ":", "4", "5"];
  const row3 = ["G", "A", "T", "E", " ", "B", "1", "4", " "];

  return (
    <div
      style={{
        backgroundColor: "#121316",
        color: "#f1f3f7",
        backgroundImage:
          "repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 4px)",
      }}
      className={`${shellClass} ring-1 ring-[#2e323c] ring-inset`}
    >
      {/* Top Concourse Catalog & Live Lamp Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#f5c518]">{catalogNo}</span>
        <div className="flex items-center gap-1.5 text-[9px] tracking-[0.14em] text-[#969daa]">
          <span
            style={{ backgroundColor: "#22c55e", boxShadow: "0 0 6px rgba(34, 197, 94, 0.7)" }}
            className="h-2 w-2 rounded-full"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#4ade80]">BOARDING</span>
        </div>
      </div>

      {/* Centerpiece Recessed Anodized Split-Flap Cassette Cabinet */}
      <div
        style={{
          backgroundColor: "#0b0c0e",
          borderColor: "#2b303a",
          boxShadow: "inset 0 2px 8px rgba(0, 0, 0, 0.75)",
        }}
        className="relative z-10 my-auto rounded-[4px] border p-3"
      >
        {/* Cabinet bulkhead column labels */}
        <div className="mb-2 flex items-center justify-between border-b border-[#22252c] pb-1.5 font-mono text-[8.5px] font-semibold tracking-[0.16em] text-[#969daa]">
          <span>DEPARTURES</span>
          <span className="text-[#f5c518]">UTC 09:42</span>
        </div>

        {/* 3 Mechanical Split-Flap Tile Rows */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-[3px]">
            {row1.map((ch, idx) => (
              <CoverTile key={`r1-${idx}`} char={ch} tone={idx >= 7 ? "yellow" : "white"} />
            ))}
          </div>
          <div className="flex items-center justify-between gap-[3px]">
            {row2.map((ch, idx) => (
              <CoverTile key={`r2-${idx}`} char={ch} tone={idx < 3 ? "yellow" : "white"} />
            ))}
          </div>
          <div className="flex items-center justify-between gap-[3px]">
            {row3.map((ch, idx) => (
              <CoverTile
                key={`r3-${idx}`}
                char={ch}
                tone={idx >= 5 && idx <= 7 ? "emerald" : "white"}
              />
            ))}
          </div>
        </div>

        {/* Bottom riveted signal dots */}
        <div className="mt-2.5 flex items-center justify-between border-t border-[#22252c] pt-1.5 font-mono text-[8px] tracking-[0.14em] text-[#969daa]">
          <span>SL-402 · GATE B14</span>
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-1.5 w-3 rounded-[1px] bg-[#f5c518]" />
            <span className="h-1.5 w-3 rounded-[1px] bg-[#22c55e]" />
            <span className="h-1.5 w-3 rounded-[1px] bg-[#ef4444]" />
          </div>
        </div>
      </div>

      {/* Bottom Anodized Spec Footer */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-1 font-mono">
        <div className="leading-tight">
          <div className="text-[9px] font-semibold tracking-[0.14em] text-[#969daa]">
            SOLARI TERMINAL 04
          </div>
          <div className="text-[11px] font-bold tracking-[0.08em] text-[#f1f3f7]">
            SPLIT-FLAP BOARD
          </div>
        </div>
        <span className="text-[9.5px] font-bold tracking-[0.1em] text-[#f5c518]">#F5C518</span>
      </div>
    </div>
  );
}
