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
        background:
          "radial-gradient(circle at 22% 18%, rgba(29,185,84,0.26) 0%, transparent 56%), linear-gradient(165deg, #161616 0%, #121212 52%, #090909 100%)",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/10 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#a7a7a7]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 tracking-[0.12em] text-[#1ed760]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1ed760] shadow-[0_0_8px_#1ed760]" />
          HI-FI
        </span>
      </div>

      <div className="my-auto py-1">
        <div className="rounded-[12px] border border-white/8 bg-[#181818]/95 p-3.5 shadow-[0_14px_28px_-12px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-3">
            {/* Abstract sonic gradient vinyl sleeve (zero proprietary logo) */}
            <div
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #1ed760 0%, #15803d 54%, #0b2415 100%)",
              }}
              className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[7px] shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
            >
              <span className="h-5 w-5 rounded-full border border-white/40 bg-black/35" />
              <span className="absolute h-1.5 w-1.5 rounded-full bg-[#1ed760]" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="truncate text-[14px] font-bold tracking-[-0.02em] text-white">
                Midnight Pulse
              </div>
              <div className="mt-0.5 font-mono text-[9.5px] text-[#a7a7a7]">LOSSLESS · 24-BIT</div>
            </div>

            <div
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1ed760] text-[#08140c] shadow-[0_6px_16px_rgba(29,185,84,0.42)]"
            >
              <svg viewBox="0 0 16 16" className="ml-0.5 h-3.5 w-3.5" fill="currentColor">
                <path d="M4 2.8 L13 8 L4 13.2 Z" />
              </svg>
            </div>
          </div>

          {/* Equalizer bars + progress scrubber */}
          <div className="mt-3.5 flex items-end justify-between gap-3">
            <div className="flex items-end gap-[3px]" aria-hidden="true">
              {[8, 16, 12, 20, 10, 15, 7].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}px` }}
                  className={`w-[3px] rounded-full ${i < 5 ? "bg-[#1ed760]" : "bg-white/25"}`}
                />
              ))}
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-2/3 rounded-full bg-[#1ed760]" />
              </div>
              <div className="flex items-center justify-between font-mono text-[8.5px] text-[#8c8c8c] tabular-nums">
                <span>02:14</span>
                <span>03:48</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#a7a7a7]">
        <span>SONIC · DARK</span>
        <span>#1DB954</span>
      </div>
    </div>
  );
}
