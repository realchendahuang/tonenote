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
        background: "linear-gradient(160deg, #ffffff 0%, #f6fbf0 100%)",
        color: "#3c3c3c",
      }}
      className={`${shellClass} ring-1 ring-[#e5e5e5] ring-inset`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#777777]">
          {catalogNo}
        </span>
        <div className="flex items-center gap-2 font-mono text-[10px] font-bold">
          <span className="inline-flex items-center gap-1 text-[#ff9600]">
            <span className="h-2 w-2 rounded-full bg-[#ff9600]" />
            14
          </span>
          <span className="inline-flex items-center gap-1 text-[#1cb0f6]">
            <span className="h-2 w-2 rotate-45 rounded-[1px] bg-[#1cb0f6]" />
            420
          </span>
        </div>
      </div>

      <div className="my-auto space-y-3 py-1">
        {/* Glossy XP progress bar */}
        <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#e5e5e5] p-[2px]">
          <div className="relative h-full w-3/4 rounded-full bg-[#58cc02]">
            <span className="absolute top-[2px] right-2 left-2 h-[3px] rounded-full bg-white/35" />
          </div>
        </div>

        {/* Signature 4px bottom-lip 3D push button */}
        <div
          style={{
            borderBottom: "5px solid #46a302",
          }}
          className="rounded-[14px] bg-[#58cc02] px-4 py-3.5 text-center text-white"
        >
          <div className="text-[20px] leading-none font-extrabold tracking-[0.02em] sm:text-[22px]">
            CHECK +20 XP
          </div>
        </div>

        {/* Gamified 3D word tiles */}
        <div className="grid grid-cols-3 gap-2">
          <div
            style={{ borderBottom: "3px solid #1899d6" }}
            className="rounded-[10px] bg-[#1cb0f6] py-1.5 text-center font-mono text-[10px] font-bold text-white"
          >
            UNIT 4
          </div>
          <div
            style={{ borderBottom: "3px solid #d9a400" }}
            className="rounded-[10px] bg-[#ffc800] py-1.5 text-center font-mono text-[10px] font-bold text-[#3c3c3c]"
          >
            STREAK
          </div>
          <div
            style={{ borderBottom: "3px solid #a55eea" }}
            className="rounded-[10px] bg-[#ce82ff] py-1.5 text-center font-mono text-[10px] font-bold text-white"
          >
            LEAGUE
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#e5e5e5] pt-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#777777]">
        <span>3D LIP · GAMIFIED</span>
        <span>#58CC02</span>
      </div>
    </div>
  );
}
