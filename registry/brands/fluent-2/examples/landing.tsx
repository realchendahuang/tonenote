import * as React from "react";
import {
  ArrowRight,
  Check,
  Cloud,
  Cpu,
  Layers,
  Monitor,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";
import {
  FluentBadge,
  FluentButton,
  FluentCompoundButton,
  FluentIcon,
  FluentPersona,
  FluentPrismMark,
  FluentRevealCard,
  type FluentLocale,
} from "../primitives";

const COPY = {
  zh: {
    brand: "Fluent Studio",
    nav: ["设计原则", "材质系统", "组件库", "动效规范", "跨端指南"],
    docsBtn: "查看文档",
    startBtn: "立即体验",
    releaseBadge: "Fluent 2 · 跨平台统一设计语言",
    headline: "让光影、材质与专注力自然流动。",
    subhead:
      "从云母 Mica 的柔和桌面染色，到亚克力 Acrylic 磨砂浮层与 4px 精密控件秩序，打造跨越 Windows、Web 与移动端的原生生产力体验。",
    ctaPrimary: "探索组件系统",
    ctaPrimarySub: "Tokens · 控件 · 无障碍规范",
    ctaSecondary: "查看材质指南",
    ctaSecondarySub: "Mica · Acrylic · Shadow2–64",
    stageEyebrow: "交互式材质对比台",
    stageTitle: "实时切换 Mica 云母与 Acrylic 亚克力表面",
    materialMica: "Mica 云母基底",
    materialAcrylic: "Acrylic 磨砂浮层",
    wallpaperLabel: "环境壁纸色调：",
    wallpapers: [
      { id: "glacier", label: "冰川蓝" },
      { id: "iris", label: "鸢尾紫" },
      { id: "sage", label: "雾苔绿" },
    ],
    micaDesc:
      "不透明的高性能基底材质，仅提取极低饱和度环境色调，用于承载常驻窗口、侧边栏与高密度工作台。",
    acrylicDesc:
      "半透明磨砂玻璃浮层（blur 28px + 顶部内高光），用于下拉菜单、Copilot 侧栏与临时交互对话框。",
    specRows: [
      { k: "圆角规范", v: "4px 控件 · 8px 卡片 · 12px 浮层" },
      { k: "核心主色", v: "#0f6cbd 通信蓝 / #479ef5 暗色前景" },
      { k: "物理阴影", v: "Shadow2 → Shadow64 双层接触光影" },
    ],
    bentoHeading: "三大核心工程基石（移动鼠标体验 Reveal 边缘光效）",
    bento: [
      {
        eyebrow: "Elevation · 光影阶梯",
        title: "Shadow2 到 Shadow64 精准层级",
        body: "每一级阴影都由紧贴边缘的接触影与柔和扩散的环境影组成，在浅色与暗色下自动调节不透明度。",
        meta: "6 级官方标准高程",
      },
      {
        eyebrow: "Presence · 实时协同",
        title: "一目了然的团队在线状态语言",
        body: "Available、Busy、Away、DND 与 Offline 五态独立几何图形，兼顾色觉障碍用户的无障碍识别。",
        meta: "WCAG AA+ 语义对比",
      },
      {
        eyebrow: "Cross-Platform · 多端一体",
        title: "从桌面功能区到 390px 移动端",
        body: "同一套 CSS 令牌与 1.5px 圆头图标体系，在 Windows、macOS、Web 与移动视图间无缝自适应。",
        meta: "Fast-Out / Slow-In",
      },
    ],
  },
  en: {
    brand: "Fluent Studio",
    nav: ["Foundations", "Materials", "Components", "Motion", "Platforms"],
    docsBtn: "Documentation",
    startBtn: "Get started",
    releaseBadge: "Fluent 2 · Unified Cross-Platform Language",
    headline: "Let light, depth, and flow work naturally.",
    subhead:
      "From calm cloud-tinted Mica canvases to frosted Acrylic flyouts and crisp 4px control geometry—crafted for effortless productivity across Windows, Web, and mobile.",
    ctaPrimary: "Explore components",
    ctaPrimarySub: "Tokens · Controls · Accessibility",
    ctaSecondary: "Material guidelines",
    ctaSecondarySub: "Mica · Acrylic · Shadow2–64",
    stageEyebrow: "Interactive Material Workbench",
    stageTitle: "Switch live between Mica Canvas and Acrylic Frost",
    materialMica: "Mica Canvas",
    materialAcrylic: "Acrylic Overlay",
    wallpaperLabel: "Ambient backdrop:",
    wallpapers: [
      { id: "glacier", label: "Glacier" },
      { id: "iris", label: "Iris" },
      { id: "sage", label: "Sage" },
    ],
    micaDesc:
      "An opaque, performance-tuned base material softly tinted by ambient desktop light—built for persistent app windows and navigation panes.",
    acrylicDesc:
      "A frosted translucent glass material (28px blur + crisp specular top edge) reserved strictly for transient flyouts, dialogs, and Copilot panes.",
    specRows: [
      { k: "Corner Geometry", v: "4px Controls · 8px Cards · 12px Dialogs" },
      { k: "Communication Blue", v: "#0f6cbd Light / #479ef5 Dark Foreground" },
      { k: "Elevation Ramp", v: "Shadow2 → Shadow64 Dual-Layer Key + Ambient" },
    ],
    bentoHeading: "Three Core Craft Pillars (Hover for Reveal Borders)",
    bento: [
      {
        eyebrow: "Elevation · Shadow Ramp",
        title: "Calibrated Shadow2 through Shadow64",
        body: "Every elevation pairs a crisp directional key shadow with a diffused ambient spread, adapting cleanly between Light and Dark themes.",
        meta: "6 Official Depth Tiers",
      },
      {
        eyebrow: "Presence · Collaboration",
        title: "Unmistakable live team presence glyphs",
        body: "Distinct geometric marks for Available, Busy, Away, DND, and Offline ensure color-blind accessible status scanning at 12px–16px.",
        meta: "WCAG AA+ Accessible",
      },
      {
        eyebrow: "Cross-Platform · Adaptive",
        title: "Desktop ribbons to 390px mobile flows",
        body: "Shared semantic tokens and 1.5px rounded icons scale cohesively from multi-pane Windows suites down to compact mobile screens.",
        meta: "Fast-Out / Slow-In",
      },
    ],
  },
} as const;

const WALLPAPER_BG: Record<string, string> = {
  glacier:
    "radial-gradient(circle at 18% 22%, rgba(15,108,189,0.48), transparent 48%), radial-gradient(circle at 84% 28%, rgba(0,153,188,0.42), transparent 46%), radial-gradient(circle at 48% 92%, rgba(86,156,214,0.34), transparent 52%)",
  iris:
    "radial-gradient(circle at 20% 24%, rgba(119,108,224,0.48), transparent 48%), radial-gradient(circle at 80% 32%, rgba(15,108,189,0.42), transparent 46%), radial-gradient(circle at 52% 90%, rgba(176,106,214,0.34), transparent 52%)",
  sage:
    "radial-gradient(circle at 20% 24%, rgba(16,124,16,0.38), transparent 48%), radial-gradient(circle at 82% 28%, rgba(0,153,188,0.4), transparent 46%), radial-gradient(circle at 50% 90%, rgba(15,108,189,0.3), transparent 52%)",
};

export default function FluentLandingExample({ locale = "zh" }: { locale?: FluentLocale }) {
  const t = COPY[locale];
  const [material, setMaterial] = React.useState<"mica" | "acrylic">("acrylic");
  const [wallpaper, setWallpaper] = React.useState<"glacier" | "iris" | "sage">("glacier");
  const [selectedDevice, setSelectedDevice] = React.useState<"desktop" | "tablet" | "mobile">("desktop");

  return (
    <div className="fl2-root fl2-mica-canvas min-h-full">
      {/* Fluent Acrylic Global Top Bar */}
      <header
        style={{
          borderColor: "var(--fl2-stroke-2)",
        }}
        className="fl2-acrylic-thin sticky top-0 z-20 border-b px-4 sm:px-8"
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FluentPrismMark className="h-5 w-5" />
            <span className="text-sm font-semibold tracking-[-0.01em] text-[var(--fl2-ink-1)]">
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            {t.nav.map((item) => (
              <button
                key={item}
                type="button"
                className="fl2-control text-[13px] font-medium text-[var(--fl2-ink-2)] hover:text-[var(--fl2-brand-fg)]"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <FluentButton variant="subtle" size="sm" className="hidden sm:inline-flex">
              {t.docsBtn}
            </FluentButton>
            <FluentButton variant="primary" size="sm">
              {t.startBtn}
            </FluentButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-8 sm:py-14">
        {/* Hero Section */}
        <section className="space-y-6">
          <FluentBadge tone="brand">
            <FluentIcon icon={Sparkles} size="xs" />
            <span>{t.releaseBadge}</span>
          </FluentBadge>

          <h1 className="max-w-[18ch] text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--fl2-ink-1)] sm:text-5xl">
            {t.headline}
          </h1>

          <p className="max-w-[58ch] text-[15px] leading-relaxed text-[var(--fl2-ink-2)] sm:text-[16.5px]">
            {t.subhead}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <FluentCompoundButton
              variant="primary"
              icon={Layers}
              title={t.ctaPrimary}
              secondaryText={t.ctaPrimarySub}
            />
            <FluentCompoundButton
              variant="secondary"
              icon={Cloud}
              title={t.ctaSecondary}
              secondaryText={t.ctaSecondarySub}
            />
          </div>
        </section>

        {/* Interactive Mica vs Acrylic Showcase Stage */}
        <section className="fl2-card overflow-hidden">
          <div
            style={{
              backgroundColor: "var(--fl2-surface-2)",
              borderColor: "var(--fl2-stroke-2)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5"
          >
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--fl2-font-mono)", color: "var(--fl2-brand-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {t.stageEyebrow}
              </div>
              <div className="text-sm font-semibold text-[var(--fl2-ink-1)]">{t.stageTitle}</div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <FluentButton
                variant={material === "mica" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setMaterial("mica")}
              >
                {t.materialMica}
              </FluentButton>
              <FluentButton
                variant={material === "acrylic" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setMaterial("acrylic")}
              >
                {t.materialAcrylic}
              </FluentButton>
            </div>
          </div>

          <div
            style={{
              backgroundImage: WALLPAPER_BG[wallpaper],
              backgroundColor: "var(--fl2-surface-3)",
            }}
            className="p-4 sm:p-7"
          >
            <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
              {/* Live Switching Material Window */}
              <div
                className={`min-w-0 rounded-[12px] p-5 transition-all ${
                  material === "acrylic"
                    ? "fl2-acrylic"
                    : "fl2-mica-canvas border border-[var(--fl2-stroke-2)] shadow-[var(--fl2-shadow-16)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FluentPrismMark className="h-4 w-4" />
                    <span className="text-xs font-semibold text-[var(--fl2-ink-1)]">
                      {material === "acrylic" ? t.materialAcrylic : t.materialMica}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: "desktop", icon: Monitor },
                        { id: "tablet", icon: Tablet },
                        { id: "mobile", icon: Smartphone },
                      ] as const
                    ).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDevice(d.id)}
                        style={{
                          backgroundColor:
                            selectedDevice === d.id ? "var(--fl2-brand-tint)" : "transparent",
                          color:
                            selectedDevice === d.id ? "var(--fl2-brand-fg)" : "var(--fl2-ink-3)",
                        }}
                        className="fl2-control flex h-7 w-7 items-center justify-center rounded-[4px]"
                        aria-label={d.id}
                      >
                        <FluentIcon icon={d.icon} size="xs" />
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--fl2-ink-2)]">
                  {material === "acrylic" ? t.acrylicDesc : t.micaDesc}
                </p>

                <div className="mt-4 space-y-2">
                  {t.specRows.map((row) => (
                    <div
                      key={row.k}
                      style={{
                        backgroundColor: "var(--fl2-surface-1)",
                        borderColor: "var(--fl2-stroke-2)",
                      }}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-[var(--fl2-ink-1)]">{row.k}</span>
                      <span
                        style={{ fontFamily: "var(--fl2-font-mono)" }}
                        className="text-[11px] text-[var(--fl2-ink-3)]"
                      >
                        {row.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wallpaper Tint & Live Presence Preview */}
              <div className="fl2-card flex min-w-0 flex-col justify-between gap-4 p-4">
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-[var(--fl2-ink-1)]">
                    {t.wallpaperLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.wallpapers.map((wp) => {
                      const active = wallpaper === wp.id;
                      return (
                        <button
                          key={wp.id}
                          type="button"
                          onClick={() => setWallpaper(wp.id)}
                          style={{
                            backgroundColor: active ? "var(--fl2-brand-tint)" : "var(--fl2-surface-2)",
                            borderColor: active ? "var(--fl2-brand-stroke)" : "var(--fl2-stroke-2)",
                            color: active ? "var(--fl2-brand-fg)" : "var(--fl2-ink-2)",
                          }}
                          className="fl2-control inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-1 text-xs font-medium"
                        >
                          {active ? <Check size={12} /> : null}
                          <span>{wp.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--fl2-stroke-2)" }}
                  className="space-y-2.5 border-t pt-3.5"
                >
                  <FluentPersona
                    initials="MC"
                    name={locale === "zh" ? "陈明远" : "Marcus Chen"}
                    secondaryText={locale === "zh" ? "设计系统架构师 · 在线" : "Design Systems · Available"}
                    status="available"
                    size="sm"
                  />
                  <FluentPersona
                    initials="AL"
                    name={locale === "zh" ? "安娜 · 李" : "Anna Lin"}
                    secondaryText={locale === "zh" ? "评审会议中 · 忙碌" : "In Review · Busy"}
                    status="busy"
                    tint="var(--fl2-danger-bg)"
                    fg="var(--fl2-danger-fg)"
                    size="sm"
                  />
                </div>

                <FluentButton variant="transparent" size="sm" className="self-start px-0">
                  <span>{locale === "zh" ? "查看完整令牌规范" : "Inspect full token spec"}</span>
                  <FluentIcon icon={ArrowRight} size="xs" />
                </FluentButton>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Card Directional Reveal Bento Grid */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--fl2-ink-1)] sm:text-xl">
            {t.bentoHeading}
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {t.bento.map((card, idx) => (
              <FluentRevealCard key={card.eyebrow} className="p-5">
                <div className="flex h-full min-w-0 flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div
                      style={{ color: "var(--fl2-brand-fg)" }}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold"
                    >
                      <FluentIcon icon={idx === 0 ? Layers : idx === 1 ? Sparkles : Cpu} size="xs" />
                      <span>{card.eyebrow}</span>
                    </div>
                    <h3 className="text-[15px] font-semibold leading-snug text-[var(--fl2-ink-1)]">
                      {card.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--fl2-ink-3)]">{card.body}</p>
                  </div>

                  <div
                    style={{ borderColor: "var(--fl2-stroke-2)" }}
                    className="flex items-center justify-between border-t pt-3 text-[11px]"
                  >
                    <FluentBadge tone={idx === 0 ? "brand" : idx === 1 ? "success" : "neutral"}>
                      {card.meta}
                    </FluentBadge>
                    <span
                      style={{ fontFamily: "var(--fl2-font-mono)" }}
                      className="text-[var(--fl2-ink-3)]"
                    >
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              </FluentRevealCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
