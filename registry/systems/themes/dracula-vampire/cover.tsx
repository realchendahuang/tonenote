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
        backgroundColor: "#282a36",
        color: "#f8f8f2",
        backgroundImage:
          "radial-gradient(circle at 18% 14%, rgba(189, 147, 249, 0.25) 0%, transparent 50%), radial-gradient(circle at 84% 82%, rgba(255, 121, 198, 0.22) 0%, transparent 52%)",
      }}
      className={`${shellClass} ring-1 ring-[#44475a] ring-inset`}
    >
      {/* Top Gothic Synth Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[9.5px]">
        <span className="tracking-[0.14em] text-[#b6bfdf]">{catalogNo}</span>
        <span className="flex items-center gap-1.5 font-semibold tracking-[0.1em] text-[#ff79c6]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#50fa7b]" />
          DRACULA · ALUCARD
        </span>
      </div>

      {/* Centerpiece: Dual-Pane Midnight IDE Window + Alucard Daylight Chip */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#21222c",
            borderColor: "#bd93f9",
            borderRadius: "8px",
            boxShadow: "0 16px 34px -16px rgba(189, 147, 249, 0.48)",
          }}
          className="mx-auto max-w-[244px] overflow-hidden border"
        >
          {/* Editor Chrome */}
          <div
            style={{ backgroundColor: "#191a21", borderColor: "#44475a" }}
            className="flex items-center justify-between border-b px-3 py-1.5"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5555]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f1fa8c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#50fa7b]" />
            </div>
            <span className="font-mono text-[9px] text-[#bd93f9]">synth.engine.ts</span>
          </div>

          {/* Syntax Buffer with Official #44475a Active Line + #6272a4 Comment */}
          <div className="space-y-1 px-2.5 py-2.5 font-mono text-[9.5px] leading-[1.45]">
            <div className="px-1 italic text-[#6272a4]">{"// 400+ apps · dark & ivory"}</div>
            <div className="px-1">
              <span className="text-[#ff79c6]">export const</span>{" "}
              <span className="text-[#50fa7b]">oscillator</span>{" "}
              <span className="text-[#ff79c6]">=</span>{" "}
              <span className="text-[#f8f8f2]">{"{"}</span>
            </div>
            <div style={{ backgroundColor: "#44475a" }} className="rounded-[3px] px-1.5 py-0.5">
              <span className="text-[#8be9fd]">wave</span>
              <span className="text-[#f8f8f2]">: </span>
              <span className="text-[#f1fa8c]">&quot;sawtooth&quot;</span>
              <span className="text-[#f8f8f2]">, </span>
              <span className="text-[#ffb86c]">hz</span>
              <span className="text-[#f8f8f2]">: </span>
              <span className="text-[#bd93f9]">440</span>
            </div>
            <div className="px-1">
              <span className="text-[#8be9fd]">alucard</span>
              <span className="text-[#f8f8f2]">: </span>
              <span className="text-[#bd93f9]">true</span>
              <span className="text-[#f8f8f2]">{" };"}</span>
            </div>
          </div>

          {/* 7-Hue Dracula Canonical Spectrum Bar + Alucard Ivory Pill */}
          <div
            style={{ backgroundColor: "#2e303e", borderColor: "#44475a" }}
            className="space-y-2 border-t px-3 py-2"
          >
            <div className="flex items-center justify-between gap-2">
              <div
                style={{ fontFamily: '"Outfit", sans-serif' }}
                className="text-[15px] font-bold tracking-[-0.02em] text-[#f8f8f2]"
              >
                Dracula
              </div>
              <span
                style={{ backgroundColor: "#fffbeb", color: "#1f1f29" }}
                className="rounded-[3px] px-1.5 py-0.5 font-mono text-[8px] font-bold"
              >
                ALUCARD
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1" aria-hidden="true">
              <span className="h-2 rounded-[2px] bg-[#bd93f9]" />
              <span className="h-2 rounded-[2px] bg-[#ff79c6]" />
              <span className="h-2 rounded-[2px] bg-[#8be9fd]" />
              <span className="h-2 rounded-[2px] bg-[#50fa7b]" />
              <span className="h-2 rounded-[2px] bg-[#f1fa8c]" />
              <span className="h-2 rounded-[2px] bg-[#ffb86c]" />
              <span className="h-2 rounded-[2px] bg-[#ff5555]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Nocturne Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#44475a] pt-2 font-mono text-[9.5px] tracking-[0.1em] text-[#b6bfdf]">
        <span>#282A36 · #44475A</span>
        <span className="font-semibold text-[#bd93f9]">#BD93F9</span>
      </div>
    </div>
  );
}
