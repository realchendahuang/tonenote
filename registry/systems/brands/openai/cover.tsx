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
        color: "#0d0d0d",
      }}
      className={`${shellClass} ring-1 ring-[#e5e5e5] ring-inset`}
    >
      {/* Top catalog bar & subtle #10a37f API health dot */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#686868]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f4f4] px-2 py-0.5 text-[9px] font-medium text-[#5d5d5d]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10a37f]" />
          <span>API 99.98%</span>
        </span>
      </div>

      {/* Center airy conversation & 24px composer capsule */}
      <div className="my-auto space-y-3 py-1">
        <div className="space-y-1.5">
          <div className="flex justify-end">
            <span className="rounded-[18px] bg-[#f4f4f4] px-3 py-1.5 text-[11px] font-medium text-[#0d0d0d]">
              Draft a clean spec.
            </span>
          </div>
          <div className="flex items-start gap-2 pt-0.5">
            <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true">
              <circle cx="10" cy="10" r="8.5" stroke="#0d0d0d" strokeWidth="1.5" fill="none" />
              <circle cx="10" cy="10" r="3" fill="#0d0d0d" />
            </svg>
            <div className="space-y-1 text-[11px] leading-[1.45] text-[#0d0d0d]">
              <p
                style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
                className="font-medium"
              >
                Clarity first: pure canvas, crisp ink, zero chrome noise
                <span className="ml-1 inline-block h-2 w-2 rounded-full bg-[#0d0d0d] align-middle" />
              </p>
            </div>
          </div>
        </div>

        {/* Signature 24px Composer Capsule with Search/Canvas pills + #0d0d0d send disc */}
        <div className="space-y-2 rounded-[22px] border border-[#e5e5e5] bg-[#f4f4f4] p-2.5 shadow-[0_2px_10px_rgba(13,13,13,0.04)]">
          <div className="truncate px-1 text-[11px] text-[#5d5d5d]">Ask anything…</div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              <span className="rounded-full border border-[#dcdcdc] bg-[#ffffff] px-2 py-0.5 text-[9px] font-medium text-[#5d5d5d]">
                Search
              </span>
              <span className="rounded-full bg-[#0d0d0d] px-2 py-0.5 text-[9px] font-medium text-[#ffffff]">
                Canvas
              </span>
            </div>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d0d0d] text-[#ffffff]">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" aria-hidden="true">
                <path
                  d="M8 12.5V3.5M8 3.5L4.5 7M8 3.5L11.5 7"
                  stroke="#ffffff"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#ececec] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#686868]">
        <span>24PX · CANVAS</span>
        <span>#0D0D0D</span>
      </div>
    </div>
  );
}
