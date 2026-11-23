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
        backgroundColor: "#f4f4f6",
        color: "#121c2d",
      }}
      className={`${shellClass} ring-1 ring-[#cacdd8] ring-inset`}
    >
      {/* Top Catalog & Comms Status Swatches */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#576277]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#0263e0]" />
          <span className="h-2 w-2 rounded-full bg-[#c21b22]" />
          <span className="h-2 w-2 rounded-full bg-[#0d7537]" />
        </div>
      </div>

      {/* Center Accessibility Benchmark & Webhook Telemetry Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[24px] leading-[1.06] font-semibold tracking-[-0.03em] text-[#121c2d] sm:text-[26px]">
          Accessible
          <br />
          <span className="text-[#0263e0]">comms API.</span>
        </div>

        {/* Clean Paper-Slate Form + Telemetry Card */}
        <div
          style={{
            boxShadow: "0 1px 3px rgba(18, 28, 45, 0.08), 0 8px 20px rgba(18, 28, 45, 0.07)",
          }}
          className="space-y-2 rounded-[8px] border border-[#cacdd8] bg-[#ffffff] p-2.5"
        >
          {/* Focused Input Showing Iconic Bold Dual Focus Ring */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[8px] font-semibold text-[#121c2d]">
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c21b22]" />
                Webhook URL
              </span>
              <span className="font-mono text-[#0251b8]">FOCUS RING</span>
            </div>
            <div
              style={{ boxShadow: "0 0 0 2px #ffffff, 0 0 0 3.5px #0263e0" }}
              className="truncate rounded-[4px] border border-[#0263e0] bg-[#ffffff] px-2 py-1 font-mono text-[8.5px] text-[#121c2d]"
            >
              https://hooks.relaypulse.example/sms
            </div>
          </div>

          {/* Structured Delivery Telemetry Row */}
          <div className="flex items-center justify-between gap-1.5 rounded-[4px] border border-[#eaecee] bg-[#f7f8fa] px-2 py-1.5">
            <span className="truncate font-mono text-[8px] font-medium text-[#424d61]">
              SM98f2...41a9
            </span>
            <span className="shrink-0 rounded-[4px] bg-[#eafaf0] px-1.5 py-0.5 font-mono text-[7.5px] font-bold text-[#0a612d]">
              200 DELIVERED
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Accessibility Spec Footer */}
      <div className="flex items-center justify-between border-t border-[#cacdd8] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#576277]">
        <span>WCAG AA · FOCUS</span>
        <span className="text-[#0263e0]">#0263E0</span>
      </div>
    </div>
  );
}
