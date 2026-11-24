export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#fffdf5", color: "#111111" }}
      className={`${shellClass} ring-2 ring-[#111111] ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-[#111111]">
          {catalogNo}
        </span>
        <span className="-rotate-3 border-[1.5px] border-[#111111] bg-[#ffde00] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#111111] shadow-[2px_2px_0_#111111]">
          RAW!
        </span>
      </div>

      <div className="my-auto space-y-3 py-1">
        <div className="border-2 border-[#111111] bg-[#ffde00] p-3.5 shadow-[5px_5px_0_#111111]">
          <div className="text-[30px] leading-[0.94] font-extrabold tracking-[-0.04em] text-[#111111] sm:text-[34px]">
            HARD
            <br />
            EDGE.
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="border-2 border-[#111111] bg-[#00d9ff] px-2.5 py-1 font-mono text-[10px] font-bold text-[#111111] shadow-[3px_3px_0_#111111]">
            0PX BLUR
          </span>
          <span className="border-2 border-[#111111] bg-[#ff5c5c] px-2.5 py-1 font-mono text-[10px] font-bold text-[#111111] shadow-[3px_3px_0_#111111]">
            4PX SNAP
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t-2 border-[#111111] pt-3 font-mono text-[10px] font-bold tracking-[0.12em] text-[#111111]">
        <span>BRUTAL · 4PX</span>
        <span>#FFDE00</span>
      </div>
    </div>
  );
}
