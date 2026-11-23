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
      className={`${shellClass} ring-1 ring-black/10 ring-inset`}
    >
      {/* Top catalog line */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#5e5e5e]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#f6f6f6] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#276ef1]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#276ef1]" />4 MIN
        </span>
      </div>

      {/* Stark Monochrome Mobility Centerpiece */}
      <div className="my-auto space-y-3.5 py-1">
        <div
          style={{ fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}
          className="text-[30px] leading-[1.0] font-extrabold tracking-[-0.04em] text-black sm:text-[34px]"
        >
          Move
          <br />
          direct.
        </div>

        {/* Route timeline card in #f6f6f6 well */}
        <div className="space-y-2.5 rounded-[10px] bg-[#f6f6f6] p-3">
          <div className="flex items-stretch gap-2.5">
            <div className="flex flex-col items-center py-1">
              <span className="h-2 w-2 rounded-full bg-black" />
              <span className="my-0.5 w-[2px] flex-1 bg-[#276ef1]" />
              <span className="h-2 w-2 bg-black" />
            </div>
            <div className="min-w-0 flex-1 space-y-1.5 text-[10.5px] leading-tight">
              <div className="truncate font-semibold text-black">Central Station Gate B</div>
              <div className="truncate font-medium text-[#5e5e5e]">Harbor Tech Pier 4</div>
            </div>
            <div className="shrink-0 text-right font-mono text-[11px] font-bold text-black tabular-nums">
              $18.40
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[8px] bg-black px-3 py-2 text-[10.5px] font-semibold text-white">
            <span>Request MetroX</span>
            <span className="font-mono">→</span>
          </div>
        </div>
      </div>

      {/* Bottom hairline metadata */}
      <div className="flex items-center justify-between border-t border-[#e2e2e2] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5e5e5e]">
        <span>BASE · 8PX</span>
        <span>#000000</span>
      </div>
    </div>
  );
}
