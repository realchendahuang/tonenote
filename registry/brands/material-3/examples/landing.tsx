import * as React from "react";
import {
  ArrowRight,
  Compass,
  Edit3,
  Heart,
  Image as ImageIcon,
  Layers,
  Mic,
  Palette,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  M3Button,
  M3ExpressiveShape,
  M3FloatingToolbar,
  M3Icon,
  M3PrismMark,
  M3SeedSwitcher,
  M3SplitButton,
  type M3Locale,
  type M3SeedId,
  type M3ShapeKind,
} from "../primitives";

const COPY = {
  zh: {
    brand: "Material Studio",
    nav: ["设计基础", "动态色彩", "形变几何", "弹簧物理"],
    badge: "M3 Expressive · HCT 动态主题引擎",
    headline: "让界面拥有温度、弹性与呼吸感。",
    subhead:
      "基于五级 HCT 色调表面阶梯、35 种有机形变几何与阻尼弹簧物理，从单一色彩种子实时派生整套高对比界面。",
    ctaPrimary: "开始探索组件",
    ctaSecondary: "查看设计规范",
    heroHint: "点击右侧形状实时形变，或切换上方种子色实时换肤",
    splitItems: [
      { id: "tokens", label: "复制 HCT 色调变量", hint: "CSS" },
      { id: "spring", label: "复制 linear() 弹簧", hint: "Spring" },
      { id: "figma", label: "导出 Expressive 套件", hint: "Kit" },
    ],
    bentoHeading: "四大 M3 Expressive 核心支柱",
    bento: [
      {
        tag: "01 · HCT 色调表面",
        title: "用柔和色调差替代厚重阴影",
        body: "从 Lowest 到 Highest 五级容器自动继承种子色相，浅色温润、暗色深邃，彻底告别生硬灰白块。",
        metric: "5 级表面阶梯",
      },
      {
        tag: "02 · 有机形变几何",
        title: "胶囊、四叶草与八瓣饼干容器",
        body: "交互按压即触发圆角收缩形变，徽章与媒体封面在圆、超椭圆与花瓣轮廓间自然流转。",
        metric: "35 种表现形状",
      },
      {
        tag: "03 · 阻尼弹簧物理",
        title: "Spatial 活泼回弹 · Effects 零过冲",
        body: "位置与形变采用 ζ=0.6 弹性弹簧，颜色与透明度严格锁定 ζ=1.0 临界阻尼，绝不闪烁刺眼。",
        metric: "ζ=0.6 / k=800",
      },
    ],
    spotlightEyebrow: "交互体验 · Floating Toolbar + FAB",
    spotlightTitle: "内容优先的悬浮胶囊工具栏",
    spotlightBody:
      "取代笨重的全宽底栏，悬浮工具栏以柔和胶囊停靠于视口下方，支持标准与鲜明 Primary 容器一键切换。",
    vibrantLabel: "鲜明 Primary 容器",
    standardLabel: "标准 High 容器",
    toastPrefix: "已触发：",
  },
  en: {
    brand: "Material Studio",
    nav: ["Foundations", "Color", "Shapes", "Motion"],
    badge: "M3 Expressive · Dynamic HCT Engine",
    headline: "Interfaces with warmth, bounce, and tone.",
    subhead:
      "Built on a 5-tier HCT tonal elevation ladder, organic shape-morphing containers, and physics-solved springs derived live from one color seed.",
    ctaPrimary: "Explore components",
    ctaSecondary: "Read guidelines",
    heroHint: "Tap the organic emblem to morph shapes, or switch seeds in the bar above",
    splitItems: [
      { id: "tokens", label: "Copy HCT tonal CSS", hint: "CSS" },
      { id: "spring", label: "Copy linear() springs", hint: "Spring" },
      { id: "figma", label: "Export Expressive kit", hint: "Kit" },
    ],
    bentoHeading: "Three Pillars of Material 3 Expressive",
    bento: [
      {
        tag: "01 · HCT Tonal Surfaces",
        title: "Elevation through hue-tinted tone",
        body: "Five stepped container roles inherit subtle chroma from your active seed so cards separate effortlessly without muddy drop shadows.",
        metric: "5 Surface Tiers",
      },
      {
        tag: "02 · Organic Shape Morphing",
        title: "Pills, clovers, cookies & flowers",
        body: "Buttons morph corner radii on press while avatars, badges, and artwork transition smoothly across expressive SVG silhouettes.",
        metric: "35 Expressive Shapes",
      },
      {
        tag: "03 · Spring Physics",
        title: "Playful Spatial · Zero-Bounce Effects",
        body: "Spatial moves embrace lively ζ=0.6 damping while color and alpha fades stay strictly critically damped at ζ=1.0.",
        metric: "ζ=0.6 / k=800",
      },
    ],
    spotlightEyebrow: "Component Spotlight · Floating Toolbar + FAB",
    spotlightTitle: "A calm pill toolbar that floats above content",
    spotlightBody:
      "Replacing rigid full-width bottom bars, the Expressive Floating Toolbar docks lightly with toggleable Vibrant Primary or Standard surface modes.",
    vibrantLabel: "Vibrant Primary",
    standardLabel: "Standard High",
    toastPrefix: "Triggered: ",
  },
} as const;

const HERO_SHAPES: M3ShapeKind[] = ["cookie-8", "clover-4", "flower-12", "squircle", "pill"];

export default function Material3LandingExample({ locale = "zh" }: { locale?: M3Locale }) {
  const t = COPY[locale];
  const [seed, setSeed] = React.useState<M3SeedId>("indigo");
  const [shapeIdx, setShapeIdx] = React.useState(0);
  const [toolbarId, setToolbarId] = React.useState("edit");
  const [vibrant, setVibrant] = React.useState(true);
  const [actionMsg, setActionMsg] = React.useState("");

  const currentShape = HERO_SHAPES[shapeIdx];

  return (
    <div
      data-m3-seed={seed}
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full transition-colors duration-200"
    >
      {/* Top Expressive App Bar */}
      <header
        style={{
          backgroundColor: "var(--m3-surface-container-low)",
          borderColor: "var(--m3-outline-variant)",
        }}
        className="sticky top-0 z-20 border-b px-4 py-3 sm:px-8"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <M3PrismMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--m3-font-display)" }}
              className="text-base font-semibold tracking-[-0.015em]"
            >
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {t.nav.map((label, idx) => (
              <button
                key={label}
                type="button"
                style={{
                  backgroundColor: idx === 0 ? "var(--m3-secondary-container)" : "transparent",
                  color:
                    idx === 0
                      ? "var(--m3-on-secondary-container)"
                      : "var(--m3-on-surface-variant)",
                }}
                className="m3-state-layer rounded-full px-3.5 py-1.5 text-xs font-medium hover:bg-[var(--m3-state-hover)]"
              >
                {label}
              </button>
            ))}
          </nav>

          <M3SeedSwitcher value={seed} onChange={setSeed} locale={locale} compact />
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* Expressive Hero Container */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container-low)" }}
          className="relative overflow-hidden rounded-[32px] p-6 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.9fr]">
            <div className="min-w-0 space-y-5">
              <div
                style={{
                  backgroundColor: "var(--m3-tertiary-container)",
                  color: "var(--m3-on-tertiary-container)",
                }}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium"
              >
                <M3Icon icon={Sparkles} size="xs" />
                <span className="truncate">{t.badge}</span>
              </div>

              <h1
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-[56px]"
              >
                {t.headline}
              </h1>

              <p className="max-w-[52ch] text-[15px] leading-relaxed text-[var(--m3-on-surface-variant)] sm:text-base">
                {t.subhead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <M3SplitButton
                  label={t.ctaPrimary}
                  icon={<M3Icon icon={Compass} size="sm" />}
                  variant="filled"
                  menuItems={[...t.splitItems]}
                  onPrimaryClick={() => setActionMsg(`${t.toastPrefix}${t.ctaPrimary}`)}
                  onSelectMenu={(id) => setActionMsg(`${t.toastPrefix}${id}`)}
                />
                <M3Button
                  variant="tonal"
                  onClick={() => setShapeIdx((i) => (i + 1) % HERO_SHAPES.length)}
                >
                  <span>{t.ctaSecondary}</span>
                  <M3Icon icon={ArrowRight} size="sm" />
                </M3Button>
              </div>

              {actionMsg ? (
                <div
                  style={{
                    backgroundColor: "var(--m3-secondary-container)",
                    color: "var(--m3-on-secondary-container)",
                  }}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                >
                  {actionMsg}
                </div>
              ) : null}
            </div>

            {/* Expressive Organic Shape Cluster */}
            <div
              style={{ backgroundColor: "var(--m3-surface-container-high)" }}
              className="flex flex-col items-center justify-center gap-4 rounded-[28px] p-6"
            >
              <div className="relative flex items-center justify-center py-2">
                <M3ExpressiveShape
                  shape="clover-4"
                  size={68}
                  fill="var(--m3-tertiary-container)"
                  color="var(--m3-on-tertiary-container)"
                  className="-mr-4 -mt-16"
                >
                  <M3Icon icon={Palette} size="md" />
                </M3ExpressiveShape>

                <button
                  type="button"
                  onClick={() => setShapeIdx((i) => (i + 1) % HERO_SHAPES.length)}
                  className="transition-transform hover:scale-[1.03] active:scale-95"
                  aria-label="Morph shape"
                >
                  <M3ExpressiveShape
                    shape={currentShape}
                    size={156}
                    fill="var(--m3-primary-container)"
                    color="var(--m3-on-primary-container)"
                  >
                    <div className="flex flex-col items-center gap-1">
                      <M3Icon icon={Wand2} size="lg" />
                      <span
                        style={{ fontFamily: "var(--m3-font-mono)" }}
                        className="text-[11px] font-semibold uppercase tracking-wide"
                      >
                        {currentShape}
                      </span>
                    </div>
                  </M3ExpressiveShape>
                </button>

                <M3ExpressiveShape
                  shape="flower-12"
                  size={64}
                  spin
                  fill="var(--m3-secondary-container)"
                  color="var(--m3-on-secondary-container)"
                  className="-ml-4 mt-20"
                >
                  <M3Icon icon={Layers} size="sm" />
                </M3ExpressiveShape>
              </div>

              <p className="text-center text-xs text-[var(--m3-on-surface-variant)]">
                {t.heroHint}
              </p>
            </div>
          </div>
        </section>

        {/* 3-Card Expressive Tonal Bento Grid */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              style={{ fontFamily: "var(--m3-font-display)" }}
              className="text-xl font-semibold tracking-[-0.02em] sm:text-2xl"
            >
              {t.bentoHeading}
            </h2>
            <M3SeedSwitcher value={seed} onChange={setSeed} locale={locale} />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.bento.map((card, i) => {
              const cardBg =
                i === 0
                  ? "var(--m3-surface-container-low)"
                  : i === 1
                    ? "var(--m3-surface-container)"
                    : "var(--m3-surface-container-high)";
              const shape: M3ShapeKind = i === 0 ? "squircle" : i === 1 ? "cookie-8" : "clover-4";
              const badgeFill =
                i === 0
                  ? "var(--m3-primary-container)"
                  : i === 1
                    ? "var(--m3-tertiary-container)"
                    : "var(--m3-secondary-container)";
              const badgeFg =
                i === 0
                  ? "var(--m3-on-primary-container)"
                  : i === 1
                    ? "var(--m3-on-tertiary-container)"
                    : "var(--m3-on-secondary-container)";

              return (
                <article
                  key={card.tag}
                  style={{ backgroundColor: cardBg }}
                  className="flex min-w-0 flex-col justify-between gap-5 rounded-[28px] p-6 transition-colors duration-200"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
                        className="text-[11px] font-medium"
                      >
                        {card.tag}
                      </span>
                      <M3ExpressiveShape shape={shape} size={42} fill={badgeFill} color={badgeFg}>
                        <span className="text-xs font-bold">{i + 1}</span>
                      </M3ExpressiveShape>
                    </div>
                    <h3
                      style={{ fontFamily: "var(--m3-font-display)" }}
                      className="text-lg font-semibold leading-snug"
                    >
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-[var(--m3-on-surface-variant)]">
                      {card.body}
                    </p>
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--m3-surface-container-lowest)",
                      fontFamily: "var(--m3-font-mono)",
                    }}
                    className="inline-flex self-start rounded-full px-3 py-1 text-[11px] font-medium text-[var(--m3-on-surface)]"
                  >
                    {card.metric}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Expressive Floating Toolbar Spotlight */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container)" }}
          className="flex flex-col items-start justify-between gap-6 rounded-[28px] p-6 sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="min-w-0 max-w-xl space-y-2">
            <div
              style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
              className="text-[11px] font-medium uppercase tracking-wider"
            >
              {t.spotlightEyebrow}
            </div>
            <h2
              style={{ fontFamily: "var(--m3-font-display)" }}
              className="text-xl font-semibold sm:text-2xl"
            >
              {t.spotlightTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--m3-on-surface-variant)]">
              {t.spotlightBody}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <M3Button variant="outlined" size="sm" onClick={() => setVibrant((v) => !v)}>
              {vibrant ? t.vibrantLabel : t.standardLabel}
            </M3Button>
            <M3FloatingToolbar
              vibrant={vibrant}
              activeId={toolbarId}
              onSelect={setToolbarId}
              fabLabel="New"
              onFabClick={() => setActionMsg(`${t.toastPrefix}FAB Compose`)}
              items={[
                { id: "edit", label: locale === "zh" ? "撰写" : "Write", icon: Edit3 },
                { id: "image", label: locale === "zh" ? "图库" : "Gallery", icon: ImageIcon },
                { id: "voice", label: locale === "zh" ? "语音" : "Voice", icon: Mic },
                { id: "like", label: locale === "zh" ? "收藏" : "Favorite", icon: Heart },
              ]}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
