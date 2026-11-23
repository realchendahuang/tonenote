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
        color: "#202122",
      }}
      className={`${shellClass} ring-1 ring-[#a2a9b1]/55 ring-inset`}
    >
      {/* Subtle encyclopedic top rule */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[3px] bg-[#3366cc]"
      />

      {/* Top metadata bar */}
      <div className="flex items-center justify-between pt-0.5 font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#54595d]">{catalogNo}</span>
        <span className="rounded-[2px] border border-[#6485d1] bg-[#eaf3ff] px-1.5 py-0.5 text-[9px] font-semibold text-[#3366cc]">
          CODEX · 2PX
        </span>
      </div>

      {/* Main Encyclopedic Article & Mini Infobox Composition */}
      <div className="my-auto space-y-3 py-1">
        {/* Ruled serif article title with progressive blue [1] citation chip */}
        <div className="border-b border-[#a2a9b1] pb-1.5">
          <div className="flex items-baseline gap-1">
            <span
              style={{ fontFamily: '"EB Garamond", "Newsreader", Georgia, serif' }}
              className="text-[30px] leading-[1.04] font-normal tracking-[-0.015em] text-[#101418] sm:text-[33px]"
            >
              OpenPedia
            </span>
            <span className="-translate-y-2.5 rounded-[2px] bg-[#eaf3ff] px-1 py-0.5 font-sans text-[9.5px] font-bold text-[#3366cc]">
              [1]
            </span>
          </div>
          <div className="mt-0.5 font-sans text-[9px] text-[#54595d]">
            From OpenPedia Commons, the free reference
          </div>
        </div>

        {/* Left prose + diff strip | Right mini #f8f9fa Infobox */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-7 flex flex-col justify-between space-y-2">
            <div className="space-y-1.5 text-[9.5px] leading-[1.35] text-[#202122]">
              <p>
                Neutral{" "}
                <span className="font-medium text-[#3366cc] underline decoration-[#3366cc]/45 underline-offset-2">
                  verifiable
                </span>{" "}
                knowledge with{" "}
                <span className="font-medium text-[#795cb2]">history</span> and citations.
              </p>
            </div>

            {/* Mini Wikitext revision diff pill */}
            <div className="space-y-1">
              <div className="flex items-center justify-between rounded-[2px] border-l-2 border-[#3366cc] bg-[#d8ecff] px-1.5 py-1 font-mono text-[8.5px]">
                <span className="font-semibold text-[#101418]">+ citation ref</span>
                <span className="font-bold text-[#115e4b] tabular-nums">+142</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="rounded-[2px] bg-[#3366cc] px-2 py-0.5 font-sans text-[8.5px] font-semibold text-white">
                  Patrol
                </span>
                <span className="rounded-[2px] border border-[#72777d] bg-[#f8f9fa] px-1.5 py-0.5 font-sans text-[8.5px] font-medium text-[#202122]">
                  Diff
                </span>
              </div>
            </div>
          </div>

          {/* Mini #f8f9fa Infobox Table */}
          <div className="col-span-5 rounded-[2px] border border-[#c8ccd1] bg-[#f8f9fa] p-1.5">
            <div className="mb-1 rounded-[1px] bg-[#eaecf0] py-0.5 text-center font-sans text-[7.5px] font-bold tracking-[0.04em] text-[#101418] uppercase">
              Infobox
            </div>
            {/* Clean-room geometric open folio glyph */}
            <svg
              viewBox="0 0 52 24"
              fill="none"
              className="mx-auto mb-1 h-5 w-full"
              aria-hidden="true"
            >
              <rect
                x="1"
                y="1"
                width="50"
                height="22"
                rx="1"
                fill="#ffffff"
                stroke="#eaecf0"
                strokeWidth="1"
              />
              <path
                d="M12 6H24.5C25.3 6 26 6.6 26 7.4V18C26 17.4 25.3 17 24.5 17H12V6Z"
                fill="#f8f9fa"
                stroke="#202122"
                strokeWidth="1"
              />
              <path
                d="M40 6H27.5C26.7 6 26 6.6 26 7.4V18C26 17.4 26.7 17 27.5 17H40V6Z"
                fill="#f8f9fa"
                stroke="#202122"
                strokeWidth="1"
              />
              <line x1="15" y1="10" x2="22.5" y2="10" stroke="#3366cc" strokeWidth="1.2" />
              <line x1="15" y1="13.5" x2="21.5" y2="13.5" stroke="#72777d" strokeWidth="1" />
              <rect
                x="29.5"
                y="9"
                width="7.5"
                height="5"
                fill="#eaf3ff"
                stroke="#3366cc"
                strokeWidth="0.9"
              />
            </svg>
            <div className="divide-y divide-[#eaecf0] font-mono text-[7.5px] leading-tight">
              <div className="flex items-center justify-between py-0.5">
                <span className="text-[#54595d]">MODE</span>
                <span className="font-semibold text-[#101418]">L / N</span>
              </div>
              <div className="flex items-center justify-between py-0.5">
                <span className="text-[#54595d]">LINK</span>
                <span className="font-semibold text-[#3366cc]">#3366cc</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="flex items-center justify-between border-t border-[#eaecf0] pt-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#54595d]">
        <span>OPEN · CODEX</span>
        <span className="text-[#3366cc]">#3366CC</span>
      </div>
    </div>
  );
}
