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
          "radial-gradient(circle at 24% 20%, rgba(165,180,252,0.28) 0%, transparent 48%), radial-gradient(circle at 80% 78%, rgba(204,255,0,0.16) 0%, transparent 48%), linear-gradient(150deg, #10151f 0%, #1d2636 52%, #0c1018 100%)",
        color: "#eef3fa",
      }}
      className={`${shellClass} ring-1 ring-white/20 ring-inset`}
    >
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#a7b6cc]">{catalogNo}</span>
        <span className="rounded-full bg-[#ccff00] px-2 py-0.5 text-[9px] font-bold text-[#0f141d]">
          Y2K · 00
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center py-2">
        {/* Elliptical cyber orbit + 4-point Y2K star */}
        <svg
          viewBox="0 0 200 112"
          className="pointer-events-none absolute inset-0 m-auto h-32 w-full opacity-80"
          aria-hidden="true"
        >
          <ellipse
            cx="100"
            cy="56"
            rx="86"
            ry="32"
            transform="rotate(-14 100 56)"
            fill="none"
            stroke="rgba(204,255,0,0.55)"
            strokeWidth="1.2"
          />
          <path
            d="M168 18 L171 27 L180 30 L171 33 L168 42 L165 33 L156 30 L165 27 Z"
            fill="#ccff00"
          />
          <path d="M32 76 L34 82 L40 84 L34 86 L32 92 L30 86 L24 84 L30 82 Z" fill="#e2e8f0" />
        </svg>

        {/* Liquid Chrome Specular Pill */}
        <div
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, #c6d3e3 38%, #6c7a8e 52%, #dce5f2 78%, #ffffff 100%)",
            boxShadow:
              "inset 0 2px 3px rgba(255,255,255,0.95), inset 0 -2px 4px rgba(15,23,42,0.55), 0 12px 26px -6px rgba(0,0,0,0.65)",
          }}
          className="relative rounded-full border border-white/80 px-5 py-2.5 text-center"
        >
          <span className="font-mono text-[15px] font-black tracking-[0.14em] text-[#111827]">
            CHROME 2K
          </span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/16 pt-3 font-mono text-[10px] tracking-[0.12em] text-[#a7b6cc]">
        <span>ACID · SILVER</span>
        <span>#CCFF00</span>
      </div>
    </div>
  );
}
