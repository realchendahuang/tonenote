export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#121212", color: "#ffffff" }}
      className={`${shellClass} ring-1 ring-white/14 ring-inset`}
    >
      {/* Acid editorial gradient accent bar */}
      <span
        aria-hidden="true"
        style={{ background: "linear-gradient(90deg, #5200ff 0%, #e5127d 55%, #3cff9e 100%)" }}
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5"
      />

      <div className="flex items-center justify-between pt-1 font-mono text-[10px]">
        <span className="tracking-[0.14em] text-white/60">{catalogNo}</span>
        <span className="bg-[#3cff9e] px-1.5 py-0.5 text-[9px] font-bold text-[#121212]">
          STREAM
        </span>
      </div>

      <div className="my-auto space-y-3 py-1">
        <div className="text-[36px] leading-[0.88] font-black tracking-[-0.05em] text-white uppercase sm:text-[40px]">
          THE
          <br />
          <span className="inline-block border-b-[4px] border-[#3cff9e] pb-0.5">FEED.</span>
        </div>

        <div className="border-l-[3px] border-[#e5127d] bg-[#1c1c1f] px-3 py-2">
          <div className="flex items-center justify-between font-mono text-[9px]">
            <span className="font-bold text-[#3cff9e]">09:42 · DISPATCH</span>
            <span className="text-[#a88bff]">#5200FF</span>
          </div>
          <div className="mt-1 text-[11px] leading-snug font-semibold text-white/90">
            High-voltage editorial newsprint.
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/60">
        <span>ACID · ZINE</span>
        <span>#5200FF</span>
      </div>
    </div>
  );
}
