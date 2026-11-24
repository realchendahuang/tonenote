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
        color: "#0b0c0c",
      }}
      className={`${shellClass} ring-1 ring-[#cecece] ring-inset`}
    >
      {/* Official govuk-frontend v6 Brand Refresh Header (#1D70B8 + #00FFE0 Dot + #F4F8FB Service Strip) */}
      <div className="-mx-5 -mt-5">
        <div className="flex items-center justify-between bg-[#1d70b8] px-4 py-2 text-[#ffffff]">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#00ffe0]" />
            <span className="text-[11px] font-bold tracking-[0.04em]">CIVIC.SERVICE</span>
          </div>
          <span className="font-mono text-[9px] tracking-[0.12em] text-[#d6e8f7]">{catalogNo}</span>
        </div>
        <div className="flex items-center justify-between border-b border-[#cecece] bg-[#f4f8fb] px-4 py-1 text-[8.5px] font-semibold text-[#1d70b8]">
          <span>Resident Services · Step 1 of 4</span>
          <span className="text-[#484949]">v6 Refresh</span>
        </div>
      </div>

      {/* Main Public Service Content: 0px Sharp Radii, Inset Notice, v6 #0F7A52 Start Button & #FFDD00 Focus */}
      <div className="my-auto space-y-2.5 py-1.5">
        <div className="text-[17px] leading-[1.15] font-bold tracking-[-0.01em] text-[#0b0c0c]">
          Apply for a resident transit pass
        </div>

        {/* Classic 4px Left-Border Inset Text */}
        <div className="border-l-4 border-[#cecece] bg-[#f3f3f3] px-2.5 py-1.5 text-[9px] leading-snug text-[#0b0c0c]">
          You will need your postcode and proof of address. Takes around 6 minutes.
        </div>

        {/* Signature v6 #0F7A52 Green Start Button + Instant #FFDD00 Focus Ring Preview */}
        <div className="flex items-center gap-2 pt-0.5">
          <span
            style={{ boxShadow: "0 2px 0 #083d29" }}
            className="inline-flex items-center gap-1.5 bg-[#0f7a52] px-3 py-1.5 text-[10px] font-bold text-[#ffffff]"
          >
            <span>Start now</span>
            <span>›</span>
          </span>
          <span
            style={{ boxShadow: "0 -2px 0 #ffdd00, 0 4px 0 #0b0c0c" }}
            className="bg-[#ffdd00] px-2.5 py-1.5 text-[9.5px] font-bold text-[#0b0c0c]"
          >
            Focus #FFDD00
          </span>
        </div>
      </div>

      {/* Sharp 0px Footer */}
      <div className="flex items-center justify-between border-t border-[#cecece] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#484949]">
        <span>GOV.UK V6 · 0PX</span>
        <span>#1D70B8 · #0F7A52</span>
      </div>
    </div>
  );
}
