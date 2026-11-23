export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#f5f4ef", color: "#0d0d0d" }}
      className={`${shellClass} ring-1 ring-[#0d0d0d]/15 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#52524e]">{catalogNo}</span>
        <span className="font-mono text-[10px] tracking-[0.12em] text-[#52524e]">CH · 1957</span>
      </div>

      <div className="my-auto grid grid-cols-12 items-center gap-2 border-y border-[#0d0d0d]/25 py-4">
        <div className="col-span-7 space-y-2.5">
          <div className="text-[34px] leading-[0.92] font-bold tracking-[-0.045em] text-[#0d0d0d] sm:text-[38px]">
            Grid
            <br />
            Order.
          </div>
          <div className="font-mono text-[9px] tracking-[0.16em] text-[#52524e]">01 / 02 / 03</div>
        </div>

        <div className="col-span-5 flex items-center justify-end" aria-hidden="true">
          <svg viewBox="0 0 88 88" className="h-20 w-20 sm:h-24 sm:w-24">
            <rect x="40" y="6" width="42" height="42" fill="#0d0d0d" />
            <circle cx="38" cy="52" r="28" fill="#e10600" />
            <rect x="68" y="54" width="14" height="28" fill="#0047ab" />
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#0d0d0d]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#52524e]">
        <span>SWISS · 12-COL</span>
        <span>#E10600</span>
      </div>
    </div>
  );
}
