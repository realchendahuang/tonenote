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
        backgroundColor: "#efede8",
        backgroundImage: "radial-gradient(rgba(26,26,26,0.06) 0.75px, transparent 0.75px)",
        backgroundSize: "6px 6px",
        color: "#1a1a1a",
      }}
      className={`${shellClass} ring-1 ring-[#1a1a1a]/20 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-[#55534e]">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.1em]">300 PPI · 16G</span>
      </div>

      <div className="my-auto py-1">
        <div className="border border-[#1a1a1a] bg-[#f7f6f1] p-3.5">
          <div className="font-mono text-[8.5px] tracking-[0.16em] text-[#66645e] uppercase">
            CHAPTER IV
          </div>
          <div
            style={{ fontFamily: '"Newsreader", Georgia, serif' }}
            className="mt-1 text-[28px] leading-[1.02] font-normal tracking-[-0.015em] text-[#1a1a1a] sm:text-[30px]"
          >
            Matte
            <br />
            stillness.
          </div>
          <div className="mt-3 space-y-1.5 border-t border-[#1a1a1a]/20 pt-2.5">
            <div className="h-[2px] w-full bg-[#1a1a1a]/25" />
            <div className="h-[2px] w-4/5 bg-[#1a1a1a]/20" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1" aria-hidden="true">
              {["#1a1a1a", "#595959", "#9e9e9e", "#dcdad4"].map((gray) => (
                <span
                  key={gray}
                  style={{ backgroundColor: gray }}
                  className="h-2.5 w-3 border border-[#1a1a1a]/30"
                />
              ))}
            </div>
            <span className="font-mono text-[9px] text-[#55534e] tabular-nums">p. 142 / 318</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#1a1a1a]/25 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#55534e]">
        <span>E-PAPER · MONO</span>
        <span>#EFEDE8</span>
      </div>
    </div>
  );
}
