import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { computeConcentricRadius, getAppleSquirclePath } from "@tonenote/core";
import { Pause, Play } from "lucide-react";
import * as React from "react";
import { type HomeSceneProps, useKineticNumber } from "@/components/home/scene-kit";
import { useLocaleCopy } from "@/lib/i18n";
import { useStageAutoplay } from "@/lib/use-stage-autoplay";

type GeometryPaddingStep = "12" | "18" | "24";
type GeometryCurveMode = "g2" | "g1";

const GEOMETRY_DEMO_SEQUENCE: ReadonlyArray<{
  curve: GeometryCurveMode;
  radius: number;
  pad: GeometryPaddingStep;
}> = [
  { curve: "g2", radius: 46, pad: "18" },
  { curve: "g1", radius: 46, pad: "18" },
  { curve: "g2", radius: 62, pad: "24" },
  { curve: "g2", radius: 30, pad: "12" },
  { curve: "g2", radius: 54, pad: "18" },
  { curve: "g2", radius: 46, pad: "18" },
];

function readInitialGeometryCurve(): GeometryCurveMode {
  if (typeof window === "undefined") return "g2";
  try {
    const param = new URLSearchParams(window.location.search).get("curve")?.toLowerCase();
    if (param === "g1") return "g1";
  } catch {
    // Ignore URL parsing errors.
  }
  return "g2";
}

/* ==========================================================================
 * Scene 01 — Apple G² Continuous Squircle Stage
 * Kept dependency-light so initial home load stays free of heavy demo vendors.
 * ========================================================================== */

export function GeometryScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const clipId = React.useId();
  const stageRef = React.useRef<HTMLDivElement | null>(null);

  const initialRadius = reduced ? (beat === 1 ? 64 : 46) : direction > 0 ? 24 : 64;
  const initialPad: GeometryPaddingStep = reduced
    ? beat === 1
      ? "24"
      : "18"
    : direction > 0
      ? "12"
      : "24";

  const [curveMode, setCurveMode] = React.useState<GeometryCurveMode>(readInitialGeometryCurve);
  const smoothingAnim = useKineticNumber(curveMode === "g2" ? 0.65 : 0, reduced, {
    stiffness: 155,
    damping: 24,
    mass: 0.9,
  });

  const radius = useKineticNumber(initialRadius, reduced, {
    stiffness: 125,
    damping: 22,
    mass: 0.96,
  });
  const [padStep, setPadStep] = React.useState<GeometryPaddingStep>(initialPad);
  const padAnim = useKineticNumber(Number(initialPad), reduced, {
    stiffness: 150,
    damping: 24,
    mass: 0.9,
  });

  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelEntry, [cancelEntry]);

  const { setImmediate: setRadiusImmediate, setSmooth: setRadiusSmooth } = radius;
  const { setImmediate: setPadImmediate, setSmooth: setPadSmooth } = padAnim;
  const { setSmooth: setSmoothingSmooth } = smoothingAnim;

  const autoplay = useStageAutoplay({
    demoId: "geometry",
    stepCount: GEOMETRY_DEMO_SEQUENCE.length,
    intervalMs: 1700,
    initialDelayMs: 650,
    containerRef: stageRef,
    onStep: (stepIdx) => {
      const frame = GEOMETRY_DEMO_SEQUENCE[stepIdx];
      if (!frame) return;
      cancelEntry();
      setCurveMode(frame.curve);
      setSmoothingSmooth(frame.curve === "g2" ? 0.65 : 0);
      setRadiusSmooth(frame.radius);
      setPadStep(frame.pad);
      setPadSmooth(Number(frame.pad));
    },
  });

  React.useEffect(() => {
    cancelEntry();
    const targetRadius = beat === 1 ? 64 : 46;
    const targetPad: GeometryPaddingStep = beat === 1 ? "24" : "18";

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setRadiusImmediate(targetRadius);
        setPadStep(targetPad);
        setPadImmediate(Number(targetPad));
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        setRadiusSmooth(targetRadius);
        setPadStep(targetPad);
        setPadSmooth(Number(targetPad));
      }, 150);
      return;
    }

    setRadiusSmooth(targetRadius);
    setPadStep(targetPad);
    setPadSmooth(Number(targetPad));
  }, [
    beat,
    reduced,
    cancelEntry,
    setRadiusImmediate,
    setRadiusSmooth,
    setPadImmediate,
    setPadSmooth,
  ]);

  const outerRadius = Math.round(radius.target);
  const animOuterRadius = radius.animated;
  const padPx = Number(padStep);
  const animPadPx = padAnim.animated;
  const midRadius = computeConcentricRadius(outerRadius, padPx, 4);
  const innerRadius = computeConcentricRadius(midRadius, padPx, 4);
  const animMidRadius = computeConcentricRadius(animOuterRadius, animPadPx, 4);
  const animInnerRadius = computeConcentricRadius(animMidRadius, animPadPx, 4);

  const scale = 4.25;
  const viewW = 1140;
  const viewH = 440;
  const originX = 86;
  const originY = 48;
  const plateW = 1640;
  const plateH = 1320;
  const smoothing = Math.max(0, Math.min(0.65, smoothingAnim.animated));

  const r1 = animOuterRadius * scale;
  const r2 = animMidRadius * scale;
  const r3 = animInnerRadius * scale;
  const d1 = animPadPx * scale;
  const d2 = animPadPx * 2 * scale;

  const outerPath = React.useMemo(
    () =>
      getAppleSquirclePath({
        width: plateW,
        height: plateH,
        cornerRadius: r1,
        cornerSmoothing: smoothing,
      }),
    [r1, smoothing]
  );

  const roundRefOuterPath = React.useMemo(
    () =>
      getAppleSquirclePath({
        width: plateW,
        height: plateH,
        cornerRadius: r1,
        cornerSmoothing: 0,
      }),
    [r1]
  );

  const midPath = React.useMemo(
    () =>
      getAppleSquirclePath({
        width: plateW - d1 * 2,
        height: plateH - d1 * 2,
        cornerRadius: r2,
        cornerSmoothing: smoothing,
      }),
    [d1, r2, smoothing]
  );

  const innerPath = React.useMemo(
    () =>
      getAppleSquirclePath({
        width: plateW - d2 * 2,
        height: plateH - d2 * 2,
        cornerRadius: r3,
        cornerSmoothing: smoothing,
      }),
    [d2, r3, smoothing]
  );

  const tangentP = (1 + smoothing) * r1;

  const curvatureTicks = React.useMemo(() => {
    const maxLen = 28;
    const smoothingRatio = Math.max(0, Math.min(1, smoothing / 0.65));

    if (smoothing < 0.02) {
      const raw: Array<{ x: number; y: number; nx: number; ny: number }> = [];
      const count = 19;
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const ang = Math.PI + (Math.PI / 2) * u;
        raw.push({
          x: originX + r1 + r1 * Math.cos(ang),
          y: originY + r1 + r1 * Math.sin(ang),
          nx: Math.cos(ang),
          ny: Math.sin(ang),
        });
      }
      const stepLen = maxLen * 0.78;
      return raw.map((pt) => ({
        x1: pt.x,
        y1: pt.y,
        x2: pt.x + pt.nx * stepLen,
        y2: pt.y + pt.ny * stepLen,
      }));
    }

    const arcDeg = 90 * (1 - smoothing);
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const arcSectionLength = Math.sin(rad(arcDeg / 2)) * r1 * Math.SQRT2;
    const angleAlpha = (90 - arcDeg) / 2;
    const p3ToP4 = r1 * Math.tan(rad(angleAlpha / 2));
    const angleBeta = 45 * smoothing;
    const c = p3ToP4 * Math.cos(rad(angleBeta));
    const d = c * Math.tan(rad(angleBeta));
    const b = (tangentP - arcSectionLength - c - d) / 3;
    const a = 2 * b;

    const evalCubic = (
      p0: [number, number],
      p1: [number, number],
      p2: [number, number],
      p3: [number, number],
      paramT: number
    ) => {
      const mt = 1 - paramT;
      const x =
        mt * mt * mt * p0[0] +
        3 * mt * mt * paramT * p1[0] +
        3 * mt * paramT * paramT * p2[0] +
        paramT * paramT * paramT * p3[0];
      const y =
        mt * mt * mt * p0[1] +
        3 * mt * mt * paramT * p1[1] +
        3 * mt * paramT * paramT * p2[1] +
        paramT * paramT * paramT * p3[1];
      const dx =
        3 * mt * mt * (p1[0] - p0[0]) +
        6 * mt * paramT * (p2[0] - p1[0]) +
        3 * paramT * paramT * (p3[0] - p2[0]);
      const dy =
        3 * mt * mt * (p1[1] - p0[1]) +
        6 * mt * paramT * (p2[1] - p1[1]) +
        3 * paramT * paramT * (p3[1] - p2[1]);
      const mag = Math.hypot(dx, dy) || 1;
      return { x: originX + x, y: originY + y, nx: dy / mag, ny: -dx / mag };
    };

    const seg1P0: [number, number] = [0, tangentP];
    const seg1P1: [number, number] = [0, tangentP - a];
    const seg1P2: [number, number] = [0, tangentP - a - b];
    const seg1P3: [number, number] = [d, tangentP - a - b - c];

    const seg2P0: [number, number] = [tangentP - a - b - c, d];
    const seg2P1: [number, number] = [tangentP - a - b, 0];
    const seg2P2: [number, number] = [tangentP - a, 0];
    const seg2P3: [number, number] = [tangentP, 0];

    const raw: Array<{ x: number; y: number; nx: number; ny: number }> = [];
    for (let i = 1; i <= 7; i++) {
      raw.push(evalCubic(seg1P0, seg1P1, seg1P2, seg1P3, i / 7));
    }
    const startAngle = Math.atan2(seg1P3[1] - r1, seg1P3[0] - r1);
    const endAngle = Math.atan2(seg2P0[1] - r1, seg2P0[0] - r1);
    for (let i = 1; i <= 5; i++) {
      const ang = startAngle + (endAngle - startAngle) * (i / 6);
      raw.push({
        x: originX + r1 + r1 * Math.cos(ang),
        y: originY + r1 + r1 * Math.sin(ang),
        nx: Math.cos(ang),
        ny: Math.sin(ang),
      });
    }
    for (let i = 0; i < 7; i++) {
      raw.push(evalCubic(seg2P0, seg2P1, seg2P2, seg2P3, i / 7));
    }

    return raw.map((pt, idx) => {
      const u = (idx + 1) / (raw.length + 1);
      const bell = Math.pow(Math.sin(Math.PI * u), 1.45);
      const envelope = 0.78 * (1 - smoothingRatio) + bell * smoothingRatio;
      const len = maxLen * envelope;
      return {
        x1: pt.x,
        y1: pt.y,
        x2: pt.x + pt.nx * len,
        y2: pt.y + pt.ny * len,
      };
    });
  }, [r1, smoothing, tangentP]);

  return (
    <div ref={stageRef} className="flex w-full flex-col gap-4 sm:gap-6">
      <div className="tone-precision-grid relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-xs)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
        <svg
          viewBox={`0 0 ${viewW} ${viewH}`}
          role="img"
          aria-label={t(
            "连续超椭圆同心几何，外层 {outerRadius}px，中层 {midRadius}px，内层 {innerRadius}px",
            "Continuous concentric squircle geometry, {outerRadius}px, {midRadius}px, {innerRadius}px",
            { outerRadius, midRadius, innerRadius }
          )}
          className="block h-[216px] w-full select-none sm:h-[340px] lg:h-[400px] xl:h-[420px]"
          preserveAspectRatio="xMinYMin slice"
        >
          <defs>
            <clipPath id={clipId}>
              <rect x="0" y="0" width={viewW} height={viewH} />
            </clipPath>
          </defs>

          <g clipPath={`url(#${clipId})`}>
            <line
              x1="0"
              y1={originY}
              x2={viewW}
              y2={originY}
              stroke="var(--tone-border)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <line
              x1={originX}
              y1="0"
              x2={originX}
              y2={viewH}
              stroke="var(--tone-border)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            <line
              x1={originX + tangentP}
              y1="16"
              x2={originX + tangentP}
              y2={originY + 20}
              stroke="var(--tone-border-strong)"
              strokeWidth="1"
            />
            <line
              x1="28"
              y1={originY + tangentP}
              x2={originX + 20}
              y2={originY + tangentP}
              stroke="var(--tone-border-strong)"
              strokeWidth="1"
            />

            <g stroke="var(--tone-accent)" strokeWidth="1" opacity="0.55">
              {curvatureTicks.map((tick, idx) => (
                <line
                  key={idx}
                  x1={tick.x1.toFixed(1)}
                  y1={tick.y1.toFixed(1)}
                  x2={tick.x2.toFixed(1)}
                  y2={tick.y2.toFixed(1)}
                />
              ))}
              {curvatureTicks.length > 1 ? (
                <polyline
                  fill="none"
                  points={curvatureTicks
                    .map((tick) => `${tick.x2.toFixed(1)},${tick.y2.toFixed(1)}`)
                    .join(" ")}
                />
              ) : null}
            </g>

            <g transform={`translate(${originX}, ${originY})`}>
              <path
                d={outerPath}
                fill="var(--tone-bg-surface)"
                stroke="var(--tone-ink)"
                strokeWidth="2"
              />
              {smoothing > 0.05 ? (
                <path
                  d={roundRefOuterPath}
                  fill="none"
                  stroke="var(--tone-border-hover)"
                  strokeWidth="1.25"
                  strokeDasharray="5 5"
                  opacity="0.7"
                />
              ) : null}
            </g>

            <g transform={`translate(${originX + d1}, ${originY + d1})`}>
              <path
                d={midPath}
                fill="var(--tone-bg-subtle)"
                stroke="var(--tone-border-hover)"
                strokeWidth="1.5"
              />
            </g>

            <g transform={`translate(${originX + d2}, ${originY + d2})`}>
              <path
                d={innerPath}
                fill="var(--tone-accent-soft)"
                stroke="var(--tone-accent)"
                strokeWidth="1.75"
              />
            </g>

            <line
              x1={originX}
              y1={originY}
              x2={originX + d2 + r3 * 0.72}
              y2={originY + d2 + r3 * 0.72}
              stroke="var(--tone-accent)"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.7"
            />

            <circle
              cx={originX + tangentP}
              cy={originY}
              r="4.5"
              fill="var(--tone-bg-surface)"
              stroke="var(--tone-ink)"
              strokeWidth="1.75"
            />
            <circle
              cx={originX}
              cy={originY + tangentP}
              r="4.5"
              fill="var(--tone-bg-surface)"
              stroke="var(--tone-ink)"
              strokeWidth="1.75"
            />
            <circle cx={originX} cy={originY} r="3" fill="var(--tone-border-hover)" />
          </g>
        </svg>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="w-full max-w-md flex-1">
          <ToneSlider
            aria-label={t("外层圆角", "Outer radius")}
            min={24}
            max={64}
            step={0.5}
            value={Number(animOuterRadius.toFixed(1))}
            onValueChange={(v) => {
              autoplay.stop();
              cancelEntry();
              radius.setImmediate(Math.round(v));
            }}
            formatValue={(v) => `${Math.round(v)}`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl<GeometryCurveMode>
            ariaLabel={t("角曲率模式", "Corner curve")}
            size="sm"
            value={curveMode}
            onChange={(next) => {
              autoplay.stop();
              cancelEntry();
              setCurveMode(next);
              setSmoothingSmooth(next === "g2" ? 0.65 : 0);
            }}
            options={[
              { value: "g2", label: "G²" },
              { value: "g1", label: "G¹" },
            ]}
          />

          <ToneSegmentedControl<GeometryPaddingStep>
            ariaLabel={t("同心内边距", "Concentric inset")}
            size="sm"
            value={padStep}
            onChange={(next) => {
              autoplay.stop();
              cancelEntry();
              setPadStep(next);
              padAnim.setSmooth(Number(next));
            }}
            options={[
              { value: "12", label: "12" },
              { value: "18", label: "18" },
              { value: "24", label: "24" },
            ]}
          />

          {autoplay.canAutoplay ? (
            <button
              type="button"
              onClick={autoplay.toggle}
              aria-pressed={autoplay.playing}
              aria-label={
                autoplay.playing
                  ? t("暂停圆角演示", "Pause corner demo")
                  : t("自动演示圆角对比", "Play corner demo")
              }
              data-stage-demo-toggle="geometry"
              className="tone-focus tone-pressable tone-touch-target inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              {autoplay.playing ? (
                <Pause
                  className="size-3.5 text-[var(--tone-accent)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              ) : (
                <Play className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
              )}
              <span className="inline-grid text-start">
                <span
                  aria-hidden={!autoplay.playing || undefined}
                  className={
                    autoplay.playing
                      ? "col-start-1 row-start-1"
                      : "invisible col-start-1 row-start-1"
                  }
                >
                  {t("暂停", "Pause")}
                </span>
                <span
                  aria-hidden={autoplay.playing || undefined}
                  className={
                    autoplay.playing
                      ? "invisible col-start-1 row-start-1"
                      : "col-start-1 row-start-1"
                  }
                >
                  {t("演示", "Demo")}
                </span>
              </span>
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
