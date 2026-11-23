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
        backgroundColor: "#121212",
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(62,207,142,0.18) 0%, transparent 65%), radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 14px 14px",
        color: "#ededed",
      }}
      className={`${shellClass} ring-1 ring-[#2e2e2e] ring-inset`}
    >
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#898989]">{catalogNo}</span>
        <span className="rounded-[4px] border border-[#3ecf8e]/35 bg-[#3ecf8e]/12 px-1.5 py-0.5 text-[9px] text-[#3ecf8e]">
          PG · 16
        </span>
      </div>

      <div className="my-auto space-y-2.5 py-1">
        <div className="overflow-hidden rounded-[8px] border border-[#2e2e2e] bg-[#181818] font-mono text-[10px]">
          <div className="flex items-center justify-between border-b border-[#2a2a2a] bg-[#1c1c1c] px-2.5 py-1.5 text-[9px]">
            <span className="text-[#ededed]">public.projects</span>
            <span className="inline-flex items-center gap-1 text-[#3ecf8e]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3ecf8e]" />
              RLS ON
            </span>
          </div>
          <div className="grid grid-cols-3 border-b border-[#262626] px-2.5 py-1 text-[8.5px] text-[#7e7e7e]">
            <span>id</span>
            <span>region</span>
            <span className="text-right">latency</span>
          </div>
          <div className="grid grid-cols-3 border-b border-[#222222] px-2.5 py-1.5 text-[9.5px] text-[#d4d4d4]">
            <span className="text-[#3ecf8e]">usr_01</span>
            <span>us-east</span>
            <span className="text-right tabular-nums">4.2ms</span>
          </div>
          <div className="grid grid-cols-3 px-2.5 py-1.5 text-[9.5px] text-[#d4d4d4]">
            <span className="text-[#3ecf8e]">usr_02</span>
            <span>ap-sg</span>
            <span className="text-right tabular-nums">6.8ms</span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-[6px] bg-[#3ecf8e] px-3 py-1.5 font-mono text-[10px] font-semibold text-[#0d1912]">
          <span>SELECT * FROM edge</span>
          <span>↵</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#2a2a2a] pt-3 font-mono text-[10px] tracking-[0.12em] text-[#898989]">
        <span>EMERALD · SQL</span>
        <span>#3ECF8E</span>
      </div>
    </div>
  );
}
