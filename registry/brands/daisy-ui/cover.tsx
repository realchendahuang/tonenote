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
        backgroundColor: "#f3f4f8",
        color: "#181d27",
        fontFamily:
          '"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d8dce8] ring-inset`}
    >
      {/* Top Catalog & 4-Role Semantic Indicator Dots */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#535b6e]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d8dce8] bg-[#ffffff] px-2.5 py-0.5 text-[9px] font-semibold text-[#181d27]">
          <span className="h-2 w-2 rounded-full bg-[#4f39f6]" />
          <span className="h-2 w-2 rounded-full bg-[#c81e6b]" />
          <span className="h-2 w-2 rounded-full bg-[#007a6c]" />
          <span className="ml-0.5 text-[#3f28d4]">SEMANTIC</span>
        </span>
      </div>

      {/* Center: Tactile Component Stack & Browser/Terminal Mockup */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[8.5px] font-semibold tracking-[0.12em] text-[#535b6e] uppercase">
              PETALKIT · TAILWIND V4
            </div>
            <div className="mt-0.5 text-[22px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#181d27]">
              daisyUI Roles
            </div>
          </div>
          {/* Clean-room 4-Petal Semantic Mark */}
          <svg viewBox="0 0 32 32" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
            <rect x="2" y="2" width="12.5" height="12.5" rx="4.5" fill="#4f39f6" />
            <rect x="17.5" y="2" width="12.5" height="12.5" rx="4.5" fill="#c81e6b" />
            <rect x="2" y="17.5" width="12.5" height="12.5" rx="4.5" fill="#007a6c" />
            <rect x="17.5" y="17.5" width="12.5" height="12.5" rx="4.5" fill="#1e232e" />
          </svg>
        </div>

        {/* Clean Base-100 Card with Tactile Semantic Badges & Chunky Toggles */}
        <div className="space-y-2 rounded-[12px] border border-[#d8dce8] bg-[#ffffff] p-2.5 shadow-[0_8px_20px_-12px_rgba(24,29,39,0.16)]">
          {/* Expressive Semantic Button Strip */}
          <div className="grid grid-cols-4 gap-1 text-[8px] font-bold">
            <span className="rounded-[7px] bg-[#4f39f6] py-1 text-center text-[#ffffff]">
              primary
            </span>
            <span className="rounded-[7px] bg-[#c81e6b] py-1 text-center text-[#ffffff]">
              second
            </span>
            <span className="rounded-[7px] bg-[#007a6c] py-1 text-center text-[#ffffff]">
              accent
            </span>
            <span className="rounded-[7px] bg-[#1e232e] py-1 text-center text-[#f8fafc]">
              neutral
            </span>
          </div>

          {/* Chunky Tactile Toggle & Soft Role Badges */}
          <div className="flex items-center justify-between gap-2 rounded-[8px] bg-[#f3f4f8] px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-4 w-7 items-center justify-end rounded-full border border-[#4f39f6] bg-[#4f39f6] p-0.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffffff]" />
              </span>
              <span className="inline-flex h-4 w-7 items-center justify-end rounded-full border border-[#007a6c] bg-[#007a6c] p-0.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ffffff]" />
              </span>
            </div>
            <span className="rounded-full bg-[#e6e8f0] px-2 py-0.5 font-mono text-[8px] font-semibold text-[#181d27]">
              base-100/200/300
            </span>
          </div>

          {/* Signature Terminal Mockup Strip */}
          <div className="rounded-[8px] bg-[#1e232e] px-2.5 py-1.5 font-mono text-[8.5px] text-[#ecf0f6]">
            <span className="mr-1.5 text-[#5eead4]">$</span>
            <span>btn btn-primary rounded-field</span>
          </div>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div className="flex items-center justify-between border-t border-[#d8dce8] pt-2.5 font-mono text-[9.5px] font-medium tracking-[0.12em] text-[#535b6e]">
        <span>TACTILE · ROLES · MOCKUPS</span>
        <span className="font-bold text-[#3f28d4]">#4F39F6</span>
      </div>
    </div>
  );
}
