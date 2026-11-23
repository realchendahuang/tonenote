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
        backgroundColor: "#1e1e2e",
        color: "#cdd6f4",
        backgroundImage:
          "radial-gradient(circle at 22% 18%, rgba(203,166,247,0.16) 0%, transparent 52%), radial-gradient(circle at 82% 76%, rgba(116,199,236,0.14) 0%, transparent 50%)",
      }}
      className={`${shellClass} ring-1 ring-[#45475a]/80 ring-inset`}
    >
      {/* Top Mocha Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#a6adc8]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#cba6f7]">MOCHA · LATTE</span>
      </div>

      {/* Centerpiece: Soft 10px Rounded Cozy Editor Card */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#181825",
            borderColor: "#313244",
            borderRadius: "10px",
            boxShadow: "0 14px 28px -16px rgba(17,17,27,0.85)",
          }}
          className="mx-auto max-w-[230px] overflow-hidden border"
        >
          {/* Crust Window Chrome */}
          <div
            style={{ backgroundColor: "#11111b", borderColor: "#313244" }}
            className="flex items-center justify-between border-b px-3 py-2"
          >
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f38ba8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f9e2af]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#a6e3a1]" />
            </div>
            <span className="font-mono text-[9.5px] text-[#a6adc8]">lattebox.lua</span>
          </div>

          {/* Cozy Pastel Syntax Buffer */}
          <div className="space-y-1.5 px-3.5 py-3 font-mono text-[10.5px] leading-[1.45]">
            <div className="flex gap-2">
              <span className="text-[#6c7086]">1</span>
              <span>
                <span className="text-[#cba6f7]">return</span>{" "}
                <span className="text-[#cdd6f4]">{"{"}</span>
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-[#6c7086]">2</span>
              <span>
                {"  "}
                <span className="text-[#74c7ec]">flavor</span>
                <span className="text-[#9399b2]"> = </span>
                <span className="text-[#a6e3a1]">&quot;mocha&quot;</span>
                <span className="text-[#9399b2]">,</span>
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-[#6c7086]">3</span>
              <span>
                {"  "}
                <span className="text-[#74c7ec]">accent</span>
                <span className="text-[#9399b2]"> = </span>
                <span className="text-[#fab387]">&quot;mauve&quot;</span>
                <span className="text-[#9399b2]">,</span>
              </span>
            </div>
            <div className="flex gap-2">
              <span className="text-[#6c7086]">4</span>
              <span>
                <span className="text-[#cdd6f4]">{"}"}</span>
              </span>
            </div>
          </div>

          {/* Title & Pastel Quartet Swatch Bar */}
          <div
            style={{ backgroundColor: "#262638", borderColor: "#313244" }}
            className="flex items-center justify-between border-t px-3.5 py-2.5"
          >
            <div
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              className="text-[15px] font-bold tracking-[-0.02em] text-[#cdd6f4]"
            >
              Catppuccin
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#cba6f7]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#fab387]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#74c7ec]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#a6e3a1]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Pastel Telemetry Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#313244] pt-2.5 font-mono text-[10px] tracking-[0.1em] text-[#a6adc8]">
        <span>PASTEL · 10PX</span>
        <span className="font-semibold text-[#cba6f7]">#CBA6F7</span>
      </div>
    </div>
  );
}
