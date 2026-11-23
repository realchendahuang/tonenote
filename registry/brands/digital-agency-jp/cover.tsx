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
        color: "#1a1a1c",
        fontFamily: '"Inter", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#0017c1]/18 ring-inset`}
    >
      {/* Top Digital Sea Blue civic discipline band */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-1.5 bg-[#0017c1]"
      />

      {/* Top catalog & WCAG badge row */}
      <div className="flex items-center justify-between pt-1.5 font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#66666c]">{catalogNo}</span>
        <span className="rounded-[4px] bg-[#e8f1fe] px-2 py-0.5 text-[9px] font-bold tracking-[0.06em] text-[#0017c1]">
          WCAG · AA/AAA
        </span>
      </div>

      {/* Centerpiece: Double Yellow-Black Focus Outline + Required Form + Stepper */}
      <div className="my-auto space-y-3 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold tracking-[0.06em] text-[#0017c1]">
              CIVICDESK DIGITAL
            </div>
            <div className="mt-0.5 text-[22px] leading-[1.15] font-extrabold tracking-[-0.02em] text-[#1a1a1c] sm:text-[24px]">
              数智市民服务窗
            </div>
          </div>
          {/* Clean-room geometric CivicDesk lattice mark */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            className="shrink-0"
            aria-hidden="true"
          >
            <rect width="28" height="28" rx="6" fill="#0017c1" />
            <rect x="6" y="6" width="7" height="7" rx="1.5" fill="#ffffff" />
            <rect x="15" y="6" width="7" height="7" rx="1.5" fill="#ffd43d" />
            <rect x="6" y="15" width="16" height="7" rx="1.5" fill="#ffffff" fillOpacity="0.9" />
          </svg>
        </div>

        {/* Structured Civic Field with Signature Double Yellow-Black Focus Ring */}
        <div className="space-y-2 rounded-[8px] border border-[#cccccc] bg-[#f2f2f2] p-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-[#1a1a1c]">居民登记编号</span>
              <span className="rounded-[4px] bg-[#ec0000] px-1.5 py-0.5 text-[8.5px] font-bold text-[#ffffff]">
                必须
              </span>
            </div>
            <span className="rounded-[4px] border border-[#66666c] bg-[#ffffff] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#4d4d52]">
              任意
            </span>
          </div>

          {/* Iconic Japanese Civic Double Focus Outline (#1a1a1c inner + #ffd43d outer) */}
          <div
            style={{
              boxShadow: "0 0 0 2px #1a1a1c, 0 0 0 5px #ffd43d",
            }}
            className="flex items-center justify-between rounded-[6px] bg-[#ffffff] px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#1a1a1c]"
          >
            <span>CDD-2026-0419</span>
            <span className="rounded-[3px] bg-[#ffd43d] px-1.5 py-0.5 text-[8px] font-extrabold text-[#1a1a1c]">
              FOCUS
            </span>
          </div>
        </div>

        {/* Step-by-Step Civic Procedure Tracker */}
        <div className="flex items-center justify-between gap-1.5 pt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#197a4b] font-mono text-[9px] font-bold text-[#ffffff]">
              1
            </span>
            <span className="h-[2px] w-4 bg-[#0017c1]" />
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0017c1] font-mono text-[9px] font-bold text-[#ffffff]">
              2
            </span>
            <span className="h-[2px] w-4 bg-[#cccccc]" />
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#66666c] bg-[#ffffff] font-mono text-[9px] font-bold text-[#4d4d52]">
              3
            </span>
          </div>
          <span className="rounded-[6px] bg-[#0017c1] px-2.5 py-1 text-[9.5px] font-bold text-[#ffffff]">
            下一步 →
          </span>
        </div>
      </div>

      {/* Footer spec line */}
      <div className="flex items-center justify-between border-t border-[#e6e6e6] pt-2.5 font-mono text-[10px] font-semibold tracking-[0.1em] text-[#66666c]">
        <span>DADS · 1.7 LH</span>
        <span className="text-[#0017c1]">#0017C1</span>
      </div>
    </div>
  );
}
