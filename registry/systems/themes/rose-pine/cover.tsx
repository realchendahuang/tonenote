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
        backgroundColor: "#191724",
        color: "#e0def4",
        backgroundImage:
          "radial-gradient(circle at 18% 14%, rgba(235,111,146,0.22) 0%, transparent 52%), radial-gradient(circle at 86% 80%, rgba(156,207,216,0.16) 0%, transparent 48%), radial-gradient(circle at 78% 18%, rgba(246,193,119,0.13) 0%, transparent 46%)",
      }}
      className={`${shellClass} ring-1 ring-[#433e5f]/85 ring-inset`}
    >
      {/* Top Soho Press Folio Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#a39ec2]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#ebbcba]">MAIN · MOON · DAWN</span>
      </div>

      {/* Centerpiece: Bookbinder-Framed Soho Poetic Folio */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#1f1d2e",
            borderColor: "#433e5f",
            borderRadius: "12px",
            boxShadow:
              "inset 0 0 0 3px #1f1d2e, inset 0 0 0 4px #2e2a45, 0 18px 34px -18px rgba(8,6,16,0.94)",
          }}
          className="relative mx-auto max-w-[238px] overflow-hidden border"
        >
          {/* Silk-Ribbon Bookmark Notch pinned at top-right */}
          <div
            aria-hidden="true"
            style={{
              backgroundColor: "#eb6f92",
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
            }}
            className="absolute top-0 right-4 h-6 w-3.5 shadow-sm"
          />

          {/* Centered Literary Masthead & Crescent-Pine Emblem */}
          <div
            style={{ backgroundColor: "#26233a", borderColor: "#2e2a45" }}
            className="border-b px-3.5 pt-3 pb-2.5 text-center"
          >
            <div className="mb-1.5 flex items-center justify-center gap-2">
              <span className="h-px w-6 bg-[#433e5f]" />
              <svg viewBox="0 0 28 28" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
                <circle cx="14" cy="14" r="12" fill="#191724" stroke="#433e5f" strokeWidth="1.2" />
                <path
                  d="M16.5 7.8A6.3 6.3 0 1 0 19.5 19.1A5.0 5.0 0 1 1 16.5 7.8Z"
                  fill="#f6c177"
                />
                <path
                  d="M11.6 19.8L14.5 13.4L17.4 19.8H11.6Z"
                  fill="#31748f"
                  stroke="#9ccfd8"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                <circle cx="18.2" cy="11.2" r="1.9" fill="#eb6f92" />
              </svg>
              <span className="h-px w-6 bg-[#433e5f]" />
            </div>
            <div
              style={{ fontFamily: '"Fraunces", Georgia, serif' }}
              className="text-[19px] leading-none font-medium tracking-[-0.02em] text-[#e0def4] italic"
            >
              Rosé Pine
            </div>
            <div className="mt-1 font-mono text-[8.5px] tracking-[0.16em] text-[#c4c1de]">
              SOHO PINE PRESS · FOLIO 052
            </div>
          </div>

          {/* Poetic Verse Excerpt & 3-Edition Mini-Ribbon */}
          <div style={{ backgroundColor: "#191724" }} className="space-y-2.5 px-3.5 py-2.5">
            <p
              style={{ fontFamily: '"Fraunces", Georgia, serif' }}
              className="text-center text-[10.5px] leading-[1.45] text-[#ebbcba] italic"
            >
              “All natural pine, faux fur, and a bit of Soho vibes.”
            </p>

            {/* Main / Moon / Dawn 3-Edition Mini-Ribbon */}
            <div className="grid grid-cols-3 gap-1.5 font-mono text-[8px] font-semibold">
              <div
                style={{ backgroundColor: "#191724", borderColor: "#433e5f", color: "#e0def4" }}
                className="flex flex-col items-center gap-0.5 rounded-[6px] border py-1"
              >
                <span className="h-1.5 w-5 rounded-full bg-[#eb6f92]" />
                <span>MAIN</span>
              </div>
              <div
                style={{ backgroundColor: "#232136", borderColor: "#44415a", color: "#e0def4" }}
                className="flex flex-col items-center gap-0.5 rounded-[6px] border py-1"
              >
                <span className="h-1.5 w-5 rounded-full bg-[#c4a7e7]" />
                <span>MOON</span>
              </div>
              <div
                style={{ backgroundColor: "#faf4ed", borderColor: "#dfdad9", color: "#575279" }}
                className="flex flex-col items-center gap-0.5 rounded-[6px] border py-1"
              >
                <span className="h-1.5 w-5 rounded-full bg-[#31748f]" />
                <span>DAWN</span>
              </div>
            </div>
          </div>

          {/* Iconic Love / Pine / Foam / Gold / Iris Velvet Dots */}
          <div
            style={{ backgroundColor: "#1f1d2e", borderColor: "#2e2a45" }}
            className="flex items-center justify-between border-t px-3.5 py-2"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#eb6f92] ring-1 ring-[#ebbcba]/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#31748f] ring-1 ring-[#9ccfd8]/40" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#9ccfd8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f6c177]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c4a7e7]" />
            </div>
            <span className="font-mono text-[8.5px] tracking-[0.08em] text-[#9ccfd8]">
              5 PIGMENTS
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Soho Colophon Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#2e2a45] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#a39ec2]">
        <span>SOHO · VELVET</span>
        <span className="font-semibold text-[#eb6f92]">#EB6F92</span>
      </div>
    </div>
  );
}
