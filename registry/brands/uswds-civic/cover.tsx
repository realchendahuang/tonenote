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
      <div className="pointer-events-none absolute top-0 right-0 left-0 flex items-center justify-between border-b border-[#dfe1e2] bg-[#f0f0f0] px-4 py-1.5 font-mono text-[8.5px] font-semibold text-[#3d4551]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-2.5 bg-[#162e51]" />
          <span>{catalogNo} · OFFICIAL BANNER</span>
        </span>
        <span className="text-[#005ea2] underline">How you know ▾</span>
      </div>

      {/* Centerpiece: Authority Navy Merriweather Hero + 8px Alert + Step Indicator */}
      <div className="my-auto space-y-2.5 pt-6 pb-1">
        {/* Deep Navy Authority Block */}
        <div className="bg-[#162e51] p-3 text-[#ffffff]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-bold tracking-[0.1em] text-[#c7d9ec] uppercase">
              CIVICWORKS · 0–90 GRADES
            </span>
            <span className="h-1.5 w-6 bg-[#b50909]" />
          </div>
          <div
            style={{ fontFamily: '"Merriweather", Georgia, serif' }}
            className="mt-1.5 text-[16px] leading-[1.2] font-bold text-[#ffffff]"
          >
            Public services built for everyone.
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="rounded-[4px] bg-[#005ea2] px-2.5 py-1 text-[8.5px] font-bold text-[#ffffff] ring-2 ring-[#2491ff] ring-offset-1 ring-offset-[#162e51]">
              Apply online
            </span>
            <span className="font-mono text-[8px] text-[#c7d9ec]">508 · AA+</span>
          </div>
        </div>

        {/* Iconic 8px Left-Bar USWDS Site Alert */}
        <div className="border-l-[6px] border-[#00bde3] bg-[#e7f6f8] px-2.5 py-2">
          <div className="text-[9.5px] font-bold text-[#005470]">
            2026 Weatherization Grant Open
          </div>
          <div className="mt-0.5 text-[8.5px] text-[#3d4551]">
            Plain-language eligibility check in 4 steps.
          </div>
        </div>

        {/* Segmented USWDS Step Indicator */}
        <div className="space-y-1">
          <div className="flex items-center justify-between font-mono text-[8.5px] font-bold text-[#3d4551]">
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
