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
        backgroundColor: "#0a0a0c",
        backgroundImage:
          "radial-gradient(74% 58% at 18% 18%, rgba(255, 105, 0, 0.24), transparent 70%), radial-gradient(66% 52% at 86% 80%, rgba(52, 130, 255, 0.22), transparent 72%)",
        color: "#f5f5f7",
      }}
      className={`${shellClass} ring-1 ring-[#ffffff]/10 ring-inset`}
    >
      {/* Top catalog bar & HyperSquircleMark badge */}
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#a3a7ad]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff6900]/40 bg-[#ff6900]/16 px-2 py-0.5 text-[9px] font-semibold text-[#ff8a3d]">
          <svg viewBox="0 0 18 18" className="h-3 w-3" fill="none" aria-hidden="true">
            <rect x="1.5" y="1.5" width="15" height="15" rx="5" fill="#ff6900" />
            <path
              d="M5.5 12V7.8C5.5 6.8 6.3 6 7.3 6H10.7C11.7 6 12.5 6.8 12.5 7.8V12"
              stroke="#ffffff"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle cx="9" cy="11.2" r="1.2" fill="#ffffff" />
          </svg>
          <span>HyperOS</span>
        </span>
      </div>

      {/* Center: Magazine Lockscreen depth card + HyperConnect SU7 & Control tiles */}
      <div className="my-auto grid grid-cols-12 gap-2 py-1">
        {/* Left: Magazine Lockscreen layered depth hero */}
        <div
          style={{
            backgroundImage:
              "linear-gradient(160deg, #1c1c1e 0%, #2e2e2e 55%, rgba(255,105,0,0.22) 100%)",
          }}
          className="relative col-span-7 flex flex-col justify-between overflow-hidden rounded-[20px] p-3 ring-1 ring-[#ffffff]/12"
        >
          <div className="text-[8.5px] font-medium tracking-[0.08em] text-[#c6c8ce]">
            11月24日 · 周二
          </div>
          <div className="relative my-1 select-none">
            <div
              style={{ fontFamily: '"DM Sans", "Inter", sans-serif' }}
              className="text-[36px] leading-[0.9] font-bold tracking-[-0.05em] text-[#ffffff]/92"
            >
              09:41
            </div>
            {/* Layered translucent depth ridge overlapping bottom of numerals */}
            <div
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,105,0,0.0) 0%, rgba(255,105,0,0.34) 100%)",
                backdropFilter: "blur(4px)",
              }}
              className="-mt-3.5 h-5 w-full rounded-[10px] border-t border-[#ffffff]/20"
            />
          </div>
          <div
            style={{ fontFamily: '"DM Sans", "PingFang SC", "Noto Sans SC", sans-serif' }}
            className="text-[10px] font-semibold tracking-[0.02em] text-[#f5f5f7]"
          >
            处处焕新，一见如新
          </div>
        </div>

        {/* Right: Alive Control tiles + HyperConnect SU7 mini card */}
        <div className="col-span-5 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-1.5">
            <div className="flex h-11 flex-col items-center justify-center rounded-[14px] bg-[#3482ff] text-[#ffffff]">
              <span className="text-[8.5px] font-semibold">智联</span>
              <span className="text-[7.5px] opacity-85">ON</span>
            </div>
            <div className="flex h-11 flex-col items-center justify-center rounded-[14px] bg-[#2e2e2e] text-[#f5f5f7] ring-1 ring-[#ffffff]/10">
              <span className="text-[8.5px] font-semibold">空调</span>
              <span className="font-mono text-[7.5px] text-[#a3a7ad]">22°C</span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-[16px] bg-[#1c1c1e] p-2.5 ring-1 ring-[#ffffff]/10">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-semibold text-[#f5f5f7]">SU7 Max</span>
              <span className="h-2 w-2 rounded-full bg-[#ff6900]" />
            </div>
            <div className="font-mono text-[11px] font-semibold text-[#ff8a3d]">688 km</div>
          </div>
        </div>
      </div>

      {/* Footer metadata */}
      <div className="flex items-center justify-between border-t border-[#ffffff]/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#a3a7ad]">
        <span>ALIVE · MISANS</span>
        <span className="font-semibold text-[#ff8a3d]">#FF6900</span>
      </div>
    </div>
  );
}
