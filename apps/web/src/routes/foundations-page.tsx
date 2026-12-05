import { ToneBadge, ToneSlider, ToneTabs } from "@registry/systems/brands/tone/primitives";
import { motion } from "motion/react";
import * as React from "react";
import { LiveThemeStudio } from "@/components/docs/live-theme-studio";
import {
  TONE_EASE_OUT,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  ToneGlass,
} from "@/components/tone-chrome";
import { useGallery } from "@/state/gallery-store";

interface SwatchSpec {
  token: string;
  toneAlias: string;
  lightHex: string;
  darkHex: string;
  contrastLight: string;
  contrastDark: string;
  roleZh: string;
  roleEn: string;
}

const SEMANTIC_SWATCHES: readonly SwatchSpec[] = [
  {
    token: "--background",
    toneAlias: "--tone-bg",
    lightHex: "#ffffff",
    darkHex: "#09090b",
    contrastLight: "Base",
    contrastDark: "Base",
    roleZh: "主画布背景",
    roleEn: "Primary canvas",
  },
  {
    token: "--foreground",
    toneAlias: "--tone-ink",
    lightHex: "#09090b",
    darkHex: "#fafafa",
    contrastLight: "19.9:1 AAA",
    contrastDark: "19.0:1 AAA",
    roleZh: "主文字与图标",
    roleEn: "Primary ink",
  },
  {
    token: "--card",
    toneAlias: "--tone-bg-card",
    lightHex: "#ffffff",
    darkHex: "#111113",
    contrastLight: "Surface",
    contrastDark: "Surface",
    roleZh: "实色卡片层",
    roleEn: "Opaque card surface",
  },
  {
    token: "--muted",
    toneAlias: "--tone-bg-muted",
    lightHex: "#f4f4f5",
    darkHex: "#27272a",
    contrastLight: "Subtle",
    contrastDark: "Subtle",
    roleZh: "柔和辅助表面",
    roleEn: "Muted container",
  },
  {
    token: "--muted-foreground",
    toneAlias: "--tone-ink-muted",
    lightHex: "#52525b",
    darkHex: "#a1a1aa",
    contrastLight: "7.5:1 AAA",
    contrastDark: "7.9:1 AAA",
    roleZh: "次级说明文字",
    roleEn: "Secondary copy",
  },
  {
    token: "--primary",
    toneAlias: "--tone-primary",
    lightHex: "#09090b",
    darkHex: "#fafafa",
    contrastLight: "19.9:1 AAA",
    contrastDark: "19.0:1 AAA",
    roleZh: "高对比主动作",
    roleEn: "High-contrast primary",
  },
  {
    token: "--accent",
    toneAlias: "--tone-bg-selected",
    lightHex: "#f4f4f5",
    darkHex: "#27272a",
    contrastLight: "Hover",
    contrastDark: "Hover",
    roleZh: "shadcn 中性悬浮面",
    roleEn: "shadcn neutral hover",
  },
  {
    token: "--tone-accent",
    toneAlias: "--brand-accent",
    lightHex: "#0b7fff",
    darkHex: "#4099ff",
    contrastLight: "4.6:1 AA",
    contrastDark: "6.4:1 AA",
    roleZh: "Tone 功能强调蓝",
    roleEn: "Tone functional blue",
  },
  {
    token: "--destructive",
    toneAlias: "--tone-danger-solid",
    lightHex: "#dc2626",
    darkHex: "#dc2626",
    contrastLight: "4.8:1 AA",
    contrastDark: "4.8:1 AA",
    roleZh: "破坏性危险动作",
    roleEn: "Destructive action",
  },
] as const;

const NEUTRAL_SCALE = [
  { step: "50", hex: "#fafafa" },
  { step: "100", hex: "#f4f4f5" },
  { step: "200", hex: "#e4e4e7" },
  { step: "300", hex: "#d4d4d8" },
  { step: "400", hex: "#a1a1aa" },
  { step: "500", hex: "#71717a" },
  { step: "600", hex: "#52525b" },
  { step: "700", hex: "#3f3f46" },
  { step: "800", hex: "#27272a" },
  { step: "900", hex: "#18181b" },
  { step: "950", hex: "#09090b" },
] as const;

const RADII_SCALE = [
  {
    name: "xs",
    token: "--tone-radius-xs",
    px: "4px",
    useZh: "快捷键 / 微标签",
    useEn: "Kbd / Micro",
  },
  {
    name: "sm",
    token: "--tone-radius-sm",
    px: "6px",
    useZh: "紧凑按钮 / 徽章",
    useEn: "Compact / Tag",
  },
  {
    name: "md",
    token: "--tone-radius-md",
    px: "8px",
    useZh: "默认控件 (--radius)",
    useEn: "Default (--radius)",
  },
  {
    name: "lg",
    token: "--tone-radius-lg",
    px: "12px",
    useZh: "输入面板 / 浮层",
    useEn: "Panels / Popover",
  },
  {
    name: "xl",
    token: "--tone-radius-xl",
    px: "16px",
    useZh: "卡片 / 对话框",
    useEn: "Cards / Dialogs",
  },
  {
    name: "pill",
    token: "--tone-radius-pill",
    px: "9999px",
    useZh: "胶囊导航 / 徽章",
    useEn: "Pills / Badges",
  },
] as const;

type FontSizePreset = "compact" | "default" | "comfortable" | "large";

export function FoundationsPage() {
  const { locale, mode } = useGallery();
  const isZh = locale === "zh";

  const [fontScale, setFontScale] = React.useState<FontSizePreset>("default");
  const [glassFrost, setGlassFrost] = React.useState(33);
  const [motionTick, setMotionTick] = React.useState(0);

  React.useEffect(() => {
    document.title = isZh ? "设计系统 ｜ Tone UI" : "Foundations — Tone UI";
  }, [isZh]);

  const clarityLabel =
    glassFrost < 17
      ? "Clear"
      : glassFrost < 50
        ? "Regular"
        : glassFrost < 84
          ? "Frosted"
          : "Tinted";

  return (
    <div className="space-y-16 py-4 sm:py-8">
      {/* Header */}
      <header className="max-w-3xl space-y-3 border-b border-[var(--tone-border)] pb-8">
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="text-xs font-medium tracking-[0.08em] text-[var(--tone-ink-faint)] uppercase"
        >
          FOUNDATIONS · DESIGN SYSTEM
        </span>
        <h1 className="tone-display-heading text-3xl font-bold tracking-[-0.03em] text-[var(--tone-ink)] sm:text-4xl">
          {isZh ? "设计系统与 Token 底座" : "Design Foundations & Tokens"}
        </h1>
        <p className="text-base leading-relaxed text-[var(--tone-ink-muted)]">
          {isZh
            ? "以 shadcn 标准语义变量为底层契约，叠加 Tone UI 独有的 Liquid Glass 光学层、Inter + CJK 混排标尺与弹簧动效物理。"
            : "Built on shadcn semantic variables as the base contract, layered with Tone UI Liquid Glass optics, Inter + CJK typography, and spring motion physics."}
        </p>
      </header>

      {/* 1. Color System */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
              {isZh ? "1. shadcn 语义色板与 Tone 中性阶梯" : "1. Semantic Palette & Neutral Scale"}
            </h2>
            <p className="text-sm text-[var(--tone-ink-muted)]">
              {isZh
                ? "当前展示为" +
                  (mode === "dark" ? "暗色模式（Dark）" : "浅色模式（Light）") +
                  "实时值；切换顶栏明暗即可检视双极对比度。"
                : `Showing live ${mode === "dark" ? "Dark" : "Light"} polarity tokens. Toggle site polarity in the header to audit both modes.`}
            </p>
          </div>
          <ToneBadge tone="neutral">{mode === "dark" ? "Dark Mode" : "Light Mode"}</ToneBadge>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SEMANTIC_SWATCHES.map((sw) => {
            const activeHex = mode === "dark" ? sw.darkHex : sw.lightHex;
            const activeContrast = mode === "dark" ? sw.contrastDark : sw.contrastLight;
            return (
              <div
                key={sw.token}
                className="flex items-center gap-3.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5"
              >
                <div
                  style={{ backgroundColor: activeHex }}
                  className="h-11 w-11 shrink-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)]"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <code
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="truncate text-xs font-semibold text-[var(--tone-ink)]"
                    >
                      {sw.token}
                    </code>
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="shrink-0 text-[10px] text-[var(--tone-ink-faint)]"
                    >
                      {activeContrast}
                    </span>
                  </div>
                  <p className="truncate text-xs text-[var(--tone-ink-muted)]">
                    {isZh ? sw.roleZh : sw.roleEn}
                  </p>
                  <p
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="truncate text-[11px] text-[var(--tone-ink-faint)]"
                  >
                    {activeHex.toUpperCase()} · {sw.toneAlias}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Zinc Neutral Strip */}
        <div className="space-y-2">
          <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
            {isZh ? "Zinc 中性色阶（50 → 950）" : "Zinc Neutral Scale (50 → 950)"}
          </span>
          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-11">
            {NEUTRAL_SCALE.map((n) => (
              <div key={n.step} className="space-y-1">
                <div
                  style={{ backgroundColor: n.hex }}
                  className="h-10 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)]"
                />
                <div
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-center text-[10px] text-[var(--tone-ink-muted)]"
                >
                  {n.step}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Typography & Scale */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
              {isZh ? "2. 字体与相对字号标尺" : "2. Typography & Relative Scale"}
            </h2>
            <p className="text-sm text-[var(--tone-ink-muted)]">
              {isZh
                ? "Inter 与中文无衬线混排，支持通过 data-tone-font-size 整站无损缩放。"
                : "Inter + CJK sans pairing with lossless relative scaling via data-tone-font-size."}
            </p>
          </div>
          <ToneTabs
            value={fontScale}
            onChange={setFontScale}
            items={[
              { value: "compact", label: "Compact" },
              { value: "default", label: "Default" },
              { value: "comfortable", label: "Comfortable" },
              { value: "large", label: "Large" },
            ]}
          />
        </div>

        <div
          data-tone-font-size={fontScale === "default" ? undefined : fontScale}
          className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
        >
          {[
            {
              label: "Display · 3xl",
              varName: "--tone-text-3xl",
              sample: isZh ? "秩序、比例与界面光感" : "Proportion, rhythm, and optical clarity",
              weight: "font-bold tracking-[-0.03em]",
            },
            {
              label: "Heading · xl",
              varName: "--tone-text-xl",
              sample: isZh
                ? "基于 shadcn 标准的单组件交付"
                : "Per-component delivery on shadcn standards",
              weight: "font-semibold tracking-[-0.02em]",
            },
            {
              label: "Body · base",
              varName: "--tone-text-base",
              sample: isZh
                ? "清晰层级与稳定字宽，适配长文本与高密度工作台。0123456789"
                : "Calibrated contrast and tabular legibility for dense product workflows. 0123456789",
              weight: "font-normal",
            },
            {
              label: "Mono · sm",
              varName: "--tone-text-sm",
              sample: "npx shadcn@latest add https://tonenote.cherrybook.cc/r/tone/button.json",
              weight: "font-mono text-[var(--tone-ink-secondary)]",
            },
          ].map((row) => (
            <div
              key={row.varName}
              className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="w-36 shrink-0 text-[11px] text-[var(--tone-ink-faint)]"
              >
                {row.label}
              </span>
              <p
                style={{ fontSize: `var(${row.varName})` }}
                className={`flex-1 text-[var(--tone-ink)] ${row.weight}`}
              >
                {row.sample}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Radii & Spacing */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
            {isZh ? "3. 圆角阶梯与同心几何" : "3. Radius Scale & Concentric Geometry"}
          </h2>
          <p className="text-sm text-[var(--tone-ink-muted)]">
            {isZh
              ? "外容器圆角 = 内容器圆角 + 内边距，保证卡片、浮层与按钮之间的视觉贴合。"
              : "Outer radius matches inner radius plus padding so cards, popovers, and controls nest cleanly."}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RADII_SCALE.map((r) => (
            <div
              key={r.name}
              className="flex items-center gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4"
            >
              <div
                style={{ borderRadius: r.px }}
                className="h-12 w-12 shrink-0 border-2 border-[var(--tone-primary)] bg-[var(--tone-bg-subtle)]"
              />
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-[var(--tone-ink)]">{r.name}</span>
                  <code
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-xs text-[var(--tone-ink-muted)]"
                  >
                    {r.px}
                  </code>
                </div>
                <p className="mt-0.5 text-xs text-[var(--tone-ink-muted)]">
                  {isZh ? r.useZh : r.useEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Liquid Glass vs Opaque Surfaces */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
              {isZh
                ? "4. Liquid Glass 光学材质与 Opaque 实色分层"
                : "4. Liquid Glass Optics vs Opaque Surfaces"}
            </h2>
            <p className="text-sm text-[var(--tone-ink-muted)]">
              {isZh
                ? "悬浮导览与工具条使用 Liquid Glass 光学折射；主阅读与表单内容保持 Opaque 实色，禁止玻璃套玻璃。"
                : "Floating chrome uses Liquid Glass refraction; reading & form content stays Opaque with zero glass-on-glass stacking."}
            </p>
          </div>
          <div className="w-60">
            <ToneSlider
              value={glassFrost}
              onValueChange={setGlassFrost}
              min={0}
              max={100}
              label={isZh ? `清晰度 (${clarityLabel})` : `Clarity (${clarityLabel})`}
              showValue
              formatValue={(v) => `${v}%`}
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Liquid Glass Demo */}
          <div
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, color-mix(in srgb, var(--tone-accent) 28%, transparent), transparent 55%), radial-gradient(circle at 80% 75%, rgba(168, 85, 247, 0.22), transparent 52%)",
            }}
            className="relative flex min-h-[210px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-6"
          >
            <ToneGlass
              frost={glassFrost}
              rounded="xl"
              interactive
              className="w-full max-w-sm space-y-2 p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--tone-ink)]">
                  Liquid Glass · {clarityLabel}
                </span>
                <ToneBadge tone="info">{glassFrost}%</ToneBadge>
              </div>
              <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">
                {isZh
                  ? "边缘高光 + 背景折射 + 自动防嵌套降级（ToneGlassSurfaceContext）。"
                  : "Specular rim, backdrop refraction, and automatic nested-glass degradation."}
              </p>
            </ToneGlass>
          </div>

          {/* Opaque Surface Demo */}
          <div className="flex min-h-[210px] items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-6">
            <div className="w-full max-w-sm space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-5 shadow-[var(--tone-shadow-xs)]">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[var(--tone-ink)]">
                  Opaque Surface · Card
                </span>
                <ToneBadge tone="neutral">Solid</ToneBadge>
              </div>
              <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">
                {isZh
                  ? "高对比实色表面用于正文、表格、表单与代码块，确保全天候最佳可读性。"
                  : "High-contrast solid surfaces for reading, data tables, forms, and code blocks."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Motion Physics */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
              {isZh ? "5. 弹簧动效物理" : "5. Spring Motion Physics"}
            </h2>
            <p className="text-sm text-[var(--tone-ink-muted)]">
              {isZh
                ? "所有微交互严格限定于 transform / opacity，避免全属性过渡，自动尊重 prefers-reduced-motion。"
                : "Interactions animate transform/opacity only, avoiding all-property transitions and honoring prefers-reduced-motion."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMotionTick((n) => n + 1)}
            className="tone-pressable tone-focus h-8 cursor-pointer rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3.5 text-xs font-medium text-[var(--tone-ink-on-primary)]"
          >
            {isZh ? "重放对比" : "Replay Curves"}
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              name: "Spring Snappy",
              spec: "stiffness 520 · damping 38",
              transition: TONE_SPRING_SNAPPY,
            },
            {
              name: "Spring Gentle",
              spec: "stiffness 360 · damping 32",
              transition: TONE_SPRING_GENTLE,
            },
            {
              name: "Ease Out",
              spec: "cubic-bezier(0.23, 1, 0.32, 1)",
              transition: { duration: 0.36, ease: TONE_EASE_OUT },
            },
          ].map((track) => (
            <div
              key={track.name}
              className="space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4"
            >
              <div>
                <div className="text-sm font-semibold text-[var(--tone-ink)]">{track.name}</div>
                <div
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[11px] text-[var(--tone-ink-faint)]"
                >
                  {track.spec}
                </div>
              </div>
              <div className="relative h-9 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] p-1">
                <motion.div
                  key={`${track.name}-${motionTick}`}
                  initial={{ x: 0 }}
                  animate={{ x: motionTick % 2 === 1 ? 140 : 0 }}
                  transition={track.transition}
                  className="h-full w-7 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Live Theme Studio */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
          {isZh ? "6. 在线主题定制与导出" : "6. Live Theme Customization & Export"}
        </h2>
        <LiveThemeStudio locale={locale} />
      </section>
    </div>
  );
}
