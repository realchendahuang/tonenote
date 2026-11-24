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
        background:
          "radial-gradient(circle at 50% 24%, rgba(0, 82, 224, 0.34) 0%, transparent 62%), linear-gradient(180deg, #060913 0%, #0b142b 100%)",
        color: "#f4f7ff",
      }}
      className={`${shellClass} ring-1 ring-[#e8f0ff]/20 ring-inset`}
    >
      {/* Top disc & catalog rail */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#6ee0ff]">{catalogNo}</span>
        <span className="tracking-[0.12em] text-[#ffe078]">32-BIT · DISC 1</span>
      </div>

      {/* Centerpiece: Iconic PS1 Beveled Vertical Cobalt Menu Window */}
      <div className="my-auto py-1">
        <div
          style={{
            background: "linear-gradient(180deg, #003399 0%, #00144d 55%, #000824 100%)",
            border: "2px solid #e8f0ff",
            borderRadius: "4px",
            boxShadow:
              "inset 0 0 0 1px #040a1a, inset 0 1px 0 rgba(255,255,255,0.28), 0 6px 0 rgba(0, 4, 16, 0.72)",
          }}
          className="px-3 py-2.5"
        >
          {/* Window Ribbon Title */}
          <div className="mb-2 flex items-center justify-between border-b border-white/20 pb-1.5 font-mono text-[9px] font-bold tracking-[0.12em]">
            <span className="text-[#ffd452]">AETHER VII</span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#4ade80] shadow-[0_0_5px_#4ade80]" />
              <span className="h-0.5 w-1.5 bg-[#ffd452]" />
              <span className="h-2 w-2 rounded-full bg-[#56d4ff] shadow-[0_0_5px_#56d4ff]" />
              <span className="h-2 w-2 rounded-full bg-[#ef4444] shadow-[0_0_5px_#ef4444]" />
            </span>
          </div>

          {/* Menu Rows with SVG White Gloved-Hand Pointer */}
          <div className="space-y-1 font-mono text-[10px] font-semibold tracking-[0.08em]">
            <div className="flex items-center gap-1.5 rounded-[2px] bg-white/12 px-1 py-0.5 text-[#ffd452]">
              <svg
                viewBox="0 0 32 22"
                fill="none"
                className="h-3.5 w-5 shrink-0 drop-shadow-[1px_1px_0_rgba(0,6,20,0.9)]"
                aria-hidden="true"
              >
                <rect
                  x="1.5"
                  y="6.5"
                  width="5"
                  height="9"
                  rx="1"
                  fill="#56d4ff"
                  stroke="#060913"
                  strokeWidth="1.6"
                />
                <path
                  d="M6.5 7H17.5C18.8 7 19.6 5.4 18.6 4.2L16.5 2.4C15.8 1.8 16.3 1 17.3 1H20C21.5 1 22.8 2.1 23.6 3.5L25.5 6.8H29C30.1 6.8 31 7.6 31 8.8C31 10 30.1 10.8 29 10.8H22.2V12.6H25.2C26.2 12.6 26.8 13.3 26.8 14.2C26.8 15.1 26.2 15.7 25.2 15.7H21.2V17.3H23.2C24.1 17.3 24.6 17.9 24.6 18.7C24.6 19.6 24 20.2 23 20.2H12.2C9.2 20.2 6.5 18 6.5 15V7Z"
                  fill="#ffffff"
                  stroke="#060913"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
              </svg>
              <span>NEW GAME</span>
            </div>

            <div className="flex items-center gap-1.5 px-1 py-0.5 text-[#cfe0ff]/85">
              <span className="inline-block w-5 shrink-0" aria-hidden="true" />
              <span>CONTINUE</span>
            </div>

            <div className="flex items-center gap-1.5 px-1 py-0.5 text-[#cfe0ff]/65">
              <span className="inline-block w-5 shrink-0" aria-hidden="true" />
              <span>ORB MATRIX</span>
            </div>
          </div>

          {/* Mini ATB Charge Bar */}
          <div className="mt-2.5 border-t border-white/20 pt-2">
            <div className="mb-1 flex items-center justify-between font-mono text-[8px] tracking-[0.12em]">
              <span className="text-[#cfe0ff]">ATB</span>
              <span className="text-[#6ee0ff]">READY 100%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-[2px] border border-[#e8f0ff]/60 bg-[#040a1a]">
              <div
                style={{
                  width: "100%",
                  background: "linear-gradient(90deg, #1d64f2 0%, #56d4ff 62%, #ffd452 100%)",
                }}
                className="h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom palette & movement footer */}
      <div className="flex items-center justify-between border-t border-[#e8f0ff]/18 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6ee0ff]">
        <span>PS1 JRPG · COBALT</span>
        <span>#003399</span>
      </div>
    </div>
  );
}
