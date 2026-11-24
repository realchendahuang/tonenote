export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const sectors = [
    { sec: "A", car: "14", cls: "1.", color: "#d99b00" },
    { sec: "B", car: "12", cls: "Bistro", color: "#9b1c2c" },
    { sec: "C", car: "9", cls: "2.", color: "#282d37" },
    { sec: "D", car: "7", cls: "2.", color: "#282d37" },
    { sec: "E", car: "5", cls: "Ruhe", color: "#0066a1" },
  ];

  return (
    <div
      style={{
        backgroundColor: "#f0f3f5",
        color: "#282d37",
      }}
      className={`${shellClass} ring-1 ring-[#282d37]/12 ring-inset`}
    >
      {/* Iconic 4px DB Pulse Red Top Beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 bg-[#ec0016]"
      />

      {/* Top Wayfinding Catalog Strip */}
      <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#566173]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="rounded-[4px] bg-[#ec0016] px-1.5 py-0.5 text-[9px] font-bold text-white">
            ICE 594
          </span>
          <span className="rounded-[4px] bg-[#282d37] px-1.5 py-0.5 text-[9px] font-bold text-white">
            Gl. 7
          </span>
        </div>
      </div>

      {/* Center Live Station Departure Board + Wagenreihung A-E Formation */}
      <div className="my-auto space-y-2 py-1">
        <div className="rounded-[8px] border border-[#d7dce1] bg-white p-3 shadow-[0_6px_16px_-8px_rgba(40,45,55,0.16)]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="font-mono text-[8.5px] font-semibold tracking-[0.1em] text-[#566173] uppercase">
                FRANKFURT HBF → MÜNCHEN HBF
              </div>
              <div className="mt-1 flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-[13px] font-semibold text-[#566173] line-through">14:28</span>
                <span className="text-[22px] leading-none font-extrabold text-[#c50014]">
                  14:32
                </span>
                <span className="rounded-[4px] bg-[#ec0016]/12 px-1.5 py-0.5 text-[9px] font-bold text-[#c50014]">
                  +4 min
                </span>
              </div>
            </div>
            <span className="rounded-[4px] bg-[#006f35]/12 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-[#005c2c]">
              300 km/h
            </span>
          </div>

          {/* Signature German Railway Platform Sector A-E Wagenreihung */}
          <div className="mt-2.5 rounded-[4px] border border-[#e4e9ed] bg-[#f8fafb] p-2">
            <div className="mb-1 flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.08em] text-[#566173] uppercase">
              <span>WAGENREIHUNG · SEKTOR A–E</span>
              <span className="text-[#282d37]">→ FAHRTRICHTUNG</span>
            </div>
            <div className="grid grid-cols-5 gap-1">
              {sectors.map((s) => (
                <div key={s.sec} className="space-y-0.5 text-center font-mono">
                  <div className="text-[8px] font-bold text-[#566173]">{s.sec}</div>
                  <div
                    style={{ borderTopColor: s.color }}
                    className="rounded-[2px] border border-[#d7dce1] border-t-[3px] bg-white py-0.5 text-[8px] font-bold text-[#282d37]"
                  >
                    {s.car}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-2 space-y-1 border-t border-[#e4e9ed] pt-2 font-mono text-[9px] tabular-nums">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-[#282d37]">RE 4112 · Mannheim</span>
              <span className="font-bold text-[#005c2c]">On time · Gl. 12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#434c5b]">IC 2024 · Hamburg Hbf</span>
              <span className="font-bold text-[#c50014]">Gl. 14 !</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#d7dce1] pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#566173]">
        <span>DB UX · WAYFINDING</span>
        <span className="text-[#c50014]">#EC0016</span>
      </div>
    </div>
  );
}
