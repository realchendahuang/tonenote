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
        color: "#f8e9d6",
      }}
      className={`${shellClass} ring-1 ring-white/15 ring-inset`}
    >
      {/* Top Sleeve Metadata */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#ff9966]">{catalogNo}</span>
        <span className="tracking-[0.12em] text-[#99ccff]">NCC-407 · LCARS</span>
      </div>

      {/* Centerpiece: Iconic Swept L-Elbow LCARS Starship Console */}
      <div className="my-auto flex w-full flex-col py-1.5" aria-hidden="true">
        {/* Top Swept Peach L-Elbow + Segmented Rail + Inner Concave Fillet */}
        <div className="flex w-full items-stretch">
          <div
            style={{
              backgroundColor: "#ff9966",
              borderRadius: "24px 0 0 0",
              color: "#000000",
            }}
            className="flex h-9 w-11 shrink-0 items-end justify-end pr-1.5 pb-1 font-mono text-[7.5px] font-bold"
          >
            407
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-4 w-full items-stretch gap-1">
              <div style={{ backgroundColor: "#ff9966" }} className="h-full w-4 shrink-0" />
              <div style={{ backgroundColor: "#ffaa00" }} className="h-full flex-1" />
              <div style={{ backgroundColor: "#cc99cc" }} className="h-full w-6 shrink-0" />
              <div
                style={{
                  backgroundColor: "#99ccff",
                  borderRadius: "0 9999px 9999px 0",
                }}
                className="h-full w-5 shrink-0"
              />
            </div>
            {/* Concave Inner Black Inverse Fillet */}
            <div className="flex items-start justify-between">
              <div style={{ backgroundColor: "#ff9966" }} className="relative h-3 w-3 shrink-0">
                <div
                  style={{
                    backgroundColor: "#000000",
                    borderRadius: "12px 0 0 0",
                  }}
                  className="absolute inset-0"
                />
              </div>
              <span className="pt-0.5 pr-0.5 font-mono text-[7.5px] tracking-[0.12em] text-[#ffaa00]">
                SD 40782.4
              </span>
            </div>
          </div>
        </div>

        {/* Middle Vertical Segmented Spine + Condensed Readout & Telemetry Grid */}
        <div className="mt-1 flex w-full items-stretch">
          <div className="flex w-11 shrink-0 flex-col gap-1">
            <div
              style={{ backgroundColor: "#cc99cc", color: "#000000" }}
              className="flex h-6 items-end justify-end pr-1.5 pb-0.5 font-mono text-[7px] font-bold"
            >
              01
            </div>
            <div
              style={{ backgroundColor: "#99ccff", color: "#000000" }}
              className="flex h-6 items-end justify-end pr-1.5 pb-0.5 font-mono text-[7px] font-bold"
            >
              02
            </div>
            <div
              style={{ backgroundColor: "#ffaa00", color: "#000000" }}
              className="flex flex-1 items-end justify-end pr-1.5 pb-0.5 font-mono text-[7px] font-bold"
            >
              03
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-1.5 pl-2.5">
            <div className="flex items-baseline justify-between gap-1">
              <span
                style={{ fontFamily: '"Antonio", "Oswald", sans-serif' }}
                className="text-[19px] leading-none font-bold tracking-[0.06em] text-[#ff9966]"
              >
                LCARS 407
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[7.5px] font-semibold text-[#ff7a70]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#cc4444]" />
                OPS
              </span>
            </div>

            {/* Tabular Telemetry Numerals */}
            <div className="grid grid-cols-3 gap-x-1.5 gap-y-0.5 font-mono text-[8px] font-semibold">
              <span className="text-[#ff9966]">407-82</span>
              <span className="text-[#99ccff]">994-10</span>
              <span className="text-[#ffaa00]">018-44</span>
              <span className="text-[#cc99cc]">772-09</span>
              <span className="text-[#ff9966]">615-31</span>
              <span className="text-[#99ccff]">880-24</span>
            </div>

            {/* Segmented Power Bars */}
            <div className="space-y-1">
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#181822]">
                <div style={{ width: "84%", backgroundColor: "#ff9966" }} className="h-full" />
              </div>
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#181822]">
                <div style={{ width: "68%", backgroundColor: "#99ccff" }} className="h-full" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Swept Lavender L-Elbow + Concave Fillet + Footer Rail */}
        <div className="mt-1 flex w-full items-stretch">
          <div
            style={{
              backgroundColor: "#cc99cc",
              borderRadius: "0 0 0 24px",
              color: "#000000",
            }}
            className="flex h-7 w-11 shrink-0 items-start justify-end pt-1 pr-1.5 font-mono text-[7px] font-bold"
          >
            END
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-end">
            <div style={{ backgroundColor: "#cc99cc" }} className="relative h-3 w-3 shrink-0">
              <div
                style={{
                  backgroundColor: "#000000",
                  borderRadius: "0 0 0 12px",
                }}
                className="absolute inset-0"
              />
            </div>
            <div className="flex h-3.5 w-full items-stretch gap-1">
              <div style={{ backgroundColor: "#cc99cc" }} className="h-full w-6 shrink-0" />
              <div style={{ backgroundColor: "#99ccff" }} className="h-full w-9 shrink-0" />
              <div style={{ backgroundColor: "#ffaa00" }} className="h-full flex-1" />
              <div
                style={{
                  backgroundColor: "#ff9966",
                  borderRadius: "0 9999px 9999px 0",
                }}
                className="h-full w-5 shrink-0"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sleeve Footer */}
      <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#ff9966]">
        <span>LCARS · STARSHIP</span>
        <span>#FF9966</span>
      </div>
    </div>
  );
}
