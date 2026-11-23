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
        backgroundColor: "#0f1923",
        color: "#ece8e1",
      }}
      className={`${shellClass} ring-1 ring-[#2c3f54] ring-inset`}
    >
      {/* Top Tactical Coordinate & Sector Stamp */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#a8b6c4]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 border border-[#8f2d3c] bg-[#3b1721] px-2 py-0.5 text-[9px] font-bold tracking-[0.1em] text-[#ff8a96]">
          <span className="h-1.5 w-1.5 bg-[#ff5c6c]" />
          <span>ACT 04 // HUD</span>
        </span>
      </div>

      {/* Center Kinetic Angular Agent Card + Scoreboard Preview */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.12em] text-[#7eeae1] uppercase">
              APEX-5 PROTOCOL
            </div>
            <div className="text-[20px] leading-[1.05] font-extrabold tracking-[0.02em] text-[#ece8e1] uppercase">
              Tactical HUD
            </div>
          </div>
          <span className="border border-[#256e6b] bg-[#103133] px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-[#7eeae1]">
            13 : 09
          </span>
        </div>

        {/* 45-degree Chamfered Operative & Match Telemetry Plate */}
        <div
          style={{
            clipPath:
              "polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)",
          }}
          className="border border-[#2c3f54] bg-[#182534] p-2.5"
        >
          <div className="flex items-center justify-between border-b border-[#2c3f54] pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="inline-block h-2 w-2 bg-[#ff5c6c]" />
              <span className="font-mono text-[9px] font-bold tracking-[0.08em] text-[#ece8e1]">
                01 // KESTREL
              </span>
            </div>
            <span className="font-mono text-[8px] font-semibold text-[#fad47a]">DUELIST</span>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-1.5 font-mono">
            <div className="bg-[#213245] px-1.5 py-1">
              <div className="text-[7px] text-[#a8b6c4]">ACS</div>
              <div className="text-[10px] font-bold text-[#ece8e1]">284</div>
            </div>
            <div className="bg-[#213245] px-1.5 py-1">
              <div className="text-[7px] text-[#a8b6c4]">K / D / A</div>
              <div className="text-[10px] font-bold text-[#7eeae1]">24/11/6</div>
            </div>
            <div className="bg-[#213245] px-1.5 py-1">
              <div className="text-[7px] text-[#a8b6c4]">HS %</div>
              <div className="text-[10px] font-bold text-[#fad47a]">38%</div>
            </div>
          </div>
        </div>

        {/* Chamfered Lock-In & Defender Ready Action Bar */}
        <div className="grid grid-cols-2 gap-1.5 font-mono text-[8.5px] font-bold tracking-[0.08em] uppercase">
          <div
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%)",
            }}
            className="bg-[#ff5c6c] py-1.5 text-center text-[#0f1923]"
          >
            LOCK IN
          </div>
          <div
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0 100%)",
            }}
            className="bg-[#5ce1d6] py-1.5 text-center text-[#071717]"
          >
            DEFEND // B
          </div>
        </div>
      </div>

      {/* Bottom Stark Ivory & Crimson Coordinate Footer */}
      <div className="flex items-center justify-between border-t border-[#2c3f54] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#a8b6c4]">
        <span>45° CHAMFER · 5V5</span>
        <span className="font-bold text-[#ff8a96]">#FF5C6C</span>
      </div>
    </div>
  );
}
