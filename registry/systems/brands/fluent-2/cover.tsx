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
          "radial-gradient(circle at 18% 20%, rgba(15,108,189,0.18) 0%, transparent 52%), radial-gradient(circle at 86% 80%, rgba(103,183,245,0.24) 0%, transparent 50%), linear-gradient(150deg, #f8fafd 0%, #eff3f8 55%, #e6eef7 100%)",
        color: "#242424",
      }}
      className={`${shellClass} ring-1 ring-[#0f6cbd]/14 ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#616161]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white/70 px-2 py-0.5 font-mono text-[9px] text-[#424242]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#13a10e]" />
          MICA
        </span>
      </div>

      <div className="my-auto py-1">
        <div
          style={{
            background:
              "linear-gradient(150deg, rgba(255,255,255,0.88) 0%, rgba(248,250,253,0.74) 100%)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            boxShadow:
              "0 14px 28px -12px rgba(15,108,189,0.22), 0 2px 6px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.92)",
          }}
          className="rounded-[8px] border border-black/8 p-3.5 sm:p-4"
        >
          <div className="flex items-center gap-3 border-b border-black/8 pb-2 text-[10px] font-medium text-[#616161]">
            <span className="relative pb-0.5 text-[#242424]">
              Mica
              <span className="absolute right-0 -bottom-[9px] left-0 h-[2px] rounded-full bg-[#0f6cbd]" />
            </span>
            <span>Acrylic</span>
            <span>Ramp</span>
          </div>

          <div className="mt-3 text-[24px] leading-[1.06] font-semibold tracking-[-0.025em] text-[#242424] sm:text-[26px]">
            Fluent
            <br />
            depth.
          </div>

          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-[4px] bg-[#0f6cbd] px-2.5 py-1 text-[10px] font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.14)]">
              Apply Mica
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="h-3 w-3 rounded-[3px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.12)] ring-1 ring-black/6" />
              <span className="h-3 w-3 rounded-[3px] bg-white shadow-[0_4px_8px_rgba(0,0,0,0.14)] ring-1 ring-black/6" />
              <span className="h-3 w-3 rounded-[3px] bg-[#ebf3fc] shadow-[0_6px_12px_rgba(15,108,189,0.2)] ring-1 ring-[#0f6cbd]/25" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#d6e0ec] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#616161]">
        <span>MICA · ACRYLIC</span>
        <span>#0F6CBD</span>
      </div>
    </div>
  );
}
