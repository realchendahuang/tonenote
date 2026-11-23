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
        backgroundColor: "#faf9fb",
        color: "#2b2238",
      }}
      className={`${shellClass} overflow-hidden ring-1 ring-[#362d59]/15 ring-inset`}
    >
      {/* Top catalog & live APM signal */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#756c87]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#fdeceb] px-2 py-0.5 font-mono text-[9px] font-bold text-[#b9261a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#e03e2f]" />
          ERROR · 1.4K
        </span>
      </div>

      {/* Signature Split: Deep Plum Rail + Crisp Stacktrace Frame */}
      <div className="my-auto py-1">
        <div className="flex overflow-hidden rounded-[8px] border border-[#e1dce9] bg-[#ffffff] shadow-[0_2px_8px_rgba(44,36,71,0.08)]">
          {/* Deep Plum-Violet Sentry Rail Sliver */}
          <div
            style={{ backgroundColor: "#362d59" }}
            className="flex w-8 shrink-0 flex-col items-center gap-2 py-2.5"
          >
            <div className="h-3.5 w-3.5 rounded-[4px] bg-[#6c5fc7] ring-1 ring-white/25" />
            <div className="h-1 w-3.5 rounded-full bg-white/85" />
            <div className="h-1 w-3.5 rounded-full bg-white/35" />
            <div className="h-1 w-3.5 rounded-full bg-white/35" />
            <div className="mt-auto h-2 w-2 rounded-full bg-[#e03e2f]" />
          </div>

          {/* Issue & Stacktrace Surface */}
          <div className="min-w-0 flex-1 space-y-2 p-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] font-bold text-[#2b2238]">
                  TypeError
                </div>
                <div className="truncate text-[9.5px] font-medium text-[#544b66]">
                  checkout/ledger.ts · line 84
                </div>
              </div>
              {/* Event Frequency Mini Sparkline */}
              <svg viewBox="0 0 56 18" className="h-4 w-12 shrink-0" fill="none" aria-hidden="true">
                <polyline
                  points="1,15 9,14 17,12 24,13 31,7 39,9 46,3 55,5"
                  stroke="#6c5fc7"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="46" cy="3" r="2" fill="#e03e2f" />
              </svg>
            </div>

            {/* Highlighted Offending Stacktrace Source Snippet */}
            <div className="overflow-hidden rounded-[5px] border border-[#e1dce9] bg-[#f7f5fc] font-mono text-[8.5px] leading-[1.45] tabular-nums">
              <div className="flex gap-2 px-2 py-0.5 text-[#756c87]">
                <span>83</span>
                <span className="truncate">const row = tx.entries[idx];</span>
              </div>
              <div className="flex gap-2 border-l-2 border-[#e03e2f] bg-[#fef0ee] px-1.5 py-0.5 font-semibold text-[#b9261a]">
                <span>84</span>
                <span className="truncate">return row.ledgerId.trim();</span>
              </div>
              <div className="flex gap-2 px-2 py-0.5 text-[#756c87]">
                <span>85</span>
                <span className="truncate">{"}"}</span>
              </div>
            </div>

            {/* Action strip */}
            <div className="flex items-center justify-between pt-0.5">
              <span className="font-mono text-[8.5px] font-semibold text-[#116641] tabular-nums">
                99.84% crash-free
              </span>
              <span className="rounded-[5px] bg-[#6c5fc7] px-2 py-0.5 text-[9px] font-semibold text-white">
                Resolve
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between border-t border-[#e1dce9] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#756c87]">
        <span>PLUM · IRIS</span>
        <span>#362D59</span>
      </div>
    </div>
  );
}
