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
        color: "#111111",
      }}
      className={`${shellClass} ring-1 ring-[#e2e2e2] ring-inset`}
    >
      {/* Top catalog & Gestalt Red dot */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#767676]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-[#e60023] px-2.5 py-0.5 text-[9px] font-bold text-white">
            Save
          </span>
        </div>
      </div>

      {/* Center pill search + staggered 2-column SVG masonry preview */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-center justify-between rounded-full bg-[#f1f1f1] px-3 py-1.5 text-[10px] font-medium text-[#5f5f5f]">
          <span>Search ceramics, light…</span>
          <span className="h-2 w-2 rounded-full bg-[#e60023]" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* Left tall terracotta vessel art plate with floating Save pill */}
          <div className="relative overflow-hidden rounded-[16px] bg-[#f4ebe1]">
            <svg viewBox="0 0 120 144" className="block h-[112px] w-full" aria-hidden="true">
              <rect width="120" height="144" fill="#f4ebe1" />
              <circle cx="88" cy="34" r="22" fill="#f3c6a5" />
              <path d="M0 104 H120 V144 H0 Z" fill="#e5d3c0" />
              <path
                d="M42 52 C42 44 78 44 78 52 L74 64 C88 76 90 104 76 118 H44 C30 104 32 76 46 64 Z"
                fill="#c85a32"
              />
              <ellipse cx="60" cy="52" rx="18" ry="4.5" fill="#9c3f1f" />
              <path
                d="M48 86 Q60 78 72 86"
                stroke="#f4ebe1"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute top-2 right-2 rounded-full bg-[#e60023] px-2 py-0.5 text-[8px] font-bold text-white shadow-sm">
              Save
            </span>
          </div>

          {/* Right stacked two cards: botanical + arch */}
          <div className="flex flex-col gap-2">
            <div className="overflow-hidden rounded-[16px] bg-[#ddece4]">
              <svg viewBox="0 0 120 68" className="block h-[54px] w-full" aria-hidden="true">
                <rect width="120" height="68" fill="#ddece4" />
                <circle cx="32" cy="36" r="22" fill="#235347" />
                <path d="M66 56 C66 26 88 12 106 14 C102 38 86 54 66 56 Z" fill="#40916c" />
                <path d="M66 56 L98 20" stroke="#ddece4" strokeWidth="2" />
              </svg>
            </div>
            <div className="overflow-hidden rounded-[16px] bg-[#eceef2]">
              <svg viewBox="0 0 120 62" className="block h-[50px] w-full" aria-hidden="true">
                <rect width="120" height="62" fill="#eceef2" />
                <path d="M22 62 V28 A38 38 0 0 1 98 28 V62 Z" fill="#1e293b" />
                <path d="M40 62 V32 A20 20 0 0 1 80 32 V62 Z" fill="#e60023" />
                <circle cx="60" cy="34" r="7" fill="#ffffff" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#e2e2e2] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#767676]">
        <span>MASONRY · 16PX</span>
        <span>#E60023</span>
      </div>
    </div>
  );
}
