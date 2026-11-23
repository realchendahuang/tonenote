export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  return (
    <div
      style={{ backgroundColor: "#ffffff", color: "#37352f" }}
      className={`${shellClass} ring-1 ring-black/8 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#9b9691]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-[2px] bg-[#0075de]" />
          <span className="h-1.5 w-1.5 rounded-[2px] bg-[#14832b]" />
          <span className="h-1.5 w-1.5 rounded-[2px] bg-[#d97706]" />
        </div>
      </div>

      <div className="my-auto space-y-5">
        <div className="text-[36px] leading-[1.0] font-medium tracking-[-0.035em] text-[#111110] sm:text-[38px]">
          A shared
          <br />
          brain.
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-3 h-10 rounded-[7px] border border-[#dfdcd9] bg-[#ffffff] p-2.5">
            <div className="h-1 w-8 rounded-full bg-[#37352f]/20" />
          </div>
          <div className="col-span-2 h-10 rounded-[7px] bg-[#f6f5f4] p-2.5">
            <div className="h-1 w-6 rounded-full bg-[#78736f]/25" />
          </div>
          <div className="col-span-5 h-7 rounded-[7px] bg-[#f6f5f4]" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#eceae6] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#9b9691]">
        <span>TATAMI · 500</span>
        <span>#F6F5F4</span>
      </div>
    </div>
  );
}
