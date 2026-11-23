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
        backgroundColor: "#f8f7f2",
        color: "#0d0d0d",
      }}
      className={`${shellClass} ring-[3px] ring-[#0d0d0d] ring-inset`}
    >
      {/* Top orthogonal catalog bar (strictly 0deg/90deg, zero curves) */}
      <div className="relative z-10 flex items-center justify-between border-b-[4px] border-[#0d0d0d] pb-2 font-mono text-[10px] font-bold tracking-[0.14em]">
        <span>{catalogNo}</span>
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="h-2.5 w-2.5 border border-[#0d0d0d] bg-[#d4201c]" />
          <span className="h-2.5 w-2.5 border border-[#0d0d0d] bg-[#1245a8]" />
          <span className="h-2.5 w-2.5 border border-[#0d0d0d] bg-[#f2c314]" />
        </div>
      </div>

      {/* Pure Mondrian asymmetric 4px-ruled orthogonal tableau */}
      <div className="relative z-10 my-auto grid grid-cols-12 border-[4px] border-[#0d0d0d] bg-[#0d0d0d] gap-[4px]">
        {/* Row 1: Large Cadmium Red Plane (col 7) + White Title Cell (col 5) */}
        <div className="col-span-5 flex flex-col justify-between bg-[#d4201c] p-2.5 text-[#ffffff]">
          <span className="font-mono text-[8px] font-bold tracking-[0.18em]">LEIDEN · 1917</span>
          <div className="h-2 w-8 bg-[#0d0d0d]" />
        </div>
        <div className="col-span-7 flex flex-col justify-between bg-[#f8f7f2] p-2.5">
          <div
            style={{ fontFamily: '"Jost", "Archivo Black", sans-serif' }}
            className="text-[22px] leading-[0.92] font-extrabold tracking-[-0.03em] text-[#0d0d0d] sm:text-[25px]"
          >
            DE STIJL
            <br />
            <span className="text-[#1245a8]">GRID</span>
          </div>
          <div className="mt-1.5 font-mono text-[8px] font-bold tracking-[0.16em] text-[#54524b]">
            0° · 90° · 0PX
          </div>
        </div>

        {/* Row 2: Narrow Plaster Strip (col 3) + Canvas White (col 6) + Chrome Yellow Plane (col 3) */}
        <div className="col-span-3 h-10 bg-[#edebe3]" />
        <div className="col-span-6 flex items-center justify-between bg-[#ffffff] px-2.5">
          <span className="font-mono text-[8.5px] font-bold tracking-[0.14em] text-[#0d0d0d]">
            NEOPLASTIC
          </span>
          <span className="h-3 w-3 bg-[#0d0d0d]" />
        </div>
        <div className="col-span-3 h-10 bg-[#f2c314]" />

        {/* Row 3: Ultramarine Blue Anchor (col 4) + Canvas Strip (col 5) + Jet Counterweight (col 3) */}
        <div className="col-span-4 h-7 bg-[#1245a8]" />
        <div className="col-span-5 flex items-center bg-[#f8f7f2] px-2 font-mono text-[8px] font-bold tracking-[0.14em] text-[#54524b]">
          BEAM 4PX
        </div>
        <div className="col-span-3 h-7 bg-[#0d0d0d]" />
      </div>

      {/* Bottom orthogonal metadata strip */}
      <div className="relative z-10 flex items-center justify-between border-t-[4px] border-[#0d0d0d] pt-2 font-mono text-[10px] font-bold tracking-[0.12em]">
        <span>ORTHOGONAL · 4PX</span>
        <span>#D4201C</span>
      </div>
    </div>
  );
}
