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
          "radial-gradient(circle at 20% 22%, rgba(52,211,153,0.44) 0%, transparent 48%), radial-gradient(circle at 82% 26%, rgba(56,189,248,0.42) 0%, transparent 50%), radial-gradient(circle at 55% 84%, rgba(167,139,250,0.44) 0%, transparent 52%), #070b18",
        color: "#ffffff",
      }}
      className={`${shellClass} ring-1 ring-white/20 ring-inset`}
    >
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-white/75">
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.12em]">68°N · FROST</span>
      </div>

      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            background:
              "linear-gradient(150deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%)",
            backdropFilter: "blur(20px) saturate(1.6)",
            WebkitBackdropFilter: "blur(20px) saturate(1.6)",
            boxShadow: "inset 0 1px 1px rgba(255,255,255,0.5), 0 18px 34px -12px rgba(4,9,24,0.65)",
          }}
          className="rounded-[18px] border border-white/25 p-4"
        >
          <div className="text-[28px] leading-[1.02] font-semibold tracking-[-0.03em] text-white sm:text-[30px]">
            Polar
            <br />
            Light.
          </div>
          <div className="mt-3.5 h-1.5 w-full rounded-full bg-gradient-to-r from-[#34d399] via-[#38bdf8] to-[#a78bfa]" />
          <div className="mt-2.5 flex items-center justify-between font-mono text-[9.5px] text-white/75">
            <span>SPECTRAL BLUR</span>
            <span>Kp 5.4</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-3 font-mono text-[10px] tracking-[0.12em] text-white/75">
        <span>AURORA · GLASS</span>
        <span>#34D399</span>
      </div>
    </div>
  );
}
