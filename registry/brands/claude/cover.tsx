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
        background: "linear-gradient(155deg, #fdfcf8 0%, #faf9f5 52%, #f4f1e8 100%)",
        color: "#141413",
      }}
      className={`${shellClass} ring-1 ring-black/8 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#87867f]">{catalogNo}</span>
        <span className="h-2 w-2 rounded-full bg-[#d97757]" />
      </div>

      <div className="my-auto py-4">
        <div
          style={{ fontFamily: '"Newsreader", Georgia, serif', fontWeight: 500 }}
          className="text-[42px] leading-[1.04] tracking-[-0.015em] text-[#141413] sm:text-[44px]"
        >
          Quiet
          <br />
          clarity.
        </div>
        <div className="mt-5 h-[1.5px] w-8 bg-[#d97757]" />
      </div>

      <div className="flex items-center justify-between border-t border-[#e2dfd5] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#87867f]">
        <span>PARCHMENT · SERIF</span>
        <span>#FAF9F5</span>
      </div>
    </div>
  );
}
