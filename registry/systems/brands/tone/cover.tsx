import type { CSSProperties } from "react";

export default function Cover({
  catalogNo,
  shellClass,
  mode = "light",
}: {
  catalogNo: string;
  shellClass: string;
  mode?: "light" | "dark";
}) {
  const isDark = mode === "dark";

  // Self-contained Radix Sand monochrome architectural palette + physical crystal Liquid Glass
  // (covers render outside `[data-tn-brand="tone"]` scope, so styles are pure v12 literals — no CSS custom properties)
  const groundBg = isDark ? "#111110" : "#fdfdfc";
  const stageBg = isDark ? "#1c1c1a" : "#f3f3f2";
  const railColor = isDark ? "rgba(240, 240, 236, 0.09)" : "rgba(26, 26, 23, 0.085)";
  const gridLine = isDark ? "rgba(240, 240, 236, 0.09)" : "rgba(26, 26, 23, 0.09)";

  const ink = isDark ? "#f0f0ec" : "#1a1a17";
  const muted = isDark ? "rgba(240, 240, 236, 0.62)" : "rgba(26, 26, 23, 0.58)";
  const faint = isDark ? "rgba(240, 240, 236, 0.44)" : "rgba(26, 26, 23, 0.42)";
  const primaryBg = isDark ? "#f0f0ec" : "#1a1a17";
  const primaryFg = isDark ? "#111110" : "#fdfdfc";

  // Radix Sand neutral control track + v12 Radix Tomato 9 functional accent
  const trackBg = isDark ? "#2e2d2a" : "#d0cfc9";
  const accent = "#e54d2e";

  // Crisp 40px-proportioned hairline grid for clear glass refraction stage
  const opticalGridStyle: CSSProperties = {
    backgroundColor: stageBg,
    backgroundImage: `linear-gradient(to right, ${gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${gridLine} 1px, transparent 1px)`,
    backgroundSize: "18px 18px",
    borderColor: railColor,
  };

  // Frosted radial-bend glass card (low blur, zero heavy dark outline in light mode)
  const frostedCardStyle: CSSProperties = {
    backgroundColor: isDark ? "rgba(34, 34, 32, 0.72)" : "rgba(255, 255, 255, 0.84)",
    borderColor: isDark ? "rgba(240, 240, 236, 0.22)" : "rgba(255, 255, 255, 0.92)",
    backdropFilter: "blur(5px) saturate(150%)",
    WebkitBackdropFilter: "blur(5px) saturate(150%)",
    boxShadow: isDark
      ? "inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 10px 24px rgba(0, 0, 0, 0.42)"
      : "inset 0 1px 0 rgba(255, 255, 255, 1), 0 10px 24px rgba(26, 26, 23, 0.08)",
  };

  // Clear 0-blur crystal bevel pill (transparent interior, specular rim + soft drop shadow)
  const clearCrystalPillStyle: CSSProperties = {
    backgroundColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(255, 255, 255, 0.22)",
    borderColor: isDark ? "rgba(255, 255, 255, 0.26)" : "rgba(255, 255, 255, 0.88)",
    boxShadow: isDark
      ? "inset 0 1.5px 1px rgba(255, 255, 255, 0.42), inset 0 -1px 1px rgba(255, 255, 255, 0.14), 0 6px 18px rgba(0, 0, 0, 0.38)"
      : "inset 0 1.5px 1px rgba(255, 255, 255, 0.98), inset 0 -1px 1px rgba(0, 0, 0, 0.06), 0 6px 16px rgba(0, 0, 0, 0.09)",
  };

  return (
    <div
      style={{
        backgroundColor: groundBg,
        color: ink,
        boxShadow: `inset 0 0 0 1px ${railColor}`,
      }}
      className={`${shellClass} antialiased`}
    >
      {/* Top Architectural Rail Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px]">
        <span style={{ color: muted }} className="font-medium tracking-[0.14em]">
          {catalogNo}
        </span>
        <span
          style={{
            borderColor: railColor,
            backgroundColor: groundBg,
          }}
          className="h-2 w-2 border"
        />
      </div>

      {/* Monochrome Studio Stage + Physical Crystal Liquid Glass Preview */}
      <div className="relative z-10 my-auto space-y-2.5 py-1">
        {/* Clean Geometric T. Mark */}
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
            <rect width="32" height="32" rx="7.5" fill={primaryBg} />
            <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.5" fill={primaryFg} />
            <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.5" fill={primaryFg} />
            <circle cx="22.1" cy="21.1" r="2.4" fill={primaryFg} />
          </svg>
          <div
            style={{ color: ink }}
            className="text-[18.5px] leading-[1.08] font-semibold tracking-[-0.03em]"
          >
            Tone UI
          </div>
        </div>

        {/* Quiet Neutral Architectural Stage with Crisp Hairline Grid */}
        <div
          style={opticalGridStyle}
          className="relative space-y-2 overflow-hidden rounded-[14px] border p-2"
        >
          {/* Crisp Solid Color Subject Pills Behind Frosted Radial Cards (Zero Pastel Fog) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-3.5 flex items-center justify-between gap-1.5 opacity-95"
          >
            <span
              style={{ backgroundColor: "#0090ff" }}
              className="h-3.5 w-11 rounded-full"
            />
            <span
              style={{ backgroundColor: "#e54d2e" }}
              className="h-3.5 w-9 rounded-full"
            />
            <span
              style={{ backgroundColor: "#29a383" }}
              className="h-3.5 w-10 rounded-full"
            />
            <span
              style={{ backgroundColor: "#5b5bd6" }}
              className="h-3.5 w-8 rounded-full"
            />
          </div>

          {/* Two Sculptural Color-Refracting Mini Frosted Glass Cards */}
          <div className="relative z-10 grid grid-cols-12 gap-1.5 pt-1">
            <div
              style={frostedCardStyle}
              className="col-span-7 flex flex-col justify-between rounded-[12px] border p-2"
            >
              <div className="flex items-center justify-between text-[7px]">
                <span style={{ color: muted }} className="font-medium">
                  Istanbul
                </span>
                <span style={{ color: accent }} className="font-mono font-semibold">
                  WebGL2
                </span>
              </div>
              <div
                style={{ color: ink }}
                className="mt-1 text-[14px] leading-none font-semibold tracking-[-0.03em] [font-variant-numeric:tabular-nums]"
              >
                16°
              </div>
              <div style={{ color: faint }} className="mt-1 text-[6.5px]">
                Radial bevel · 3px
              </div>
            </div>

            <div
              style={frostedCardStyle}
              className="col-span-5 flex flex-col justify-between rounded-[12px] border p-2"
            >
              <div className="flex items-center justify-between">
                <span style={{ color: muted }} className="text-[6.5px] font-medium">
                  Lens
                </span>
                <span
                  style={{ backgroundColor: accent }}
                  className="inline-flex h-3 w-5.5 items-center justify-end rounded-full p-0.5"
                >
                  <span
                    style={{
                      backgroundColor: "#ffffff",
                      boxShadow: "0 1px 2px rgba(0, 0, 0, 0.22)",
                    }}
                    className="h-2 w-2 rounded-full"
                  />
                </span>
              </div>
              <div className="mt-2 space-y-1">
                <div
                  style={{ backgroundColor: trackBg }}
                  className="relative h-1.5 w-full overflow-hidden rounded-full"
                >
                  <span
                    style={{ backgroundColor: accent }}
                    className="block h-full w-[66%] rounded-full"
                  />
                </div>
                <div
                  style={{ color: faint }}
                  className="flex items-center justify-between font-mono text-[6px]"
                >
                  <span>0-rAF</span>
                  <span>1.55×</span>
                </div>
              </div>
            </div>
          </div>

          {/* Jewel-Like 0-Blur Clear Crystal Glass Pill Over Hairline Grid */}
          <div className="relative z-10 flex items-center justify-center pt-0.5">
            <div
              style={clearCrystalPillStyle}
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1"
            >
              <span
                style={{
                  backgroundColor: accent,
                }}
                className="h-1.5 w-1.5 rounded-full"
              />
              <span
                style={{ color: ink }}
                className="text-[7.5px] font-semibold tracking-[-0.01em]"
              >
                Clear Glass
              </span>
              <span
                style={{ color: muted }}
                className="font-mono text-[6.5px] tracking-[0.06em]"
              >
                0px
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 1px Architectural Hairline Footer */}
      <div
        style={{ borderColor: railColor, color: muted }}
        className="relative z-10 flex items-center justify-between border-t pt-2.5 font-mono text-[8.5px] tracking-[0.09em]"
      >
        <span>TONE UI · WEBGL2 GLASS</span>
        <span style={{ color: faint }}>0-rAF</span>
      </div>
    </div>
  );
}
