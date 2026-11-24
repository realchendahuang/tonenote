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
          "radial-gradient(ellipse 84% 58% at 18% 0%, rgba(16, 124, 16, 0.34) 0%, transparent 66%), linear-gradient(168deg, #1a1a1a 0%, #101010 64%, #0a0a0a 100%)",
        color: "#f3f5f3",
        fontFamily:
          '"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#323632] ring-inset`}
    >
      {/* Top Acrylic Quick-Icon Bar & Gamerscore (G) Pill */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#a4aea4]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="rounded-[4px] bg-[#107c10] px-1.5 py-0.5 font-mono text-[7.5px] font-extrabold text-[#ffffff]">
            GAME PASS
          </span>
          <div className="inline-flex items-center gap-1 rounded-full border border-[#323632] bg-[#1a1a1a] px-2 py-0.5 font-mono text-[8px] font-bold tabular-nums">
            <span className="inline-flex h-3 w-3 items-center justify-center rounded-full bg-[#f2b824] text-[7px] font-black text-[#101010]">
              G
            </span>
            <span className="text-[#ffd975]">48,720</span>
          </div>
        </div>
      </div>

      {/* Center: Miniature Xbox Series X|S Dashboard Acrylic Tile Shelf */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-[22px] leading-[1.03] font-extrabold tracking-[-0.025em] text-[#f3f5f3] sm:text-[24px]">
            Xbox <span className="text-[#52c443]">Fluent</span>
          </div>
          <span className="font-mono text-[8.5px] font-bold text-[#80e872]">QUICK RESUME</span>
        </div>

        {/* 3 Acrylic Dark Game Tiles (Tile 1 Glowing #107C10/#52C443 Focus Outline) */}
        <div className="grid grid-cols-12 items-center gap-2">
          {/* Focused Hero Tile */}
          <div
            style={{
              boxShadow: "0 0 0 2px #101010, 0 0 0 4px #52c443, 0 0 20px rgba(82, 196, 67, 0.42)",
            }}
            className="col-span-6 overflow-hidden rounded-[8px] bg-[#1a1a1a]"
          >
            <svg viewBox="0 0 156 90" className="block h-[66px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="xbx-cov-1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0b2419" />
                  <stop offset="55%" stopColor="#10522c" />
                  <stop offset="100%" stopColor="#0f293a" />
                </linearGradient>
              </defs>
              <rect width="156" height="90" fill="url(#xbx-cov-1)" />
              <circle cx="118" cy="28" r="18" fill="#52c443" opacity="0.28" />
              <path d="M0 64 L48 34 L94 56 L156 26 L156 90 L0 90 Z" fill="#101010" opacity="0.78" />
              <ellipse
                cx="76"
                cy="48"
                rx="46"
                ry="12"
                stroke="#80e872"
                strokeWidth="1.6"
                fill="none"
                opacity="0.8"
              />
              <rect x="6" y="6" width="32" height="11" rx="2" fill="#107c10" />
              <text
                x="22"
                y="14"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="6.5"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                PASS
              </text>
              <text
                x="8"
                y="79"
                fill="#f3f5f3"
                fontSize="9.5"
                fontWeight="800"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Starfall Horizon 6
              </text>
            </svg>
          </div>

          {/* Neighbor Acrylic Tile 2 */}
          <div className="col-span-3 overflow-hidden rounded-[7px] border border-[#323632] bg-[#1a1a1a] opacity-85">
            <svg viewBox="0 0 78 64" className="block h-[54px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="xbx-cov-2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#261812" />
                  <stop offset="100%" stopColor="#141418" />
                </linearGradient>
              </defs>
              <rect width="78" height="64" fill="url(#xbx-cov-2)" />
              <path d="M0 52 Q36 22 78 36" stroke="#f2b824" strokeWidth="3" fill="none" />
              <polygon points="18,42 54,32 62,40 24,48" fill="#f3f5f3" opacity="0.85" />
            </svg>
          </div>

          {/* Neighbor Acrylic Tile 3 */}
          <div className="col-span-3 overflow-hidden rounded-[7px] border border-[#323632] bg-[#1a1a1a] opacity-85">
            <svg viewBox="0 0 78 64" className="block h-[54px] w-full" aria-hidden="true">
              <defs>
                <linearGradient id="xbx-cov-3" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#122134" />
                  <stop offset="100%" stopColor="#101820" />
                </linearGradient>
              </defs>
              <rect width="78" height="64" fill="url(#xbx-cov-3)" />
              <circle cx="42" cy="24" r="12" fill="#4db2ff" opacity="0.35" />
              <rect x="28" y="34" width="22" height="22" rx="3" fill="#0a0a0a" opacity="0.85" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Living-Room Console Glyph Bar */}
      <div className="flex items-center justify-between border-t border-[#323632] pt-2.5 font-mono text-[8.5px] text-[#a4aea4]">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#107c10] text-[7.5px] font-bold text-[#ffffff]">
              A
            </span>
            <span>Resume</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#4db2ff] text-[7.5px] font-bold text-[#081421]">
              X
            </span>
            <span>Guide</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#f2b824] text-[7.5px] font-bold text-[#101010]">
              Y
            </span>
            <span>Pass</span>
          </span>
        </div>
        <span className="font-semibold text-[#80e872]">#107C10</span>
      </div>
    </div>
  );
}
