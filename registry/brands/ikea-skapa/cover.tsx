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
        backgroundColor: "#ffffff",
        color: "#111111",
        fontFamily:
          '"Noto Sans", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#dfdfdf] ring-inset`}
    >
      {/* Top Signature Cobalt Blue & Signal Yellow Mark + Catalog Index */}
      <div className="flex items-center justify-between gap-2 border-b border-[#dfdfdf] pb-2">
        <div className="inline-flex items-center bg-[#0058a3] px-2 py-1">
          <span className="inline-flex items-center rounded-full border border-[#ffdb00] px-2 py-0.5 text-[9.5px] leading-none font-extrabold tracking-[0.08em] text-[#ffdb00]">
            NORDKUB
          </span>
        </div>
        <div className="text-right font-mono text-[8px] leading-[1.35] text-[#545454]">
          <div className="font-bold tracking-[0.12em] text-[#111111]">{catalogNo}</div>
          <div>AISLE 14 · BIN 08</div>
        </div>
      </div>

      {/* Center: Stark Showroom Flat-Pack Assembly Plate + Yellow Bevel Price Tag */}
      <div className="my-auto space-y-2.5 py-1.5">
        <div className="relative rounded-[4px] border border-[#dfdfdf] bg-[#f5f5f5] p-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#111111] font-mono text-[8px] font-bold text-[#ffffff]">
                01
              </span>
              <span className="text-[11px] font-extrabold tracking-[0.04em] text-[#111111]">
                SOLVIK
              </span>
            </div>
            <span className="font-mono text-[8px] font-semibold text-[#545454]">120×38×148 cm</span>
          </div>

          {/* Crisp Flat-Pack Exploded-View Technical Line Drawing */}
          <svg viewBox="0 0 220 70" className="mt-1.5 h-[56px] w-full" aria-hidden="true">
            {/* Shelf side uprights */}
            <rect
              x="28"
              y="10"
              width="7"
              height="52"
              fill="#ffffff"
              stroke="#111111"
              strokeWidth="1.6"
            />
            <rect
              x="128"
              y="10"
              width="7"
              height="52"
              fill="#ffffff"
              stroke="#111111"
              strokeWidth="1.6"
            />
            {/* Horizontal modular shelves */}
            <rect
              x="35"
              y="16"
              width="93"
              height="5"
              fill="#ebebeb"
              stroke="#111111"
              strokeWidth="1.4"
            />
            <rect
              x="35"
              y="34"
              width="93"
              height="5"
              fill="#ffffff"
              stroke="#111111"
              strokeWidth="1.4"
            />
            <rect
              x="35"
              y="52"
              width="93"
              height="5"
              fill="#ebebeb"
              stroke="#111111"
              strokeWidth="1.4"
            />
            {/* Exploded dowel insertion guide */}
            <line
              x1="14"
              y1="18.5"
              x2="26"
              y2="18.5"
              stroke="#0058a3"
              strokeWidth="1.6"
              strokeDasharray="2 2"
            />
            <rect x="6" y="16.5" width="8" height="4" rx="1" fill="#0058a3" />
            {/* Hex key wrench callout on right */}
            <path
              d="M 164 48 L 164 22 L 182 22"
              fill="none"
              stroke="#111111"
              strokeWidth="3"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
            <text
              x="160"
              y="60"
              fill="#545454"
              fontSize="8"
              fontWeight="700"
              fontFamily="monospace"
            >
              4mm · ×8
            </text>
          </svg>
        </div>

        {/* Iconic Yellow Bevel Price Tag + Cobalt Pill Retail CTA */}
        <div className="flex items-end justify-between gap-2">
          <div
            style={{ boxShadow: "3px 3px 0 #111111" }}
            className="inline-flex flex-col bg-[#ffdb00] px-2.5 py-1 text-[#111111]"
          >
            <span className="text-[7px] font-extrabold tracking-[0.06em] uppercase">
              NEW LOWER PRICE
            </span>
            <div className="flex items-start leading-none font-extrabold">
              <span className="mt-0.5 text-[9px]">$</span>
              <span className="font-mono text-[19px] tracking-[-0.04em]">149</span>
              <span className="mt-0.5 font-mono text-[9px]">.99</span>
            </div>
          </div>

          <span className="inline-flex h-[28px] shrink-0 items-center rounded-full bg-[#0058a3] px-3 text-[9.5px] font-bold text-[#ffffff]">
            Add to bag
          </span>
        </div>
      </div>

      {/* Bottom Democratic Design Colophon */}
      <div className="flex items-center justify-between border-t border-[#dfdfdf] pt-2 font-mono text-[8.5px] font-semibold tracking-[0.08em] text-[#545454]">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-[#0058a3]" />
          <span className="inline-block h-2 w-2 rounded-full bg-[#ffdb00] ring-1 ring-[#111111]/30" />
          <span className="inline-block h-2 w-2 rounded-full bg-[#111111]" />
          <span className="ml-0.5 text-[#111111]">FLAT-PACK</span>
        </div>
        <span className="font-bold text-[#004785]">#0058A3</span>
      </div>
    </div>
  );
}
