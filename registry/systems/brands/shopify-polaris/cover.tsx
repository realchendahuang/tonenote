export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#1a1a1a", color: "#303030" }}
      className={`${shellClass} overflow-hidden ring-1 ring-black/15 ring-inset`}
    >
      {/* Signature #1a1a1a Shopify Admin Global Top Bar with Centered ⌘K Search */}
      <div className="-mx-5 -mt-5 mb-2 flex items-center justify-between gap-2 bg-[#1a1a1a] px-4 py-2 text-white">
        <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#b5b5b5]">{catalogNo}</span>
        <div className="flex flex-1 items-center justify-between rounded-[7px] border border-white/12 bg-[#303030] px-2.5 py-1 text-[9px] text-[#b5b5b5]">
          <span className="truncate">Search orders, SKUs…</span>
          <span className="font-mono text-[8.5px] text-white/70">⌘K</span>
        </div>
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#047b5d] text-[8.5px] font-bold text-white">
          KG
        </span>
      </div>

      {/* Rounded Admin Frame: #ebebeb Sidebar + #f1f1f1 Stone Canvas */}
      <div className="my-auto grid flex-1 grid-cols-12 overflow-hidden rounded-[11px] bg-[#f1f1f1] ring-1 ring-black/8">
        {/* Mini Left Admin Rail */}
        <div className="col-span-4 space-y-1.5 border-r border-[#e3e3e3] bg-[#ebebeb] p-2 text-[9px] font-medium text-[#616161]">
          <div className="rounded-[6px] bg-white px-2 py-1 font-semibold text-[#1a1a1a] shadow-[0_1px_0_rgba(0,0,0,0.06)]">
            Home
          </div>
          <div className="flex items-center justify-between px-2 py-0.5">
            <span>Orders</span>
            <span className="rounded-full bg-[#dadada] px-1.5 font-mono text-[8px] font-bold text-[#303030]">
              3
            </span>
          </div>
          <div className="px-2 py-0.5">Products</div>
          <div className="px-2 py-0.5">Analytics</div>
          <div className="px-2 py-0.5">Finances</div>
        </div>

        {/* Right Stone Workspace + Micro-Bevel White GMV Card */}
        <div className="col-span-8 p-2.5">
          <div
            style={{
              boxShadow:
                "0 1px 0 0 rgba(0,0,0,0.08), inset 0 1px 0 0 rgba(255,255,255,0.8), 0 0 0 1px rgba(0,0,0,0.06)",
            }}
            className="space-y-2 rounded-[9px] bg-white p-2.5"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="text-[9px] font-medium text-[#616161]">Total sales</span>
              <span className="rounded-full bg-[#affebf] px-1.5 py-0.5 text-[8px] font-semibold text-[#014b40]">
                +14.2%
              </span>
            </div>
            <div className="flex items-end justify-between gap-2">
              <div className="font-mono text-[16px] leading-none font-bold tracking-[-0.03em] text-[#1a1a1a] tabular-nums">
                $128,450
              </div>
              <svg viewBox="0 0 58 20" className="h-5 w-14 shrink-0" fill="none" aria-hidden="true">
                <polyline
                  points="1,16 10,13 19,14 29,9 39,10 48,4 57,3"
                  stroke="#005bd3"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex items-center gap-1.5 pt-0.5">
              <span
                style={{
                  background: "linear-gradient(180deg, #3c3c3c 0%, #262626 100%)",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.24), 0 1px 2px rgba(0,0,0,0.25)",
                }}
                className="flex-1 rounded-[6px] py-1 text-center text-[9px] font-semibold text-white"
              >
                Fulfill batch
              </span>
              <span className="rounded-[6px] border border-[#cccccc] bg-white px-2 py-1 text-[9px] font-medium text-[#303030]">
                Export
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dark Admin Footer Spec */}
      <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#b5b5b5]">
        <span>POLARIS · ADMIN</span>
        <span className="text-[#affebf]">#047B5D</span>
      </div>
    </div>
  );
}
