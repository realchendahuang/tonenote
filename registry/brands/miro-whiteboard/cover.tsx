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
        backgroundColor: "#f5f6f8",
        backgroundImage: "radial-gradient(circle, #cbd1df 1.2px, transparent 1.2px)",
        backgroundSize: "14px 14px",
        color: "#111625",
        fontFamily:
          '"Inter", "PingFang SC", "Noto Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
      }}
      className={`${shellClass} ring-1 ring-[#dce0ea] ring-inset`}
    >
      {/* Top Floating Board Header & Voting Timer Strip */}
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5 rounded-[10px] border border-[#dce0ea] bg-[#ffffff] px-2 py-1 shadow-[0_4px_12px_-4px_rgba(17,22,37,0.12)]">
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#ffd02f] text-[9px] font-extrabold text-[#111111]">
            B
          </span>
          <span
            style={{ fontFamily: '"Plus Jakarta Sans", "PingFang SC", sans-serif' }}
            className="text-[9.5px] font-bold tracking-[-0.02em] text-[#111625]"
          >
            BoardSpark
          </span>
          <span className="font-mono text-[7.5px] font-medium text-[#4c556a]">{catalogNo}</span>
        </div>

        <div className="flex items-center gap-1 rounded-[10px] border border-[#dce0ea] bg-[#ffffff] px-1.5 py-1 shadow-[0_4px_12px_-4px_rgba(17,22,37,0.12)]">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#eef0f6] px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#111625]">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#127347]" />
            04:30
          </span>
          <span className="inline-flex items-center rounded-[6px] bg-[#2d4fe8] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#ffffff]">
            Share
          </span>
        </div>
      </div>

      {/* Center: Floating Left Tool Rail + Agile Retro Sticky-Note Canvas + Multiplayer Cursors */}
      <div className="relative my-auto flex items-stretch gap-2 py-2">
        {/* Mini Floating Left Tool Rail */}
        <div className="flex shrink-0 flex-col items-center justify-center gap-1.5 rounded-[10px] border border-[#dce0ea] bg-[#ffffff] px-1.5 py-2 shadow-[0_6px_16px_-6px_rgba(17,22,37,0.14)]">
          <span className="flex h-4 w-4 items-center justify-center rounded-[5px] bg-[#eef2ff] text-[8px] font-bold text-[#1c38b8]">
            V
          </span>
          <span className="h-3.5 w-3.5 rounded-[3px] border border-[#d9ac12] bg-[#ffd02f]" />
          <span className="h-3.5 w-3.5 rounded-[4px] border border-[#9ca5ba] bg-[#fafbfd]" />
          <span className="h-0.5 w-3 rounded-full bg-[#667085]" />
        </div>

        {/* Sticky-Note Retro Cluster */}
        <div className="relative grid flex-1 grid-cols-2 gap-2">
          {/* Signature Sun Yellow Sticky Note */}
          <div className="flex flex-col justify-between rounded-[4px] border border-[#d9ac12] bg-[#ffd02f] p-2 shadow-[0_4px_10px_-2px_rgba(17,22,37,0.14)]">
            <div className="text-[7px] font-bold tracking-[0.06em] text-[#3d2e00] uppercase">
              WENT WELL
            </div>
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", "PingFang SC", sans-serif' }}
              className="mt-1 text-[10px] leading-[1.22] font-bold text-[#111111]"
            >
              Zero-lag canvas sync across 42 guests
            </div>
            <div className="mt-1.5 flex items-center justify-between">
              <span className="font-mono text-[7.5px] font-semibold text-[#3d2e00]">LIN</span>
              <span className="rounded-full bg-[#111111] px-1.5 py-0.5 font-mono text-[7px] font-bold text-[#ffd02f]">
                +7
              </span>
            </div>
          </div>

          {/* Right Stacked Mint Sage + Sky Ice Stickies */}
          <div className="flex flex-col gap-2">
            <div className="rounded-[4px] border border-[#6ec49a] bg-[#c6f3dc] p-1.5 shadow-[0_3px_8px_-2px_rgba(17,22,37,0.12)]">
              <div className="text-[7px] font-bold tracking-[0.05em] text-[#1a4d35] uppercase">
                NEXT SPRINT
              </div>
              <div className="mt-0.5 text-[9px] leading-[1.2] font-semibold text-[#0c2e1e]">
                Ship dot-vote export to Markdown
              </div>
            </div>

            <div className="rounded-[4px] border border-[#76a6eb] bg-[#cfe3ff] p-1.5 shadow-[0_3px_8px_-2px_rgba(17,22,37,0.12)]">
              <div className="text-[7px] font-bold tracking-[0.05em] text-[#1b4075] uppercase">
                ACTION · +4
              </div>
              <div className="mt-0.5 text-[9px] leading-[1.2] font-semibold text-[#0b2447]">
                Auto-cluster retro notes by topic
              </div>
            </div>
          </div>

          {/* Collaborator Cursor Pill 1 (Violet) */}
          <div className="pointer-events-none absolute -top-2.5 right-6 flex items-start gap-0.5">
            <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M1 1L10.5 5.2L6.2 6.5L4.8 10.8L1 1Z" fill="#6d28d9" />
            </svg>
            <span className="mt-1 rounded-full bg-[#6d28d9] px-1.5 py-0.5 text-[7px] font-semibold text-[#ffffff] shadow-sm">
              Maya
            </span>
          </div>

          {/* Collaborator Cursor Pill 2 (Teal) */}
          <div className="pointer-events-none absolute -bottom-2 left-10 flex items-start gap-0.5">
            <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M1 1L10.5 5.2L6.2 6.5L4.8 10.8L1 1Z" fill="#0f766e" />
            </svg>
            <span className="mt-1 rounded-full bg-[#0f766e] px-1.5 py-0.5 text-[7px] font-semibold text-[#ffffff] shadow-sm">
              Kenji
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Floating Canvas Colophon */}
      <div className="flex items-center justify-between rounded-[10px] border border-[#dce0ea] bg-[#ffffff] px-2.5 py-1.5 font-mono text-[8px] font-semibold text-[#4c556a]">
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-[2px] border border-[#d9ac12] bg-[#ffd02f]" />
          <span className="inline-block h-2 w-2 rounded-[2px] bg-[#2d4fe8]" />
          <span className="inline-block h-2 w-2 rounded-[2px] border border-[#6ec49a] bg-[#c6f3dc]" />
          <span className="ml-0.5 text-[#111625]">DOT-GRID CANVAS</span>
        </div>
        <span className="font-bold text-[#1c38b8]">100% · #2D4FE8</span>
      </div>
    </div>
  );
}
