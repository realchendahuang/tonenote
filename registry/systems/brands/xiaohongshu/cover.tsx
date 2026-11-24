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
        backgroundColor: "#ffffff",
        color: "#1f1f1f",
      }}
      className={`${shellClass} ring-1 ring-[#ebebeb] ring-inset`}
    >
      {/* Top catalog bar & iconic RED crimson mark */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#666666]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0f2] px-2 py-0.5 text-[9px] font-semibold text-[#d91632]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff2442]" />
          <span>发现 · RED</span>
        </span>
      </div>

      {/* Pill search bar + mini 2-column lifestyle masonry feed */}
      <div className="my-auto space-y-2.5 py-1">
        {/* Pill search & category chip row */}
        <div className="flex items-center gap-1.5">
          <div className="flex flex-1 items-center gap-1.5 rounded-full bg-[#f7f7f7] px-2.5 py-1 text-[9.5px] text-[#666666]">
            <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 shrink-0" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="4.8" stroke="#666666" strokeWidth="1.6" />
              <path d="M10.7 10.7L14 14" stroke="#666666" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <span className="truncate">周末手冲咖啡与陶瓷器皿</span>
          </div>
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff2442]">
            <svg viewBox="0 0 16 16" className="h-2.5 w-2.5" fill="none" aria-hidden="true">
              <path
                d="M4.2 3.2h7.6a1 1 0 0 1 1 1v8.7l-4.8-2.6-4.8 2.6V4.2a1 1 0 0 1 1-1Z"
                fill="#ffffff"
              />
            </svg>
          </span>
        </div>

        {/* 2-Column Asymmetric 14px Lifestyle Waterfall */}
        <div className="grid grid-cols-2 gap-2">
          {/* Left taller warm coffee editorial card */}
          <div className="space-y-1.5">
            <div
              className="relative h-[88px] overflow-hidden rounded-[12px] border border-[#ebebeb]"
              style={{
                background:
                  "linear-gradient(155deg, #f6e7d8 0%, #e7c6a5 56%, #c68b59 100%)",
              }}
            >
              <svg viewBox="0 0 120 96" className="h-full w-full" fill="none" aria-hidden="true">
                <circle cx="88" cy="24" r="24" fill="#fff7ed" fillOpacity="0.45" />
                <ellipse cx="56" cy="72" rx="28" ry="8" fill="#8b5a2b" fillOpacity="0.24" />
                <rect x="34" y="34" width="44" height="36" rx="12" fill="#ffffff" fillOpacity="0.94" />
                <path
                  d="M78 44h6a7 7 0 0 1 0 14h-6"
                  stroke="#ffffff"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <ellipse cx="56" cy="36" rx="18" ry="5" fill="#7c4722" />
                <path d="M51 24c0-3 3-4 3-7M61 23c0-3 3-4 3-7" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="absolute top-1.5 right-1.5 rounded-full bg-[#1f1f1f]/55 px-1.5 py-0.5 text-[7.5px] font-medium text-[#ffffff]">
                1/4
              </span>
            </div>
            <div className="px-0.5">
              <p
                style={{ fontFamily: '"PingFang SC", "Noto Sans SC", sans-serif' }}
                className="truncate text-[10px] font-medium text-[#1f1f1f]"
              >
                雨天手冲一杯耶加雪菲
              </p>
              <div className="mt-0.5 flex items-center justify-between text-[8.5px] text-[#666666]">
                <span className="truncate">林栖日常</span>
                <span className="inline-flex items-center gap-0.5 font-medium text-[#ff2442]">
                  <span>♥</span>
                  <span>2.4k</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right ceramic craft & desk stack */}
          <div className="space-y-1.5">
            <div
              className="relative h-[68px] overflow-hidden rounded-[12px] border border-[#ebebeb]"
              style={{
                background:
                  "linear-gradient(145deg, #eef2ec 0%, #d4e0d2 55%, #a7bfa8 100%)",
              }}
            >
              <svg viewBox="0 0 120 76" className="h-full w-full" fill="none" aria-hidden="true">
                <circle cx="30" cy="20" r="18" fill="#ffffff" fillOpacity="0.45" />
                <path d="M44 58c0-14 6-26 16-26s16 12 16 26H44Z" fill="#f8f6f2" />
                <rect x="52" y="24" width="16" height="10" rx="3" fill="#e9e4dc" />
                <path d="M60 24L72 10M60 24L49 14" stroke="#4f6d52" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="73" cy="10" r="3" fill="#ff2442" fillOpacity="0.82" />
              </svg>
            </div>
            <div className="px-0.5">
              <p
                style={{ fontFamily: '"PingFang SC", "Noto Sans SC", sans-serif' }}
                className="truncate text-[10px] font-medium text-[#1f1f1f]"
              >
                景德镇手作粗陶花器
              </p>
              <div className="mt-0.5 flex items-center justify-between text-[8.5px] text-[#666666]">
                <span className="truncate">素烧记</span>
                <span className="inline-flex items-center gap-0.5 text-[#666666]">
                  <span>♡</span>
                  <span>896</span>
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 pt-0.5">
              <span className="rounded-full bg-[#f7f7f7] px-2 py-0.5 text-[8px] font-medium text-[#333333]">
                推荐
              </span>
              <span className="rounded-full bg-[#fff0f2] px-2 py-0.5 text-[8px] font-medium text-[#d91632]">
                #家居灵感
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#ebebeb] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#666666]">
        <span>GALLERY · RED</span>
        <span className="font-semibold text-[#ff2442]">#FF2442</span>
      </div>
    </div>
  );
}
