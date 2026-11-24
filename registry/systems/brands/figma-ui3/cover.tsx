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
        backgroundColor: "#1e1e1e",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/10 ring-inset`}
    >
      {/* Top Compact UI3 Header Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-[#0d99ff]" />
          <span className="tracking-[0.14em] text-[#9e9e9e]">{catalogNo}</span>
        </div>
        <div className="flex items-center gap-1.5 font-sans">
          <span className="rounded-[6px] bg-[#2c2c2c] px-2 py-0.5 text-[8.5px] font-semibold text-[#d4d4d4]">
            100%
          </span>
          <span className="rounded-[6px] bg-[#0d99ff] px-2 py-0.5 text-[8.5px] font-semibold text-[#ffffff]">
            Share
          </span>
        </div>
      </div>

      {/* Infinite Dot-Grid Canvas with #0D99FF Selection Frame + Floating Right Inspector */}
      <div className="relative my-auto grid grid-cols-12 gap-2 py-1.5">
        {/* Canvas Artboard */}
        <div
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
          className="col-span-7 flex flex-col items-center justify-center rounded-[10px] border border-white/10 bg-[#252525] p-3"
        >
          <div className="mb-1 self-start font-mono text-[8px] font-semibold text-[#a259ff]">
            ◇ Card / Primary
          </div>
          {/* Selected Frame with #0D99FF Corner Handles */}
          <div className="relative w-full border border-[#0d99ff] bg-[#2c2c2c] p-2.5">
            <span className="absolute -top-1 -left-1 h-2 w-2 border border-[#0d99ff] bg-[#ffffff]" />
            <span className="absolute -top-1 -right-1 h-2 w-2 border border-[#0d99ff] bg-[#ffffff]" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-[#0d99ff] bg-[#ffffff]" />
            <span className="absolute -right-1 -bottom-1 h-2 w-2 border border-[#0d99ff] bg-[#ffffff]" />
            <div className="h-2 w-14 rounded-[2px] bg-white/80" />
            <div className="mt-1.5 h-1.5 w-20 rounded-[2px] bg-white/30" />
            <div className="mt-2.5 flex items-center gap-1.5">
              <span className="rounded-[4px] bg-[#0d99ff] px-2 py-0.5 text-[7.5px] font-semibold text-[#ffffff]">
                Publish
              </span>
              <span className="rounded-[4px] bg-[#383838] px-1.5 py-0.5 text-[7.5px] text-[#bdbdbd]">
                Auto
              </span>
            </div>
          </div>
          {/* Dimension Pill */}
          <span className="mt-1.5 rounded-[4px] bg-[#0d99ff] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#ffffff]">
            280 × 140
          </span>
        </div>

        {/* Floating UI3 Right Inspector Card */}
        <div className="col-span-5 flex flex-col justify-between rounded-[10px] border border-white/10 bg-[#2c2c2c] p-2 shadow-lg">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#e5e5e5]">
              <span>Layout</span>
              <span className="font-mono text-[#0d99ff]">Auto</span>
            </div>
            <div className="grid grid-cols-2 gap-1 font-mono text-[7.5px] text-[#bdbdbd]">
              <div className="rounded-[4px] bg-[#383838] px-1.5 py-1">W 280</div>
              <div className="rounded-[4px] bg-[#383838] px-1.5 py-1">H 140</div>
              <div className="rounded-[4px] bg-[#383838] px-1.5 py-1">R 13</div>
              <div className="rounded-[4px] bg-[#383838] px-1.5 py-1">G 12</div>
            </div>
            <div className="border-t border-white/10 pt-1.5">
              <div className="text-[7.5px] font-semibold text-[#9e9e9e]">Fill</div>
              <div className="mt-1 flex items-center gap-1.5 rounded-[4px] bg-[#383838] px-1.5 py-1 font-mono text-[7.5px]">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-[#0d99ff]" />
                <span>#0D99FF</span>
              </div>
            </div>
          </div>

          {/* Floating Bottom Dock Miniature */}
          <div className="mt-2 flex items-center justify-around rounded-[8px] border border-white/10 bg-[#1e1e1e] px-1 py-1 text-[8px] font-bold">
            <span className="rounded-[4px] bg-[#0d99ff] px-1.5 py-0.5 text-[#ffffff]">V</span>
            <span className="text-[#9e9e9e]">F</span>
            <span className="text-[#9e9e9e]">T</span>
            <span className="text-[#a259ff]">◇</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#9e9e9e]">
        <span>UI3 · FLOATING</span>
        <span>#0D99FF</span>
      </div>
    </div>
  );
}
