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
        backgroundColor: "#121214",
        color: "#f2f3f5",
      }}
      className={`${shellClass} ring-1 ring-white/10 ring-inset`}
    >
      {/* Top Catalog & Blurple Live Badge */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#949ba4]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5865f2] px-2 py-0.5 font-sans text-[8.5px] font-bold text-[#ffffff]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#23a55a]" />
          <span>VOICE · 14ms</span>
        </span>
      </div>

      {/* Iconic 3-Column Discord Shell Miniature: Server Rail + Channel & Voice Dock + Chat Stream */}
      <div className="my-auto grid grid-cols-12 overflow-hidden rounded-[8px] border border-white/10 bg-[#1a1a1e]">
        {/* Col 1: Server Rail (#1e1f22) with Circle -> Squircle Active Indicator */}
        <div className="col-span-2 flex flex-col items-center gap-1.5 bg-[#1e1f22] py-2">
          <div className="relative flex items-center">
            <span className="absolute -left-1.5 h-5 w-1 rounded-r-full bg-[#ffffff]" />
            <div className="flex h-7 w-7 items-center justify-center rounded-[10px] bg-[#5865f2] text-[9px] font-extrabold text-[#ffffff]">
              DS
            </div>
          </div>
          <div className="h-[1px] w-5 bg-white/10" />
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#313338] text-[8px] font-bold text-[#dbdee1]">
            UI
          </div>
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#23a55a] text-[8px] font-bold text-[#ffffff]">
            +
          </div>
        </div>

        {/* Col 2: Channel List (#2b2d31) + Voice Connected Dock */}
        <div className="col-span-4 flex flex-col justify-between bg-[#2b2d31] p-2">
          <div className="space-y-1 text-[8px]">
            <div className="truncate font-bold text-[#f2f3f5]">Design Guild</div>
            <div className="rounded-[4px] bg-[#3f4147] px-1.5 py-0.5 font-semibold text-[#ffffff]">
              # announcements
            </div>
            <div className="px-1.5 py-0.5 text-[#949ba4]"># design-critique</div>
            <div className="flex items-center justify-between px-1.5 py-0.5 text-[#23a55a]">
              <span className="truncate font-semibold">🔊 Lobby Lounge</span>
            </div>
          </div>
          <div className="mt-2 rounded-[5px] bg-[#232428] p-1.5">
            <div className="flex items-center gap-1 text-[7.5px] font-bold text-[#23a55a]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#23a55a]" />
              <span>Voice Connected</span>
            </div>
            <div className="mt-0.5 truncate text-[7px] text-[#949ba4]">Lobby · 3 online</div>
          </div>
        </div>

        {/* Col 3: Chat Stream (#313338) with Speaking Ring, Role Pill & Reactions */}
        <div className="col-span-6 flex flex-col justify-between bg-[#313338] p-2">
          <div className="space-y-2">
            <div className="flex items-start gap-1.5">
              <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-[#5865f2] ring-2 ring-[#23a55a]" />
              <div className="min-w-0">
                <div className="flex items-center gap-1">
                  <span className="truncate text-[8.5px] font-bold text-[#ffffff]">Maya</span>
                  <span className="rounded-[3px] bg-[#5865f2]/25 px-1 text-[6.5px] font-bold text-[#c9cdfb]">
                    MOD
                  </span>
                </div>
                <div className="text-[8px] leading-snug text-[#dbdee1]">
                  Live stage starts in 5m — hop into voice!
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 pl-6 text-[7.5px] font-bold">
              <span className="rounded-[4px] border border-[#5865f2] bg-[#5865f2]/20 px-1.5 py-0.5 text-[#dee0fc]">
                🔥 18
              </span>
              <span className="rounded-[4px] bg-[#2b2d31] px-1.5 py-0.5 text-[#b5bac1]">🚀 9</span>
            </div>
          </div>

          <div className="mt-2 rounded-[5px] bg-[#383a40] px-2 py-1 text-[7.5px] text-[#949ba4]">
            Message #announcements…
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#949ba4]">
        <span>MANA · VOICE</span>
        <span>#5865F2</span>
      </div>
    </div>
  );
}
