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
        backgroundColor: "#f8f9f9",
        color: "#293239",
        fontFamily: '"DM Sans", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#03363d]/18 ring-inset`}
    >
      {/* Top Catalog Chrome */}
      <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-[#55616a]">
        <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.1em] text-[#03363d]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#03363d]" />
          {catalogNo}
        </span>
        <span className="rounded-[4px] bg-[#03363d] px-1.5 py-0.5 text-[8px] font-bold text-[#f4ebe1]">
          KALE · #03363D
        </span>
      </div>

      {/* Centerpiece: Museum-Grade Zendesk Agent Workspace Miniature */}
      <div className="my-auto py-1.5">
        <div className="flex overflow-hidden rounded-[8px] border border-[#d8dcde] bg-[#ffffff] shadow-[0_6px_18px_-6px_rgba(3,54,61,0.16)]">
          {/* Left Deep Kale Global Product Icon Rail */}
          <div className="flex w-7 shrink-0 flex-col items-center justify-between bg-[#03363d] py-2">
            <div className="flex flex-col items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#064952]">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 9.5C2.5 5.6 5.6 2.5 9.5 2.5C9.5 6.4 6.4 9.5 2.5 9.5Z"
                    fill="#f4ebe1"
                  />
                </svg>
              </span>
              <span className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0c5963]">
                <span className="h-1.5 w-2.5 rounded-[1px] bg-[#ffffff]" />
              </span>
              <span className="h-2 w-2 rounded-full bg-[#b6d6d8]/60" />
              <span className="h-2 w-2 rounded-[2px] bg-[#b6d6d8]/45" />
            </div>
            <span className="h-3.5 w-3.5 rounded-full bg-[#f4ebe1] text-center font-mono text-[6px] leading-[14px] font-bold text-[#03363d]">
              SL
            </span>
          </div>

          {/* Main Workspace Area */}
          <div className="min-w-0 flex-1">
            {/* Multi-Ticket Top Tab Bar */}
            <div className="flex items-center gap-1 border-b border-[#d8dcde] bg-[#f6f4ef] px-1.5 pt-1.5">
              <div className="flex items-center gap-1 rounded-t-[4px] border-x border-t border-[#d8dcde] border-t-[#1f73b7] bg-[#ffffff] px-2 py-1 font-mono text-[7.5px] font-bold text-[#293239]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#cc3340]" />
                <span>#48291 · VAT</span>
              </div>
              <div className="flex items-center gap-1 px-1.5 py-1 font-mono text-[7.5px] font-medium text-[#55616a]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ad5e18]" />
                <span>#48295</span>
              </div>
            </div>

            {/* Ticket Thread + Right Customer Context */}
            <div className="grid grid-cols-12">
              {/* Center Thread & Ochre Internal Note Composer */}
              <div className="col-span-8 space-y-1.5 p-2">
                {/* Crisp White Public Reply Bubble */}
                <div className="rounded-[5px] border border-[#e9ebed] bg-[#ffffff] p-1.5 shadow-[0_1px_2px_rgba(3,54,61,0.04)]">
                  <div className="flex items-center justify-between text-[7.5px]">
                    <span className="font-bold text-[#293239]">Mia Lind</span>
                    <span className="font-mono text-[6.5px] text-[#55616a]">10:12</span>
                  </div>
                  <div className="mt-0.5 text-[7.5px] leading-snug text-[#47535c]">
                    EU VAT invoice shows old Copenhagen address...
                  </div>
                </div>

                {/* Unmistakable #FFF8E6 Ochre Internal Note Composer + #1F73B7 Submit */}
                <div className="rounded-[5px] border border-[#d99b26] bg-[#fff8e6] p-1.5">
                  <div className="flex items-center justify-between font-mono text-[7px] font-bold text-[#5e3d00]">
                    <span>🔒 INTERNAL NOTE</span>
                    <span>PRIVATE</span>
                  </div>
                  <div className="mt-0.5 text-[7.5px] leading-snug text-[#5e3d00]">
                    VAT ID SE556891 verified in ledger.
                  </div>
                  <div className="mt-1.5 flex items-center justify-between border-t border-[#d99b26]/35 pt-1">
                    <span className="font-mono text-[6.5px] font-semibold text-[#5e3d00]">
                      /macro
                    </span>
                    <span className="rounded-[3px] bg-[#1f73b7] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#ffffff]">
                      Submit
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Customer Context Strip */}
              <div className="col-span-4 flex flex-col justify-between border-l border-[#e9ebed] bg-[#f6f4ef] p-2">
                <div className="space-y-1.5">
                  <div>
                    <div className="truncate text-[7.5px] font-bold text-[#293239]">Mia Lind</div>
                    <div className="truncate text-[6.5px] text-[#55616a]">Nordic Craft</div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <span className="rounded-[3px] bg-[#fff0f1] px-1 py-0.5 font-mono text-[6.5px] font-bold text-[#9e242f]">
                      OPEN
                    </span>
                    <span className="rounded-[3px] bg-[#f4ebe1] px-1 py-0.5 font-mono text-[6.5px] font-bold text-[#983612]">
                      42m
                    </span>
                  </div>
                  <div className="space-y-1 pt-0.5">
                    <div className="font-mono text-[6.5px] font-bold tracking-[0.06em] text-[#55616a] uppercase">
                      MACROS
                    </div>
                    <div className="truncate rounded-[3px] border border-[#d8dcde] bg-[#ffffff] px-1 py-0.5 text-[7px] font-semibold text-[#293239]">
                      Reissue VAT
                    </div>
                    <div className="truncate rounded-[3px] border border-[#d8dcde] bg-[#ffffff] px-1 py-0.5 text-[7px] font-semibold text-[#293239]">
                      Tier-2 Handoff
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Garden Spec */}
      <div className="flex items-center justify-between border-t border-[#d8dcde] pt-2 font-mono text-[9px] font-semibold tracking-[0.1em] text-[#55616a]">
        <span>GARDEN · DESK</span>
        <span className="inline-flex items-center gap-1.5 text-[#1f73b7]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#1f73b7]" />
          #1F73B7
        </span>
      </div>
    </div>
  );
}
