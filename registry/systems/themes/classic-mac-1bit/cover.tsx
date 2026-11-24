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
        backgroundColor: "#ffffff",
        backgroundImage:
          "linear-gradient(45deg, rgba(0,0,0,0.22) 25%, transparent 25%), linear-gradient(-45deg, rgba(0,0,0,0.22) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(0,0,0,0.22) 75%), linear-gradient(-45deg, transparent 75%, rgba(0,0,0,0.22) 75%)",
        backgroundSize: "4px 4px",
        backgroundPosition: "0 0, 0 2px, 2px -2px, -2px 0",
        color: "#000000",
      }}
      className={`${shellClass} ring-2 ring-[#000000] ring-inset`}
    >
      {/* Top 1-Bit Menu Bar Strip */}
      <div className="flex items-center justify-between border-[1.5px] border-[#000000] bg-[#ffffff] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.1em] text-[#000000]">
        <span>{catalogNo}</span>
        <span>SYS 6.0 · 1-BIT</span>
      </div>

      {/* Center Authentic 6-Stripe Classic Mac Window */}
      <div className="my-auto py-2">
        <div
          style={{ boxShadow: "3px 3px 0 0 #000000" }}
          className="border-[1.5px] border-[#000000] bg-[#ffffff]"
        >
          {/* Iconic 6-Stripe Horizontal Titlebar */}
          <div className="relative flex h-6 items-center border-b-[1.5px] border-[#000000] px-2">
            <div
              aria-hidden="true"
              style={{
                height: "11px",
                backgroundImage:
                  "repeating-linear-gradient(180deg, #000000 0 1px, transparent 1px 2px)",
              }}
              className="pointer-events-none absolute inset-x-1.5 top-1/2 -translate-y-1/2"
            />
            <span
              aria-hidden="true"
              className="relative z-10 h-2.5 w-2.5 border border-[#000000] bg-[#ffffff]"
            />
            <span
              style={{ fontFamily: '"Silkscreen", "IBM Plex Mono", monospace' }}
              className="relative z-10 mx-auto bg-[#ffffff] px-2 text-[9px] leading-none font-bold tracking-[0.04em] text-[#000000]"
            >
              DeskSystem
            </span>
            <span aria-hidden="true" className="h-2.5 w-2.5" />
          </div>

          {/* Window Content */}
          <div className="flex flex-col items-center gap-2.5 px-3 py-3 text-center">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              shapeRendering="crispEdges"
              className="h-9 w-9 text-[#000000]"
              aria-hidden="true"
            >
              <rect x="2" y="1" width="12" height="14" stroke="#000000" strokeWidth="1.5" />
              <rect x="4" y="3" width="8" height="6" stroke="#000000" strokeWidth="1" />
              <rect x="6" y="4.5" width="1" height="1.5" fill="#000000" />
              <rect x="9" y="4.5" width="1" height="1.5" fill="#000000" />
              <rect x="6" y="7" width="4" height="1" fill="#000000" />
              <rect x="8.5" y="11" width="3.5" height="1" fill="#000000" />
              <rect x="4" y="11" width="1.5" height="1.5" fill="#000000" />
            </svg>

            <div
              style={{ fontFamily: '"Silkscreen", "IBM Plex Mono", monospace' }}
              className="text-[15px] leading-none font-bold tracking-[-0.02em] text-[#000000]"
            >
              1-Bit Desk 6.0
            </div>

            {/* Iconic Double-Outlined Default OK Pill Button */}
            <div className="inline-flex rounded-[9px] border-[2.5px] border-[#000000] bg-[#ffffff] p-[2px]">
              <span
                style={{ fontFamily: '"Silkscreen", "IBM Plex Mono", monospace' }}
                className="rounded-[5px] border-[1.5px] border-[#000000] bg-[#ffffff] px-4 py-0.5 text-[9.5px] font-bold text-[#000000]"
              >
                OK
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 1-Bit Spec Footer */}
      <div className="flex items-center justify-between border-[1.5px] border-[#000000] bg-[#ffffff] px-2 py-1 font-mono text-[9.5px] font-bold tracking-[0.1em] text-[#000000]">
        <span>DITHER · 2×2</span>
        <span>#000 / #FFF</span>
      </div>
    </div>
  );
}
