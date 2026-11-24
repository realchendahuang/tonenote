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
      {/* Top Gestalt Pill Nav & Save CTA */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#e60023] text-[8.5px] font-bold text-[#ffffff]">
            L
          </span>
          <span className="font-mono text-[10px] tracking-[0.12em] text-[#767676]">
            {catalogNo}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="rounded-full bg-[#111111] px-2 py-0.5 text-[8.5px] font-semibold text-[#ffffff]">
            For You
          </span>
          <span className="rounded-full bg-[#e60023] px-2.5 py-0.5 text-[8.5px] font-bold text-[#ffffff]">
            Save
          </span>
        </div>
      </div>

      {/* Pill Search + 3-Column Organic Staggered Masonry */}
      <div className="my-auto space-y-2 py-1">
        <div className="flex items-center justify-between rounded-full bg-[#f1f1f1] px-3 py-1.5 text-[9.5px] font-medium text-[#5f5f5f]">
          <span className="truncate">Search warm ceramics, sunlit arch…</span>
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#e60023]" />
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {/* Col 1: Tall Terracotta Vessel with Hover Save Pill */}
          <div className="flex flex-col gap-1.5">
            <div className="relative overflow-hidden rounded-[14px] bg-[#f4ebe1]">
              <svg viewBox="0 0 100 132" className="block h-[100px] w-full" aria-hidden="true">
                <rect width="100" height="132" fill="#f4ebe1" />
                <circle cx="74" cy="28" r="18" fill="#f3c6a5" />
                <path d="M0 94 H100 V132 H0 Z" fill="#e5d3c0" />
                <path
                  d="M34 46 C34 38 66 38 66 46 L62 58 C75 69 76 95 64 108 H36 C24 95 25 69 38 58 Z"
                  fill="#c85a32"
                />
                <ellipse cx="50" cy="46" rx="16" ry="4" fill="#9c3f1f" />
                <path
                  d="M40 78 Q50 70 60 78"
                  stroke="#f4ebe1"
                  strokeWidth="2.4"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute top-1.5 right-1.5 rounded-full bg-[#e60023] px-2 py-0.5 text-[7.5px] font-bold text-[#ffffff] shadow-sm">
                Save
              </span>
            </div>
            <div className="flex items-center gap-1 px-0.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c85a32]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f3c6a5]" />
              <span className="truncate text-[8px] font-semibold text-[#5f5f5f]">Clay Study</span>
            </div>
          </div>

          {/* Col 2: Botanical Leaf + Concrete Arch */}
          <div className="flex flex-col gap-1.5">
            <div className="overflow-hidden rounded-[14px] bg-[#ddece4]">
              <svg viewBox="0 0 100 64" className="block h-[50px] w-full" aria-hidden="true">
                <rect width="100" height="64" fill="#ddece4" />
                <circle cx="28" cy="34" r="20" fill="#235347" />
                <path d="M56 54 C56 26 76 12 92 14 C88 36 74 52 56 54 Z" fill="#40916c" />
                <path d="M56 54 L84 20" stroke="#ddece4" strokeWidth="2" />
              </svg>
            </div>
            <div className="overflow-hidden rounded-[14px] bg-[#eceef2]">
              <svg viewBox="0 0 100 72" className="block h-[58px] w-full" aria-hidden="true">
                <rect width="100" height="72" fill="#eceef2" />
                <path d="M16 72 V32 A34 34 0 0 1 84 32 V72 Z" fill="#1e293b" />
                <path d="M32 72 V36 A18 18 0 0 1 68 36 V72 Z" fill="#e60023" />
                <circle cx="50" cy="38" r="6" fill="#ffffff" />
              </svg>
            </div>
          </div>

          {/* Col 3: Mid-Century Lamp + Board Collage Chip */}
          <div className="flex flex-col gap-1.5">
            <div className="overflow-hidden rounded-[14px] bg-[#f7f2e8]">
              <svg viewBox="0 0 100 84" className="block h-[68px] w-full" aria-hidden="true">
                <rect width="100" height="84" fill="#f7f2e8" />
                <path d="M22 44 C22 24 78 24 78 44 Z" fill="#e09f3e" />
                <rect x="47" y="44" width="6" height="24" fill="#211922" />
                <rect x="30" y="68" width="40" height="6" rx="3" fill="#211922" />
                <circle cx="50" cy="50" r="8" fill="#fff3b0" opacity="0.7" />
              </svg>
            </div>
            <div className="rounded-[12px] bg-[#f1f1f1] p-2">
              <div className="text-[7.5px] font-bold text-[#111111]">Warm Ceramics</div>
              <div className="mt-0.5 text-[7px] text-[#767676]">24 pins · Saved</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Metadata */}
      <div className="flex items-center justify-between border-t border-[#e2e2e2] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#767676]">
        <span>MASONRY · 16–24PX</span>
        <span>#E60023</span>
      </div>
    </div>
  );
}
