export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#fffaf0", color: "#111111" }}
      className={`${shellClass} ring-2 ring-[#111111] ring-inset`}
    >
      {/* Playful geometric Memphis confetti backdrop */}
      <svg
        viewBox="0 0 240 240"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 54 L28 44 L38 54 L48 44 L58 54"
          stroke="#111111"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon points="196,42 216,74 176,74" fill="#3b82f6" stroke="#111111" strokeWidth="2" />
        <circle cx="38" cy="186" r="10" fill="#4ecdc4" stroke="#111111" strokeWidth="2" />
        <circle cx="204" cy="182" r="5" fill="#ff4d8d" />
        <circle cx="188" cy="192" r="3.5" fill="#111111" />
      </svg>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-bold">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="border-[1.5px] border-[#111111] bg-[#4ecdc4] px-1.5 py-0.5 text-[9px] text-[#111111]">
          MILANO · 81
        </span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-2">
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -left-2.5 h-full w-full -rotate-3 border-2 border-[#111111] bg-[#ffd93d]"
          />
          <div
            style={{ boxShadow: "4px 4px 0 #111111" }}
            className="relative border-2 border-[#111111] bg-[#ff4d8d] px-5 py-3.5 text-white"
          >
            <div className="text-[28px] leading-[0.94] font-black tracking-[-0.03em] sm:text-[32px]">
              POP
              <br />
              FORM!
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t-2 border-[#111111] pt-3 font-mono text-[10px] font-bold tracking-[0.12em]">
        <span>MEMPHIS · 1981</span>
        <span>#FF4D8D</span>
      </div>
    </div>
  );
}
