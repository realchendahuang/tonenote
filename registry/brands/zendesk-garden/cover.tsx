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
      {/* Signature Deep Kale Top Chrome */}
      <div className="pointer-events-none absolute top-0 right-0 left-0 flex items-center justify-between bg-[#03363d] px-4 py-2 font-mono text-[9.5px] text-[#ffffff]">
        <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#f4ebe1]" />
          {catalogNo}
        </span>
        <span className="rounded-[3px] bg-[#064952] px-1.5 py-0.5 text-[8.5px] font-semibold text-[#f4ebe1]">
          KALE · #03363D
        </span>
      </div>

      {/* Centerpiece: Calm Multi-Pane Ticket Conversation + Warm Ochre Internal Note */}
      <div className="my-auto pt-7 pb-1">
        <div className="overflow-hidden rounded-[8px] border border-[#d8dcde] bg-[#ffffff] shadow-[0_6px_16px_-6px_rgba(3,54,61,0.14)]">
          {/* Ticket Subject Strip */}
          <div className="flex items-center justify-between border-b border-[#e9ebed] bg-[#f6f4ef] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[9.5px] font-bold text-[#293239]">#48291</span>
              <span className="rounded-full bg-[#fff0f1] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#9e242f]">
                OPEN
              </span>
            </div>
            <span className="font-mono text-[8.5px] font-semibold text-[#983612]">SLA 00:42m</span>
          </div>

          {/* Two-Pane Conversation + Macro Rail Preview */}
          <div className="grid grid-cols-12">
            {/* Conversation & Signature Ochre Internal Note */}
            <div className="col-span-8 space-y-2 p-2.5">
              <div className="rounded-[6px] border border-[#e9ebed] bg-[#f8f9f9] p-2">
                <div className="text-[8.5px] font-bold text-[#293239]">Customer · Mia Lind</div>
                <div className="mt-0.5 text-[8.5px] leading-snug text-[#47535c]">
                  EU VAT invoice shows old billing address...
                </div>
              </div>

              {/* Iconic Zendesk Internal Note Warm Ochre Box */}
              <div className="rounded-[6px] border border-[#d99b26] bg-[#fff8e6] p-2">
                <div className="flex items-center justify-between font-mono text-[8px] font-bold text-[#5e3d00]">
                  <span>INTERNAL NOTE</span>
                  <span>PRIVATE</span>
                </div>
                <div className="mt-0.5 text-[8.5px] leading-snug text-[#5e3d00]">
                  Verified VAT ID in ledger — ready to reissue.
                </div>
              </div>
            </div>

            {/* Warm Sand Macro Side Rail */}
            <div className="col-span-4 flex flex-col justify-between border-l border-[#e9ebed] bg-[#f6f4ef] p-2">
              <div className="space-y-1.5">
                <div className="font-mono text-[7.5px] font-bold tracking-[0.06em] text-[#55616a] uppercase">
                  MACROS
                </div>
                <div className="rounded-[4px] border border-[#d8dcde] bg-[#ffffff] px-1.5 py-1 text-[8px] font-semibold text-[#293239]">
                  Reissue VAT
                </div>
                <div className="rounded-[4px] border border-[#d8dcde] bg-[#ffffff] px-1.5 py-1 text-[8px] font-semibold text-[#293239]">
                  Refund Ack
                </div>
              </div>
              <div className="mt-2 rounded-[4px] bg-[#1f73b7] py-1 text-center font-mono text-[8px] font-bold text-[#ffffff]">
                SOLVE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Garden Spec */}
      <div className="flex items-center justify-between border-t border-[#d8dcde] pt-2 font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#55616a]">
        <span>GARDEN · CALM</span>
        <span className="text-[#03363d]">#1F73B7</span>
      </div>
    </div>
  );
}
