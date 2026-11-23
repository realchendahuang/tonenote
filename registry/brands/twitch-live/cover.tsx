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
        background:
          "radial-gradient(ellipse 76% 52% at 18% 0%, rgba(145, 71, 255, 0.28) 0%, transparent 66%), linear-gradient(168deg, #18181b 0%, #0e0e10 62%, #0a0a0c 100%)",
        color: "#efeff1",
        fontFamily:
          '"Plus Jakarta Sans", "Inter", "PingFang SC", "Noto Sans SC", -apple-system, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#2f2f35] ring-inset`}
    >
      {/* Top Catalog & Crimson LIVE Broadcast Pill */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#a8a6b4]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#c8102e] px-1.5 py-0.5 font-mono text-[8.5px] font-bold tracking-[0.06em] text-[#ffffff]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffffff]" />
            LIVE
          </span>
          <span className="font-mono text-[9px] font-semibold text-[#efeff1] tabular-nums">
            18.4K
          </span>
        </div>
      </div>

      {/* Center: Glitch Violet Headline + Role-Badged Live Chat Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="text-[25px] leading-[1.02] font-extrabold tracking-[-0.03em] text-[#efeff1] sm:text-[28px]">
          PulseCast
          <br />
          <span className="text-[#b388ff]">live stage.</span>
        </div>

        {/* Offset-Bordered Theatre Chat & Stream Telemetry Panel */}
        <div
          style={{
            boxShadow: "-4px 4px 0 0 #9147ff, 0 0 0 1px #2f2f35",
          }}
          className="space-y-2 rounded-[6px] bg-[#18181b] p-2.5"
        >
          <div className="flex items-center justify-between gap-1.5 border-b border-[#2f2f35] pb-1.5 font-mono text-[8px]">
            <span className="font-semibold text-[#b388ff]">STREAM CHAT</span>
            <span className="text-[#6ee7a0] tabular-nums">6000 kbps · 1.4s</span>
          </div>

          <div className="space-y-1.5 text-[8.5px] leading-snug">
            <div className="flex items-center gap-1.5 truncate">
              <span className="shrink-0 rounded-[2px] bg-[#15803d] px-1 py-0.25 font-mono text-[7px] font-bold text-[#ffffff]">
                MOD
              </span>
              <span className="shrink-0 font-semibold text-[#6ee7a0]">KiraMod:</span>
              <span className="truncate text-[#cbc9d4]">Sub-only off, hype train Lv4!</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <span className="shrink-0 rounded-[2px] bg-[#3b2910] px-1 py-0.25 font-mono text-[7px] font-bold text-[#fcd34d]">
                SUB
              </span>
              <span className="shrink-0 font-semibold text-[#f9a8d4]">Nyx_88:</span>
              <span className="truncate text-[#cbc9d4]">Clean parry on phase 2!!</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <span className="shrink-0 rounded-[2px] bg-[#2a1f45] px-1 py-0.25 font-mono text-[7px] font-bold text-[#b388ff]">
                VIP
              </span>
              <span className="shrink-0 font-semibold text-[#67e8f9]">SoraDev:</span>
              <span className="truncate text-[#cbc9d4]">Clip that boss clear now</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Broadcast Telemetry Footer */}
      <div className="flex items-center justify-between border-t border-[#2f2f35] pt-2.5 font-mono text-[9.5px] tracking-[0.1em] text-[#a8a6b4]">
        <span>THEATRE · CHAT</span>
        <span className="font-semibold text-[#b388ff]">#772CE8 · #C8102E</span>
      </div>
    </div>
  );
}
