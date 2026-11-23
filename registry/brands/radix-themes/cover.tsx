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
          "radial-gradient(circle at 15% 5%, rgba(91, 91, 214, 0.11), transparent 48%), radial-gradient(circle at 88% 92%, rgba(62, 99, 221, 0.09), transparent 46%)",
        color: "#1c2024",
      }}
      className={`${shellClass} ring-1 ring-[#d9d9e0] ring-inset`}
    >
      {/* Top Catalog & 12-Step Iris Precision Pill */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="font-semibold tracking-[0.14em] text-[#585c65]">{catalogNo}</span>
        <span className="inline-flex items-center gap-1.5 rounded-[5px] border border-[#b8baf8] bg-[#f0f1fe] px-2 py-0.5 text-[9px] font-bold text-[#4c48b8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#5b5bd6]" />
          <span>12-STEP · IRIS</span>
        </span>
      </div>

      {/* Center Translucent Glass Card + Classic/Surface/Soft Material Matrix */}
      <div className="my-auto space-y-2.5 py-1">
        <div className="flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[9px] font-semibold tracking-[0.08em] text-[#585c65] uppercase">
              SCALEFRAME STUDIO
            </div>
            <div className="text-[20px] leading-[1.1] font-bold tracking-[-0.028em] text-[#1c2024]">
              Radix Precision
            </div>
          </div>
          <span className="rounded-[4px] border border-[#cdced6] bg-[#ffffff] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-[#454952] shadow-[0_1px_0_#d9d9e0]">
            1–12
          </span>
        </div>

        {/* Translucent Glass Surface Panel Preview */}
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.86)",
            boxShadow:
              "0 2px 6px rgba(28, 32, 36, 0.05), 0 8px 20px -10px rgba(91, 91, 214, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.9)",
          }}
          className="space-y-2 rounded-[8px] border border-[#d9d9e0] p-2.5"
        >
          <div className="flex items-center justify-between text-[9px]">
            <span className="font-semibold text-[#1c2024]">
              panelBackground=&quot;translucent&quot;
            </span>
            <span className="rounded-[3px] bg-[#edf2fe] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#3451b2]">
              Indigo
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1 text-[8px] font-semibold">
            <div
              style={{
                boxShadow:
                  "inset 0 1px 0 rgba(255, 255, 255, 0.9), 0 1px 2px rgba(28, 32, 36, 0.08)",
              }}
              className="rounded-[5px] border border-[#cdced6] bg-[#ffffff] px-1.5 py-1 text-center text-[#1c2024]"
            >
              Classic
            </div>
            <div className="rounded-[5px] border border-[#b8baf8] bg-[#f8f8ff] px-1.5 py-1 text-center text-[#4c48b8]">
              Surface
            </div>
            <div className="rounded-[5px] bg-[#f0f0f3] px-1.5 py-1 text-center text-[#454952]">
              Soft
            </div>
          </div>
        </div>

        {/* 4 Core Button Variants: Classic / Solid / Soft / Outline */}
        <div className="grid grid-cols-4 gap-1 text-[8.5px] font-semibold">
          <div
            style={{
              boxShadow:
                "inset 0 1px 0 rgba(255, 255, 255, 0.24), inset 0 -1px 0 rgba(28, 32, 36, 0.2)",
            }}
            className="rounded-[5px] bg-[#5b5bd6] py-1 text-center text-[#ffffff]"
          >
            Classic
          </div>
          <div className="rounded-[5px] bg-[#3e63dd] py-1 text-center text-[#ffffff]">Indigo</div>
          <div className="rounded-[5px] bg-[#efeffb] py-1 text-center text-[#4c48b8]">Soft</div>
          <div className="rounded-[5px] border border-[#9b9ef0] bg-[#ffffff] py-1 text-center text-[#4c48b8]">
            Outline
          </div>
        </div>

        {/* Authentic 12-Step Radix Iris Perceptual Scale Bar */}
        <div className="grid grid-cols-12 gap-0.5 overflow-hidden rounded-[4px] p-0.5 ring-1 ring-[#d9d9e0]">
          <span className="h-2.5 rounded-[1px] bg-[#fdfdff]" />
          <span className="h-2.5 rounded-[1px] bg-[#f8f8ff]" />
          <span className="h-2.5 rounded-[1px] bg-[#f0f1fe]" />
          <span className="h-2.5 rounded-[1px] bg-[#e6e7ff]" />
          <span className="h-2.5 rounded-[1px] bg-[#dadcff]" />
          <span className="h-2.5 rounded-[1px] bg-[#cbcdff]" />
          <span className="h-2.5 rounded-[1px] bg-[#b8baf8]" />
          <span className="h-2.5 rounded-[1px] bg-[#9b9ef0]" />
          <span className="h-2.5 rounded-[1px] bg-[#5b5bd6]" />
          <span className="h-2.5 rounded-[1px] bg-[#5151cd]" />
          <span className="h-2.5 rounded-[1px] bg-[#4c48b8]" />
          <span className="h-2.5 rounded-[1px] bg-[#272962]" />
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div className="flex items-center justify-between border-t border-[#d9d9e0] pt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#585c65]">
        <span>SLATE · GLASS</span>
        <span className="font-bold text-[#4c48b8]">#5B5BD6</span>
      </div>
    </div>
  );
}
