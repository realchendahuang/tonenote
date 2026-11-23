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
        backgroundColor: "#f6f6f6",
        color: "#141414",
      }}
      className={`${shellClass} ring-1 ring-[#141414]/15 ring-inset`}
    >
      {/* Top Broadcast Charcoal + News Crimson Dual Masthead */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between bg-[#141414] px-2.5 py-1 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-[#ffffff]">
          <span>{catalogNo}</span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center bg-[#ffffff] font-sans text-[8px] font-black text-[#141414]">
              M
            </span>
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center bg-[#ffffff] font-sans text-[8px] font-black text-[#141414]">
              P
            </span>
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center bg-[#ffffff] font-sans text-[8px] font-black text-[#141414]">
              B
            </span>
          </span>
        </div>

        <div className="flex items-center justify-between bg-[#b80000] px-2.5 py-1.5 text-[#ffffff]">
          <span className="font-sans text-[12px] font-extrabold tracking-[0.06em] uppercase">
            NEWS · GEL GRID
          </span>
          <span className="inline-flex items-center gap-1 bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8px] font-extrabold tracking-[0.08em] text-[#b80000]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b80000]" />
            <span>LIVE</span>
          </span>
        </div>
      </div>

      {/* Center Sharp 0px Editorial Newsfront Grid */}
      <div className="my-auto space-y-2 py-1.5">
        <div className="border-t-4 border-[#b80000] bg-[#ffffff] p-2.5 shadow-[0_1px_0_rgba(20,20,20,0.12)]">
          <div className="flex items-center justify-between font-mono text-[8px] font-bold tracking-[0.08em] text-[#b80000] uppercase">
            <span>CANON · 36PX SCALE</span>
            <span className="text-[#545458]">14:30 GMT</span>
          </div>
          <div
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            className="mt-1.5 text-[18px] leading-[1.08] font-bold tracking-[-0.02em] text-[#141414]"
          >
            Public broadcast clarity across every screen
          </div>
          <div className="mt-2 flex items-center gap-2 border-t border-[#dcdce0] pt-1.5 text-[8.5px] font-semibold text-[#545458]">
            <span>Meridian World Desk</span>
            <span>·</span>
            <span className="text-[#b80000]">12-Col GEL Grid</span>
          </div>
        </div>

        {/* Multi-Channel Service Bar Strip */}
        <div className="grid grid-cols-3 gap-1.5">
          <div className="border-t-[3px] border-[#ffd230] bg-[#ffffff] px-2 py-1.5">
            <div className="bg-[#ffd230] px-1 py-0.5 font-sans text-[7.5px] font-black tracking-[0.06em] text-[#141414] uppercase">
              SPORT
            </div>
            <div className="mt-1 text-[8.5px] leading-tight font-bold text-[#141414]">
              Finals Live
            </div>
          </div>
          <div className="border-t-[3px] border-[#006666] bg-[#ffffff] px-2 py-1.5">
            <div className="font-sans text-[7.5px] font-black tracking-[0.06em] text-[#006666] uppercase">
              WORLD
            </div>
            <div className="mt-1 text-[8.5px] leading-tight font-bold text-[#141414]">
              Summit Wire
            </div>
          </div>
          <div className="border-t-[3px] border-[#0052a5] bg-[#ffffff] px-2 py-1.5">
            <div className="font-sans text-[7.5px] font-black tracking-[0.06em] text-[#0052a5] uppercase">
              SCIENCE
            </div>
            <div className="mt-1 text-[8.5px] leading-tight font-bold text-[#141414]">
              Grid Climate
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Broadcast Colophon */}
      <div className="flex items-center justify-between border-t border-[#dcdce0] pt-2.5 font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#545458]">
        <span>0PX GRID · AA+</span>
        <span className="font-bold text-[#b80000]">#B80000</span>
      </div>
    </div>
  );
}
