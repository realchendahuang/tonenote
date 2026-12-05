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
        backgroundColor: "#0a0a0a",
        color: "#f7f7f5",
        backgroundImage:
          "radial-gradient(ellipse 78% 58% at 88% 12%, rgba(255, 106, 0, 0.2) 0%, rgba(255, 61, 0, 0.06) 44%, transparent 72%)",
      }}
      className={`${shellClass} ring-1 ring-[#2a2a2e] ring-inset`}
    >
      {/* Subtle Architectural Swiss Grid Hairlines & Telemetry Curve */}
      <svg
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sn-cov-area" x1="0" y1="158" x2="0" y2="216" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff6a00" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#ff6a00" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="66" y1="0" x2="66" y2="240" stroke="#2a2a2e" strokeWidth="0.75" strokeOpacity="0.6" />
        <line x1="0" y1="42" x2="240" y2="42" stroke="#2a2a2e" strokeWidth="0.75" strokeOpacity="0.65" />
        <line x1="0" y1="196" x2="240" y2="196" stroke="#2a2a2e" strokeWidth="0.75" strokeOpacity="0.65" />
        <path
          d="M120 192 L138 184 L156 186 L176 172 L196 176 L216 156 L232 148 L232 196 L120 196 Z"
          fill="url(#sn-cov-area)"
        />
        <path
          d="M120 192 L138 184 L156 186 L176 172 L196 176 L216 156 L232 148"
          stroke="#ff6a00"
          strokeWidth="1.6"
          strokeLinecap="square"
        />
        <rect x="229.5" y="145.5" width="5" height="5" fill="#ff6a00" />
      </svg>

      {/* Top Swiss Editorial Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] font-medium tracking-[0.1em] uppercase">
        <span className="text-[#9a9a9f]">{catalogNo}</span>
        <span className="flex items-center gap-1.5 text-[#d59155]">
          <span className="inline-block h-1.5 w-1.5 bg-[#ff6a00]" />
          01 / NOIR
        </span>
      </div>

      {/* Centerpiece: Sculptural Neo-Swiss Display + Square Signal Period */}
      <div className="relative z-10 my-auto space-y-3 py-2">
        <div className="font-mono text-[8.5px] font-medium tracking-[0.12em] text-[#d59155] uppercase">
          KINETA LAB · BUILDER NETWORK
        </div>
        <div
          style={{ fontFamily: '"Helvetica Neue", "Inter", sans-serif' }}
          className="text-[31px] leading-[0.94] font-bold tracking-[-0.035em] text-[#f7f7f5] sm:text-[35px]"
        >
          Signal
          <br />
          Noir
          <span
            className="ml-1 inline-block h-[0.22em] w-[0.22em] bg-[#ff6a00] align-baseline"
            aria-hidden="true"
          />
        </div>

        {/* Hairline Card Well & Segmented Milestone Strip */}
        <div className="max-w-[78%] rounded-[6px] border border-[#2a2a2e] bg-[#141413]/95 p-2.5">
          <div className="flex items-center justify-between font-mono text-[8px] tracking-[0.08em] text-[#9a9a9f] uppercase">
            <span>01–08 CHAPTERS</span>
            <span className="font-semibold text-[#ff8229]">+38.4%</span>
          </div>
          <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-[2px] bg-[#1c1c1e]">
            <span className="h-full w-[42%] bg-[#ff6a00]" />
            <span className="h-full w-[24%] bg-[#ffb347]" />
            <span className="h-full w-[18%] bg-[#d59155]" />
            <span className="h-full w-[16%] bg-[#424248]" />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="rounded-full bg-[#ffffff] px-2 py-0.5 text-[8px] font-semibold text-[#0a0a0a]">
              Apply
            </span>
            <span className="font-mono text-[8px] text-[#b6b6b2]">18 CITIES</span>
          </div>
        </div>
      </div>

      {/* Bottom Swiss Metadata Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#2a2a2e] pt-2 font-mono text-[9px] font-medium tracking-[0.09em] uppercase">
        <span className="text-[#9a9a9f]">NEO-SWISS · CARBON</span>
        <span className="rounded-[3px] bg-[#ff6a00] px-1.5 py-0.5 font-semibold text-[#0a0a0a]">
          #FF6A00
        </span>
      </div>
    </div>
  );
}
