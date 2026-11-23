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
        backgroundColor: "#0055aa",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-2 ring-[#000000] ring-inset`}
    >
      {/* Top 1985 Workbench Screen Memory Bar */}
      <div
        style={{ backgroundColor: "#ffffff", color: "#000000", borderColor: "#000000" }}
        className="relative z-10 -mx-6 -mt-6 flex items-center justify-between border-b-2 px-4 py-1.5 font-mono text-[9.5px] font-bold"
      >
        <span className="tracking-[0.08em]">{catalogNo} · WB 1.3</span>
        <span className="tracking-[0.06em]">412K FREE</span>
      </div>

      {/* Centerpiece: Classic Intuition Window w/ Depth Gadgets & 3.5" Floppy Disk */}
      <div className="relative z-10 my-auto py-2">
        <div
          style={{
            backgroundColor: "#004488",
            borderColor: "#ffffff",
            boxShadow: "4px 4px 0px #000000",
          }}
          className="mx-auto max-w-[236px] border-2"
        >
          {/* Intuition Titlebar: Close Gadget + Split Rails + Overlapping Depth Gadgets */}
          <div
            style={{ backgroundColor: "#ffffff", color: "#000000", borderColor: "#000000" }}
            className="flex items-center justify-between border-b-2 px-1.5 py-1"
          >
            <div className="flex items-center gap-1.5">
              {/* Top-Left Close Gadget */}
              <span
                style={{ borderColor: "#000000", backgroundColor: "#ffffff" }}
                className="flex h-3.5 w-3.5 items-center justify-center border-[1.5px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 bg-[#000000]" />
              </span>
              <span className="font-mono text-[9.5px] font-bold tracking-[0.04em]">
                DF0:CopperBench
              </span>
            </div>

            {/* Top-Right Front/Back Depth-Arrangement Gadgets */}
            <div className="flex items-center gap-1" aria-hidden="true">
              <span
                style={{ borderColor: "#000000", backgroundColor: "#ffffff" }}
                className="relative h-3.5 w-4 border-[1.5px]"
              >
                <span className="absolute top-0.5 left-0.5 h-1.5 w-2 bg-[#0055aa]" />
                <span className="absolute right-0.5 bottom-0.5 h-1.5 w-2 border border-[#000000] bg-[#ffffff]" />
              </span>
              <span
                style={{ borderColor: "#000000", backgroundColor: "#ffffff" }}
                className="relative h-3.5 w-4 border-[1.5px]"
              >
                <span className="absolute top-0.5 left-0.5 h-1.5 w-2 border border-[#000000] bg-[#ffffff]" />
                <span className="absolute right-0.5 bottom-0.5 h-1.5 w-2 bg-[#000000]" />
              </span>
            </div>
          </div>

          {/* Window Content: Selected Orange Floppy Disk + White Drawer Icon */}
          <div className="grid grid-cols-2 gap-2.5 p-3">
            {/* Selected Floppy Disk in Iconic Workbench Orange */}
            <div
              style={{ backgroundColor: "#ff8822", borderColor: "#000000", color: "#000000" }}
              className="flex flex-col items-center gap-1.5 border-2 px-2 py-2"
            >
              <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
                <rect
                  x="2"
                  y="2"
                  width="24"
                  height="24"
                  fill="#ffffff"
                  stroke="#000000"
                  strokeWidth="2"
                />
                <rect
                  x="7"
                  y="2"
                  width="14"
                  height="9"
                  fill="#0055aa"
                  stroke="#000000"
                  strokeWidth="1.5"
                />
                <rect x="14" y="4" width="3" height="5" fill="#ffffff" />
                <rect
                  x="6"
                  y="14"
                  width="16"
                  height="10"
                  fill="#ff8822"
                  stroke="#000000"
                  strokeWidth="1.5"
                />
                <line x1="9" y1="18" x2="19" y2="18" stroke="#000000" strokeWidth="1.5" />
                <line x1="9" y1="21" x2="16" y2="21" stroke="#000000" strokeWidth="1.5" />
              </svg>
              <span className="font-mono text-[8.5px] font-bold">WB1.3.adf</span>
            </div>

            {/* Classic Drawer Folder Icon */}
            <div
              style={{ backgroundColor: "#00366e", borderColor: "#ffffff", color: "#ffffff" }}
              className="flex flex-col items-center gap-1.5 border-2 px-2 py-2"
            >
              <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none" aria-hidden="true">
                <rect
                  x="2"
                  y="7"
                  width="24"
                  height="17"
                  fill="#ffffff"
                  stroke="#000000"
                  strokeWidth="2"
                />
                <rect
                  x="4"
                  y="4"
                  width="10"
                  height="4"
                  fill="#ffffff"
                  stroke="#000000"
                  strokeWidth="1.5"
                />
                <rect
                  x="10"
                  y="13"
                  width="8"
                  height="3"
                  fill="#0055aa"
                  stroke="#000000"
                  strokeWidth="1.5"
                />
              </svg>
              <span className="font-mono text-[8.5px] font-bold">Utilities</span>
            </div>
          </div>

          {/* Window Footer Banner */}
          <div
            style={{ backgroundColor: "#00234a", borderColor: "#ffffff" }}
            className="flex items-center justify-between border-t-2 px-3 py-2"
          >
            <div className="font-mono text-[13px] font-bold tracking-[-0.01em] text-[#ffffff]">
              Amiga WB 1.3
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 border border-[#000000] bg-[#0055aa]" />
              <span className="h-2.5 w-2.5 border border-[#000000] bg-[#ffffff]" />
              <span className="h-2.5 w-2.5 border border-[#ffffff] bg-[#000000]" />
              <span className="h-2.5 w-2.5 border border-[#000000] bg-[#ff8822]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Color Raster Status Strip */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#ffffff] pt-2.5 font-mono text-[10px] tracking-[0.08em] text-[#e3efff]">
        <span>1985 · 4-COLOR OS</span>
        <span className="bg-[#ff8822] px-1.5 py-0.5 font-bold text-[#000000]">#0055AA</span>
      </div>
    </div>
  );
}
