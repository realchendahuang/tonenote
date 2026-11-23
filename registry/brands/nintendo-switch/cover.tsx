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
        backgroundColor: "#ebebeb",
        color: "#1f2328",
        fontFamily: '"Nunito", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#cccccc] ring-inset`}
    >
      {/* Top Handheld Status Strip (Catalog + Joy-Con Dual Dots + Battery) */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#4d535c]">
          {catalogNo}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00c3e3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#cc0010]" />
          <span className="ml-1 rounded-full bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-[#1f2328] ring-1 ring-[#cccccc]">
            86%
          </span>
        </div>
      </div>

      {/* Center: Floating Focused Game Title + Rounded-Square Tile Shelf w/ Aqua Focus Ring */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-center justify-between gap-2">
          <div className="text-[11px] font-extrabold tracking-[-0.01em] text-[#005c78]">
            Breeze Island DX
          </div>
          <span className="rounded-full bg-[#cc0010] px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-[#ffffff]">
            HOME
          </span>
        </div>

        {/* 3-Tile Rounded-Square Shelf with Signature Aqua Focus Ring on Tile 1 */}
        <div className="grid grid-cols-3 gap-2">
          {/* Focused Tile 1 with Aqua Ring */}
          <div
            style={{
              boxShadow: "0 0 0 2.5px #00c3e3, 0 0 0 5px rgba(0, 195, 227, 0.28)",
            }}
            className="flex aspect-square flex-col justify-between rounded-[12px] bg-[#ffffff] p-2"
          >
            <div className="flex items-center justify-between">
              <span className="h-2 w-2 rounded-full bg-[#00c3e3]" />
              <span className="h-2 w-2 rounded-full bg-[#f5a623]" />
            </div>
            <div className="space-y-0.5">
              <div className="h-2 w-3/4 rounded-full bg-[#007799]" />
              <div className="h-1.5 w-1/2 rounded-full bg-[#dedede]" />
            </div>
          </div>

          {/* Tile 2: Crimson Racing */}
          <div className="flex aspect-square flex-col justify-between rounded-[12px] bg-[#ffffff] p-2 ring-1 ring-[#cccccc]">
            <span className="h-3 w-3 rounded-[4px] bg-[#cc0010]" />
            <div className="space-y-0.5">
              <div className="h-2 w-2/3 rounded-full bg-[#1f2328]" />
              <div className="h-1.5 w-1/2 rounded-full bg-[#dedede]" />
            </div>
          </div>

          {/* Tile 3: Co-op Kitchen */}
          <div className="flex aspect-square flex-col justify-between rounded-[12px] bg-[#ffffff] p-2 ring-1 ring-[#cccccc]">
            <span className="h-3 w-3 rounded-full bg-[#177a3f]" />
            <div className="space-y-0.5">
              <div className="h-2 w-3/4 rounded-full bg-[#4d535c]" />
              <div className="h-1.5 w-2/5 rounded-full bg-[#dedede]" />
            </div>
          </div>
        </div>

        {/* Circular System Dock Strip */}
        <div className="flex items-center justify-center gap-2 pt-0.5">
          <span className="h-5 w-5 rounded-full bg-[#ffffff] ring-1 ring-[#cccccc]" />
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#cc0010] font-mono text-[8px] font-bold text-[#ffffff]">
            S
          </span>
          <span className="h-5 w-5 rounded-full bg-[#ffffff] ring-1 ring-[#cccccc]" />
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#007799] font-mono text-[8px] font-bold text-[#ffffff]">
            G
          </span>
          <span className="h-5 w-5 rounded-full bg-[#ffffff] ring-1 ring-[#cccccc]" />
        </div>
      </div>

      {/* Bottom Controller-Button Footer Legend */}
      <div className="flex items-center justify-between border-t border-[#cccccc] pt-2.5 font-mono text-[9.5px] font-bold text-[#4d535c]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1f2328] text-[8px] text-[#ffffff]">
            A
          </span>
          <span className="text-[#1f2328]">Start</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#005c78]">#00C3E3</span>
          <span className="text-[#a8000d]">#CC0010</span>
        </div>
      </div>
    </div>
  );
}
