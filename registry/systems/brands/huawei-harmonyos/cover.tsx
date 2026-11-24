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
        backgroundColor: "#f1f3f5",
        backgroundImage:
          "radial-gradient(80% 56% at 50% 0%, rgba(10, 89, 247, 0.14), transparent 72%), radial-gradient(60% 48% at 88% 82%, rgba(82, 145, 255, 0.12), transparent 74%)",
        color: "#181a1c",
      }}
      className={`${shellClass} ring-1 ring-[#181a1c]/8 ring-inset`}
    >
      {/* Top catalog bar & Live View capsule */}
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#5a5e66]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#181a1c] px-2.5 py-0.5 text-[9px] font-medium text-[#f2f4f7] shadow-[0_4px_12px_rgba(24,26,28,0.16)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5291ff]" />
          <span>CA1832 · 12m</span>
        </span>
      </div>

      {/* Center Super Device orbital card + 24px superellipse Control sliders */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1">
        {/* Left: Super Device spatial hub card */}
        <div className="col-span-7 flex flex-col items-center justify-center rounded-[22px] bg-[#ffffff] p-3 shadow-[0_2px_12px_rgba(24,26,28,0.05)] ring-1 ring-[#181a1c]/6">
          <div className="relative flex h-24 w-24 items-center justify-center">
            {/* Concentric Cosmic Blue orbital rings */}
            <div className="absolute inset-0 rounded-full border border-[#0a59f7]/20" />
            <div className="absolute inset-3 rounded-full border border-[#0a59f7]/30 bg-[#e6effe]/55" />
            {/* Connected satellite node top-right */}
            <div className="absolute top-0.5 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#ffffff] text-[8px] font-semibold text-[#0a59f7] shadow-[0_2px_8px_rgba(10,89,247,0.22)] ring-1 ring-[#adc8fc]">
              Pad
            </div>
            {/* Connected satellite node bottom-left */}
            <div className="absolute bottom-1 left-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#ffffff] text-[8px] font-semibold text-[#181a1c] shadow-[0_2px_8px_rgba(24,26,28,0.08)] ring-1 ring-[#181a1c]/10">
              Buds
            </div>
            {/* Center phone hub with geometric HarmonyRingMark */}
            <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#0a59f7] text-[#ffffff] shadow-[0_6px_18px_rgba(10,89,247,0.34)]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="8.2" stroke="#ffffff" strokeWidth="1.9" />
                <path
                  d="M6.6 14.5C8.6 13.1 10.3 12.6 12 12.6C13.7 12.6 15.4 13.1 17.4 14.5"
                  stroke="#ffffff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="9.4" r="1.5" fill="#ffffff" />
              </svg>
            </div>
          </div>
          <span
            style={{ fontFamily: '"Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", sans-serif' }}
            className="mt-1.5 text-[10px] font-semibold tracking-[-0.01em] text-[#181a1c]"
          >
            超级终端
          </span>
        </div>

        {/* Right: Control Center rounded vertical sliders + tile */}
        <div className="col-span-5 flex flex-col gap-2">
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {/* Brightness vertical slider */}
            <div className="relative flex flex-col justify-end overflow-hidden rounded-[16px] bg-[#e6e9ed] p-1">
              <div className="h-[72%] w-full rounded-[12px] bg-[#ffffff] shadow-[0_2px_6px_rgba(24,26,28,0.06)]" />
              <span className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-[8px] font-semibold text-[#0a59f7]">
                72%
              </span>
            </div>
            {/* Volume vertical slider */}
            <div className="relative flex flex-col justify-end overflow-hidden rounded-[16px] bg-[#e6e9ed] p-1">
              <div className="h-[54%] w-full rounded-[12px] bg-[#0a59f7]" />
              <span className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-[8px] font-semibold text-[#ffffff]">
                54%
              </span>
            </div>
          </div>
          {/* Mini Service Widget */}
          <div className="flex items-center justify-between rounded-[14px] bg-[#ffffff] px-2.5 py-1.5 shadow-[0_2px_8px_rgba(24,26,28,0.04)] ring-1 ring-[#181a1c]/6">
            <span className="text-[9px] font-semibold text-[#181a1c]">万能卡片</span>
            <span className="h-2 w-2 rounded-full bg-[#0a59f7]" />
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#181a1c]/8 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5a5e66]">
        <span>COSMIC · 24PX</span>
        <span className="font-semibold text-[#0a59f7]">#0A59F7</span>
      </div>
    </div>
  );
}
