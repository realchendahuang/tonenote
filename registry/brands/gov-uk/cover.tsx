export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#ffffff", color: "#0b0c0c" }}
      className={`${shellClass} ring-1 ring-[#0b0c0c]/18 ring-inset`}
    >
      {/* Iconic civic black top stripe */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-2 bg-[#0b0c0c]"
      />

      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#505a5f]">
          {catalogNo}
        </span>
        <span className="bg-[#ffdd00] px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#0b0c0c] shadow-[0_2px_0_#0b0c0c]">
          WCAG AAA
        </span>
      </div>

      <div className="my-auto space-y-3 py-1">
        <div className="text-[28px] leading-[1.02] font-bold tracking-[-0.03em] text-[#0b0c0c] sm:text-[31px]">
          Public
          <br />
          clarity.
        </div>

        {/* Signature high-visibility yellow focus ring */}
        <div className="border-2 border-[#0b0c0c] bg-white px-2.5 py-1.5 font-mono text-[10px] text-[#0b0c0c] shadow-[0_0_0_3px_#ffdd00]">
          REF: CIV-2048
        </div>

        <div className="flex items-center justify-between pt-0.5">
          <span
            style={{ boxShadow: "0 2px 0 #002d18" }}
            className="inline-flex items-center gap-2 bg-[#00703c] px-3 py-1.5 text-[11px] font-bold text-white"
          >
            <span>Start now</span>
            <span>›</span>
          </span>
          <span className="text-[10px] font-semibold text-[#1d70b8] underline underline-offset-2">
            Guidance
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t-2 border-[#1d70b8] pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#505a5f]">
        <span>CIVIC · 0PX</span>
        <span>#1D70B8</span>
      </div>
    </div>
  );
}
