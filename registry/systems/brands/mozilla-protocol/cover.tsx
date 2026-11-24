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
        color: "#000000",
      }}
      className={`${shellClass} ring-1 ring-[#cdcdd4] ring-inset`}
    >
      {/* Top catalog & vibrant Protocol triad bars */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#5e5e72]">
          {catalogNo}
        </span>
        <div className="flex items-center gap-1">
          <span className="h-2.5 w-4 rounded-[2px] bg-[#7542e5]" />
          <span className="h-2.5 w-4 rounded-[2px] bg-[#ff4f5e]" />
          <span className="h-2.5 w-4 rounded-[2px] bg-[#0060df]" />
        </div>
      </div>

      {/* Center Zilla Slab black-highlight strips + OpenWeb Shield SVG + 4px hard-edged card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-1">
            <div>
              <span
                style={{ fontFamily: '"Zilla Slab", Georgia, serif' }}
                className="inline-block rounded-[2px] bg-[#000000] px-2 py-0.5 text-[21px] leading-[1.08] font-bold tracking-[-0.02em] text-[#ffffff]"
              >
                Open web
              </span>
            </div>
            <div>
              <span
                style={{ fontFamily: '"Zilla Slab", Georgia, serif' }}
                className="inline-block rounded-[2px] bg-[#7542e5] px-2 py-0.5 text-[21px] leading-[1.08] font-bold tracking-[-0.02em] text-[#ffffff]"
              >
                by default.
              </span>
            </div>
          </div>

          {/* Geometric OpenWeb Shield Vector Emblem */}
          <svg viewBox="0 0 48 52" className="h-12 w-11 shrink-0" fill="none" aria-hidden="true">
            <path
              d="M24 3L43 10V25C43 36.5 34.8 45.2 24 49C13.2 45.2 5 36.5 5 25V10L24 3Z"
              fill="#f2ecff"
              stroke="#000000"
              strokeWidth="2.4"
              strokeLinejoin="miter"
            />
            <path d="M24 9L37 14V25C37 33 31.4 39.5 24 42.5V9Z" fill="#7542e5" fillOpacity="0.22" />
            <circle cx="24" cy="24" r="7" stroke="#000000" strokeWidth="2" />
            <path
              d="M21 24L23.2 26.4L27.5 21.8"
              stroke="#ff4f5e"
              strokeWidth="2.4"
              strokeLinecap="square"
            />
          </svg>
        </div>

        {/* Sharp 4px hard-edged Privacy Shield Audit card */}
        <div
          style={{ boxShadow: "4px 4px 0 0 #000000" }}
          className="rounded-[4px] border-2 border-[#000000] bg-[#f9f9fa] p-2.5"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[9px] font-bold tracking-[0.08em] text-[#000000] uppercase">
              SHIELD AUDIT
            </span>
            <span className="rounded-[2px] bg-[#ff4f5e] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#ffffff]">
              14 BLOCKED
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-12 font-mono text-[8px] font-semibold text-[#42425a]">TRACK</span>
              <div className="h-2 flex-1 rounded-[2px] bg-[#ededf0]">
                <div className="h-2 w-[78%] rounded-[2px] bg-[#7542e5]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-12 font-mono text-[8px] font-semibold text-[#42425a]">FINGER</span>
              <div className="h-2 flex-1 rounded-[2px] bg-[#ededf0]">
                <div className="h-2 w-[52%] rounded-[2px] bg-[#ff4f5e]" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-12 font-mono text-[8px] font-semibold text-[#42425a]">COOKIE</span>
              <div className="h-2 flex-1 rounded-[2px] bg-[#ededf0]">
                <div className="h-2 w-[90%] rounded-[2px] bg-[#0060df]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t-2 border-[#000000] pt-2.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#42425a]">
        <span>ZILLA SLAB · 4PX</span>
        <span className="text-[#7542e5]">#7542E5</span>
      </div>
    </div>
  );
}
