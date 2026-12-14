import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { Link } from "@tanstack/react-router";
import { computeConcentricRadius, getAppleSquirclePath, TONE_BRAND_HOUSE } from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { type HomeSceneProps, useKineticNumber } from "@/components/home/scene-kit";
import { SiteCopyButton } from "@/components/site/code";
import { SYSTEM_TOPICS } from "@/components/system/system-topics";
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";

type GeometryPaddingStep = "12" | "18" | "24";

const SKILL_INSTALL_CMD = `curl -fsSL ${TONE_BRAND_HOUSE.siteUrl}/skill/install.sh | sh`;

/* ==========================================================================
 * Scene 01 — Restrained Brand Masthead + Apple G² Continuous Squircle Stage
 * Kept dependency-light so initial home load stays free of heavy demo vendors.
 * ========================================================================== */

export function GeometryScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const clipId = React.useId();

  const initialRadius = reduced ? (beat === 1 ? 64 : 46) : direction > 0 ? 24 : 64;
  const initialPad: GeometryPaddingStep = reduced
    ? beat === 1
      ? "24"
      : "18"
    : direction > 0
      ? "12"
      : "24";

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
  const smoothing = 0.65;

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
    [d1, r2]
  );

  const innerPath = React.useMemo(
    () =>
      getAppleSquirclePath({
        width: plateW - d2 * 2,
        height: plateH - d2 * 2,
        cornerRadius: r3,
        cornerSmoothing: smoothing,
      }),
    [d2, r3]
  );

  const tangentP = (1 + smoothing) * r1;

  const curvatureTicks = React.useMemo(() => {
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
      t: number
    ) => {
      const mt = 1 - t;
      const x =
        mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0];
      const y =
        mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1];
      const dx =
        3 * mt * mt * (p1[0] - p0[0]) + 6 * mt * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
      const dy =
        3 * mt * mt * (p1[1] - p0[1]) + 6 * mt * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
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

    const maxLen = 28;
    return raw.map((pt, idx) => {
      const u = (idx + 1) / (raw.length + 1);
      const envelope = Math.pow(Math.sin(Math.PI * u), 1.45);
      const len = maxLen * envelope;
      return {
        x1: pt.x,
        y1: pt.y,
        x2: pt.x + pt.nx * len,
        y2: pt.y + pt.ny * len,
      };
    });
  }, [r1, tangentP]);

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-6">
      {/* Quiet Editorial Masthead — Immediate Value Prop, Direct Entry CTAs & Copyable Install */}
      <header className="flex flex-col gap-3 sm:gap-3.5">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div className="min-w-0 space-y-1.5">
            <h1 className="tone-display-heading text-[30px] leading-[1.08] tracking-[-0.02em] text-[var(--tone-ink)] sm:text-[40px]">
              {isZh ? "Tone UI — 简约而不简陋" : "Tone UI — Simple, Not Simplistic"}
            </h1>
            <p className="max-w-[58ch] text-[14.5px] leading-relaxed text-[var(--tone-ink-secondary)] sm:text-[15px]">
              {isZh
                ? "面向 React 19、Tailwind CSS v4 与 AI 协同的开源设计系统：暖沙中性基底、OKLCH 对比度校准、纯 CSS 浮层玻璃与双语排印。"
                : "Open-source design system for React 19, Tailwind CSS v4, and AI agents: warm-neutral grounds, calibrated OKLCH palettes, pure CSS overlay glass, and bilingual typography."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={getLocalizedComponentsRoute(locale)}
              onPointerEnter={() => preloadRouteSection("components")}
              onFocus={() => preloadRouteSection("components")}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-primary-hover)]"
            >
              <span>
                {isZh
                  ? `浏览 ${COMPONENT_CATALOG_INDEX.length} 个组件`
                  : `Browse ${COMPONENT_CATALOG_INDEX.length} Components`}
              </span>
              <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            </Link>
            <Link
              to={getLocalizedSystemRoute(locale)}
              onPointerEnter={() => preloadRouteSection("system")}
              onFocus={() => preloadRouteSection("system")}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <span>
                {isZh ? `${SYSTEM_TOPICS.length} 项规范` : `${SYSTEM_TOPICS.length} Specs`}
              </span>
            </Link>
            <Link
              to={getLocalizedAiRoute(locale)}
              onPointerEnter={() => preloadRouteSection("ai")}
              onFocus={() => preloadRouteSection("ai")}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <span>{isZh ? "给 AI 用" : "For AI"}</span>
            </Link>
          </div>
        </div>

        <div className="flex max-w-full min-w-0 items-center gap-2 self-start rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] py-1 pr-1 pl-3">
          <span
            aria-hidden="true"
            className="font-mono text-[13px] text-[var(--tone-ink-muted)] select-none"
          >
            $
          </span>
          <code className="tone-no-scrollbar min-w-0 overflow-x-auto font-mono text-[13px] whitespace-nowrap text-[var(--tone-ink)]">
            {SKILL_INSTALL_CMD}
          </code>
          <SiteCopyButton text={SKILL_INSTALL_CMD} locale={locale} className="shrink-0" />
        </div>
      </header>

      <div className="tone-precision-grid relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        <svg
          viewBox={`0 0 ${viewW} ${viewH}`}
          role="img"
          aria-label={
            isZh
              ? `连续超椭圆同心几何，外层 ${outerRadius}px，中层 ${midRadius}px，内层 ${innerRadius}px`
              : `Continuous concentric squircle geometry, ${outerRadius}px, ${midRadius}px, ${innerRadius}px`
          }
          className="block h-[200px] w-full select-none sm:h-[280px] lg:h-[348px]"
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

      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto] sm:gap-10">
        <div className="max-w-md">
          <ToneSlider
            aria-label={isZh ? "外层圆角" : "Outer radius"}
            min={24}
            max={64}
            step={0.5}
            value={Number(animOuterRadius.toFixed(1))}
            onValueChange={(v) => {
              cancelEntry();
              radius.setImmediate(Math.round(v));
            }}
            formatValue={(v) => `${Math.round(v)}`}
          />
        </div>

        <ToneSegmentedControl<GeometryPaddingStep>
          ariaLabel={isZh ? "同心内边距" : "Concentric inset"}
          size="sm"
          value={padStep}
          onChange={(next) => {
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
      </div>
    </div>
  );
}
