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
          "radial-gradient(circle at 20% 18%, rgba(235,111,146,0.18) 0%, transparent 52%), radial-gradient(circle at 84% 78%, rgba(156,207,216,0.16) 0%, transparent 50%), radial-gradient(circle at 76% 18%, rgba(246,193,119,0.11) 0%, transparent 45%)",
      }}
      className={`${shellClass} ring-1 ring-[#433e5f]/80 ring-inset`}
    >
      {/* Top Soho Edition Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#a39ec2]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#ebbcba]">MAIN · DAWN</span>
      </div>

      {/* Centerpiece: Velvet Folio Card with Poetic CSS Variables */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#1f1d2e",
            borderColor: "#2e2a45",
            borderRadius: "12px",
            boxShadow: "0 16px 32px -18px rgba(10,8,18,0.92)",
          }}
          className="mx-auto max-w-[232px] overflow-hidden border"
        >
          {/* Literary Botanical Masthead */}
          <div
            style={{ backgroundColor: "#26233a", borderColor: "#2e2a45" }}
            className="flex items-center justify-between border-b px-3.5 py-2.5"
          >
            <div>
              <div
                style={{ fontFamily: '"Fraunces", Georgia, serif' }}
                className="text-[16px] font-medium italic leading-none text-[#e0def4]"
              >
                Rosé Pine
              </div>
              <div className="mt-1 font-mono text-[9px] tracking-[0.1em] text-[#a39ec2]">
                SOHO PINE ATELIER
              </div>
            </div>
            {/* Abstract crescent & pine glyph */}
            <svg viewBox="0 0 28 28" fill="none" className="h-6 w-6 shrink-0" aria-hidden="true">
              <circle cx="14" cy="14" r="12" fill="#191724" stroke="#433e5f" strokeWidth="1.2" />
              <path d="M16.8 8.2A6.2 6.2 0 1 0 19.6 18.8A4.9 4.9 0 1 1 16.8 8.2Z" fill="#f6c177" />
              <circle cx="17.8" cy="12.2" r="2" fill="#eb6f92" />
            </svg>
          </div>

          {/* Poetic CSS Token Preview */}
          <div
            style={{ backgroundColor: "#13111c" }}
            className="space-y-1 px-3.5 py-2.5 font-mono text-[10px] leading-[1.45]"
          >
            <div>
              <span className="text-[#c4a7e7]">:root</span>
              <span className="text-[#a39ec2]"> {"{"}</span>
            </div>
            <div>
              {"  "}
              <span className="text-[#9ccfd8]">--love</span>
              <span className="text-[#a39ec2]">: </span>
              <span className="text-[#eb6f92]">#eb6f92</span>
              <span className="text-[#a39ec2]">;</span>
            </div>
            <div>
              {"  "}
              <span className="text-[#9ccfd8]">--pine</span>
              <span className="text-[#a39ec2]">: </span>
              <span className="text-[#7eb8cf]">#31748f</span>
              <span className="text-[#a39ec2]">;</span>
            </div>
            <div>
              {"  "}
              <span className="text-[#9ccfd8]">--dawn</span>
              <span className="text-[#a39ec2]">: </span>
              <span className="text-[#f6c177]">#faf4ed</span>
              <span className="text-[#a39ec2]">;</span>
            </div>
            <div>
              <span className="text-[#a39ec2]">{"}"}</span>
            </div>
          </div>

          {/* Sextet Velvet Swatch Dots + Dawn Strip */}
          <div
            style={{ backgroundColor: "#1f1d2e", borderColor: "#2e2a45" }}
            className="flex items-center justify-between border-t px-3.5 py-2"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#eb6f92]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#31748f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#9ccfd8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f6c177]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c4a7e7]" />
            </div>
            <span className="rounded-full bg-[#faf4ed] px-2 py-0.5 font-mono text-[8.5px] font-semibold text-[#575279]">
              DAWN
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
