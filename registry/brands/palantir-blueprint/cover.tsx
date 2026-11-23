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
        backgroundColor: "#1c2127",
        color: "#f6f7f9",
      }}
      className={`${shellClass} ring-1 ring-[#383e47] ring-inset`}
    >
      {/* Top Catalog & Desktop Intent Strip */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#a2acb9]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-[2px] bg-[#2d72d2]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#1c6e42]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#ec9a3c]" />
          <span className="h-2 w-2 rounded-[2px] bg-[#c23030]" />
        </div>
      </div>

      {/* Center Ultra-Dense Desktop Workbench Emblem */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[24px] leading-[1.06] font-semibold tracking-[-0.03em] text-[#f6f7f9] sm:text-[26px]">
          Ontology
          <br />
          <span className="text-[#8abbff]">workbench.</span>
        </div>

        {/* 30px Beveled Toolbar + Inset Query + Graph Card */}
        <div
          style={{
            boxShadow: "0 0 0 1px #383e47, 0 4px 14px rgba(0, 0, 0, 0.45)",
          }}
          className="space-y-2 rounded-[4px] bg-[#252a31] p-2.5"
        >
          {/* Compact Beveled Toolbar Strip */}
          <div className="flex items-center justify-between gap-1.5">
            <div
              style={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.55)" }}
              className="flex h-[22px] min-w-0 flex-1 items-center rounded-[3px] border border-[#383e47] bg-[#14181d] px-2 font-mono text-[8.5px] text-[#c5cbd3]"
            >
              <span className="truncate">rid.vessel.8841 · LINK=3</span>
            </div>
            <span
              style={{
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.4)",
              }}
              className="inline-flex h-[22px] shrink-0 items-center rounded-[3px] bg-[#2d72d2] px-2 font-mono text-[8.5px] font-semibold text-[#ffffff]"
            >
              RUN
            </span>
          </div>

          {/* Directed Ontology Graph & Monospace Tag Table */}
          <div className="grid grid-cols-12 items-center gap-2">
            <div className="col-span-7 rounded-[3px] border border-[#383e47] bg-[#171b21] p-1.5">
              <svg viewBox="0 0 116 48" className="h-11 w-full" aria-hidden="true">
                <line x1="20" y1="24" x2="58" y2="12" stroke="#4f5866" strokeWidth="1.2" />
                <line x1="20" y1="24" x2="58" y2="36" stroke="#4f5866" strokeWidth="1.2" />
                <line x1="58" y1="12" x2="96" y2="24" stroke="#8abbff" strokeWidth="1.4" />
                <line
                  x1="58"
                  y1="36"
                  x2="96"
                  y2="24"
                  stroke="#72ca9b"
                  strokeWidth="1.2"
                  strokeDasharray="2.5 2"
                />
                <rect
                  x="11"
                  y="17"
                  width="18"
                  height="14"
                  rx="2"
                  fill="#252a31"
                  stroke="#8abbff"
                  strokeWidth="1.2"
                />
                <rect
                  x="49"
                  y="5"
                  width="18"
                  height="14"
                  rx="2"
                  fill="#2d72d2"
                  stroke="#8abbff"
                  strokeWidth="1.2"
                />
                <rect
                  x="49"
                  y="29"
                  width="18"
                  height="14"
                  rx="2"
                  fill="#252a31"
                  stroke="#ec9a3c"
                  strokeWidth="1.2"
                />
                <rect
                  x="87"
                  y="17"
                  width="18"
                  height="14"
                  rx="2"
                  fill="#1c6e42"
                  stroke="#72ca9b"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            <div className="col-span-5 space-y-1">
              <div className="flex items-center justify-between rounded-[2px] bg-[#2f343c] px-1.5 py-0.5 font-mono text-[7.5px]">
                <span className="text-[#8abbff]">VESSEL</span>
                <span className="text-[#c5cbd3]">99.4%</span>
              </div>
              <div className="flex items-center justify-between rounded-[2px] bg-[#2f343c] px-1.5 py-0.5 font-mono text-[7.5px]">
                <span className="text-[#fbb360]">PORT-04</span>
                <span className="text-[#c5cbd3]">WARN</span>
              </div>
              <div className="flex items-center justify-between rounded-[2px] bg-[#2f343c] px-1.5 py-0.5 font-mono text-[7.5px]">
                <span className="text-[#72ca9b]">SYNC</span>
                <span className="text-[#c5cbd3]">14ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Desktop Spec Strip */}
      <div className="flex items-center justify-between border-t border-[#383e47] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#a2acb9]">
        <span>30PX · BEVEL</span>
        <span className="text-[#8abbff]">#1C2127</span>
      </div>
    </div>
  );
}
