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
        backgroundColor: "#fcfcfd",
        backgroundImage:
          "radial-gradient(circle at 14% 6%, rgba(91, 91, 214, 0.13), transparent 50%), radial-gradient(circle at 86% 90%, rgba(62, 99, 221, 0.1), transparent 46%)",
        color: "#1c2024",
      }}
      className={`${shellClass} ring-1 ring-[#d9d9e0] ring-inset`}
    >
      {/* Top Catalog & Theme Panel Badge */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#585c65]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#b8baf8] bg-[#f0f1fe] px-2 py-0.5 text-[9px] font-bold text-[#4c48b8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5b5bd6]" />
          <span>THEME PANEL</span>
        </span>
      </div>

      {/* Signature Radix Floating Theme Panel + Mini Bento Card */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div className="text-[21px] leading-[1.08] font-bold tracking-[-0.03em] text-[#1c2024]">
            Radix Themes
          </div>
          <span className="rounded-[4px] border border-[#cdced6] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#454952] shadow-[0_1px_0_#d9d9e0]">
            ⌘C
          </span>
        </div>

        {/* Miniature Floating Theme Panel */}
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            boxShadow:
              "0 2px 6px rgba(28, 32, 36, 0.06), 0 10px 24px -10px rgba(91, 91, 214, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.95)",
          }}
          className="space-y-2 rounded-[10px] border border-[#d9d9e0] p-2.5"
        >
          <div className="flex items-center justify-between text-[8.5px] font-semibold text-[#1c2024]">
            <span>Accent color</span>
            <div className="flex items-center gap-1">
              <span className="h-3 w-3 rounded-full bg-[#5b5bd6] ring-2 ring-[#5b5bd6]/30 ring-offset-1" />
              <span className="h-3 w-3 rounded-full bg-[#3e63dd]" />
              <span className="h-3 w-3 rounded-full bg-[#00a2c7]" />
              <span className="h-3 w-3 rounded-full bg-[#29a383]" />
              <span className="h-3 w-3 rounded-full bg-[#c4284d]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 text-[8px] font-semibold">
            <div
              style={{
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 0 rgba(28, 32, 36, 0.2)",
              }}
              className="rounded-[5px] bg-[#5b5bd6] py-1 text-center text-[#ffffff]"
            >
              Classic
            </div>
            <div className="rounded-[5px] bg-[#efeffb] py-1 text-center text-[#4c48b8]">Soft</div>
            <div className="rounded-[5px] border border-[#b8baf8] bg-[#ffffff] py-1 text-center text-[#4c48b8]">
              Surface
            </div>
          </div>
        </div>

        {/* Authentic 12-Step Iris Perceptual Ramp */}
        <div className="grid grid-cols-12 gap-0.5 overflow-hidden rounded-[4px] bg-[#ffffff] p-0.5 ring-1 ring-[#d9d9e0]">
          <span className="h-2 rounded-[1px] bg-[#fdfdff]" />
          <span className="h-2 rounded-[1px] bg-[#f8f8ff]" />
          <span className="h-2 rounded-[1px] bg-[#f0f1fe]" />
          <span className="h-2 rounded-[1px] bg-[#e6e7ff]" />
          <span className="h-2 rounded-[1px] bg-[#dadcff]" />
          <span className="h-2 rounded-[1px] bg-[#cbcdff]" />
          <span className="h-2 rounded-[1px] bg-[#b8baf8]" />
          <span className="h-2 rounded-[1px] bg-[#9b9ef0]" />
          <span className="h-2 rounded-[1px] bg-[#5b5bd6]" />
          <span className="h-2 rounded-[1px] bg-[#5151cd]" />
          <span className="h-2 rounded-[1px] bg-[#4c48b8]" />
          <span className="h-2 rounded-[1px] bg-[#272962]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#d9d9e0] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#585c65]">
        <span>IRIS · TRANSLUCENT</span>
        <span className="font-bold text-[#4c48b8]">#5B5BD6</span>
      </div>
    </div>
  );
}
