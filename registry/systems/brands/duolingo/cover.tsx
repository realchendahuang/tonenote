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
        backgroundColor: "#ffffff",
        color: "#3c3c3c",
      }}
      className={`${shellClass} ring-1 ring-[#e5e5e5] ring-inset`}
    >
      {/* Top Gamified Stats Bar: Streak / Gems / Hearts */}
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#777777]">
          {catalogNo}
        </span>
        <div className="flex items-center gap-1.5 text-[9px] font-extrabold">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4e0] px-2 py-0.5 text-[#cc7800]">
            <span className="h-2 w-2 rounded-full bg-[#ff9600]" />
            <span>14</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e3f6ff] px-2 py-0.5 text-[#1482b8]">
            <span className="h-2 w-2 rounded-full bg-[#1cb0f6]" />
            <span>420</span>
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#ffe8e8] px-2 py-0.5 text-[#cc3333]">
            <span className="h-2 w-2 rounded-full bg-[#ff4b4b]" />
            <span>5</span>
          </span>
        </div>
      </div>

      {/* Glossy XP Progress Bar + Winding Path + Signature 4px 3D Lip Buttons */}
      <div className="my-auto space-y-2.5 py-1">
        {/* Glossy Sheen XP Bar */}
        <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#e5e5e5] p-0.5">
          <div className="relative h-full w-[72%] rounded-full bg-[#58cc02]">
            <div className="mx-1.5 mt-0.5 h-1 rounded-full bg-[#89e219] opacity-80" />
          </div>
        </div>

        {/* Unit Banner + Winding Path Nodes */}
        <div className="rounded-[14px] border-2 border-[#e5e5e5] bg-[#f7f7f7] p-2.5">
          <div className="flex items-center justify-between rounded-[10px] bg-[#58cc02] px-2.5 py-1.5 text-[#ffffff]">
            <div>
              <div className="text-[7.5px] font-extrabold tracking-[0.08em] opacity-90">UNIT 4</div>
              <div className="text-[11px] font-extrabold">Order at a Cafe</div>
            </div>
            <span className="rounded-[8px] border border-white/40 bg-white/15 px-1.5 py-0.5 text-[8px] font-bold">
              GUIDE
            </span>
          </div>

          {/* Stepped Circular 3D Lesson Nodes */}
          <div className="mt-2.5 flex items-center justify-around px-2">
            <div
              style={{ boxShadow: "0 4px 0 #46a302" }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#58cc02] text-[10px] font-extrabold text-[#ffffff]"
            >
              ✓
            </div>
            <div
              style={{ boxShadow: "0 4px 0 #1899d6" }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1cb0f6] text-[10px] font-extrabold text-[#ffffff] ring-4 ring-[#ddf4ff]"
            >
              ★
            </div>
            <div
              style={{ boxShadow: "0 4px 0 #d9a400" }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ffc800] text-[10px] font-extrabold text-[#5c3d00]"
            >
              ◆
            </div>
            <div
              style={{ boxShadow: "0 4px 0 #d0d0d0" }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e5e5e5] text-[10px] font-extrabold text-[#777777]"
            >
              4
            </div>
          </div>
        </div>

        {/* Signature 4px 3D Bottom-Lip Push Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <div
            style={{ borderBottom: "4px solid #46a302" }}
            className="rounded-[12px] bg-[#58cc02] py-1.5 text-center text-[10px] font-extrabold tracking-[0.06em] text-[#ffffff]"
          >
            START +25 XP
          </div>
          <div
            style={{ borderBottom: "4px solid #1899d6" }}
            className="rounded-[12px] bg-[#1cb0f6] py-1.5 text-center text-[10px] font-extrabold tracking-[0.06em] text-[#ffffff]"
          >
            PRACTICE
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-[#e5e5e5] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#777777]">
        <span>3D LIP · 4PX</span>
        <span>#58CC02</span>
      </div>
    </div>
  );
}
