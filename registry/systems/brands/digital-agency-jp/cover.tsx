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
        color: "#1a1a1c",
        fontFamily:
          '"Noto Sans JP", "Noto Sans SC", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#0017c1]/18 ring-inset`}
    >
      {/* Top Digital Sea Blue civic discipline band */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 bg-[#0017c1]"
      />

      {/* Top catalog & DADS badge row */}
      <div
        style={{ fontFamily: '"Noto Sans Mono", ui-monospace, monospace' }}
        className="flex items-center justify-between pt-1.5 text-[10px]"
      >
        <span className="font-semibold tracking-[0.14em] text-[#66666c]">{catalogNo}</span>
        <span className="rounded-[4px] bg-[#e8f1fe] px-2 py-0.5 text-[9px] font-bold tracking-[0.06em] text-[#0017c1]">
          DADS · COLOR 2.0
        </span>
      </div>

      {/* Centerpiece: Mirai Municipal Digital Desk + Double Yellow-Black Focus + Stepper */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="text-[9.5px] font-bold tracking-[0.06em] text-[#0017c1]">
              MIRAI MUNICIPAL DESK
            </div>
            <div className="mt-0.5 text-[20px] leading-[1.2] font-bold tracking-[-0.02em] text-[#1a1a1c] sm:text-[22px]">
              未来市デジタル窓口
            </div>
          </div>
          {/* Clean-room geometric municipal window-grid civic emblem */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 32 32"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="7" fill="#0017c1" />
            <rect x="6" y="6" width="8.5" height="8.5" rx="2" fill="#ffffff" />
            <rect x="17.5" y="6" width="8.5" height="8.5" rx="2" fill="#ffd43d" />
            <rect x="6" y="17.5" width="20" height="8.5" rx="2" fill="#ffffff" fillOpacity="0.92" />
            <rect x="9" y="20.5" width="10" height="2.5" rx="1" fill="#0017c1" />
          </svg>
        </div>

        {/* Structured Civic Field with Signature DADS Double Yellow-Black Focus Ring */}
        <div className="space-y-2 rounded-[8px] border border-[#cccccc] bg-[#f2f2f2] p-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-[#1a1a1c]">住民票・申請番号</span>
              <span className="rounded-[4px] bg-[#ec0000] px-1.5 py-0.5 text-[8.5px] font-bold text-[#ffffff]">
                必須
              </span>
            </div>
            <span className="rounded-[4px] border border-[#66666c] bg-[#ffffff] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#4d4d52]">
              任意
            </span>
          </div>

          {/* Iconic Japanese Civic Double Focus Outline (#1a1a1c 2px inner + #ffd43d outer) */}
          <div
            style={{
              boxShadow: "0 0 0 2px #1a1a1c, 0 0 0 5px #ffd43d",
              fontFamily: '"Noto Sans Mono", ui-monospace, monospace',
            }}
            className="flex items-center justify-between rounded-[6px] bg-[#ffffff] px-2.5 py-1.5 text-[10px] font-semibold text-[#1a1a1c]"
          >
            <span>MIR-2026-0419</span>
            <span className="rounded-[3px] bg-[#ffd43d] px-1.5 py-0.5 text-[8px] font-extrabold text-[#1a1a1c]">
              FOCUS
            </span>
          </div>
        </div>

        {/* Civic Service Spot Row + Step-by-Step Procedure Tracker */}
        <div className="flex items-center justify-between gap-1.5 pt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#197a4b] font-mono text-[9px] font-bold text-[#ffffff]">
              1
            </span>
            <span className="h-[2px] w-4 bg-[#0017c1]" />
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0017c1] font-mono text-[9px] font-bold text-[#ffffff]">
              2
            </span>
            <span className="h-[2px] w-4 bg-[#cccccc]" />
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#66666c] bg-[#ffffff] font-mono text-[9px] font-bold text-[#4d4d52]">
              3
            </span>
          </div>
          <span className="rounded-[6px] bg-[#0017c1] px-2.5 py-1 text-[9.5px] font-bold text-[#ffffff]">
            次へ進む →
          </span>
        </div>
      </div>

      {/* Footer spec line */}
      <div
        style={{ fontFamily: '"Noto Sans Mono", ui-monospace, monospace' }}
        className="flex items-center justify-between border-t border-[#e6e6e6] pt-2.5 text-[10px] font-semibold tracking-[0.08em] text-[#66666c]"
      >
        <span>NOTO SANS JP</span>
        <span className="text-[#0017c1]">#0017C1</span>
      </div>
    </div>
  );
}
