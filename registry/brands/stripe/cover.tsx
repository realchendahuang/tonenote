export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#f6f9fc", color: "#0a2540" }}
      className={`${shellClass} ring-1 ring-[#0a2540]/8 ring-inset`}
    >
      {/* Diagonal-Cut Mesh Gradient Light-Field */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 12% 18%, #ff7a59 0%, transparent 48%), radial-gradient(circle at 86% 16%, #00d4ff 0%, transparent 50%), radial-gradient(circle at 52% 65%, #ffcb57 0%, transparent 52%), linear-gradient(125deg, #635bff 0%, #5851ea 45%, #00b4d8 100%)",
          clipPath: "polygon(0 0, 100% 0, 100% 48%, 0 68%)",
        }}
        className="pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 flex items-center justify-between text-white/90">
        <span className="font-mono text-[10px] tracking-[0.14em]">{catalogNo}</span>
        <span className="font-mono text-[10px] tracking-[0.12em]">MESH · API</span>
      </div>

      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            boxShadow: "0 16px 32px -10px rgba(50,50,93,0.24), 0 6px 14px -6px rgba(0,0,0,0.14)",
          }}
          className="rounded-[11px] bg-white p-3.5 ring-1 ring-[#0a2540]/6 sm:p-4"
        >
          <div className="flex items-center justify-between text-[10px] font-medium text-[#425466]">
            <span>Net volume</span>
            <span className="font-mono text-[#00a67d]">+18.4%</span>
          </div>
          <div className="mt-1 font-mono text-[22px] font-semibold tracking-[-0.03em] text-[#0a2540] tabular-nums sm:text-[24px]">
            $48,290.00
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <svg viewBox="0 0 90 22" className="h-5 w-24" aria-hidden="true">
              <path
                d="M2 18 L18 14 L32 16 L48 9 L64 11 L88 3"
                fill="none"
                stroke="#635bff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="88" cy="3" r="2.5" fill="#00d4ff" />
            </svg>
            <span className="rounded-full bg-[#635bff] px-2.5 py-0.5 text-[10px] font-medium text-white">
              Pay →
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#dce4ee] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#425466]">
        <span>FINANCIAL · OPTICS</span>
        <span>#635BFF</span>
      </div>
    </div>
  );
}
