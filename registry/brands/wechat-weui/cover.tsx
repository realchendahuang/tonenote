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
        backgroundColor: "#ededed",
        color: "#191919",
      }}
      className={`${shellClass} ring-1 ring-[#191919]/10 ring-inset`}
    >
      {/* Top Catalog & Emerald AA Calibration Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#555555]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#07c160] px-2 py-0.5 text-[9px] font-bold text-[#052614]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#052614]" />
          <span>WEUI · #07C160</span>
        </span>
      </div>

      {/* Center Authentic Mobile Super-App Chat + Hairline Grouped Cells */}
      <div className="my-auto space-y-2 py-1">
        {/* Outgoing & Incoming Chat Bubbles */}
        <div className="space-y-1.5">
          <div className="flex items-start gap-1.5">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#435680] text-[8.5px] font-bold text-[#ffffff]">
              L
            </span>
            <div className="rounded-[6px] border border-[#e5e5e5] bg-[#ffffff] px-2.5 py-1 text-[9.5px] font-medium text-[#191919]">
              Q3 budget sheet ready?
            </div>
          </div>
          <div className="flex items-start justify-end gap-1.5">
            <div className="rounded-[6px] bg-[#95ec69] px-2.5 py-1 text-[9.5px] font-semibold text-[#111111]">
              Approved · 100% synced
            </div>
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-[#057a3d] text-[8.5px] font-bold text-[#ffffff]">
              B
            </span>
          </div>
        </div>

        {/* Hairline Grouped Cell Block */}
        <div className="overflow-hidden rounded-[8px] border border-[#e5e5e5] bg-[#ffffff] divide-y divide-[#e5e5e5] text-[10px]">
          <div className="flex items-center justify-between px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[3px] bg-[#07c160]" />
              <span className="font-semibold text-[#191919]">Mini Services</span>
            </div>
            <span className="font-mono text-[8.5px] text-[#555555]">4 active ›</span>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="font-medium text-[#191919]">Do Not Disturb</span>
            <span className="inline-flex h-4 w-7 items-center justify-end rounded-full bg-[#07c160] p-0.5">
              <span className="h-3 w-3 rounded-full bg-[#ffffff]" />
            </span>
          </div>
        </div>

        {/* Calibrated Primary 8px Action Button */}
        <div className="rounded-[8px] bg-[#057a3d] py-1.5 text-center text-[10px] font-semibold text-[#ffffff]">
          Confirm Action (AA 5.44:1)
        </div>
      </div>

      {/* Bottom Hairline Colophon */}
      <div className="flex items-center justify-between border-t border-[#d8d8d8] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#555555]">
        <span>#EDEDED · CELLS</span>
        <span className="font-bold text-[#046b35]">#07C160 / AA</span>
      </div>
    </div>
  );
}
