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
        backgroundColor: "#efeae0",
        backgroundImage:
          "radial-gradient(rgba(14,14,14,0.14) 1.1px, transparent 1.1px), radial-gradient(rgba(14,14,14,0.07) 0.9px, transparent 0.9px)",
        backgroundSize: "8px 8px, 13px 13px",
        backgroundPosition: "0 0, 4px 5px",
        color: "#0e0e0e",
      }}
      className={`${shellClass} ring-2 ring-[#0e0e0e] ring-inset`}
    >
      {/* Top Issue Stamp Row */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-bold">
        <span className="bg-[#0e0e0e] px-1.5 py-0.5 tracking-[0.14em] text-[#faf6ec]">
          {catalogNo}
        </span>
        <span
          style={{ transform: "rotate(1.5deg)" }}
          className="border-2 border-[#0e0e0e] bg-[#f4e409] px-1.5 py-0.5 text-[9px] font-black tracking-[0.1em] text-[#0e0e0e]"
        >
          XEROX · #09
        </span>
      </div>

      {/* Centerpiece: Masking-Taped Cut-Out Flyer Collage */}
      <div className="relative z-10 my-auto py-3">
        <div className="relative mx-auto max-w-[232px]">
          {/* Pure-CSS Masking-Tape Corner Strips */}
          <span
            aria-hidden="true"
            style={{
              backgroundColor: "rgba(226, 212, 168, 0.88)",
              borderTop: "1px dashed rgba(125,112,76,0.5)",
              borderBottom: "1px dashed rgba(125,112,76,0.5)",
              transform: "rotate(-18deg)",
            }}
            className="pointer-events-none absolute -top-2.5 -left-3 z-20 h-4 w-12"
          />
          <span
            aria-hidden="true"
            style={{
              backgroundColor: "rgba(226, 212, 168, 0.88)",
              borderTop: "1px dashed rgba(125,112,76,0.5)",
              borderBottom: "1px dashed rgba(125,112,76,0.5)",
              transform: "rotate(16deg)",
            }}
            className="pointer-events-none absolute -right-3 -bottom-2 z-20 h-4 w-12"
          />

          <div
            style={{
              border: "2px solid #0e0e0e",
              backgroundColor: "#faf6ec",
              boxShadow: "4px 4px 0 #0e0e0e",
            }}
            className="relative px-3.5 py-3.5"
          >
            {/* Rotated Cut-Out Ransom Strips (-1.5deg & +1deg) */}
            <div className="space-y-1.5">
              <div
                style={{
                  transform: "rotate(-1.5deg)",
                  fontFamily: '"Archivo Black", "Space Grotesk", sans-serif',
                }}
                className="inline-block bg-[#0e0e0e] px-2.5 py-1 text-[22px] leading-none font-black tracking-[-0.02em] text-[#faf6ec] uppercase sm:text-[24px]"
              >
                STATIC //
              </div>

              <div className="flex items-center justify-between gap-2">
                <div
                  style={{
                    transform: "rotate(1deg)",
                    fontFamily: '"Archivo Black", "Space Grotesk", sans-serif',
                  }}
                  className="inline-block border-2 border-[#0e0e0e] bg-[#d90467] px-2 py-0.5 text-[18px] leading-none font-black text-[#ffffff] uppercase"
                >
                  ZINE #09
                </div>

                {/* High-Contrast Safety-Pin SVG Stamp */}
                <svg
                  viewBox="0 0 56 32"
                  fill="none"
                  className="h-7 w-12 shrink-0"
                  aria-hidden="true"
                >
                  <path
                    d="M11 22C6.5 22 4 19.5 4 16C4 12.5 6.5 10 11 10H43C47.5 10 51 12.6 51 16C51 19.4 47.5 22 43 22H19"
                    stroke="#0e0e0e"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="11" cy="16" r="4" fill="#f4e409" stroke="#0e0e0e" strokeWidth="2.2" />
                  <path
                    d="M40 7L49 16L40 25"
                    stroke="#d90467"
                    strokeWidth="2.6"
                    strokeLinecap="square"
                  />
                </svg>
              </div>
            </div>

            {/* Highlighter Acid-Yellow Sub-Strip */}
            <div
              style={{ transform: "rotate(-1deg)" }}
              className="mt-2.5 border border-[#0e0e0e] bg-[#f4e409] px-2 py-1 font-mono text-[9px] font-bold tracking-[0.12em] text-[#0e0e0e] uppercase"
            >
              CUT &amp; PASTE · DIY DISTRO
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Jagged Dashed Scissor-Cut Coupon Bar */}
      <div className="relative z-10 flex items-center justify-between border-t-2 border-dashed border-[#0e0e0e] pt-2.5 font-mono text-[10px] font-bold tracking-[0.1em] text-[#0e0e0e]">
        <span>✂ CUT HERE · DIY</span>
        <span className="text-[#a80350]">#D90467</span>
      </div>
    </div>
  );
}
