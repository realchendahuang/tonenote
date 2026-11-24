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
        backgroundColor: "#f5f6f7",
        color: "#1d2d3e",
        fontFamily: '"Inter", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#1d2d3e]/12 ring-inset`}
    >
      {/* Horizon ShellBar Miniature */}
      <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[#e5eaef] bg-[#ffffff] px-2.5 py-2 shadow-[0_0_2px_rgba(29,45,62,0.14),0_2px_6px_rgba(29,45,62,0.06)]">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-[#0070f2]">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M2 9L5.5 3.5L7.8 6.5L10 4V9H2Z" fill="#ffffff" />
              <circle cx="9.2" cy="3" r="1" fill="#ffffff" />
            </svg>
          </span>
          <span className="truncate font-mono text-[8.5px] font-bold tracking-[0.06em] text-[#1d2d3e]">
            {catalogNo}
          </span>
        </div>

        {/* Recessed Search Pill */}
        <div className="hidden flex-1 items-center gap-1 rounded-full border border-[#d5dce3] bg-[#f5f6f7] px-2 py-0.5 text-[7.5px] text-[#4a5f74] sm:flex">
          <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <circle cx="5.2" cy="5.2" r="3.6" stroke="#4a5f74" strokeWidth="1.4" />
            <path d="M8 8L10.5 10.5" stroke="#4a5f74" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span className="truncate">Search ERP...</span>
        </div>

        {/* Notification Bell + Avatar */}
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-[#eef1f4] text-[#1d2d3e]">
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M6 1.8C4.3 1.8 3.2 3 3.2 4.6V7L2.2 8.2H9.8L8.8 7V4.6C8.8 3 7.7 1.8 6 1.8Z"
                stroke="#1d2d3e"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <path
                d="M4.8 9.4C5.1 9.9 5.5 10.2 6 10.2C6.5 10.2 6.9 9.9 7.2 9.4"
                stroke="#1d2d3e"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#aa0808] font-mono text-[6px] font-bold text-[#ffffff]">
              3
            </span>
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e8f3ff] font-mono text-[7.5px] font-bold text-[#0054b8]">
            KW
          </span>
        </div>
      </div>

      {/* Launchpad My Home Centerpiece */}
      <div className="my-auto space-y-2 py-1.5">
        {/* Space Tabs Strip */}
        <div className="flex items-center gap-3 border-b border-[#e5eaef] px-1 text-[8px] font-bold">
          <span className="border-b-2 border-[#0064d9] pb-1 text-[#0064d9]">My Home</span>
          <span className="pb-1 text-[#4a5f74]">Procurement</span>
          <span className="pb-1 text-[#4a5f74]">Logistics</span>
        </div>

        {/* Two Semantic KPI Tiles with Mini SVG Bar Charts */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[12px] border border-[#e5eaef] bg-[#ffffff] p-2.5 shadow-[0_0_2px_rgba(29,45,62,0.14),0_4px_10px_rgba(29,45,62,0.06)]">
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[8px] font-semibold text-[#4a5f74]">
                OTIF Delivery
              </span>
              <span className="rounded-full bg-[#e9f6ec] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#1e5f32]">
                ▲ +2.1%
              </span>
            </div>
            <div className="mt-1.5 flex items-end justify-between gap-1">
              <span
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="font-mono text-[18px] leading-none font-extrabold tracking-[-0.02em] text-[#1e5f32] tabular-nums"
              >
                96.4%
              </span>
              <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden="true">
                <rect x="1" y="12" width="5" height="8" rx="1.5" fill="#d5dce3" />
                <rect x="8" y="9" width="5" height="11" rx="1.5" fill="#b8d9fb" />
                <rect x="15" y="10" width="5" height="10" rx="1.5" fill="#b8d9fb" />
                <rect x="22" y="5" width="5" height="15" rx="1.5" fill="#0070f2" />
                <rect x="29" y="2" width="5" height="18" rx="1.5" fill="#256f3a" />
              </svg>
            </div>
          </div>

          <div className="rounded-[12px] border border-[#e5eaef] bg-[#ffffff] p-2.5 shadow-[0_0_2px_rgba(29,45,62,0.14),0_4px_10px_rgba(29,45,62,0.06)]">
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[8px] font-semibold text-[#4a5f74]">Open Spend</span>
              <span className="rounded-full bg-[#fff3e4] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#8d3c00]">
                3 Hold
              </span>
            </div>
            <div className="mt-1.5 flex items-end justify-between gap-1">
              <span
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="font-mono text-[18px] leading-none font-extrabold tracking-[-0.02em] text-[#1d2d3e] tabular-nums"
              >
                €1.84M
              </span>
              <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden="true">
                <rect x="1" y="8" width="5" height="12" rx="1.5" fill="#0064d9" />
                <rect x="8" y="4" width="5" height="16" rx="1.5" fill="#0070f2" />
                <rect x="15" y="11" width="5" height="9" rx="1.5" fill="#d5dce3" />
                <rect x="22" y="7" width="5" height="13" rx="1.5" fill="#c35500" />
                <rect x="29" y="13" width="5" height="7" rx="1.5" fill="#aa0808" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bottom Object Status PO Strip */}
        <div className="rounded-[12px] border border-[#d5dce3] bg-[#ffffff] p-2.5 shadow-[0_0_2px_rgba(29,45,62,0.12),0_4px_10px_rgba(29,45,62,0.05)]">
          <div className="flex items-center justify-between border-b border-[#e5eaef] pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#0070f2]" />
              <span className="text-[8.5px] font-bold text-[#1d2d3e]">
                DE-MUC-04 · Supply Ledger
              </span>
            </div>
            <span className="rounded-[6px] bg-[#0064d9] px-2 py-0.5 font-mono text-[7.5px] font-bold text-[#ffffff]">
              Release
            </span>
          </div>
          <div className="mt-1.5 space-y-1.5 font-mono text-[8px]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#1d2d3e]">PO-88410</span>
              <span className="truncate font-sans text-[7.5px] text-[#4a5f74]">Servo Drive</span>
              <span className="font-semibold text-[#1d2d3e] tabular-nums">€412K</span>
              <span className="rounded-full bg-[#e9f6ec] px-1.5 py-0.5 font-bold text-[#1e5f32]">
                Approved
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-[#1d2d3e]">PO-88435</span>
              <span className="truncate font-sans text-[7.5px] text-[#4a5f74]">Spindle Kit</span>
              <span className="font-semibold text-[#1d2d3e] tabular-nums">€94K</span>
              <span className="rounded-full bg-[#ffeaea] px-1.5 py-0.5 font-bold text-[#aa0808]">
                Blocked
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Horizon Spec */}
      <div className="flex items-center justify-between border-t border-[#d5dce3] pt-2 font-mono text-[9px] font-semibold tracking-[0.1em] text-[#4a5f74]">
        <span>HORIZON · FIORI</span>
        <span className="inline-flex items-center gap-1.5 text-[#0064d9]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#0070f2]" />
          #0064D9
        </span>
      </div>
    </div>
  );
}
