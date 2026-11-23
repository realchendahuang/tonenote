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
          "radial-gradient(circle at 20% 16%, rgba(189, 147, 249, 0.24) 0%, transparent 50%), radial-gradient(circle at 82% 78%, rgba(255, 121, 198, 0.2) 0%, transparent 52%)",
      }}
      className={`${shellClass} ring-1 ring-[#44475a] ring-inset`}
    >
      {/* Top Gothic Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#b6bfdf]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#ff79c6]">DRACULA · ALUCARD</span>
      </div>

      {/* Centerpiece: Gothic-Synth Nocturne Window */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#21222c",
            borderColor: "#bd93f9",
            borderRadius: "8px",
            boxShadow: "0 14px 32px -16px rgba(189, 147, 249, 0.45)",
          }}
          className="mx-auto max-w-[232px] overflow-hidden border"
        >
          {/* Crypt Titlebar with Synth Dots & Crescent Mark */}
          <div
            style={{ backgroundColor: "#191a21", borderColor: "#44475a" }}
            className="flex items-center justify-between border-b px-3 py-2"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5555]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f1fa8c]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#50fa7b]" />
            </div>
            <span className="font-mono text-[9.5px] text-[#bd93f9]">nocturne.ts</span>
          </div>

          {/* Highlighted Current Line + Canonical Dracula Syntax */}
          <div className="space-y-1.5 px-3 py-3 font-mono text-[10px] leading-[1.45]">
            <div className="px-1">
              <span className="text-[#ff79c6]">export const</span>{" "}
              <span className="text-[#50fa7b]">night</span>{" "}
              <span className="text-[#ff79c6]">=</span>{" "}
              <span className="text-[#f8f8f2]">{"{"}</span>
            </div>
            <div style={{ backgroundColor: "#44475a" }} className="rounded-[3px] px-1.5 py-0.5">
              <span className="text-[#8be9fd]">purple</span>
              <span className="text-[#f8f8f2]">: </span>
              <span className="text-[#f1fa8c]">&quot;#bd93f9&quot;</span>
              <span className="text-[#f8f8f2]">,</span>
            </div>
            <div className="px-1">
              <span className="text-[#8be9fd]">alucard</span>
              <span className="text-[#f8f8f2]">: </span>
              <span className="text-[#bd93f9]">true</span>
            </div>
            <div className="px-1 text-[#f8f8f2]">{"};"}</div>
          </div>

          {/* Nocturne Emblem & 4-Hue Synth Swatch Bar */}
          <div
            style={{ backgroundColor: "#2e303e", borderColor: "#44475a" }}
            className="flex items-center justify-between border-t px-3.5 py-2.5"
          >
            <div
              style={{ fontFamily: '"Outfit", sans-serif' }}
              className="text-[16px] font-bold tracking-[-0.02em] text-[#f8f8f2]"
            >
              Dracula
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#bd93f9]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff79c6]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#8be9fd]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#50fa7b]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Synth Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#44475a] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#b6bfdf]">
        <span>GOTHIC · SYNTH</span>
        <span className="font-semibold text-[#bd93f9]">#BD93F9</span>
      </div>
    </div>
  );
}
