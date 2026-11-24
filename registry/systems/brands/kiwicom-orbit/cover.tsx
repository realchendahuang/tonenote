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
        backgroundColor: "#f5f7f9",
        color: "#252a31",
        fontFamily: '"Roboto", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d6dee6] ring-inset`}
    >
      {/* Top Cloud Light Catalog & Kiwi Product Teal Strip */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#536378]">
          {catalogNo}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#00a58e]" />
          <span className="h-2 w-2 rounded-full bg-[#0169bc]" />
          <span className="h-2 w-2 rounded-full bg-[#f29b1d]" />
          <span className="h-2 w-2 rounded-full bg-[#252a31]" />
        </div>
      </div>

      {/* Center: Orbit Headline + Signature Multi-Leg Itinerary Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[23px] leading-[1.06] font-bold tracking-[-0.03em] text-[#252a31] sm:text-[25px]">
          Orbit
          <br />
          <span className="text-[#006e5e]">itinerary.</span>
        </div>

        {/* Clean White Orbit Itinerary Card */}
        <div
          style={{
            boxShadow: "0 4px 14px rgba(37, 42, 49, 0.1), 0 0 0 1px #d6dee6",
          }}
          className="space-y-2 rounded-[10px] bg-[#ffffff] p-2.5"
        >
          {/* Route Clock & Dashed Multi-Leg Connector */}
          <div className="flex items-center justify-between gap-1.5">
            <div>
              <div className="font-mono text-[11px] font-bold text-[#252a31]">08:40</div>
              <div className="font-mono text-[8.5px] font-semibold text-[#536378]">PRG</div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-center px-1">
              <span className="font-mono text-[7.5px] font-semibold text-[#006e5e]">
                1 stop · ZRH
              </span>
              <div className="my-1 flex w-full items-center gap-1">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a58e]" />
                <span className="h-[1.5px] flex-1 border-t border-dashed border-[#00a58e]" />
                <span className="h-1.5 w-1.5 shrink-0 rounded-full border border-[#00a58e] bg-[#ffffff]" />
                <span className="h-[1.5px] flex-1 border-t border-dashed border-[#00a58e]" />
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00a58e]" />
              </div>
              <span className="font-mono text-[7.5px] text-[#536378]">14h 35m</span>
            </div>

            <div className="text-right">
              <div className="font-mono text-[11px] font-bold text-[#252a31]">23:15</div>
              <div className="font-mono text-[8.5px] font-semibold text-[#536378]">NRT</div>
            </div>
          </div>

          {/* Baggage / Carrier Badges + AA Product Teal CTA */}
          <div className="flex items-center justify-between gap-1.5 border-t border-[#e8edf1] pt-2">
            <div className="flex items-center gap-1">
              <span className="rounded-full bg-[#e3f6f3] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#006e5e]">
                8kg BAG
              </span>
              <span className="rounded-full bg-[#e5f2fc] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#015ca6]">
                PROTECTED
              </span>
            </div>
            <span className="inline-flex h-[22px] shrink-0 items-center rounded-[6px] bg-[#007f6d] px-2 font-mono text-[8.5px] font-bold text-[#ffffff]">
              €428
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Orbit Spec Strip */}
      <div className="flex items-center justify-between border-t border-[#d6dee6] pt-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#536378]">
        <span>ORBIT · TRAVEL</span>
        <span className="text-[#006e5e]">#00A58E</span>
      </div>
    </div>
  );
}
