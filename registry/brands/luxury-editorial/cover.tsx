export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#faf8f4", color: "#111111" }}
      className={`${shellClass} ring-1 ring-[#111111]/12 ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-[#6c6860]">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.16em]">ISSUE IV</span>
      </div>

      <div className="my-auto py-1">
        {/* Classic double-rule broadsheet masthead */}
        <div className="border-t-[3px] border-[#111111] pt-[3px]">
          <div className="border-t border-[#111111] pt-3">
            <div
              style={{ fontFamily: '"Newsreader", Georgia, serif' }}
              className="text-[34px] leading-[0.98] font-normal tracking-[-0.015em] text-[#111111] sm:text-[38px]"
            >
              L’Atelier
              <br />
              <span className="text-[#7a1f2b] italic">Noir.</span>
            </div>

            <div className="mt-3.5 h-px w-12 bg-[#a88950]" />

            <div className="mt-3 grid grid-cols-2 divide-x divide-[#111111]/15 text-[9px] leading-[1.45] text-[#6c6860]">
              <div className="pr-2.5">
                <span
                  style={{ fontFamily: '"Newsreader", Georgia, serif' }}
                  className="float-left mr-1.5 text-[22px] leading-[0.85] text-[#111111]"
                >
                  M
                </span>
                aison craft in quiet archival print.
              </div>
              <div className="pl-2.5 font-mono text-[8.5px] tracking-[0.14em] uppercase">
                PARIS · MILAN
                <div className="mt-1 text-[#a88950]">AUTUMN / 26</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#111111]/20 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#6c6860]">
        <span>BROADSHEET · 0PX</span>
        <span>#FAF8F4</span>
      </div>
    </div>
  );
}
