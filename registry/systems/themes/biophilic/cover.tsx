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
        background: "linear-gradient(155deg, #f7f4ec 0%, #efeae0 58%, #e5ded0 100%)",
        color: "#1f2b20",
      }}
      className={`${shellClass} ring-1 ring-[#4a6741]/18 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-[#5c6858]">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 tracking-[0.12em]">
          <span className="h-2 w-2 rounded-full bg-[#4a6741]" />
          ORGANIC
        </span>
      </div>

      <div className="my-auto py-1">
        <div
          style={{ borderRadius: "28px 10px 28px 10px" }}
          className="relative flex items-center justify-between border border-[#4a6741]/22 bg-[#fbf9f4] px-4 py-4 shadow-[0_10px_24px_-14px_rgba(31,43,32,0.18)]"
        >
          <div className="space-y-2.5">
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              className="text-[28px] leading-[1.02] font-normal tracking-[-0.015em] text-[#1f2b20] sm:text-[31px]"
            >
              Living
              <br />
              Earth.
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-6 rounded-full bg-[#4a6741]" />
              <span className="h-2.5 w-4 rounded-full bg-[#b86b4b]" />
              <span className="h-2.5 w-3 rounded-full bg-[#c9bfa8]" />
            </div>
          </div>

          {/* Minimal botanical leaf arc SVG */}
          <svg viewBox="0 0 64 76" className="h-16 w-14 shrink-0" fill="none" aria-hidden="true">
            <path
              d="M14 66 C 14 34, 30 14, 54 10 C 52 38, 38 58, 14 66 Z"
              fill="#4a6741"
              fillOpacity="0.18"
              stroke="#4a6741"
              strokeWidth="1.6"
            />
            <path
              d="M14 66 C 26 48, 38 30, 52 12"
              stroke="#4a6741"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <circle cx="48" cy="56" r="8" fill="#b86b4b" fillOpacity="0.85" />
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#d6cfc0] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#5c6858]">
        <span>MOSS · LINEN</span>
        <span>#4A6741</span>
      </div>
    </div>
  );
}
