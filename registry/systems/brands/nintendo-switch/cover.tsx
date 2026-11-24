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
        backgroundColor: "#ebebeb",
        color: "#1f2328",
        fontFamily: '"Nunito", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#cccccc] ring-inset`}
    >
      {/* Top Switch HOME Status Strip (Catalog + Joy-Con Dual Dots + eShop Pill + Battery) */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-bold tracking-[0.12em] text-[#4d535c]">
          {catalogNo}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#00c3e3]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#e60012]" />
          <span className="rounded-full bg-[#ff7a00] px-1.5 py-0.5 font-mono text-[7.5px] font-extrabold text-[#1f1100]">
            $29.99
          </span>
          <span className="rounded-full bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#1f2328] ring-1 ring-[#cccccc]">
            86%
          </span>
        </div>
      </div>

      {/* Center: Floating Focused Title + 3 Vector Switch Tiles w/ Pulsing Cyan Focus Ring */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-center justify-between gap-2">
          <div className="truncate text-[11.5px] font-extrabold tracking-[-0.01em] text-[#005c78]">
            Breeze Island: Lantern Craft
          </div>
          <span className="shrink-0 rounded-full bg-[#e60012] px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-[#ffffff]">
            HOME
          </span>
        </div>

        {/* 3 Rounded-Square Bespoke Vector Game Tiles */}
        <div className="grid grid-cols-3 gap-2">
          {/* Tile 1: Focused with Iconic Cyan Focus Ring */}
          <div
            style={{
              boxShadow: "0 0 0 2.5px #00c3e3, 0 0 0 5px rgba(0, 195, 227, 0.3)",
            }}
            className="aspect-square overflow-hidden rounded-[12px] bg-[#ffffff]"
          >
            <svg viewBox="0 0 90 90" className="block h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="nsw-cov-1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="62%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0e7490" />
                </linearGradient>
              </defs>
              <rect width="90" height="90" fill="url(#nsw-cov-1)" />
              <circle cx="64" cy="24" r="11" fill="#fef08a" />
              {/* Island + Lantern Lighthouse */}
              <path d="M0 64 Q45 50 90 66 L90 90 L0 90 Z" fill="#10b981" />
              <rect x="30" y="34" width="12" height="28" rx="2" fill="#ffffff" />
              <rect x="28" y="30" width="16" height="6" rx="2" fill="#e60012" />
              <circle cx="36" cy="26" r="3" fill="#fde047" />
              <path d="M0 76 Q30 70 60 76 T90 76 L90 90 L0 90 Z" fill="#0369a1" opacity="0.6" />
            </svg>
          </div>

          {/* Tile 2: Prism Kart Turbo */}
          <div className="aspect-square overflow-hidden rounded-[12px] bg-[#ffffff] ring-1 ring-[#cccccc]">
            <svg viewBox="0 0 90 90" className="block h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="nsw-cov-2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e60012" />
                  <stop offset="55%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#facc15" />
                </linearGradient>
              </defs>
              <rect width="90" height="90" fill="url(#nsw-cov-2)" />
              {/* Rainbow Boost Track */}
              <path
                d="M-8 78 Q42 30 98 56"
                stroke="#ffffff"
                strokeWidth="14"
                fill="none"
                opacity="0.3"
              />
              <path d="M-8 78 Q42 30 98 56" stroke="#00c3e3" strokeWidth="5" fill="none" />
              <rect x="28" y="42" width="32" height="16" rx="8" fill="#1f2328" />
              <circle cx="34" cy="59" r="5" fill="#ffffff" />
              <circle cx="54" cy="59" r="5" fill="#ffffff" />
              <rect x="36" y="36" width="14" height="8" rx="4" fill="#ffffff" />
            </svg>
          </div>

          {/* Tile 3: Starlight Kitchen */}
          <div className="aspect-square overflow-hidden rounded-[12px] bg-[#ffffff] ring-1 ring-[#cccccc]">
            <svg viewBox="0 0 90 90" className="block h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="nsw-cov-3" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#4338ca" />
                  <stop offset="100%" stopColor="#0f766e" />
                </linearGradient>
              </defs>
              <rect width="90" height="90" fill="url(#nsw-cov-3)" />
              <circle cx="22" cy="22" r="3" fill="#fde047" />
              <circle cx="68" cy="18" r="2.5" fill="#fde047" />
              {/* Sky Train Car & Chef Hat */}
              <rect x="14" y="48" width="62" height="24" rx="6" fill="#ff7a00" />
              <rect x="22" y="54" width="14" height="10" rx="2" fill="#fef9c3" />
              <rect x="42" y="54" width="14" height="10" rx="2" fill="#fef9c3" />
              <circle cx="45" cy="36" r="10" fill="#ffffff" />
              <rect x="37" y="41" width="16" height="6" rx="2" fill="#ffffff" />
            </svg>
          </div>
        </div>

        {/* Circular Switch HOME Utility Dock */}
        <div className="flex items-center justify-center gap-2 pt-0.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ffffff] font-mono text-[8px] font-bold text-[#e60012] ring-1 ring-[#cccccc]">
            N
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ff7a00] font-mono text-[8px] font-extrabold text-[#1f1100]">
            $
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#ffffff] font-mono text-[8px] font-bold text-[#007799] ring-1 ring-[#cccccc]">
            A
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e60012] font-mono text-[8px] font-bold text-[#ffffff]">
            G
          </span>
          <span className="h-5 w-5 rounded-full bg-[#ffffff] ring-1 ring-[#cccccc]" />
        </div>
      </div>

      {/* Bottom Controller-Button Footer Legend */}
      <div className="flex items-center justify-between border-t border-[#cccccc] pt-2.5 font-mono text-[9px] font-bold text-[#4d535c]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1f2328] text-[8px] text-[#ffffff]">
            A
          </span>
          <span className="text-[#1f2328]">Start</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#005c78]">#00C3E3</span>
          <span className="text-[#cc0010]">#E60012</span>
        </div>
      </div>
    </div>
  );
}
