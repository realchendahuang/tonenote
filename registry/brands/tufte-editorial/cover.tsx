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
          "radial-gradient(circle at 80% 18%, rgba(160,0,0,0.045) 0%, transparent 52%), linear-gradient(155deg, #fffff8 0%, #faf8ef 64%, #f2efe2 100%)",
        color: "#111111",
      }}
      className={`${shellClass} ring-1 ring-[#111111]/10 ring-inset`}
    >
      {/* Top running head */}
      <div className="flex items-center justify-between font-mono text-[10px] text-[#59564e]">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.14em] text-[#a00000]">FOLIO · MONOGRAPH</span>
      </div>

      {/* Asymmetric Tufte book spread: 64% prose + 36% right-margin sidenote */}
      <div className="my-auto py-2">
        <div className="border-t border-b border-[#b4afa1] py-3">
          <div className="grid grid-cols-12 gap-3">
            {/* Main prose column */}
            <div className="col-span-8 pr-2">
              <div
                style={{
                  fontFamily: '"Cormorant Garamond", "Newsreader", Georgia, serif',
                  fontVariantCaps: "small-caps",
                }}
                className="text-[10.5px] tracking-[0.14em] text-[#59564e]"
              >
                visual evidence
              </div>
              <div
                style={{ fontFamily: '"Cormorant Garamond", "Newsreader", Georgia, serif' }}
                className="mt-0.5 text-[28px] leading-[0.98] font-medium tracking-[-0.015em] text-[#111111] sm:text-[31px]"
              >
                Margin
                <br />
                <span className="text-[#a00000] italic">Clarity.</span>
                <sup className="ml-0.5 align-top font-mono text-[9.5px] font-semibold text-[#a00000]">
                  1
                </sup>
              </div>

              {/* Inline word-sized sparkline nestled inside reading line */}
              <div className="mt-3 flex items-center gap-1.5 font-mono text-[8.5px] text-[#2e2d29]">
                <span>INK</span>
                <svg viewBox="0 0 66 16" className="h-3.5 w-14 overflow-visible" aria-hidden="true">
                  <rect x="2" y="5" width="60" height="6" fill="rgba(17,17,17,0.07)" />
                  <polyline
                    points="2,13 12,11 22,12 32,8 42,9 52,5 62,3"
                    fill="none"
                    stroke="#111111"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="62" cy="3" r="2.1" fill="#a00000" />
                </svg>
                <span className="font-semibold text-[#a00000]">88%</span>
              </div>
            </div>

            {/* Right-margin sidenote & miniature slopegraph */}
            <div className="col-span-4 flex flex-col justify-between border-l border-[#dedad0] pl-2.5">
              <div>
                <div className="font-mono text-[8.5px] font-semibold text-[#a00000]">1. NOTE</div>
                <p
                  style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                  className="mt-0.5 text-[8px] leading-[1.35] text-[#59564e]"
                >
                  Notes live beside prose, never at page end.
                </p>
              </div>

              {/* Micro slopegraph */}
              <svg viewBox="0 0 58 26" className="mt-2 h-6 w-full" aria-hidden="true">
                <line x1="6" y1="22" x2="52" y2="5" stroke="#a00000" strokeWidth="1.3" />
                <line x1="6" y1="15" x2="52" y2="11" stroke="#2c4c5e" strokeWidth="1" />
                <line
                  x1="6"
                  y1="7"
                  x2="52"
                  y2="21"
                  stroke="#59564e"
                  strokeWidth="0.9"
                  opacity="0.65"
                />
                <circle cx="6" cy="22" r="1.6" fill="#a00000" />
                <circle cx="52" cy="5" r="1.6" fill="#a00000" />
                <circle cx="6" cy="15" r="1.3" fill="#2c4c5e" />
                <circle cx="52" cy="11" r="1.3" fill="#2c4c5e" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Colophon footer */}
      <div className="flex items-center justify-between border-t border-[#dedad0] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#59564e]">
        <span>SIDENOTES · SPARK</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#a00000]" aria-hidden="true" />
          <span>#FFFFF8</span>
        </span>
      </div>
    </div>
  );
}
