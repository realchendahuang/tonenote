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

  const surfaceBg = isDark ? "#09090b" : "#f7f7f9";
  const cardBg = isDark ? "#111114" : "#ffffff";
  const ink = isDark ? "#fafafa" : "#09090b";
  const muted = isDark ? "#a1a1aa" : "#52525b";
  const faint = isDark ? "#71717a" : "#63636b";
  const border = isDark ? "rgba(255,255,255,0.1)" : "#e4e4e7";
  const subtleBorder = isDark ? "rgba(255,255,255,0.06)" : "#f4f4f5";
  const primaryBg = isDark ? "#fafafa" : "#09090b";
  const primaryFg = isDark ? "#09090b" : "#ffffff";
  const accent = isDark ? "#4099ff" : "#0b7fff";
  const success = isDark ? "#34d399" : "#16a34a";
  const successInk = isDark ? "#6ee7b7" : "#15803d";

  return (
    <div
      style={{
        backgroundColor: surfaceBg,
        color: ink,
        boxShadow: isDark ? "inset 0 0 0 1px rgba(255,255,255,0.1)" : "inset 0 0 0 1px #e4e4e7",
      }}
      className={`${shellClass} antialiased`}
    >
      {/* Top Catalog Number & Functional Accent Dot */}
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span style={{ color: muted }} className="font-medium tracking-[0.14em]">
          {catalogNo}
        </span>
        <span style={{ backgroundColor: accent }} className="h-1.5 w-1.5 rounded-full" />
      </div>

      {/* Component System Miniature Preview */}
      <div className="my-auto space-y-2 py-1">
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

        {/* Hairline Showcase Frame */}
        <div
          style={{
            borderColor: border,
            backgroundColor: cardBg,
            boxShadow: isDark
              ? "inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 12px rgba(0,0,0,0.45)"
              : "0 1px 2px rgba(0,0,0,0.04)",
          }}
          className="space-y-1.5 rounded-[10px] border p-1.5"
        >
          {/* Monochrome Segmented Pill */}
          <div
            style={{ borderColor: border, backgroundColor: surfaceBg }}
            className="grid grid-cols-3 gap-0.5 rounded-[6px] border p-0.5 text-center text-[7.5px] font-medium"
          >
            <span
              style={{ backgroundColor: primaryBg, color: primaryFg }}
              className="rounded-[4px] py-0.5"
            >
              Overview
            </span>
            <span style={{ color: muted }} className="py-0.5">
              Data
            </span>
            <span style={{ color: muted }} className="py-0.5">
              AI
            </span>
          </div>

          <div className="grid grid-cols-12 gap-1.5">
            {/* Left: Tabular KPI + Neutral Bar Chart */}
            <div
              style={{ borderColor: border, backgroundColor: cardBg }}
              className="col-span-7 flex flex-col justify-between rounded-[7px] border p-2"
            >
              <div className="flex items-center justify-between text-[7px]">
                <span style={{ color: muted }} className="font-medium">
                  Throughput
                </span>
                <span
                  style={{ color: successInk }}
                  className="inline-flex items-center gap-1 font-medium [font-variant-numeric:tabular-nums]"
                >
                  <span style={{ backgroundColor: success }} className="h-1.5 w-1.5 rounded-full" />
                  <span>+18.4%</span>
                </span>
              </div>
              <div
                style={{ color: ink }}
                className="mt-0.5 text-[13px] leading-tight font-semibold tracking-[-0.025em] [font-variant-numeric:tabular-nums]"
              >
                12,840
              </div>
              <div className="mt-1.5 flex h-5 items-end gap-1">
                <span
                  style={{ backgroundColor: isDark ? "#27272a" : "#e4e4e7" }}
                  className="h-[38%] flex-1 rounded-t-[2px]"
                />
                <span
                  style={{ backgroundColor: isDark ? "#52525b" : "#a1a1aa" }}
                  className="h-[62%] flex-1 rounded-t-[2px]"
                />
                <span
                  style={{ backgroundColor: isDark ? "#3f3f46" : "#d4d4d8" }}
                  className="h-[50%] flex-1 rounded-t-[2px]"
                />
                <span
                  style={{ backgroundColor: primaryBg }}
                  className="h-[84%] flex-1 rounded-t-[2px]"
                />
                <span
                  style={{ backgroundColor: muted }}
                  className="h-[68%] flex-1 rounded-t-[2px]"
                />
                <span
                  style={{ backgroundColor: accent }}
                  className="h-[100%] flex-1 rounded-t-[2px]"
                />
              </div>
            </div>

            {/* Right: Toggle + Dot Status + Primary CTA */}
            <div
              style={{ borderColor: border, backgroundColor: cardBg }}
              className="col-span-5 flex flex-col justify-between rounded-[7px] border p-2"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span style={{ color: muted }} className="text-[7px] font-medium">
                    Active
                  </span>
                  <span
                    style={{ backgroundColor: primaryBg }}
                    className="inline-flex h-3 w-5.5 items-center justify-end rounded-full p-0.5"
                  >
                    <span
                      style={{ backgroundColor: primaryFg }}
                      className="h-2 w-2 rounded-full"
                    />
                  </span>
                </div>
                <div
                  style={{ borderColor: subtleBorder }}
                  className="flex items-center justify-between border-t pt-1.5"
                >
                  <span
                    style={{ color: ink }}
                    className="inline-flex items-center gap-1 text-[7px] font-medium"
                  >
                    <span
                      style={{ backgroundColor: success }}
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span>Healthy</span>
                  </span>
                  <span
                    style={{ color: faint }}
                    className="text-[6.5px] [font-variant-numeric:tabular-nums]"
                  >
                    99.9%
                  </span>
                </div>
              </div>
              <div
                style={{ backgroundColor: primaryBg, color: primaryFg }}
                className="mt-1.5 rounded-[5px] py-0.5 text-center text-[7px] font-medium"
              >
                Deploy
              </div>
            </div>
          </div>
        </div>

        {/* Floating Crystal Liquid Glass Capsule */}
        <div
          style={{
            background: isDark
              ? "linear-gradient(166deg, rgba(44,44,50,0.68) 0%, rgba(20,20,24,0.44) 48%, rgba(32,32,38,0.56) 100%)"
              : "linear-gradient(166deg, rgba(255,255,255,0.78) 0%, rgba(246,248,252,0.42) 48%, rgba(222,228,238,0.52) 100%)",
            borderColor: isDark ? "rgba(255,255,255,0.2)" : "rgba(9,9,11,0.14)",
            boxShadow: isDark
              ? "0 8px 20px -6px rgba(0,0,0,0.65), 0 2px 6px -1px rgba(0,0,0,0.35), inset 0 1.5px 1.5px rgba(255,255,255,0.28), inset 0 -1.5px 3px rgba(0,0,0,0.45)"
              : "0 8px 20px -6px rgba(9,9,11,0.2), 0 2px 6px -1px rgba(9,9,11,0.08), inset 0 1.5px 1.5px rgba(255,255,255,0.96), inset 0 -1.5px 3px rgba(9,9,11,0.1)",
            backdropFilter: "blur(6px) saturate(190%)",
            WebkitBackdropFilter: "blur(6px) saturate(190%)",
          }}
          className="relative z-10 mx-auto -mt-3 flex w-[84%] items-center justify-between rounded-full border px-2.5 py-1"
        >
          <div className="flex items-center gap-1.5">
            <span style={{ backgroundColor: primaryBg }} className="h-1.5 w-1.5 rounded-full" />
            <span style={{ backgroundColor: accent }} className="h-1.5 w-1.5 rounded-full" />
            <span style={{ backgroundColor: muted }} className="h-1.5 w-1.5 rounded-full" />
          </div>
          <span
            style={{ color: ink }}
            className="font-mono text-[6.5px] font-medium tracking-[0.08em]"
          >
            ⌘K
          </span>
        </div>
      </div>

      {/* Bottom Hairline Footer */}
      <div
        style={{ borderColor: border, color: muted }}
        className="flex items-center justify-between border-t pt-2.5 font-mono text-[8.5px] tracking-[0.09em]"
      >
        <span>TONE UI</span>
        <span style={{ backgroundColor: accent }} className="h-2 w-2 shrink-0 rounded-full" />
      </div>
    </div>
  );
}
