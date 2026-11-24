export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const waveBars = [
    7, 13, 19, 10, 24, 15, 28, 21, 12, 26, 18, 29, 14, 22, 16, 25, 11, 19, 13, 21, 9, 15, 11, 8,
  ];

  return (
    <div
      style={{
        backgroundColor: "#f6f6f6",
        color: "#141414",
        fontFamily: '"Public Sans", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#141414]/15 ring-inset`}
    >
      {/* Top Broadcast Charcoal + News Crimson Dual Masthead */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between bg-[#141414] px-2.5 py-1 font-mono text-[9px] font-semibold tracking-[0.14em] text-[#ffffff]">
          <span>{catalogNo}</span>
          <span className="inline-flex items-center gap-1">
            {["M", "P", "B"].map((ch) => (
              <span
                key={ch}
                className="inline-flex h-3.5 w-3.5 items-center justify-center bg-[#ffffff] font-sans text-[8px] font-black text-[#141414]"
              >
                {ch}
              </span>
            ))}
          </span>
        </div>

        <div className="flex items-center justify-between bg-[#b80000] px-2.5 py-1.5 text-[#ffffff]">
          <span className="font-sans text-[11.5px] font-extrabold tracking-[0.06em] uppercase">
            MERIDIAN NEWS
          </span>
          <span className="inline-flex items-center gap-1 bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8px] font-extrabold tracking-[0.08em] text-[#b80000]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#b80000]" />
            <span>LIVE</span>
          </span>
        </div>
      </div>

      {/* Center Sharp 0px Editorial Newsfront + Live Broadcast Audio Waveform Studio Card */}
      <div className="my-auto space-y-2 py-1.5">
        <div className="border-t-4 border-[#b80000] bg-[#ffffff] p-2.5 shadow-[0_1px_0_rgba(20,20,20,0.12)]">
          <div className="flex items-center justify-between font-mono text-[7.5px] font-bold tracking-[0.08em] text-[#b80000] uppercase">
            <span>EUROPE ENERGY DESK</span>
            <span className="text-[#545458]">14:32 GMT</span>
          </div>
          <div
            style={{ fontFamily: '"Source Serif 4", Georgia, "Times New Roman", serif' }}
            className="mt-1 text-[16px] leading-[1.1] font-bold tracking-[-0.02em] text-[#141414]"
          >
            North Sea offshore grid pact links six nations
          </div>

          {/* Embedded Broadcast Ink Studio Audio Waveform SVG */}
          <div className="mt-2 bg-[#141414] px-2.5 py-2 text-[#ffffff]">
            <div className="flex items-center justify-between font-mono text-[7px] font-bold tracking-[0.08em]">
              <span className="inline-flex items-center gap-1 text-[#ffd230]">
                <span className="h-1.5 w-1.5 bg-[#b80000]" />
                <span>STUDIO A · LIVE AUDIO</span>
              </span>
              <span className="text-[#d0d2d6]">02:14 / 14:20</span>
            </div>

            <svg viewBox="0 0 216 32" fill="none" className="mt-1.5 h-7 w-full" aria-hidden="true">
              {/* Broadcast baseline hairline */}
              <line x1="0" y1="16" x2="216" y2="16" stroke="#343438" strokeWidth="1" />
              {waveBars.map((h, idx) => {
                const x = idx * 9 + 1;
                const played = idx < 13;
                return (
                  <rect
                    key={x}
                    x={x}
                    y={16 - h / 2}
                    width="5"
                    height={h}
                    fill={played ? "#ffd230" : "#545458"}
                  />
                );
              })}
              {/* Crimson playhead marker */}
              <rect x="115" y="1" width="2" height="30" fill="#b80000" />
            </svg>
          </div>
        </div>

        {/* Multi-Channel 0px Service Bar Strip */}
        <div className="grid grid-cols-3 gap-1.5">
          <div className="border-t-[3px] border-[#ffd230] bg-[#ffffff] px-2 py-1.5">
            <div className="inline-block bg-[#ffd230] px-1 py-0.5 font-sans text-[7px] font-black tracking-[0.06em] text-[#141414] uppercase">
              SPORT
            </div>
            <div className="mt-1 text-[8px] leading-tight font-bold text-[#141414]">
              1500m Final
            </div>
          </div>
          <div className="border-t-[3px] border-[#006666] bg-[#ffffff] px-2 py-1.5">
            <div className="font-sans text-[7px] font-black tracking-[0.06em] text-[#006666] uppercase">
              WORLD
            </div>
            <div className="mt-1 text-[8px] leading-tight font-bold text-[#141414]">
              Pacific Relay
            </div>
          </div>
          <div className="border-t-[3px] border-[#0052a5] bg-[#ffffff] px-2 py-1.5">
            <div className="font-sans text-[7px] font-black tracking-[0.06em] text-[#0052a5] uppercase">
              SCIENCE
            </div>
            <div className="mt-1 text-[8px] leading-tight font-bold text-[#141414]">
              Antarctic Scan
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Broadcast Colophon */}
      <div className="flex items-center justify-between border-t border-[#dcdce0] pt-2 font-mono text-[9px] font-semibold tracking-[0.1em] text-[#545458]">
        <span>BROADCAST · NEWS &amp; SOUNDS</span>
        <span className="font-bold text-[#b80000]">#B80000</span>
      </div>
    </div>
  );
}
