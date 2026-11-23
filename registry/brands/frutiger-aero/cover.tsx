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
          "radial-gradient(circle at 20% 18%, rgba(255,255,255,0.45) 0%, transparent 42%), radial-gradient(circle at 84% 76%, rgba(52,211,153,0.52) 0%, transparent 48%), linear-gradient(180deg, #0284c7 0%, #0ea5e9 44%, #bae6fd 82%, #e6f9ff 100%)",
        color: "#082f49",
      }}
      className={`${shellClass} ring-1 ring-white/55 ring-inset`}
    >
      <div className="relative z-10 flex items-center justify-between text-white">
        <span className="font-mono text-[10px] tracking-[0.14em] drop-shadow-[0_1px_2px_rgba(0,45,88,0.45)]">
          {catalogNo}
        </span>
        <span className="font-mono text-[10px] tracking-[0.12em] drop-shadow-[0_1px_2px_rgba(0,45,88,0.45)]">
          AERO · 2007
        </span>
      </div>

      <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-3 py-1">
        {/* Floating glossy soap/water bubbles */}
        <span
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.22) 45%, rgba(34,211,238,0.25) 100%)",
            boxShadow: "inset 0 -3px 6px rgba(52,211,153,0.45), 0 4px 10px rgba(2,132,199,0.2)",
          }}
          className="pointer-events-none absolute -top-2 right-3 h-9 w-9 rounded-full border border-white/70"
        />
        <span
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(circle at 32% 30%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.15) 60%)",
          }}
          className="pointer-events-none absolute bottom-1 left-3 h-6 w-6 rounded-full border border-white/65"
        />

        {/* Signature 50% Curved Specular Gel Pill */}
        <div
          style={{
            background: "linear-gradient(180deg, #38bdf8 0%, #0284c7 52%, #06b6d4 100%)",
            boxShadow:
              "inset 0 -6px 12px rgba(103,232,249,0.65), 0 12px 24px -8px rgba(2,132,199,0.55), 0 0 0 1px rgba(255,255,255,0.65)",
          }}
          className="relative overflow-hidden rounded-full px-6 py-3 text-center"
        >
          <span
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.16) 100%)",
              borderRadius: "9999px 9999px 50% 50% / 100% 100% 45% 45%",
            }}
            className="pointer-events-none absolute inset-x-1 top-[2px] h-[50%]"
          />
          <span
            style={{ textShadow: "0 1px 3px rgba(0,40,80,0.5)" }}
            className="relative text-[17px] font-semibold tracking-[-0.01em] text-white"
          >
            Aqua Gloss
          </span>
        </div>

        {/* Translucent Aero Glass Dock Bar */}
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.34) 55%, rgba(255,255,255,0.58) 100%)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
          className="flex items-center gap-2 rounded-full border border-white/75 px-3.5 py-1.5 shadow-[0_6px_14px_-4px_rgba(2,132,199,0.22)]"
        >
          <span className="h-3 w-3 rounded-full bg-gradient-to-b from-[#6ee7b7] to-[#10b981] ring-1 ring-white/80" />
          <span className="h-3 w-3 rounded-full bg-gradient-to-b from-[#7dd3fc] to-[#0284c7] ring-1 ring-white/80" />
          <span className="font-mono text-[9px] font-semibold text-[#082f49]">ECO · SKY</span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#082f49]/18 pt-3 font-mono text-[10px] font-medium tracking-[0.12em] text-[#082f49]">
        <span>SPECULAR · GEL</span>
        <span>#00A8FF</span>
      </div>
    </div>
  );
}
