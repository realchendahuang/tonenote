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
        color: "#1b1b1b",
        fontFamily: '"Public Sans", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#162e51]/18 ring-inset`}
    >
      {/* Signature USWDS Official Banner Strip */}
      <div className="pointer-events-none absolute top-0 right-0 left-0 flex items-center justify-between border-b border-[#dfe1e2] bg-[#f0f0f0] px-4 py-1.5 font-mono text-[8px] font-semibold text-[#3d4551]">
        <span className="inline-flex items-center gap-1.5">
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <rect x="0.5" y="0.5" width="11" height="11" fill="#162e51" />
            <rect x="0.5" y="0.5" width="11" height="2.2" fill="#b50909" />
            <path
              d="M2.5 9.5H9.5V8.4H2.5V9.5ZM3.5 7.6H4.7V4.6H3.5V7.6ZM5.4 7.6H6.6V4.6H5.4V7.6ZM7.3 7.6H8.5V4.6H7.3V7.6ZM2.5 4.2L6 2.8L9.5 4.2H2.5Z"
              fill="#ffffff"
            />
          </svg>
          <span>{catalogNo} · OFFICIAL WEBSITE</span>
        </span>
        <span className="text-[#005ea2] underline">Here&apos;s how you know ▾</span>
      </div>

      {/* Centerpiece: Authority Navy Hero + Vertical Process List + 8px Site Alert */}
      <div className="my-auto space-y-2.5 pt-6 pb-1">
        {/* Deep Navy Authority Block with Architectural Keystone Graphic */}
        <div className="grid grid-cols-12 items-center gap-2 bg-[#162e51] p-3 text-[#ffffff]">
          <div className="col-span-9">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-4 bg-[#b50909]" />
              <span className="font-mono text-[7.5px] font-bold tracking-[0.1em] text-[#c7d9ec] uppercase">
                CIVICWORKS PUBLIC SERVICES
              </span>
            </div>
            <div
              style={{ fontFamily: '"Merriweather", Georgia, serif' }}
              className="mt-1.5 text-[15px] leading-[1.2] font-bold text-[#ffffff]"
            >
              Public benefits built for everyone.
            </div>
            <div className="mt-2 flex items-center gap-2">
              <span className="rounded-[4px] bg-[#005ea2] px-2 py-0.5 text-[8px] font-bold text-[#ffffff] ring-2 ring-[#2491ff] ring-offset-1 ring-offset-[#162e51]">
                Apply online
              </span>
              <span className="font-mono text-[7.5px] text-[#c7d9ec]">0–90 GRADES</span>
            </div>
          </div>
          <svg
            viewBox="0 0 44 48"
            className="col-span-3 h-11 w-full justify-self-end"
            fill="none"
            aria-hidden="true"
          >
            <path d="M6 16L22 7L38 16H6Z" fill="#2c4a70" stroke="#73b3e7" strokeWidth="1.2" />
            <rect x="8" y="18" width="28" height="2" fill="#c7d9ec" />
            <rect x="11" y="21" width="4" height="16" fill="#ffffff" />
            <rect x="20" y="21" width="4" height="16" fill="#ffffff" />
            <rect x="29" y="21" width="4" height="16" fill="#ffffff" />
            <rect x="6" y="38" width="32" height="3.5" fill="#b50909" />
          </svg>
        </div>

        {/* Iconic 8px Left-Bar USWDS Site Alert + Mini Process Steps */}
        <div className="grid grid-cols-12 gap-2">
          <div className="col-span-7 border-l-[6px] border-[#00bde3] bg-[#e7f6f8] px-2.5 py-2">
            <div className="text-[9px] font-bold text-[#005470]">2026 Weatherization Open</div>
            <div className="mt-0.5 text-[8px] leading-snug text-[#3d4551]">
              Plain-language filing with instant CW-2026 receipt.
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-center gap-1 border border-[#dfe1e2] bg-[#f8f9fa] px-2 py-1.5 font-mono text-[7.5px]">
            <div className="flex items-center gap-1.5 font-bold text-[#162e51]">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#162e51] text-[7px] text-white">
                1
              </span>
              <span>Documents</span>
            </div>
            <div className="flex items-center gap-1.5 font-bold text-[#005ea2]">
              <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#005ea2] text-[7px] text-white">
                2
              </span>
              <span>4-Step Form</span>
            </div>
          </div>
        </div>

        {/* Segmented USWDS Step Indicator */}
        <div className="space-y-1">
          <div className="flex items-center justify-between font-mono text-[8px] font-bold text-[#3d4551]">
            <span>STEP 2 OF 4 · ELIGIBILITY</span>
            <span className="text-[#005ea2]">50%</span>
          </div>
          <div className="grid grid-cols-4 gap-1" aria-hidden="true">
            <span className="h-2 bg-[#162e51]" />
            <span className="h-2 bg-[#005ea2]" />
            <span className="h-2 bg-[#dfe1e2]" />
            <span className="h-2 bg-[#dfe1e2]" />
          </div>
        </div>
      </div>

      {/* Footer USWDS Spec */}
      <div className="flex items-center justify-between border-t-2 border-[#162e51] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#4c525b]">
        <span>USWDS · 4PX FOCUS</span>
        <span className="text-[#005ea2]">#005EA2</span>
      </div>
    </div>
  );
}
