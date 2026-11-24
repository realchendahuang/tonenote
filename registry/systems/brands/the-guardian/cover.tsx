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
        backgroundColor: "#052962",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/15 ring-inset`}
    >
      {/* Iconic 5-Pillar Top Spectrum Strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 grid h-2 grid-cols-5"
      >
        <span style={{ backgroundColor: "#c70000" }} />
        <span style={{ backgroundColor: "#e05e00" }} />
        <span style={{ backgroundColor: "#0084c6" }} />
        <span style={{ backgroundColor: "#a1845c" }} />
        <span style={{ backgroundColor: "#bb3b80" }} />
      </div>

      {/* Top Masthead Metadata + Iconic Support Yellow Pill */}
      <div className="flex items-center justify-between pt-1.5 font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#c8d6eb]">{catalogNo}</span>
        <span
          style={{ backgroundColor: "#ffe500", color: "#052962" }}
          className="rounded-full px-2.5 py-0.5 font-sans text-[9px] font-extrabold tracking-[0.04em] uppercase"
        >
          SUPPORT →
        </span>
      </div>

      {/* Centerpiece Broadsheet Frontpage Plate */}
      <div className="my-auto py-1">
        <div
          style={{
            backgroundColor: "#ffffff",
            color: "#121212",
            borderTop: "4px solid #c70000",
          }}
          className="p-3 shadow-[0_12px_24px_-12px_rgba(0,0,0,0.55)]"
        >
          <div className="flex items-center justify-between gap-2">
            <span
              style={{ backgroundColor: "#c70000", color: "#ffffff" }}
              className="inline-flex items-center gap-1 px-1.5 py-0.5 font-sans text-[8.5px] font-extrabold tracking-[0.06em] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              <span>LIVE</span>
            </span>
            <span className="font-mono text-[8.5px] font-semibold text-[#595959]">14:26 GMT</span>
          </div>

          <div
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            className="mt-2 text-[22px] leading-[1.04] font-bold tracking-[-0.02em] text-[#121212] sm:text-[25px]"
          >
            Facts are
            <br />
            sacred.
          </div>

          {/* Signature 4-Line Parallel Hairline Source Divider */}
          <svg
            viewBox="0 0 220 13"
            className="mt-2.5 h-[10px] w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="0.5" x2="220" y2="0.5" stroke="#dcdcdc" strokeWidth="1" />
            <line x1="0" y1="4.5" x2="220" y2="4.5" stroke="#dcdcdc" strokeWidth="1" />
            <line x1="0" y1="8.5" x2="220" y2="8.5" stroke="#dcdcdc" strokeWidth="1" />
            <line x1="0" y1="12.5" x2="220" y2="12.5" stroke="#dcdcdc" strokeWidth="1" />
          </svg>

          {/* Multi-Column Broadsheet Pillar Strip */}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div style={{ borderTop: "3px solid #e05e00" }} className="pt-1">
              <div className="font-sans text-[8px] font-extrabold tracking-[0.04em] text-[#a64400] uppercase">
                OPINION
              </div>
              <div
                style={{ fontFamily: "Georgia, serif" }}
                className="mt-0.5 text-[9.5px] leading-tight font-bold text-[#121212]"
              >
                Civic commons
              </div>
            </div>
            <div
              style={{ borderTop: "3px solid #0084c6" }}
              className="border-l border-[#dcdcdc] pt-1 pl-2"
            >
              <div className="font-sans text-[8px] font-extrabold tracking-[0.04em] text-[#005689] uppercase">
                SPORT
              </div>
              <div
                style={{ fontFamily: "Georgia, serif" }}
                className="mt-0.5 text-[9.5px] leading-tight font-bold text-[#121212]"
              >
                Cup comeback
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Broadsheet Colophon */}
      <div className="flex items-center justify-between border-t border-white/20 pt-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#c8d6eb]">
        <span>5 PILLARS · SOURCE</span>
        <span style={{ color: "#ffe500" }}>#052962</span>
      </div>
    </div>
  );
}
