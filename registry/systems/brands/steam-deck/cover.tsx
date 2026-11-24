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
          "radial-gradient(ellipse 84% 58% at 50% 6%, rgba(26, 159, 255, 0.24) 0%, transparent 66%), linear-gradient(172deg, #171a21 0%, #0e141b 58%, #0a0f15 100%)",
        color: "#f0f6fc",
        fontFamily:
          '"Barlow", "Fira Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#2d435e] ring-inset`}
    >
      {/* Top SteamOS Status Strip & Mini ••• Telemetry */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#b2c6dc]">{catalogNo}</span>
        <div className="flex items-center gap-1.5 rounded-[4px] border border-[#2d435e] bg-[#111a24] px-2 py-0.5 font-mono text-[8.5px] tabular-nums">
          <span className="inline-flex h-3.5 items-center rounded-[3px] bg-[#2a3f5a] px-1 text-[7.5px] font-bold text-[#f0f6fc]">
            •••
          </span>
          <span className="font-semibold text-[#59bf40]">90 FPS</span>
          <span className="text-[#46658a]">·</span>
          <span className="text-[#84cdff]">11W</span>
        </div>
      </div>

      {/* Center: Miniature SteamOS Gaming Mode 3-Capsule Carousel */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div className="text-[22px] leading-[1.02] font-extrabold tracking-[-0.02em] text-[#f0f6fc] sm:text-[24px]">
            SteamOS <span className="text-[#1a9fff]">Deck</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#1a9fff] px-2 py-0.5 text-[8.5px] font-extrabold tracking-[0.04em] text-[#08131e]">
            ▶ PLAY
          </span>
        </div>

        {/* 3 Horizontal Game Capsules (Center Focused with Crisp White Ring + Verified Check) */}
        <div className="grid grid-cols-12 items-center gap-2">
          {/* Left Capsule (Dimmed Neighbor) */}
          <div className="col-span-3 overflow-hidden rounded-[6px] border border-[#2d435e] bg-[#1b2838] opacity-75">
            <svg viewBox="0 0 80 62" className="block h-[54px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="sd-cov-l" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#3b1d52" />
                </linearGradient>
              </defs>
              <rect width="80" height="62" fill="url(#sd-cov-l)" />
              <circle cx="56" cy="18" r="11" fill="#f5b700" opacity="0.28" />
              <path d="M0 50 L26 28 L48 44 L80 22 L80 62 L0 62 Z" fill="#0e141b" opacity="0.82" />
              <circle cx="67" cy="49" r="6" fill="#f5b700" />
              <rect x="66" y="46" width="2" height="6" rx="1" fill="#0e141b" />
            </svg>
          </div>

          {/* Center Focused Capsule (White Focus Ring + Verified Checkmark + Artwork) */}
          <div
            style={{
              boxShadow:
                "0 0 0 2px #ffffff, 0 10px 22px rgba(0, 0, 0, 0.65), 0 0 18px rgba(26, 159, 255, 0.32)",
            }}
            className="col-span-6 overflow-hidden rounded-[7px] bg-[#1b2838]"
          >
            <svg viewBox="0 0 160 88" className="block h-[66px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="sd-cov-c" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0b2847" />
                  <stop offset="55%" stopColor="#125086" />
                  <stop offset="100%" stopColor="#1a9fff" />
                </linearGradient>
              </defs>
              <rect width="160" height="88" fill="url(#sd-cov-c)" />
              {/* Orbital Speedtrack Arcs */}
              <path
                d="M-10 74 Q74 34 172 52"
                stroke="#7aeaf8"
                strokeWidth="2.4"
                fill="none"
                opacity="0.8"
              />
              <path
                d="M-10 82 Q82 48 172 64"
                stroke="#ffffff"
                strokeWidth="1.2"
                fill="none"
                opacity="0.45"
              />
              {/* Sleek Anti-Grav Craft Silhouette */}
              <polygon points="34,54 88,36 122,44 72,60" fill="#0e141b" />
              <polygon points="56,47 88,38 106,42 74,50" fill="#5cc0ff" />
              <circle cx="122" cy="22" r="14" fill="#ffffff" opacity="0.14" />
              {/* Bottom Scrim & Title */}
              <rect x="0" y="60" width="160" height="28" fill="#0e141b" opacity="0.72" />
              <text
                x="8"
                y="76"
                fill="#f0f6fc"
                fontSize="10"
                fontWeight="800"
                fontFamily="Barlow, sans-serif"
              >
                VALKYRIE DRIFT EX
              </text>
              {/* Verified Green Disc Checkmark */}
              <circle cx="145" cy="73" r="7.5" fill="#59bf40" />
              <path
                d="M141.5 73 L144 75.6 L149 70.4"
                stroke="#08131e"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>

          {/* Right Capsule (Dimmed Neighbor) */}
          <div className="col-span-3 overflow-hidden rounded-[6px] border border-[#2d435e] bg-[#1b2838] opacity-75">
            <svg viewBox="0 0 80 62" className="block h-[54px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="sd-cov-r" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#14332b" />
                  <stop offset="100%" stopColor="#0f202c" />
                </linearGradient>
              </defs>
              <rect width="80" height="62" fill="url(#sd-cov-r)" />
              <circle cx="30" cy="22" r="10" fill="#26c6da" opacity="0.26" />
              <rect x="24" y="24" width="12" height="32" fill="#0e141b" opacity="0.8" />
              <polygon points="22,24 30,12 38,24" fill="#59bf40" opacity="0.55" />
              <circle cx="67" cy="49" r="6" fill="#59bf40" />
              <path
                d="M64.3 49 L66.3 51 L70 47"
                stroke="#08131e"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom SteamOS Controller Glyph Bar */}
      <div className="flex items-center justify-between border-t border-[#2d435e] pt-2.5 font-mono text-[8.5px] text-[#b2c6dc]">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#59bf40] text-[7.5px] font-extrabold text-[#08131e]">
              A
            </span>
            <span>Play</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#1a9fff] text-[7.5px] font-extrabold text-[#08131e]">
              X
            </span>
            <span>Options</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 items-center rounded-[3px] bg-[#2a3f5a] px-1 text-[7px] font-bold text-[#f0f6fc]">
              •••
            </span>
            <span>HUD</span>
          </span>
        </div>
        <span className="font-semibold text-[#84cdff]">#1A9FFF</span>
      </div>
    </div>
  );
}
