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
        backgroundColor: "#f0f3f5",
        color: "#282d37",
      }}
      className={`${shellClass} ring-1 ring-[#282d37]/12 ring-inset`}
    >
      {/* Iconic DB Pulse Red Top Accent Bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 bg-[#ec0016]"
      />

      {/* Top Wayfinding Strip */}
      <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#646f80]">{catalogNo}</span>
        <span className="rounded-[4px] bg-[#ec0016] px-1.5 py-0.5 text-[9px] font-bold text-white">
          ICE 594
        </span>
      </div>

      {/* Center Live Station Departure Board Snippet */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="rounded-[8px] border border-[#d2dae0] bg-white p-3 shadow-[0_6px_16px_-8px_rgba(40,45,55,0.16)]">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <div className="font-mono text-[9px] tracking-[0.1em] text-[#646f80] uppercase">
                FRANKFURT HBF → MÜNCHEN
              </div>
              <div className="mt-0.5 flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-[24px] leading-none font-bold text-[#282d37]">14:28</span>
                <span className="rounded-[4px] bg-[#ec0016]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#c50014]">
                  +4 min
                </span>
              </div>
            </div>
            <span className="rounded-[4px] bg-[#282d37] px-2 py-1 font-mono text-[11px] font-bold text-white">
              Gl. 7
            </span>
          </div>

          <div className="mt-3 space-y-1.5 border-t border-[#e4e9ed] pt-2.5 font-mono text-[9.5px] tabular-nums">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#282d37]">RE 4112 · Mannheim</span>
              <span className="font-bold text-[#145c29]">On time · Gl. 12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#485160]">IC 2024 · Hamburg Hbf</span>
              <span className="font-semibold text-[#282d37]">14:41 · Gl. 4</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#d2dae0] pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#646f80]">
        <span>PULSE · WAYFINDING</span>
        <span>#EC0016</span>
      </div>
    </div>
  );
}
