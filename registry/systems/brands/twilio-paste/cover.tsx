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
      {/* Top Catalog & Paste Token Palette Dots */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#576277]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#121c2d]" />
          <span className="h-2 w-2 rounded-full bg-[#0263e0]" />
          <span className="h-2 w-2 rounded-full bg-[#f22f46]" />
          <span className="h-2 w-2 rounded-full bg-[#0d7537]" />
        </div>
      </div>

      {/* Center Mini Twilio Console Chrome + Paste Focus-Ring Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-baseline justify-between gap-2">
          <div className="text-[22px] leading-[1.06] font-bold tracking-[-0.03em] text-[#121c2d] sm:text-[24px]">
            Programmable
            <br />
            <span className="text-[#0263e0]">comms console.</span>
          </div>
          <span className="shrink-0 rounded-[4px] bg-[#121c2d] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#f4f6fa]">
            AC8f21…
          </span>
        </div>

        {/* Miniature Split Console Window (Deep Navy Rail + Crisp White Paste Sheet) */}
        <div
          style={{
            boxShadow: "0 1px 3px rgba(18, 28, 45, 0.08), 0 10px 22px rgba(18, 28, 45, 0.08)",
          }}
          className="grid grid-cols-12 overflow-hidden rounded-[8px] border border-[#cacdd8] bg-[#ffffff]"
        >
          {/* Left Deep Navy Rail */}
          <div className="col-span-3 flex flex-col justify-between bg-[#121c2d] p-2 text-[#f4f6fa]">
            <div className="space-y-1.5">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#f22f46]" />
                <span className="h-1.5 w-8 rounded-full bg-white/80" />
              </div>
              <div className="rounded-[3px] border-l-2 border-[#0263e0] bg-[#1d2b44] px-1.5 py-1 font-mono text-[7px] font-semibold text-[#8ec2ff]">
                SMS
              </div>
              <div className="px-1.5 py-0.5 font-mono text-[7px] text-[#a3b1c9]">Voice</div>
              <div className="px-1.5 py-0.5 font-mono text-[7px] text-[#a3b1c9]">Verify</div>
            </div>
            <div className="flex items-center gap-1 font-mono text-[6.5px] text-[#6ee39c]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#14b053]" />
              LIVE
            </div>
          </div>

          {/* Right Paper Sheet with Dual-Ring Input + Telemetry Row */}
          <div className="col-span-9 space-y-2 p-2.5">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[8px] font-semibold text-[#121c2d]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c21b22]" />
                  Status Callback
                </span>
                <span className="font-mono text-[7px] text-[#0251b8]">DUAL RING</span>
              </div>
              <div
                style={{ boxShadow: "0 0 0 2px #ffffff, 0 0 0 3.5px #0263e0" }}
                className="truncate rounded-[4px] border border-[#0263e0] bg-[#ffffff] px-2 py-1 font-mono text-[8px] text-[#121c2d]"
              >
                https://hooks.relaypulse.io/sms
              </div>
            </div>

            <div className="flex items-center justify-between gap-1 rounded-[4px] border border-[#eaecee] bg-[#f7f8fa] px-2 py-1">
              <span className="truncate font-mono text-[7.5px] font-semibold text-[#0251b8]">
                SM98f2…41c9
              </span>
              <span className="shrink-0 rounded-[4px] bg-[#eafaf0] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#0a612d]">
                200 DELIVERED
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Spec Footer */}
      <div className="flex items-center justify-between border-t border-[#cacdd8] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#576277]">
        <span>PASTE · NAVY RAIL</span>
        <span className="font-semibold text-[#0263e0]">#0263E0</span>
      </div>
    </div>
  );
}
