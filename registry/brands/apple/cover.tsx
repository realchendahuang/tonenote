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
          "radial-gradient(circle at 22% 20%, #60a5fa 0%, transparent 48%), radial-gradient(circle at 80% 78%, #fb923c 0%, transparent 52%), linear-gradient(140deg, #0b1324 0%, #1d4ed8 48%, #f59e0b 100%)",
      }}
      className={`${shellClass} ring-1 ring-white/20 ring-inset`}
    >
      <div className="relative z-10 flex items-center justify-between text-white/75">
        <span className="font-mono text-[10px] tracking-[0.14em]">{catalogNo}</span>
        <span className="font-mono text-[10px] tracking-[0.12em]">HIG · 26</span>
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center">
        <div
          style={{
            background:
              "linear-gradient(155deg, rgba(255,255,255,0.46) 0%, rgba(246,246,252,0.22) 55%, rgba(255,255,255,0.34) 100%)",
            backdropFilter: "blur(24px) saturate(2)",
            WebkitBackdropFilter: "blur(24px) saturate(2)",
            boxShadow:
              "inset 0 1px 1px rgba(255,255,255,0.88), inset 0 -1px 1px rgba(255,255,255,0.32), 0 18px 36px -10px rgba(0,0,0,0.36), 0 0 0 1px rgba(255,255,255,0.38)",
          }}
          className="relative flex h-36 w-36 flex-col items-center justify-center rounded-[30px] text-center sm:h-40 sm:w-40"
        >
          <span
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 30% 22%, rgba(255,255,255,0.65) 0%, transparent 62%)",
            }}
            className="pointer-events-none absolute inset-0 rounded-[30px]"
          />
          <span className="relative text-[17px] font-semibold tracking-[-0.02em] text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.22)]">
            Liquid Glass
          </span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/75">
        <span>OPTICAL · GLASS</span>
        <span>REGULAR / CLEAR</span>
      </div>
    </div>
  );
}
