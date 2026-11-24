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
        background: "linear-gradient(160deg, #fdfcf8 0%, #faf9f5 54%, #f4f1e8 100%)",
        color: "#141413",
      }}
      className={`${shellClass} ring-1 ring-black/8 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#87867f]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 tracking-[0.1em] text-[#6b6a64]">
          <span className="h-2 w-2 rounded-full bg-[#d97757]" />
          SONNET 4.6
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        <div
          style={{ fontFamily: '"Newsreader", Georgia, serif', fontWeight: 500 }}
          className="text-[28px] leading-[1.06] tracking-[-0.015em] text-[#141413] sm:text-[30px]"
        >
          Quiet clarity.
        </div>

        {/* Miniature Warm-Stone Prompt Composer & Artifact Strip */}
        <div className="rounded-[12px] border border-[#e3e0d6] bg-white p-2.5 shadow-[0_8px_20px_-12px_rgba(20,20,19,0.16)]">
          <div className="text-[10.5px] leading-[1.42] text-[#2e2e2b]">
            Synthesize the Q4 research brief into a structured interactive outline.
          </div>

          {/* Embedded Warm-Oat Artifact Preview */}
          <div className="mt-2 flex items-center justify-between rounded-[7px] border border-[#eae7de] bg-[#f5f4ed] px-2 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#629987]" />
              <span className="font-mono text-[9px] font-medium text-[#4a4945]">
                Artifact · brief-v2.md
              </span>
            </div>
            <span className="rounded bg-[#e8e5db] px-1.5 py-0.5 font-mono text-[8px] text-[#5c5b55]">
              OPEN
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-[5px] border border-[#e3e0d6] text-[10px] text-[#6b6a64]">
                +
              </span>
              <span className="font-mono text-[9px] text-[#73726c]">Extended</span>
            </div>
            <span
              aria-hidden="true"
              className="inline-flex h-5.5 w-5.5 items-center justify-center rounded-[6px] bg-[#c6613f] text-white"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3 w-3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M8 12.5V3.5M4.5 7L8 3.5L11.5 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Inverse Pastel Palette Accent Bar */}
        <div className="grid grid-cols-12 gap-1" aria-hidden="true">
          <span className="col-span-5 h-1.5 rounded-full bg-[#e8c6b5]" />
          <span className="col-span-4 h-1.5 rounded-full bg-[#cbcadb]" />
          <span className="col-span-3 h-1.5 rounded-full bg-[#bfd1c9]" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#e2dfd5] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#87867f]">
        <span>PARCHMENT · SERIF</span>
        <span>#FAF9F5</span>
      </div>
    </div>
  );
}
