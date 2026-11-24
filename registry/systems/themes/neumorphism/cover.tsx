export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#e6ebf2", color: "#2b3445" }}
      className={`${shellClass} ring-1 ring-white/80 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#5b677a]">{catalogNo}</span>
        <span className="h-2 w-2 rounded-full bg-[#3b6ff5] shadow-[0_0_8px_rgba(59,111,245,0.65)]" />
      </div>

      <div className="my-auto flex flex-col items-center justify-center gap-4 py-1">
        <div
          style={{
            background: "linear-gradient(145deg, #f0f4fa, #d5dce6)",
            boxShadow: "9px 9px 18px #c5cedb, -9px -9px 18px #ffffff",
          }}
          className="flex h-28 w-28 items-center justify-center rounded-full sm:h-32 sm:w-32"
        >
          <div
            style={{
              background: "linear-gradient(145deg, #dce3ec, #eef2f8)",
              boxShadow: "inset 5px 5px 10px #c5cedb, inset -5px -5px 10px #ffffff",
            }}
            className="flex h-16 w-16 flex-col items-center justify-center rounded-full sm:h-20 sm:w-20"
          >
            <span className="font-mono text-[17px] font-semibold text-[#2b3445] tabular-nums">
              22°
            </span>
            <span className="mt-0.5 h-1 w-4 rounded-full bg-[#3b6ff5]" />
          </div>
        </div>

        <div
          style={{
            boxShadow: "inset 3px 3px 6px #c5cedb, inset -3px -3px 6px #ffffff",
          }}
          className="relative flex h-3.5 w-36 items-center rounded-full bg-[#e6ebf2] p-1"
        >
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#3b6ff5] to-[#10b981]" />
          <span
            style={{
              boxShadow: "2px 2px 5px #b8c2d1, -2px -2px 5px #ffffff",
            }}
            className="-ml-2 h-4 w-4 rounded-full bg-[#eef2f8]"
          />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#cfd7e3] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5b677a]">
        <span>SOFT · EXTRUSION</span>
        <span>#E6EBF2</span>
      </div>
    </div>
  );
}
