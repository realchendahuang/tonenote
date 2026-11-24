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
          "radial-gradient(ellipse 76% 52% at 18% 0%, rgba(145, 70, 255, 0.26) 0%, transparent 66%), linear-gradient(168deg, #18181b 0%, #0e0e10 62%, #0a0a0c 100%)",
        color: "#efeff1",
        fontFamily:
          '"Plus Jakarta Sans", "Space Grotesk", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#2f2f35] ring-inset`}
    >
      {/* Top Catalog, Scarlet LIVE Pill & Subscribe CTA */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#a8a6b4]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#eb0400] px-1.5 py-0.5 font-mono text-[8px] font-extrabold tracking-[0.06em] text-[#ffffff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffffff]" />
            LIVE
          </span>
          <span className="rounded-[4px] bg-[#9146ff] px-2 py-0.5 text-[8px] font-bold text-[#ffffff]">
            ★ Subscribe
          </span>
        </div>
      </div>

      {/* Center: Miniature Dark #0E0E10 Theatre + #18181B Live Chat Split Card */}
      <div className="my-auto space-y-2 py-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-[22px] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#efeff1] sm:text-[24px]">
            PulseCast <span className="text-[#b388ff]">Live</span>
          </div>
          <span className="font-mono text-[9px] font-semibold text-[#ff9aa8] tabular-nums">
            ● 18.4K
          </span>
        </div>

        {/* Split Theatre Stage + Chat Rail Card */}
        <div
          style={{
            boxShadow: "-4px 4px 0 0 #9146ff, 0 0 0 1px #2f2f35",
          }}
          className="grid grid-cols-12 overflow-hidden rounded-[6px] bg-[#0e0e10]"
        >
          {/* Left 7 cols: Custom Broadcast Stage Thumbnail */}
          <div className="col-span-7 flex flex-col justify-between border-r border-[#2f2f35] p-2">
            <div className="overflow-hidden rounded-[4px] border border-[#2f2f35]">
              <svg viewBox="0 0 160 88" className="block h-[60px] w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="twc-cov-stage" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1b1033" />
                    <stop offset="55%" stopColor="#351763" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>
                <rect width="160" height="88" fill="url(#twc-cov-stage)" />
                {/* Esports Arena Spotlights & Grid */}
                <polygon points="0,88 46,44 114,44 160,88" fill="#0e0e10" opacity="0.82" />
                <line
                  x1="20"
                  y1="68"
                  x2="140"
                  y2="68"
                  stroke="#9146ff"
                  strokeWidth="1.2"
                  opacity="0.7"
                />
                <line
                  x1="36"
                  y1="54"
                  x2="124"
                  y2="54"
                  stroke="#38bdf8"
                  strokeWidth="1"
                  opacity="0.6"
                />
                <polygon points="48,46 80,20 112,46" fill="#9146ff" opacity="0.35" />
                <circle cx="80" cy="36" r="10" fill="#b388ff" opacity="0.8" />
                {/* Mini Streamer Cam Inset */}
                <rect
                  x="118"
                  y="56"
                  width="34"
                  height="24"
                  rx="3"
                  fill="#18181b"
                  stroke="#9146ff"
                  strokeWidth="1.4"
                />
                <circle cx="135" cy="65" r="4.5" fill="#cbc9d4" />
                <path d="M126 78 C128 72 142 72 144 78" fill="#b388ff" />
                {/* Top-Left LIVE badge inside player */}
                <rect x="6" y="6" width="24" height="11" rx="2" fill="#eb0400" />
                <text
                  x="18"
                  y="14"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="6.5"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  LIVE
                </text>
              </svg>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-1 font-mono text-[7.5px]">
              <span className="truncate font-bold text-[#efeff1]">KiraNova</span>
              <span className="shrink-0 text-[#74eba4] tabular-nums">1080p60</span>
            </div>
          </div>

          {/* Right 5 cols: Compact #18181B Chat Rail */}
          <div className="col-span-5 flex flex-col justify-between bg-[#18181b] p-2">
            <div className="border-b border-[#2f2f35] pb-1 font-mono text-[7px] font-bold tracking-[0.06em] text-[#b388ff]">
              STREAM CHAT
            </div>
            <div className="my-1 space-y-1.5 text-[7.5px] leading-tight">
              <div className="flex items-center gap-1 truncate">
                <span className="shrink-0 rounded-[2px] bg-[#15803d] px-1 text-[6.5px] font-bold text-[#ffffff]">
                  MOD
                </span>
                <span className="truncate font-semibold text-[#74eba4]">Kira:</span>
                <span className="truncate text-[#cbc9d4]">Hype Lv4!</span>
              </div>
              <div className="flex items-center gap-1 truncate">
                <span className="shrink-0 rounded-[2px] bg-[#4a1936] px-1 text-[6.5px] font-bold text-[#f9a8d4]">
                  VIP
                </span>
                <span className="truncate font-semibold text-[#f9a8d4]">Sora:</span>
                <span className="truncate text-[#cbc9d4]">CLUTCH!</span>
              </div>
              <div className="flex items-center gap-1 truncate">
                <span className="shrink-0 rounded-[2px] bg-[#3b2910] px-1 text-[6.5px] font-bold text-[#fcd34d]">
                  SUB
                </span>
                <span className="truncate font-semibold text-[#67e8f9]">Nyx:</span>
                <span className="truncate text-[#cbc9d4]">GGWR!!</span>
              </div>
            </div>
            <div className="rounded-[3px] border border-[#2f2f35] bg-[#111114] px-1.5 py-0.5 font-mono text-[7px] text-[#a8a6b4]">
              Send a message...
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Broadcast Footer */}
      <div className="flex items-center justify-between border-t border-[#2f2f35] pt-2.5 font-mono text-[9px] tracking-[0.08em] text-[#a8a6b4]">
        <span>THEATRE · CHAT</span>
        <span className="font-semibold text-[#b388ff]">#9146FF · #EB0400</span>
      </div>
    </div>
  );
}
