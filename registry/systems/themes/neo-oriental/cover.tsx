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
        background: "linear-gradient(160deg, #f6f3ec 0%, #f1ece2 58%, #eae4d8 100%)",
        color: "#1e1e1c",
      }}
      className={`${shellClass} ring-1 ring-[#1e1e1c]/12 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#67655e]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[#67655e]">
          <span className="h-2 w-2 rounded-full bg-[#63827a]" />
          SONG
        </span>
      </div>

      <div className="my-auto py-1">
        <div className="relative flex items-center justify-between border border-[#1e1e1c]/14 px-4 py-5">
          {/* Subtle celadon moon wash */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-10 h-16 w-16 rounded-full bg-[#63827a]/14"
          />

          <div className="relative z-10 space-y-3">
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              className="text-[30px] leading-[1.02] font-normal tracking-[-0.01em] text-[#1e1e1c] sm:text-[34px]"
            >
              Still
              <br />
              void.
            </div>
            <div className="flex items-center gap-2">
              {/* Square Cinnabar Chop Seal (geometric SVG seal mark) */}
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[2px] bg-[#b5382a] p-1 text-[#f4f1ea] ring-1 ring-[#b5382a]/30 ring-offset-1 ring-offset-[#f4f1ea]"
              >
                <svg
                  viewBox="0 0 16 16"
                  className="h-full w-full"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                >
                  <rect x="2" y="2" width="12" height="12" />
                  <line x1="8" y1="2" x2="8" y2="14" />
                  <line x1="2" y1="8" x2="14" y2="8" />
                  <rect x="5" y="5" width="6" height="6" />
                </svg>
              </span>
              <span className="h-px w-8 bg-[#b29152]" />
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-1.5 border-l border-[#1e1e1c]/14 pl-3 font-mono text-[9px] tracking-[0.18em] text-[#67655e]">
            <span>I</span>
            <span className="h-3 w-px bg-[#1e1e1c]/20" />
            <span>II</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#d8d2c5] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#67655e]">
        <span>XUAN · CELADON</span>
        <span>#B5382A</span>
      </div>
    </div>
  );
}
