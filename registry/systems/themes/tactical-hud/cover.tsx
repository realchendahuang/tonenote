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
        backgroundColor: "#05090e",
        backgroundImage:
          "linear-gradient(rgba(0,240,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.06) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        color: "#e2f8ff",
      }}
      className={`${shellClass} ring-1 ring-[#00f0ff]/30 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#00f0ff]/75">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 text-[#fcee0a]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#fcee0a] shadow-[0_0_8px_#fcee0a]" />
          LOCK-ON
        </span>
      </div>

      <div className="my-auto py-1">
        {/* 45-degree chamfered polygon HUD frame */}
        <div
          style={{
            clipPath:
              "polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)",
          }}
          className="border border-[#00f0ff]/45 bg-[#0a1420]/90 p-3.5"
        >
          <div className="flex items-center justify-between gap-3">
            {/* Precision SVG radar compass */}
            <svg viewBox="0 0 72 72" className="h-16 w-16 shrink-0" aria-hidden="true">
              <circle
                cx="36"
                cy="36"
                r="30"
                fill="none"
                stroke="rgba(0,240,255,0.35)"
                strokeWidth="1"
              />
              <circle
                cx="36"
                cy="36"
                r="19"
                fill="none"
                stroke="rgba(0,240,255,0.22)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <line x1="36" y1="4" x2="36" y2="68" stroke="rgba(0,240,255,0.25)" strokeWidth="1" />
              <line x1="4" y1="36" x2="68" y2="36" stroke="rgba(0,240,255,0.25)" strokeWidth="1" />
              <path d="M36 36 L60 18 A30 30 0 0 1 66 36 Z" fill="rgba(0,240,255,0.24)" />
              <circle cx="51" cy="24" r="2.6" fill="#ff2a55" />
              <circle cx="24" cy="46" r="2.2" fill="#fcee0a" />
            </svg>

            <div className="min-w-0 flex-1 space-y-1.5 font-mono text-[10px] tabular-nums">
              <div className="flex items-center justify-between text-[#00f0ff]">
                <span>ALT</span>
                <span>14.2K</span>
              </div>
              <div className="flex items-center justify-between text-white/85">
                <span>HDG</span>
                <span>094°</span>
              </div>
              <div className="flex items-end gap-1 pt-1" aria-hidden="true">
                {[35, 65, 50, 90, 70].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${Math.round(h / 5)}px` }}
                    className={`w-1.5 ${i === 3 ? "bg-[#ff2a55]" : "bg-[#00f0ff]"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#00f0ff]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#00f0ff]/75">
        <span>CHAMFER · FUI</span>
        <span>#00F0FF</span>
      </div>
    </div>
  );
}
