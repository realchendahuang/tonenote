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
        backgroundColor: "#000000",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/12 ring-inset`}
    >
      {/* Top catalog metadata */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#78808d]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#16181c] px-2.5 py-0.5 text-[9px] font-semibold text-[#5cb0ff] ring-1 ring-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0075eb]" />
          METAL
        </span>
      </div>

      {/* Obsidian Balance + Sleek Virtual Card Centerpiece */}
      <div className="my-auto space-y-3 py-1">
        <div>
          <div className="font-mono text-[9px] tracking-[0.14em] text-[#78808d] uppercase">
            MAIN POCKET · USD
          </div>
          <div
            style={{ fontFamily: '"Barlow Condensed", "Plus Jakarta Sans", sans-serif' }}
            className="text-[38px] leading-[0.95] font-extrabold tracking-[-0.02em] text-[#ffffff] tabular-nums"
          >
            $28,490<span className="text-[22px] font-bold text-[#a4acb8]">.40</span>
          </div>
        </div>

        {/* Mini Brushed Metal Virtual Card */}
        <div
          style={{
            background: "linear-gradient(135deg, #21252d 0%, #3b4252 46%, #14161b 100%)",
          }}
          className="rounded-[14px] p-3 ring-1 ring-white/15"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] font-semibold tracking-[0.16em] text-white/80">
              VELOBANK NEO
            </span>
            <span className="h-3.5 w-5 rounded-[3px] bg-white/25 ring-1 ring-white/30" />
          </div>
          <div className="mt-3 flex items-end justify-between">
            <span className="font-mono text-[10px] tracking-[0.14em] text-white/75 tabular-nums">
              •••• 8419
            </span>
            <span className="rounded-full bg-[#ffffff] px-2.5 py-1 text-[9.5px] font-bold text-[#000000]">
              + Add money
            </span>
          </div>
        </div>
      </div>

      {/* Footer hairline spec */}
      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#78808d]">
        <span>NEO · OBSIDIAN</span>
        <span className="text-[#5cb0ff]">#0075EB</span>
      </div>
    </div>
  );
}
