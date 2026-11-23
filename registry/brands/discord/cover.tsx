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
        background:
          "radial-gradient(circle at 80% 18%, rgba(88,101,242,0.28) 0%, transparent 52%), linear-gradient(165deg, #2b2d31 0%, #1e1f22 100%)",
        color: "#f2f3f5",
      }}
      className={`${shellClass} ring-1 ring-white/10 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#949ba4]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#23a55a]/18 px-2 py-0.5 text-[9px] text-[#45c47c]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#23a55a]" />
          LIVE · 12
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        <div className="rounded-[10px] border border-white/8 bg-[#313338] p-3">
          <div className="flex items-center justify-between font-mono text-[10px] text-[#b5bac1]">
            <span># design-stage</span>
            <span className="text-[9px] text-[#23a55a]">VOICE</span>
          </div>

          {/* Voice speakers row (pure geometric badges, zero mascot logo) */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#5865f2] font-mono text-[10px] font-bold text-white ring-2 ring-[#23a55a] ring-offset-2 ring-offset-[#313338]">
                AK
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eb459e] font-mono text-[10px] font-bold text-white ring-2 ring-[#23a55a] ring-offset-2 ring-offset-[#313338]">
                LN
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4e5058] font-mono text-[10px] font-semibold text-[#dbdee1]">
                +9
              </span>
            </div>

            <div className="flex items-end gap-[2.5px]" aria-hidden="true">
              {[6, 13, 9, 15, 7].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}px` }}
                  className="w-[3px] rounded-full bg-[#23a55a]"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="flex-1 rounded-[8px] bg-[#5865f2] py-1.5 text-center text-[10.5px] font-semibold text-white shadow-[0_6px_14px_-6px_rgba(88,101,242,0.75)]">
            Join Stage
          </span>
          <span className="rounded-[8px] bg-[#383a40] px-2.5 py-1.5 font-mono text-[10px] text-[#dbdee1]">
            MIC
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#949ba4]">
        <span>BLURPLE · VOICE</span>
        <span>#5865F2</span>
      </div>
    </div>
  );
}
