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
        backgroundColor: "#101010",
        color: "#f5f3ee",
      }}
      className={`${shellClass} ring-1 ring-[#292927] ring-inset`}
    >
      {/* Top Engraved Catalog & Optical Crimson Calibration Dot */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#a19e95]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#3c3c39] bg-[#1a1a1a] px-2 py-0.5 text-[8.5px] font-semibold tracking-[0.14em] text-[#f5f3ee]">
          <span className="h-2 w-2 rounded-full bg-[#f03e52]" />
          <span>WETZLAR · 50MM</span>
        </span>
      </div>

      {/* Center Rangefinder Brightline Viewfinder HUD + Engraved Aperture/Shutter Scale */}
      <div className="my-auto space-y-2.5 py-1">
        {/* Rangefinder Optical Viewfinder Chamber */}
        <div className="relative overflow-hidden rounded-[4px] border border-[#3c3c39] bg-[#0a0a0a] p-3">
          {/* Brightline 50mm Corner Brackets */}
          <div className="relative mx-auto flex h-24 w-full items-center justify-center border border-[#242423] bg-[#141413]">
            {/* Top-left brightline */}
            <span className="absolute top-2.5 left-3 h-3 w-3 border-t-[1.5px] border-l-[1.5px] border-[#f5f3ee]" />
            {/* Top-right brightline */}
            <span className="absolute top-2.5 right-3 h-3 w-3 border-t-[1.5px] border-r-[1.5px] border-[#f5f3ee]" />
            {/* Bottom-left brightline */}
            <span className="absolute bottom-2.5 left-3 h-3 w-3 border-b-[1.5px] border-l-[1.5px] border-[#f5f3ee]" />
            {/* Bottom-right brightline */}
            <span className="absolute right-3 bottom-2.5 h-3 w-3 border-r-[1.5px] border-b-[1.5px] border-[#f5f3ee]" />

            {/* Center Split-Image Rangefinder Patch */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex h-7 w-10 items-center justify-center rounded-[2px] border border-[#575651] bg-[#1f1f1d]">
                <span className="h-2 w-2 rounded-full bg-[#f03e52]" />
              </div>
              <div className="font-mono text-[8px] tracking-[0.16em] text-[#e6c373]">
                0.7m · ∞ · LOCK
              </div>
            </div>
          </div>

          {/* Luminous LED Exposure Bar Inside Viewfinder */}
          <div className="mt-2 flex items-center justify-between font-mono text-[8px] tracking-[0.12em]">
            <span className="font-semibold text-[#ff6678]">M · 1/1000</span>
            <span className="text-[#a8a59d]">-2 · · 0 · · +2</span>
            <span className="font-semibold text-[#f5f3ee]">ISO 400</span>
          </div>
        </div>

        {/* Engraved Lens Barrel Scale & Archival Paper Swatch Pair */}
        <div className="flex items-center justify-between rounded-[4px] border border-[#292927] bg-[#1a1a1a] px-2.5 py-2 font-mono text-[8.5px]">
          <span className="text-[#a19e95]">f/1.4</span>
          <span className="text-[#575651]">|</span>
          <span className="font-bold text-[#f5f3ee]">f/2</span>
          <span className="text-[#575651]">|</span>
          <span className="text-[#a19e95]">f/2.8</span>
          <span className="text-[#575651]">|</span>
          <span className="text-[#a19e95]">f/4</span>
          <span className="text-[#575651]">|</span>
          <span className="text-[#e6c373]">ASPH</span>
        </div>

        <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px]">
          <div className="rounded-[2px] border border-[#dfd9cd] bg-[#f7f5f0] py-1 text-center font-semibold text-[#121211]">
            RAG PAPER
          </div>
          <div className="rounded-[2px] border border-[#3c3c39] bg-[#1a1a1a] py-1 text-center font-semibold text-[#f5f3ee]">
            BRASS
          </div>
          <div className="rounded-[2px] bg-[#c40f2a] py-1 text-center font-bold text-[#ffffff]">
            #C40F2A
          </div>
        </div>
      </div>

      {/* Bottom Colophon */}
      <div className="flex items-center justify-between border-t border-[#292927] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#a19e95]">
        <span>OPTIKON · ARCHIV</span>
        <span className="font-bold text-[#ff7080]">#F03E52</span>
      </div>
    </div>
  );
}
