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
        backgroundColor: "#f7f8fa",
        color: "#1a202c",
        fontFamily: '"Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#d0d7e2] ring-inset`}
    >
      {/* Signature SGDS Official Masthead Verification Strip */}
      <div className="pointer-events-none absolute top-0 right-0 left-0 flex items-center justify-between border-b border-[#d4dbe6] bg-[#edf0f5] px-4 py-1.5 font-mono text-[8.5px] font-semibold text-[#374151]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-[#c8102e]" />
          <span>{catalogNo} · CIVIC MASTHEAD</span>
        </span>
        <span className="font-semibold text-[#0f5ca8] underline">How to identify ▾</span>
      </div>

      {/* Centerpiece: Deep Civic Navy Authority Hero + Multilingual Bar + Stepper */}
      <div className="my-auto space-y-2.5 pt-6 pb-1">
        {/* Deep Civic Navy Hero Card */}
        <div className="rounded-[8px] bg-[#1a2b49] p-3 text-[#ffffff]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[8px] font-bold tracking-[0.08em] text-[#cbd5e1] uppercase">
              MERIDIAN CIVIC · SGDS
            </span>
            <span className="rounded-[4px] bg-[#24385c] px-1.5 py-0.5 font-mono text-[7.5px] font-semibold text-[#ffffff]">
              EN · 中文 · BM · தமிழ்
            </span>
          </div>
          <div className="mt-1.5 text-[16px] leading-[1.2] font-bold tracking-[-0.02em] text-[#ffffff]">
            Digital public services made clear.
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="rounded-[6px] bg-[#c8102e] px-2.5 py-1 text-[8.5px] font-bold text-[#ffffff]">
              Log in with CivicPass
            </span>
            <span className="font-mono text-[8px] text-[#cbd5e1]">WCAG AA</span>
          </div>
        </div>

        {/* Crisp Civic e-Service Card + Crimson Stepper Preview */}
        <div className="rounded-[8px] border border-[#d0d7e2] bg-[#ffffff] p-2.5">
          <div className="flex items-center justify-between text-[8.5px] font-bold text-[#1a2b49]">
            <span>Housing &amp; Family e-Service</span>
            <span className="rounded-[4px] bg-[#ecfdf3] px-1.5 py-0.5 font-mono text-[7.5px] text-[#0a6c32]">
              VERIFIED
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden="true">
            <span className="h-1.5 rounded-full bg-[#c8102e]" />
            <span className="h-1.5 rounded-full bg-[#c8102e]" />
            <span className="h-1.5 rounded-full bg-[#1a2b49]" />
            <span className="h-1.5 rounded-full bg-[#d0d7e2]" />
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-[#4b5563]">
            <span>STEP 3 OF 4 · DECLARATION</span>
            <span className="font-bold text-[#0f5ca8]">MyData Ready</span>
          </div>
        </div>
      </div>

      {/* Footer SGDS Palette Bar */}
      <div className="flex items-center justify-between border-t border-[#d0d7e2] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#4b5563]">
        <span>SGDS · 4-LANG</span>
        <span className="font-bold text-[#c8102e]">#C8102E</span>
      </div>
    </div>
  );
}
