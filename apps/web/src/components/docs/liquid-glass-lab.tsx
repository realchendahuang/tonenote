import {
  ToneLiquidActionButton,
  ToneLiquidSurface,
  ToneSlideToConfirm,
  getToneLiquidEngine,
  type ToneLiquidBendMode,
} from "@registry/systems/brands/tone/modules/glass-liquid";
import {
  ToneCopyButton,
  ToneGlass,
  ToneSegmentedControl,
  ToneSlider,
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  OpticalGridBackdrop,
  SlidingColorPillsBackdrop,
} from "@/components/docs/optical-stage-backdrops";

type OpticalCompareMode = "liquid" | "refraction" | "neutral";

/**
 * Interactive WebGL2 Liquid Glass Physics & Controls Lab.
 * Demonstrates Tone UI's singleton WebGL2 engine: 0-blur clear grid refraction,
 * radial color bend, MIRROR reflection, SWELL/PULL, COHESION liquid bridges,
 * idle 0-rAF telemetry, and built-in magnifying crystal controls.
 */
export function LiquidGlassLab({
  locale,
  reduceTransparency,
}: {
  locale: Locale;
  reduceTransparency: boolean;
}) {
  const isZh = locale === "zh";
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = React.useState<OpticalCompareMode>("liquid");
  const [bendMode, setBendMode] = React.useState<ToneLiquidBendMode>("edge");
  const [mirrorOn, setMirrorOn] = React.useState(true);
  const [prismOn, setPrismOn] = React.useState(true);
  const [cohesionOn, setCohesionOn] = React.useState(true);
  const [rangeTab, setRangeTab] = React.useState<"day" | "week" | "month" | "year">("week");
  const [sliderVal, setSliderVal] = React.useState(64);
  const [switchOn, setSwitchOn] = React.useState(true);
  const [engineStats, setEngineStats] = React.useState({
    draws: 0,
    skipped: 0,
    activeViews: 0,
    running: false,
  });

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      const s = getToneLiquidEngine()?.getStats();
      if (s) {
        setEngineStats((prev) =>
          prev.draws === s.draws &&
          prev.skipped === s.skipped &&
          prev.activeViews === s.activeViews &&
          prev.running === s.running
            ? prev
            : {
                draws: s.draws,
                skipped: s.skipped,
                activeViews: s.activeViews,
                running: s.running,
              }
        );
      }
    }, 350);
    return () => window.clearInterval(timer);
  }, []);

  const installCmd = "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json";

  return (
    <div
      data-tone-surface={reduceTransparency ? "solid" : undefined}
      className="space-y-4 rounded-[20px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4 sm:p-5"
    >
      {/* Header Row: Engine Modes + Zero-rAF Telemetry + Core Glass Install */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-rail,var(--tone-border-subtle))] pb-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-sm font-semibold tracking-tight text-[var(--tone-ink)]">
            {isZh ? "WebGL2 物理光学实验室" : "WebGL2 Optical Physics Lab"}
          </span>
          <div
            role="group"
            aria-label={isZh ? "光学管线模式" : "Optical pipeline modes"}
            className="inline-flex items-center gap-0.5 rounded-full bg-[var(--tone-bg-subtle)] p-0.5"
          >
            {(
              [
                { id: "liquid" as const, zh: "WebGL2 液态", en: "WebGL2 Liquid" },
                { id: "refraction" as const, zh: "Snell 折射", en: "Snell Refract" },
                { id: "neutral" as const, zh: "CSS 降级", en: "CSS Fallback" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={[
                  "tone-focus cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  mode === item.id
                    ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {isZh ? item.zh : item.en}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="tone-tabular inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-secondary)]"
          >
            <span
              className={[
                "h-1.5 w-1.5 rounded-full",
                engineStats.running ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-success)]",
              ].join(" ")}
            />
            {engineStats.running
              ? isZh
                ? "渲染中"
                : "Active"
              : isZh
                ? "静止 0-rAF"
                : "Idle 0-rAF"}
            <span className="opacity-45">·</span>
            {`${engineStats.draws} draws / ${engineStats.skipped} skip`}
          </span>
          <ToneCopyButton
            value={installCmd}
            label={isZh ? "安装玻璃核心" : "Install Core Glass"}
            copiedLabel={isZh ? "已复制" : "Copied"}
            variant="outline"
            size="sm"
          />
        </div>
      </div>

      {/* Main Optical Stage: Crisp 40px Grid (Clear) or Solid Color Pills (Radial) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div
            ref={stageRef}
            data-tone-liquid-stage=""
            className="tone-stage tone-stage-canvas relative flex h-[280px] w-full flex-col items-center justify-center gap-5 overflow-hidden rounded-[16px] p-6"
          >
            {bendMode === "radial" ? (
              <SlidingColorPillsBackdrop compact animated={false} />
            ) : (
              <OpticalGridBackdrop />
            )}

            {/* Side-by-Side Interactive Pills Demonstrating Mode + Pull + Cohesion */}
            <div
              className={[
                "relative z-10 flex flex-wrap items-center justify-center transition-[gap] duration-200",
                cohesionOn ? "gap-1" : "gap-3.5",
              ].join(" ")}
            >
              {mode === "liquid" ? (
                <>
                  <ToneLiquidSurface
                    backdropRef={stageRef}
                    preset={bendMode === "radial" ? "card" : "clear"}
                    interactive
                    pull
                    cohesion={cohesionOn}
                    optics={{
                      bendMode,
                      mirror: mirrorOn ? 1 : 0,
                      dispersion: prismOn ? 0.12 : 0,
                    }}
                    className="inline-flex h-12 items-center gap-2 px-6 text-sm font-medium select-none"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                    <span>{isZh ? "按住拉拽" : "Hold & Pull"}</span>
                  </ToneLiquidSurface>
                  <ToneLiquidSurface
                    backdropRef={stageRef}
                    preset={bendMode === "radial" ? "card" : "clear"}
                    interactive
                    pull
                    cohesion={cohesionOn}
                    optics={{
                      bendMode,
                      mirror: mirrorOn ? 1 : 0,
                      dispersion: prismOn ? 0.12 : 0,
                    }}
                    className="inline-flex h-12 items-center px-5 text-sm font-medium select-none"
                  >
                    <span>
                      {cohesionOn
                        ? isZh
                          ? "液桥融合"
                          : "Cohesion"
                        : isZh
                          ? "独立胶囊"
                          : "Separate"}
                    </span>
                  </ToneLiquidSurface>
                </>
              ) : (
                <>
                  <ToneGlass
                    variant="clear"
                    rounded="pill"
                    interactive
                    optical={mode === "refraction" ? "refraction" : "neutral"}
                    dispersion={prismOn && mode === "refraction" ? 0.8 : 0}
                    className="inline-flex h-12 items-center gap-2 px-6 text-sm font-medium text-[var(--tone-ink)] select-none"
                  >
                    <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                    <span>{mode === "refraction" ? "Snell Refraction" : "CSS Fallback"}</span>
                  </ToneGlass>
                  <ToneGlass
                    variant="regular"
                    rounded="pill"
                    interactive
                    optical={mode === "refraction" ? "refraction" : "neutral"}
                    dispersion={prismOn && mode === "refraction" ? 0.6 : 0}
                    className="inline-flex h-12 items-center px-5 text-sm font-medium text-[var(--tone-ink)] select-none"
                  >
                    <span>{isZh ? "按压光斑" : "Press Glow"}</span>
                  </ToneGlass>
                </>
              )}
            </div>
          </div>

          {/* Stage Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--tone-ink-muted)]">{isZh ? "折射几何" : "Bend"}</span>
              <div className="inline-flex items-center gap-0.5 rounded-full bg-[var(--tone-bg-subtle)] p-0.5">
                {(["edge", "bezel", "radial"] as const).map((bm) => (
                  <button
                    key={bm}
                    type="button"
                    disabled={mode !== "liquid"}
                    onClick={() => setBendMode(bm)}
                    className={[
                      "tone-focus cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors disabled:opacity-40",
                      bendMode === bm
                        ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {bm}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--tone-ink-muted)]">
                <input
                  type="checkbox"
                  checked={prismOn}
                  disabled={mode === "neutral"}
                  onChange={(e) => setPrismOn(e.target.checked)}
                  className="accent-[var(--tone-accent)]"
                />
                <span>{isZh ? "光学色散 (0.12)" : "Dispersion (0.12)"}</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--tone-ink-muted)]">
                <input
                  type="checkbox"
                  checked={mirrorOn}
                  disabled={mode !== "liquid"}
                  onChange={(e) => setMirrorOn(e.target.checked)}
                  className="accent-[var(--tone-accent)]"
                />
                <span>{isZh ? "环境反光" : "Mirror"}</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--tone-ink-muted)]">
                <input
                  type="checkbox"
                  checked={cohesionOn}
                  disabled={mode !== "liquid"}
                  onChange={(e) => setCohesionOn(e.target.checked)}
                  className="accent-[var(--tone-accent)]"
                />
                <span>{isZh ? "邻接液桥" : "Cohesion"}</span>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Quiet Stage Hosting Live WebGL2 Controls */}
        <div
          data-tone-liquid-stage=""
          className="tone-stage tone-stage-canvas flex flex-col justify-between gap-4 rounded-[16px] p-5 lg:col-span-5"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ToneSegmentedControl
                ariaLabel={isZh ? "时间范围" : "Range"}
                value={rangeTab}
                onChange={setRangeTab}
                rounded="pill"
                size="sm"
                options={[
                  { value: "day", label: isZh ? "日" : "Day" },
                  { value: "week", label: isZh ? "周" : "Week" },
                  { value: "month", label: isZh ? "月" : "Month" },
                  { value: "year", label: isZh ? "年" : "Year" },
                ]}
              />
              <ToneSwitch
                checked={switchOn}
                onCheckedChange={setSwitchOn}
                label={isZh ? "放大透镜" : "Lens"}
              />
            </div>

            <ToneSlider
              label={
                isZh ? "亮度（按住膨胀为 0 模糊放大镜）" : "Brightness (hold for 0-frost lens)"
              }
              value={sliderVal}
              onValueChange={setSliderVal}
              min={0}
              max={100}
              formatValue={(v) => `${v}%`}
              showValue
            />
          </div>

          <div className="space-y-3 border-t border-[var(--tone-rail,var(--tone-border-subtle))] pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <ToneLiquidActionButton
                material="tinted"
                pendingLabel={isZh ? "发布中…" : "Deploying…"}
                successLabel={isZh ? "已发布" : "Deployed"}
                onAction={() => new Promise((r) => window.setTimeout(r, 900))}
              >
                {isZh ? "发布版本" : "Deploy"}
              </ToneLiquidActionButton>
              <span className="font-mono text-[10px] text-[var(--tone-ink-muted)]">
                WebGL2 · Idle 0-rAF
              </span>
            </div>
            <ToneSlideToConfirm
              size="sm"
              label={isZh ? "滑动确认发布" : "Slide to confirm"}
              pendingLabel={isZh ? "执行中…" : "Running…"}
              successLabel={isZh ? "已确认" : "Confirmed"}
              onConfirm={() => new Promise((r) => window.setTimeout(r, 800))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
