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
        backgroundColor: "#f8f8f8",
        color: "#131313",
      }}
      className={`${shellClass} ring-1 ring-[#dadada] ring-inset`}
    >
      {/* Top Catalog & 4-Step Neutral Gray Swatch Ladder */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#595959]">{catalogNo}</span>
        <div className="flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-[3px] border border-[#dadada] bg-[#ffffff]" />
          <span className="h-2.5 w-2.5 rounded-[3px] border border-[#dadada] bg-[#f3f3f3]" />
          <span className="h-2.5 w-2.5 rounded-[3px] border border-[#b8b8b8] bg-[#e9e9e9]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3b63fb]" />
        </div>
      </div>

      {/* Center Spectrum 2 Creative Inspector + Pill CTA Emblem */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[24px] leading-[1.06] font-bold tracking-[-0.03em] text-[#131313] sm:text-[26px]">
          Chroma
          <br />
          precision.
        </div>

        {/* Floating Neutral Inspector Card */}
        <div className="space-y-2.5 rounded-[12px] border border-[#dadada] bg-[#ffffff] p-3 shadow-[0_2px_8px_rgba(19,19,19,0.06)]">
          {/* Layer & Gamut Bar */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-[6px] bg-[#edf1ff] text-[9px] font-bold text-[#2144d6]">
                P3
              </span>
              <span className="text-[10px] font-semibold text-[#131313]">Prism_Hero.svg</span>
            </div>
            <span className="rounded-[5px] bg-[#fcebf4] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#9b1c64]">
              88%
            </span>
          </div>

          {/* 4-Step Neutral Strip + Cobalt Opacity Slider */}
          <div className="space-y-1.5 rounded-[8px] bg-[#f3f3f3] p-2">
            <div className="flex items-center justify-between font-mono text-[8.5px] text-[#595959]">
              <span>OPACITY</span>
              <span className="font-semibold text-[#131313]">88% · 1440×900</span>
            </div>
            <div className="relative h-1.5 w-full rounded-full bg-[#e1e1e1]">
              <div className="h-1.5 w-[76%] rounded-full bg-[#3b63fb]" />
              <span className="absolute top-1/2 left-[76%] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#3b63fb] bg-[#ffffff] shadow-[0_0_0_2px_rgba(59,99,251,0.22)]" />
            </div>
          </div>

          {/* Dual Geometry Footer: 8px ActionButton + Full Pill Cobalt CTA */}
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="rounded-[8px] border border-[#dadada] bg-[#f3f3f3] px-2 py-1 text-[9px] font-semibold text-[#464646]">
              Inspect
            </span>
            <span className="rounded-full bg-[#3b63fb] px-3 py-1 text-[9px] font-semibold text-[#ffffff] shadow-[0_0_0_2px_#ffffff,0_0_0_3.5px_#3b63fb]">
              Export P3
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Spec Bar */}
      <div className="flex items-center justify-between border-t border-[#dadada] pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-[#595959]">
        <span>S2 · 4-GRAY · PILL</span>
        <span>#3B63FB</span>
      </div>
    </div>
  );
}
