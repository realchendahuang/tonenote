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

  // Self-contained Pure Architectural Neutral palette + pure CSS refined overlay glass
  // (covers render outside `[data-tn-brand="tone"]` scope, so styles are pure literals — no CSS custom properties)
  const groundBg = isDark ? "#111110" : "#fdfdfc";
  const stageBg = isDark ? "#1c1c1a" : "#f3f3f2";
  const railColor = isDark ? "rgba(240, 240, 236, 0.09)" : "rgba(26, 26, 23, 0.085)";
  const gridLine = isDark ? "rgba(240, 240, 236, 0.09)" : "rgba(26, 26, 23, 0.09)";

  const ink = isDark ? "#f0f0ec" : "#1a1a17";
  const muted = isDark ? "rgba(240, 240, 236, 0.62)" : "rgba(26, 26, 23, 0.58)";
  const faint = isDark ? "rgba(240, 240, 236, 0.44)" : "rgba(26, 26, 23, 0.42)";
  const primaryBg = isDark ? "#f0f0ec" : "#1a1a17";
  const primaryFg = isDark ? "#111110" : "#fdfdfc";

  // Neutral control track + Radix Tomato 9 functional accent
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
      className={shellClass}
    >
      {/* Top Architectural Rail Header */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[13px]">
        <span style={{ color: muted }} className="font-medium">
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

      {/* Monochrome Studio Stage + Pure CSS Refined Glass Preview */}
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
            className="text-[19px] leading-[1.08] font-semibold tracking-[-0.03em]"
          >
            Tone UI
          </div>
        </div>

        {/* Quiet Neutral Architectural Stage with Crisp Hairline Grid */}
        <div
          style={
            {
              ...opticalGridStyle,
              borderRadius: "22px",
              cornerShape: "superellipse(1.75)",
            } as React.CSSProperties
          }
          className="relative space-y-2 overflow-hidden border p-2.5"
        >
          {/* Crisp Solid Color Subject Pills Behind Frosted Cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2.5 top-3.5 flex items-center justify-between gap-1.5 opacity-95"
          >
            <span
              style={
                {
                  backgroundColor: "#0090ff",
                  borderRadius: "9999px",
                  cornerShape: "superellipse(1.06)",
                } as React.CSSProperties
              }
              className="h-3.5 w-11"
            />
            <span
              style={
                {
                  backgroundColor: "#e54d2e",
                  borderRadius: "9999px",
                  cornerShape: "superellipse(1.06)",
                } as React.CSSProperties
              }
              className="h-3.5 w-9"
            />
            <span
              style={
                {
                  backgroundColor: "#29a383",
                  borderRadius: "9999px",
                  cornerShape: "superellipse(1.06)",
                } as React.CSSProperties
              }
              className="h-3.5 w-10"
            />
            <span
              style={
                {
                  backgroundColor: "#5b5bd6",
                  borderRadius: "9999px",
                  cornerShape: "superellipse(1.06)",
                } as React.CSSProperties
              }
              className="h-3.5 w-8"
            />
          </div>

          {/* Two Sculptural Mini Frosted Glass Cards */}
          <div className="relative z-10 grid grid-cols-12 gap-2 pt-1">
            <div
              style={
                {
                  ...frostedCardStyle,
                  borderRadius: "15.5px",
                  cornerShape: "superellipse(1.75)",
                } as React.CSSProperties
              }
              className="col-span-6 flex flex-col justify-between border p-2.5"
            >
              <span style={{ color: muted }} className="text-[13px] leading-none font-medium">
                Istanbul
              </span>
              <div
                style={{ color: ink }}
                className="mt-2 text-[16px] leading-none font-semibold tracking-[-0.03em] [font-variant-numeric:tabular-nums]"
              >
                16°
              </div>
            </div>

            <div
              style={
                {
                  ...frostedCardStyle,
                  borderRadius: "15.5px",
                  cornerShape: "superellipse(1.75)",
                } as React.CSSProperties
              }
              className="col-span-6 flex flex-col justify-between border p-2.5"
            >
              <div className="flex items-center justify-between">
                <span style={{ color: muted }} className="text-[13px] leading-none font-medium">
                  Glass
                </span>
                <span
                  style={
                    {
                      backgroundColor: accent,
                      borderRadius: "9999px",
                      cornerShape: "superellipse(1.06)",
                    } as React.CSSProperties
                  }
                  className="inline-flex h-3.5 w-6 items-center justify-end p-0.5"
                >
                  <span
                    style={{
                      backgroundColor: "#ffffff",
                      boxShadow: "0 1px 2px rgba(0, 0, 0, 0.22)",
                    }}
                    className="h-2.5 w-2.5 rounded-full"
                  />
                </span>
              </div>
              <div className="mt-3">
                <div
                  style={
                    {
                      backgroundColor: trackBg,
                      borderRadius: "9999px",
                      cornerShape: "superellipse(1.06)",
                    } as React.CSSProperties
                  }
                  className="relative h-1.5 w-full overflow-hidden"
                >
                  <span
                    style={
                      {
                        backgroundColor: accent,
                        borderRadius: "9999px",
                        cornerShape: "superellipse(1.06)",
                      } as React.CSSProperties
                    }
                    className="block h-full w-[66%]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pure CSS Clear Glass Pill Over Hairline Grid */}
          <div className="relative z-10 flex items-center justify-center pt-0.5">
            <div
              style={
                {
                  ...clearCrystalPillStyle,
                  borderRadius: "9999px",
                  cornerShape: "superellipse(1.06)",
                } as React.CSSProperties
              }
              className="inline-flex items-center gap-2 border px-3 py-1"
            >
              <span
                style={{
                  backgroundColor: accent,
                }}
                className="h-1.5 w-1.5 rounded-full"
              />
              <span style={{ color: ink }} className="text-[13px] leading-none font-medium">
                Refined Glass
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 1px Architectural Hairline Footer */}
      <div
        style={{ borderColor: railColor, color: muted }}
        className="relative z-10 flex items-center justify-between border-t pt-2.5 font-mono text-[13px]"
      >
        <span>Tone UI</span>
        <span style={{ color: faint }}>v1.0</span>
      </div>
    </div>
  );
}
