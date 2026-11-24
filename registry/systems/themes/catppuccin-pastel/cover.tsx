export default function Cover({
  catalogNo,
  shellClass,
}: {
  catalogNo: string;
  shellClass: string;
}) {
  const dots14 = [
    "#f5e0dc",
    "#f2cdcd",
    "#f5c2e7",
    "#cba6f7",
    "#f38ba8",
    "#eba0ac",
    "#fab387",
    "#f9e2af",
    "#a6e3a1",
    "#94e2d5",
    "#89dceb",
    "#74c7ec",
    "#89b4fa",
    "#b4befe",
  ];

  return (
    <div
      style={{
        backgroundColor: "#1e1e2e",
        color: "#cdd6f4",
        backgroundImage:
          "radial-gradient(circle at 18% 14%, rgba(245,194,231,0.16) 0%, transparent 48%), radial-gradient(circle at 84% 78%, rgba(137,180,250,0.16) 0%, transparent 50%)",
      }}
      className={`${shellClass} ring-1 ring-[#45475a]/80 ring-inset`}
    >
      {/* Top Café Catalog Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span className="tracking-[0.14em] text-[#a6adc8]">{catalogNo}</span>
        <span className="font-semibold tracking-[0.12em] text-[#f5c2e7]">4 FLAVOURS · 14 HUES</span>
      </div>

      {/* Centerpiece: Adorable Minimalist Pastel Catppuccin Café Card */}
      <div className="relative z-10 my-auto py-1">
        <div
          style={{
            backgroundColor: "#181825",
            borderColor: "#313244",
            borderRadius: "12px",
            boxShadow: "0 16px 32px -18px rgba(17,17,27,0.88)",
          }}
          className="mx-auto max-w-[244px] overflow-hidden border"
        >
          {/* 4-Flavour Café Tabs / Cups Row */}
          <div
            style={{ backgroundColor: "#11111b", borderColor: "#313244" }}
            className="grid grid-cols-4 gap-1 border-b p-1.5"
            aria-hidden="true"
          >
            <div
              style={{ backgroundColor: "#eff1f5", color: "#4c4f69" }}
              className="flex flex-col items-center rounded-[6px] py-1 font-mono text-[7.5px] font-bold"
            >
              <span className="mb-0.5 h-1.5 w-3 rounded-full bg-[#8839ef]" />
              <span>Latte</span>
            </div>
            <div
              style={{ backgroundColor: "#303446", color: "#c6d0f5" }}
              className="flex flex-col items-center rounded-[6px] py-1 font-mono text-[7.5px] font-semibold"
            >
              <span className="mb-0.5 h-1.5 w-3 rounded-full bg-[#ef9f76]" />
              <span>Frappé</span>
            </div>
            <div
              style={{ backgroundColor: "#24273a", color: "#cad3f5" }}
              className="flex flex-col items-center rounded-[6px] py-1 font-mono text-[7.5px] font-semibold"
            >
              <span className="mb-0.5 h-1.5 w-3 rounded-full bg-[#8aadf4]" />
              <span>Macchi</span>
            </div>
            <div
              style={{
                backgroundColor: "#1e1e2e",
                color: "#cdd6f4",
                borderColor: "#cba6f7",
              }}
              className="flex flex-col items-center rounded-[6px] border py-1 font-mono text-[7.5px] font-bold"
            >
              <span className="mb-0.5 h-1.5 w-3 rounded-full bg-[#f5c2e7]" />
              <span>Mocha</span>
            </div>
          </div>

          {/* Cozy Café Emblem + Compact Pastel Config Preview */}
          <div className="flex items-center gap-2.5 px-3 py-2.5">
            <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9 shrink-0" aria-hidden="true">
              <rect
                x="2"
                y="2"
                width="32"
                height="32"
                rx="9"
                fill="#262638"
                stroke="#cba6f7"
                strokeWidth="1.5"
              />
              <path
                d="M13 11.5C13 9.5 15 9.5 15 7.5"
                stroke="#fab387"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M18 11.5C18 9.5 20 9.5 20 7.5"
                stroke="#f5c2e7"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <rect
                x="9"
                y="14"
                width="15"
                height="12"
                rx="3.5"
                fill="#11111b"
                stroke="#89b4fa"
                strokeWidth="1.5"
              />
              <path
                d="M24 16.5H26.5C27.8 16.5 28.8 17.5 28.8 18.8V20C28.8 21.3 27.8 22.3 26.5 22.3H24"
                stroke="#89b4fa"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M13 18.5L15.6 20.2L13 22"
                stroke="#a6e3a1"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="min-w-0 flex-1 space-y-0.5 font-mono text-[9.5px] leading-[1.45]">
              <div className="truncate">
                <span className="text-[#cba6f7]">flavour</span>
                <span className="text-[#a6adc8]"> = </span>
                <span className="text-[#a6e3a1]">&quot;mocha&quot;</span>
              </div>
              <div className="truncate">
                <span className="text-[#89b4fa]">accent</span>
                <span className="text-[#a6adc8]"> = </span>
                <span className="text-[#f5c2e7]">&quot;pink&quot;</span>
              </div>
              <div className="truncate">
                <span className="text-[#94e2d5]">accents</span>
                <span className="text-[#a6adc8]"> = </span>
                <span className="text-[#fab387]">14</span>
              </div>
            </div>
          </div>

          {/* 14-Pastel Dot Spectrum Bar + Brand Strip */}
          <div
            style={{ backgroundColor: "#262638", borderColor: "#313244" }}
            className="space-y-2 border-t px-3 py-2"
          >
            <div className="flex items-center justify-between gap-1" aria-hidden="true">
              {dots14.map((hex) => (
                <span
                  key={hex}
                  style={{ backgroundColor: hex }}
                  className="h-2.5 w-2.5 rounded-full"
                />
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="text-[13.5px] font-bold tracking-[-0.02em] text-[#cdd6f4]"
              >
                Catppuccin Pastel
              </span>
              <span className="font-mono text-[9px] font-semibold text-[#89b4fa]">#89B4FA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Flavour Footer Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#313244] pt-2.5 font-mono text-[9.5px] tracking-[0.08em] text-[#a6adc8]">
        <span>LATTE · FRAPPÉ · MACCHIATO · MOCHA</span>
        <span className="font-semibold text-[#cba6f7]">#CBA6F7</span>
      </div>
    </div>
  );
}
