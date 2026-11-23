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
        background: "linear-gradient(155deg, #eceef1 0%, #d5dae0 50%, #e4e7eb 100%)",
        color: "#2a2e33",
      }}
      className={`${shellClass} ring-1 ring-white/80 ring-inset`}
    >
      <div
        style={{ textShadow: "0 1px 0 rgba(255,255,255,0.8)" }}
        className="flex items-center justify-between font-mono text-[10px] text-[#525860]"
      >
        <span className="tracking-[0.14em]">{catalogNo}</span>
        <span className="tracking-[0.12em]">CRAFT · 3D</span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        {/* Stitched saddle leather header + ruled ivory paper slip */}
        <div className="overflow-hidden rounded-[8px] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.35),0_1px_2px_rgba(0,0,0,0.2)]">
          <div
            style={{
              background: "linear-gradient(180deg, #6e4628 0%, #4a2c17 100%)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22)",
            }}
            className="px-2.5 py-2"
          >
            <div className="flex items-center justify-between border border-dashed border-[#f5e0be]/45 px-2 py-1 font-mono text-[9px] tracking-[0.14em] text-[#f5e0be]">
              <span>SADDLE LEATHER</span>
              <span>NO. 30</span>
            </div>
          </div>
          <div
            style={{
              backgroundColor: "#fdfbf3",
              backgroundImage:
                "repeating-linear-gradient(180deg, transparent 0px, transparent 11px, rgba(139,165,196,0.35) 11px, rgba(139,165,196,0.35) 12px)",
            }}
            className="border-t border-[#3b2211] px-3 py-2 text-[11px] font-medium text-[#3b352c]"
          >
            <span className="border-l-2 border-[#d46a6a]/70 pl-2">Tactile Field Notes</span>
          </div>
        </div>

        {/* Recessed dark glass well with glowing jewel LED & chrome toggle */}
        <div
          style={{
            background: "linear-gradient(180deg, #1b1f24 0%, #262b32 100%)",
            boxShadow: "inset 0 2px 6px rgba(0,0,0,0.75), 0 1px 0 rgba(255,255,255,0.75)",
          }}
          className="flex items-center justify-between rounded-[8px] px-3 py-2"
        >
          <div className="flex items-center gap-2 font-mono text-[9px] text-[#cfd5dd]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e,inset_0_1px_1px_rgba(255,255,255,0.8)]" />
            <span>PWR</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Chrome flip switch */}
            <div
              style={{
                boxShadow: "inset 0 1px 3px rgba(0,0,0,0.8)",
              }}
              className="flex h-5 w-10 items-center justify-end rounded-full bg-[#1565c0] p-0.5"
            >
              <span
                style={{
                  background: "linear-gradient(180deg, #ffffff 0%, #c7cdd4 100%)",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.5)",
                }}
                className="h-4 w-4 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        style={{ textShadow: "0 1px 0 rgba(255,255,255,0.8)" }}
        className="flex items-center justify-between border-t border-[#bfc6ce] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#525860]"
      >
        <span>LEATHER · STEEL</span>
        <span>#6A4326</span>
      </div>
    </div>
  );
}
