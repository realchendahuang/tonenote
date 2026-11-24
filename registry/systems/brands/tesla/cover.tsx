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
        backgroundColor: "#000000",
        color: "#f4f6f9",
      }}
      className={`${shellClass} relative overflow-hidden ring-1 ring-white/12 ring-inset`}
    >
      {/* Top Cockpit Status & PRND Gear Rail */}
      <div className="flex items-center justify-between font-mono text-[9.5px]">
        <div className="flex items-center gap-2">
          <span className="font-semibold tracking-[0.14em] text-[#7f8898]">{catalogNo}</span>
          <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#14171d] px-1.5 py-0.5 text-[8.5px] font-semibold tracking-[0.12em]">
            <span className="text-[#5c6473]">P</span>
            <span className="text-[#5c6473]">R</span>
            <span className="text-[#5c6473]">N</span>
            <span className="text-[#f4f6f9]">D</span>
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#14171d] px-2 py-0.5 text-[8.5px] font-semibold text-[#34d399]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
          250 kW V4
        </span>
      </div>

      {/* Center 35/65 Split: Autopilot Lane Visualization + Range & Fastback Stage */}
      <div className="my-auto grid grid-cols-12 gap-2.5 py-1.5">
        {/* Left: Top-Down Autosteer Lane Canvas */}
        <div className="col-span-5 flex flex-col justify-between rounded-[6px] border border-white/10 bg-[#0d1016] p-2">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[22px] leading-none font-semibold tracking-[-0.04em] text-[#f4f6f9] tabular-nums">
              108
            </span>
            <span className="font-mono text-[8px] font-semibold text-[#6d92ff]">FSD</span>
          </div>
          <svg viewBox="0 0 88 72" className="my-1 h-[62px] w-full" aria-hidden="true">
            {/* Perspective highway lane lines */}
            <line
              x1="22"
              y1="4"
              x2="8"
              y2="70"
              stroke="#2c3240"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1="66"
              y1="4"
              x2="80"
              y2="70"
              stroke="#2c3240"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            {/* Blue Autosteer trajectory ribbon */}
            <path d="M40 66 L43 10 L45 10 L48 66 Z" fill="#6d92ff" fillOpacity="0.22" />
            <line
              x1="44"
              y1="64"
              x2="44"
              y2="10"
              stroke="#6d92ff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Lead vehicle wireframe */}
            <rect
              x="38"
              y="13"
              width="12"
              height="16"
              rx="3"
              fill="#1f232b"
              stroke="#7f8898"
              strokeWidth="1"
            />
            {/* Ego fastback vehicle top-down */}
            <rect x="36" y="42" width="16" height="24" rx="5" fill="#f4f6f9" />
            <rect x="38.5" y="47" width="11" height="10" rx="2.5" fill="#0d1016" />
          </svg>
          <div className="flex items-center justify-between font-mono text-[7.5px] text-[#7f8898]">
            <span>KM/H</span>
            <span className="text-[#6d92ff]">AUTOSTEER</span>
          </div>
        </div>

        {/* Right: Range Numeral, Fastback Silhouette & Battery Charge Limit */}
        <div className="col-span-7 flex flex-col justify-between gap-2">
          <div className="rounded-[6px] border border-white/10 bg-[#14171d] px-2.5 py-2">
            <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.12em] text-[#7f8898]">
              <span>VOLTAIC S-7</span>
              <span className="text-[#b5bcc9]">0–100 2.1s</span>
            </div>
            <div className="mt-1 flex items-end justify-between gap-1.5">
              <div className="font-mono text-[26px] leading-[0.95] font-semibold tracking-[-0.04em] text-[#f4f6f9] tabular-nums">
                514<span className="ml-0.5 text-[11px] font-medium text-[#7f8898]">km</span>
              </div>
              <svg viewBox="0 0 96 34" className="h-7 w-20 shrink-0" aria-hidden="true">
                <path
                  d="M6 24 C14 19, 25 16, 38 10 C50 5, 67 6, 80 15 C86 18, 91 20, 92 24 L89 27 H10 Z"
                  fill="#6d92ff"
                  fillOpacity="0.22"
                  stroke="#f4f6f9"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle cx="24" cy="27" r="4.5" fill="#000000" stroke="#6d92ff" strokeWidth="1.5" />
                <circle cx="74" cy="27" r="4.5" fill="#000000" stroke="#6d92ff" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div className="space-y-1.5 rounded-[6px] border border-white/10 bg-[#14171d] px-2.5 py-2">
            <div className="flex items-center justify-between font-mono text-[8.5px] tabular-nums">
              <span className="text-[#b5bcc9]">SOC 82%</span>
              <span className="font-semibold text-[#34d399]">LIMIT 90%</span>
            </div>
            <div className="relative h-2 w-full overflow-hidden rounded-[2px] bg-[#232833]">
              <div className="h-full w-[82%] bg-[#34d399]" />
              <div className="absolute top-0 bottom-0 left-[90%] w-[2px] bg-[#f4f6f9]" />
            </div>
            <div className="grid grid-cols-3 gap-1 pt-0.5 text-center font-mono text-[7.5px] font-semibold">
              <span className="rounded-[3px] bg-[#1f232b] py-0.5 text-[#7f8898]">CHILL</span>
              <span className="rounded-[3px] bg-[#6d92ff] py-0.5 text-[#060b16]">STD</span>
              <span className="rounded-[3px] bg-[#1f232b] py-0.5 text-[#7f8898]">TRACK</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Signature */}
      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[9.5px] tracking-[0.12em] text-[#7f8898]">
        <span>4PX · CABIN DARK HMI</span>
        <span className="text-[#6d92ff]">#6D92FF / #3E6AE1</span>
      </div>
    </div>
  );
}
