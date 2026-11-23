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
        background: "linear-gradient(145deg, #faf7ff 0%, #f1ecff 55%, #fef3ec 100%)",
        color: "#2a2438",
      }}
      className={`${shellClass} ring-1 ring-[#8b7cf6]/16 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#7c7394]">{catalogNo}</span>
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff8a70] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-1px_-1px_2px_rgba(180,62,38,0.4)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4cc9b0] shadow-[inset_1px_1px_2px_rgba(255,255,255,0.7),inset_-1px_-1px_2px_rgba(24,128,107,0.4)]" />
        </div>
      </div>

      <div className="relative my-auto flex items-center justify-center py-2">
        <div
          style={{
            background: "linear-gradient(145deg, #9b8eff 0%, #8373f5 100%)",
            boxShadow:
              "inset 5px 5px 10px rgba(255,255,255,0.46), inset -6px -8px 14px rgba(67,48,162,0.46), 0 16px 28px -8px rgba(139,124,246,0.5)",
          }}
          className="relative z-10 flex h-28 w-36 flex-col justify-center rounded-[26px] px-5 text-white sm:h-32 sm:w-40"
        >
          <div className="text-[28px] leading-[1.0] font-bold tracking-[-0.02em] sm:text-[32px]">
            Soft
            <br />
            3D.
          </div>
        </div>

        <span
          aria-hidden="true"
          style={{
            background: "linear-gradient(145deg, #ff9d85 0%, #ff7d61 100%)",
            boxShadow:
              "inset 4px 4px 8px rgba(255,255,255,0.55), inset -4px -6px 10px rgba(190,64,40,0.42), 0 10px 18px -6px rgba(255,138,112,0.55)",
          }}
          className="absolute top-1 right-2 z-20 h-11 w-11 rounded-full sm:right-3 sm:h-12 sm:w-12"
        />
        <span
          aria-hidden="true"
          style={{
            background: "linear-gradient(145deg, #63dac2 0%, #3fbfa5 100%)",
            boxShadow:
              "inset 4px 4px 7px rgba(255,255,255,0.55), inset -4px -5px 9px rgba(22,125,105,0.4), 0 10px 18px -6px rgba(76,201,176,0.5)",
          }}
          className="absolute bottom-1 left-2 z-20 h-8 w-14 rounded-full sm:left-3"
        />
      </div>

      <div className="flex items-center justify-between border-t border-[#dfd8f3] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#7c7394]">
        <span>INFLATED · CLAY</span>
        <span>#8B7CF6</span>
      </div>
    </div>
  );
}
