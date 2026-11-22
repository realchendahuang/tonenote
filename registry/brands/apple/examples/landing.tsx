import * as React from "react";
import { ChevronRight, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import {
  AppleApertureMark,
  AppleIcon,
  ApplePillButton,
  AppleSquircleGlyph,
  LiquidGlassSegmentedControl,
  LiquidGlassSurface,
} from "../primitives";

type Locale = "zh" | "en";
type OsTabId = "overview" | "desktop" | "mobile" | "spatial" | "intelligence";

type OsPill = {
  id: OsTabId;
  label: string;
  eyebrow: string;
  subhead: string;
  aura?: boolean;
};

const COPY = {
  en: {
    navAria: "Global",
    nav: ["Store", "Workstation", "Tablet", "Phone", "Spatial", "Intelligence", "Support"],
    pills: [
      {
        id: "overview" as OsTabId,
        label: "Overview",
        eyebrow: "Unified Design Language · HIG 2026",
        subhead:
          "One optical grammar across desktop, mobile, and spatial interfaces—separating luminous Liquid Glass chrome from solid, effortless content.",
      },
      {
        id: "desktop" as OsTabId,
        label: "Desktop 27",
        eyebrow: "Desktop OS 27 · Tahoe",
        subhead:
          "Inset floating Regular glass sidebars, Scroll Edge fades, and weight-matched 1.75px SF Symbols built for high-focus creative work.",
      },
      {
        id: "mobile" as OsTabId,
        label: "Mobile 26",
        eyebrow: "Pocket OS 26",
        subhead:
          "Fluid 18-point spring capsules and transient droplet sliders that respond to touch with physical continuity.",
      },
      {
        id: "spatial" as OsTabId,
        label: "Spatial",
        eyebrow: "Spatial Canvas",
        subhead:
          "Dual-arc caustic rims and 35% bright-backdrop dimming scrims keep floating controls crisp against every environment.",
      },
      {
        id: "intelligence" as OsTabId,
        label: "Intelligence",
        eyebrow: "Personal Intelligence",
        subhead:
          "Subtle prismatic optical halos signal on-device writing and summarization tools without distracting from your document.",
        aura: true,
      },
    ] as OsPill[],
    headline: "Liquid Glass. Optical depth for every surface.",
    learnMore: "Learn more",
    exploreHig: "Explore HIG",
    interactiveLens: "Interactive Optical Lens",
    lensRegular: "Regular",
    lensClear: "Clear",
    lensDim: "Clear + 35%",
    stageLeft: "BIG SUR · COASTAL LIGHT",
    stageRight: "OPTICAL LAYER",
    stageHeroTop: "Refraction",
    stageHeroBottom: "in Motion.",
    lensChrome: "Liquid Glass",
    drag: "Drag",
    lensTitle: "Optical Depth",
    lensBody: "Release for fluid spring settle.",
    bentoOneEyebrow: "Content Layer Rule",
    bentoOneTitle: "Keep content crisp and opaque.",
    bentoOneBody:
      "Standard solid surfaces (#f5f5f7 light / #1c1c1e dark) anchor attention while only navigation and controls float in Liquid Glass above.",
    bentoOneLink: "Read Materials spec",
    bentoTwoEyebrow: "Continuity Math",
    bentoTwoTitle: "Concentric radii at every level.",
    bentoTwoBody:
      "Outer frames expand cleanly by parent padding (R_outer = R_inner + padding) so nested sidebars and panels feel physically machined.",
    bentoTwoLink: "Inspect Spatial layout",
  },
  zh: {
    navAria: "全局导航",
    nav: ["商店", "工作站", "平板", "手机", "空间", "智能", "支持"],
    pills: [
      {
        id: "overview" as OsTabId,
        label: "概览",
        eyebrow: "统一光学设计语言 · HIG 2026",
        subhead:
          "贯通桌面、移动与空间交互的统一光学语法——让流动的液态玻璃控制层与锐利实心的内容层泾渭分明。",
      },
      {
        id: "desktop" as OsTabId,
        label: "桌面 27",
        eyebrow: "桌面 OS 27 · Tahoe",
        subhead:
          "内缩悬浮的 Regular 玻璃侧栏、Scroll Edge 滚动渐隐与 1.75px 线宽匹配图标，为高频桌面创作留足呼吸。",
      },
      {
        id: "mobile" as OsTabId,
        label: "移动 26",
        eyebrow: "移动 OS 26",
        subhead:
          "18 点流体弹簧分段胶囊与按压拉伸瞬变液滴控件，让每一次触控都具备连续物理阻尼。",
      },
      {
        id: "spatial" as OsTabId,
        label: "空间",
        eyebrow: "空间画布",
        subhead:
          "双弧焦散高光棱边与 35% 亮底压暗层，确保浮层控件在任何明暗环境下都保持清晰对比。",
      },
      {
        id: "intelligence" as OsTabId,
        label: "智能",
        eyebrow: "个人智能",
        subhead:
          "克制的棱彩外环光晕标记端侧辅助能力，只作轻量提示而绝不抢夺正文焦点。",
        aura: true,
      },
    ] as OsPill[],
    headline: "液态玻璃。为每一种表面带来光学纵深。",
    learnMore: "进一步了解",
    exploreHig: "探索 HIG",
    interactiveLens: "可拖拽光学透镜",
    lensRegular: "常规",
    lensClear: "通透",
    lensDim: "通透 + 35%",
    stageLeft: "BIG SUR · 海岸光",
    stageRight: "光学层",
    stageHeroTop: "折射",
    stageHeroBottom: "随动而生。",
    lensChrome: "液态玻璃",
    drag: "拖动",
    lensTitle: "光学纵深",
    lensBody: "松手回弹感受流体阻尼。",
    bentoOneEyebrow: "内容层法则",
    bentoOneTitle: "让内容保持清晰而实心。",
    bentoOneBody:
      "标准实色表面（浅色 #f5f5f7 / 深色 #1c1c1e）稳住注意力，只有导航与控件浮在液态玻璃之上。",
    bentoOneLink: "阅读 Materials 规范",
    bentoTwoEyebrow: "连续性运算",
    bentoTwoTitle: "每一层都是同心圆角。",
    bentoTwoBody:
      "外框按父级内边距干净外扩（R_outer = R_inner + padding），嵌套的侧边栏与面板因此具备精密一体感。",
    bentoTwoLink: "查看空间布局",
  },
} as const;

export function AppleLandingExample({ locale = "en" }: { locale?: "zh" | "en" }) {
  const t = COPY[locale];
  const [osTab, setOsTab] = React.useState<OsTabId>("desktop");
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [lensVariant, setLensVariant] = React.useState<"regular" | "clear" | "scrim">("clear");
  const [lensPos, setLensPos] = React.useState({ x: 52, y: 50 });
  const [isDragging, setIsDragging] = React.useState(false);
  const stageRef = React.useRef<HTMLDivElement>(null);

  const activePill = t.pills.find((p) => p.id === osTab) ?? t.pills[1];

  const moveLens = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Dynamically clamp lens center so edges stay cleanly inside stage even on 390px mobile
    const halfLensPctX = Math.min(36, (124 / Math.max(1, r.width)) * 100);
    const halfLensPctY = Math.min(32, (74 / Math.max(1, r.height)) * 100);
    const x = Math.max(
      halfLensPctX,
      Math.min(100 - halfLensPctX, ((clientX - r.left) / Math.max(1, r.width)) * 100)
    );
    const y = Math.max(
      halfLensPctY,
      Math.min(100 - halfLensPctY, ((clientY - r.top) / Math.max(1, r.height)) * 100)
    );
    setLensPos({ x, y });
  };

  return (
    <div
      style={{
        backgroundColor: "var(--apple-bg)",
        color: "var(--apple-ink)",
        fontFamily: "var(--apple-font-text)",
      }}
      className="min-h-full"
    >
      {/* 44px Apple Global Bar (saturate(1.8) blur(20px) measured live on apple.com) */}
      <header
        style={{
          backgroundColor: "var(--apple-globalnav-bg)",
          borderColor: "var(--apple-border)",
          backdropFilter: "saturate(1.8) blur(20px)",
          WebkitBackdropFilter: "saturate(1.8) blur(20px)",
        }}
        className="sticky top-0 z-30 border-b px-4"
      >
        <div className="mx-auto flex h-[44px] max-w-5xl items-center justify-between text-[12px] text-[var(--apple-ink)]">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <AppleApertureMark className="h-4.5 w-4.5" />
          </span>

          <nav className="hidden items-center gap-6 md:flex" aria-label={t.navAria}>
            {t.nav.map((item) => (
              <button
                key={item}
                type="button"
                className="opacity-80 transition-opacity duration-200 hover:opacity-100"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3.5 opacity-85">
            <AppleIcon icon={Search} size="xs" />
            <AppleIcon icon={ShoppingBag} size="xs" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-full p-1 hover:bg-[var(--apple-hover-fill)] md:hidden"
            >
              <AppleIcon icon={mobileMenuOpen ? X : Menu} size="sm" />
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Global Nav Sheet */}
        <div className="apple-disclosure-panel md:hidden" data-open={mobileMenuOpen}>
          <div className="overflow-hidden">
            <div className="grid grid-cols-2 gap-1.5 border-t border-[var(--apple-border)] py-3 text-xs">
              {t.nav.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-[10px] px-3 py-2 text-left font-medium hover:bg-[var(--apple-hover-fill)]"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="space-y-14 pb-16 sm:space-y-16">
        {/* Hero with Floating OS Pill Nav Bar (grounded in apple.com/os/ios/) */}
        <section className="mx-auto max-w-5xl space-y-6 px-4 pt-8 text-center sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {t.pills.map((pill) => {
              const active = osTab === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setOsTab(pill.id)}
                  style={{
                    backgroundColor: active ? "var(--apple-ink)" : "var(--apple-bg-tertiary)",
                    color: active ? "var(--apple-bg)" : "var(--apple-ink)",
                    borderColor: active ? "transparent" : "var(--apple-border)",
                  }}
                  className={[
                    "apple-pill-motion inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium",
                    pill.aura ? "apple-intelligence-ring apple-halo-breathe" : "",
                  ].join(" ")}
                >
                  {pill.aura ? (
                    <AppleIcon icon={Sparkles} size="xs" filled={active} />
                  ) : null}
                  <span>{pill.label}</span>
                </button>
              );
            })}
          </div>

          <div key={activePill.id} className="apple-sheet-enter space-y-3 pt-3">
            <p
              style={{ color: "var(--apple-ink-secondary)" }}
              className="text-sm font-semibold tracking-tight sm:text-base"
            >
              {activePill.eyebrow}
            </p>
            <h1
              style={{
                fontFamily: "var(--apple-font-display)",
                letterSpacing: "-0.028em",
              }}
              className="mx-auto max-w-[16ch] text-4xl font-bold leading-[1.08] sm:text-[60px]"
            >
              {t.headline}
            </h1>
            <p
              style={{ color: "var(--apple-ink-secondary)" }}
              className="mx-auto max-w-[48ch] text-[16px] leading-[1.5] tracking-[-0.014em] sm:text-[17px]"
            >
              {activePill.subhead}
            </p>
          </div>

          {/* Live apple.com signature flat blue pill + outline pill (zero drop shadows) */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <ApplePillButton variant="blue" size="lg">
              {t.learnMore}
            </ApplePillButton>
            <ApplePillButton variant="outline-blue" size="lg">
              {t.exploreHig}
            </ApplePillButton>
          </div>
        </section>

        {/* Interactive Draggable Liquid Glass Lens Showcase */}
        <section className="mx-auto max-w-5xl space-y-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[var(--apple-ink-secondary)]">
              {t.interactiveLens}
            </span>

            <LiquidGlassSegmentedControl
              value={lensVariant}
              onChange={setLensVariant}
              options={[
                { value: "regular", label: t.lensRegular },
                { value: "clear", label: t.lensClear },
                { value: "scrim", label: t.lensDim },
              ]}
            />
          </div>

          <div
            ref={stageRef}
            onPointerMove={(e) => {
              if (isDragging) moveLens(e.clientX, e.clientY);
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            onPointerLeave={() => setIsDragging(false)}
            style={{
              background:
                "radial-gradient(circle at 20% 24%, rgba(56, 189, 248, 0.9), transparent 45%), radial-gradient(circle at 80% 72%, rgba(251, 146, 60, 0.92), transparent 48%), linear-gradient(125deg, #0f172a 0%, #1d4ed8 42%, #fde68a 100%)",
            }}
            className="relative h-[320px] select-none overflow-hidden rounded-[26px] touch-none sm:h-[360px]"
          >
            {/* Rich Scenery + Editorial Backdrop Typography to show refraction */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 text-white sm:p-8">
              <div className="flex items-center justify-between text-[11px] font-medium opacity-80 sm:text-xs">
                <span>{t.stageLeft}</span>
                <span style={{ fontFamily: "var(--apple-font-mono)" }}>{t.stageRight}</span>
              </div>
              <div
                style={{ fontFamily: "var(--apple-font-display)", letterSpacing: "-0.03em" }}
                className="text-4xl font-bold leading-none opacity-85 sm:text-7xl"
              >
                {t.stageHeroTop}
                <br />
                {t.stageHeroBottom}
              </div>
            </div>

            {/* Draggable Optical Liquid Glass Capsule with Fluid Spring Scale */}
            <div
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                setIsDragging(true);
                moveLens(e.clientX, e.clientY);
              }}
              style={{
                left: `${lensPos.x}%`,
                top: `${lensPos.y}%`,
                transform: `translate(-50%, -50%) scale(${isDragging ? 1.03 : 1})`,
                transition: isDragging
                  ? "transform 160ms var(--apple-spring-fluid)"
                  : "left 340ms var(--apple-spring-fluid), top 340ms var(--apple-spring-fluid), transform 340ms var(--apple-spring-fluid)",
              }}
              className="absolute w-[228px] cursor-grab active:cursor-grabbing sm:w-[320px]"
            >
              <LiquidGlassSurface
                variant={lensVariant === "regular" ? "regular" : "clear"}
                dimScrim={lensVariant === "scrim"}
                refraction={lensVariant === "clear" ? "snell" : "css"}
                refractionStrength={28}
                chromaticAberration={lensVariant === "clear"}
                surfaceBlur={lensVariant === "clear" ? 1.1 : undefined}
                bezelWidth={28}
                className="rounded-[24px] p-4 sm:p-5"
              >
                <div
                  style={{
                    color: lensVariant === "regular" ? "var(--apple-ink)" : "#ffffff",
                    textShadow: lensVariant === "clear" ? "0 1px 4px rgba(0,0,0,0.4)" : "none",
                  }}
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-wider opacity-80">
                    <span>{t.lensChrome}</span>
                    <span>{t.drag}</span>
                  </div>
                  <div className="text-sm font-semibold sm:text-base">{t.lensTitle}</div>
                  <p className="text-xs leading-relaxed opacity-90">{t.lensBody}</p>
                </div>
              </LiquidGlassSurface>
            </div>
          </div>
        </section>

        {/* Clean Opaque Content Layer Bento Grid (NO Liquid Glass on content cards!) */}
        <section className="mx-auto grid max-w-5xl gap-5 px-4 sm:px-6 md:grid-cols-2">
          <article
            style={{
              backgroundColor: "var(--apple-bg-tertiary)",
              borderColor: "var(--apple-border)",
            }}
            className="flex min-w-0 flex-col justify-between rounded-[26px] border p-6 sm:p-8"
          >
            <div className="space-y-3">
              <AppleSquircleGlyph kind="liquid-glass" className="h-11 w-11" />
              <div
                style={{ color: "var(--apple-ink-secondary)" }}
                className="text-xs font-semibold uppercase tracking-wider"
              >
                {t.bentoOneEyebrow}
              </div>
              <h2
                style={{ fontFamily: "var(--apple-font-display)" }}
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {t.bentoOneTitle}
              </h2>
              <p
                style={{ color: "var(--apple-ink-secondary)" }}
                className="text-[15px] leading-relaxed"
              >
                {t.bentoOneBody}
              </p>
            </div>
            <div className="mt-6">
              <span
                style={{ color: "var(--apple-link)" }}
                className="inline-flex items-center gap-0.5 text-sm font-medium hover:underline"
              >
                {t.bentoOneLink} <AppleIcon icon={ChevronRight} size="sm" />
              </span>
            </div>
          </article>

          <article
            style={{
              backgroundColor: "var(--apple-bg-tertiary)",
              borderColor: "var(--apple-border)",
            }}
            className="flex min-w-0 flex-col justify-between rounded-[26px] border p-6 sm:p-8"
          >
            <div className="space-y-3">
              <AppleSquircleGlyph kind="optics-lens" className="h-11 w-11" />
              <div
                style={{ color: "var(--apple-ink-secondary)" }}
                className="text-xs font-semibold uppercase tracking-wider"
              >
                {t.bentoTwoEyebrow}
              </div>
              <h2
                style={{ fontFamily: "var(--apple-font-display)" }}
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {t.bentoTwoTitle}
              </h2>
              <p
                style={{ color: "var(--apple-ink-secondary)" }}
                className="text-[15px] leading-relaxed"
              >
                {t.bentoTwoBody}
              </p>
            </div>
            <div className="mt-6">
              <span
                style={{ color: "var(--apple-link)" }}
                className="inline-flex items-center gap-0.5 text-sm font-medium hover:underline"
              >
                {t.bentoTwoLink} <AppleIcon icon={ChevronRight} size="sm" />
              </span>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default AppleLandingExample;
