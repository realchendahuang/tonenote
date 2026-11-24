import {
  ArrowRight,
  Car,
  CloudSun,
  Home,
  Layers,
  Smartphone,
  Sparkles,
  Speaker,
} from "lucide-react";
import * as React from "react";
import {
  HyperSquircleMark,
  MiBadge,
  MiButton,
  MiCard,
  MiIcon,
} from "../primitives";

type LockThemeId = "aurora" | "sunset" | "glacier";

interface LockThemeSpec {
  id: LockThemeId;
  label: { zh: string; en: string };
  dateLabel: { zh: string; en: string };
  clock: string;
  caption: { zh: string; en: string };
  stageBg: string;
  ridgeBg: string;
  accentHex: string;
}

const LOCK_THEMES: LockThemeSpec[] = [
  {
    id: "sunset",
    label: { zh: "炙阳杂志", en: "Solar Magazine" },
    dateLabel: { zh: "11月24日 · 星期二 · 晴 21°C", en: "Tue, Nov 24 · Clear 21°C" },
    clock: "09:41",
    caption: { zh: "处处焕新，一见如新", en: "Alive in Every Layer" },
    stageBg:
      "linear-gradient(150deg, #15141a 0%, #2b1d18 52%, #e05a00 115%)",
    ridgeBg:
      "linear-gradient(180deg, rgba(255, 105, 0, 0.08) 0%, rgba(17, 18, 22, 0.88) 78%)",
    accentHex: "#ff8a3d",
  },
  {
    id: "aurora",
    label: { zh: "澎湃星蓝", en: "Hyper Azure" },
    dateLabel: { zh: "11月24日 · 星期二 · 微风", en: "Tue, Nov 24 · Light Breeze" },
    clock: "09:41",
    caption: { zh: "人车家全生态实时互联", en: "Human x Car x Home" },
    stageBg:
      "linear-gradient(150deg, #0d1322 0%, #192b4f 54%, #2b73ff 118%)",
    ridgeBg:
      "linear-gradient(180deg, rgba(52, 130, 255, 0.12) 0%, rgba(13, 19, 34, 0.88) 78%)",
    accentHex: "#6ba4ff",
  },
  {
    id: "glacier",
    label: { zh: "极简钛灰", en: "Titanium Mono" },
    dateLabel: { zh: "11月24日 · 星期二 · 专注模式", en: "Tue, Nov 24 · Focus Mode" },
    clock: "09:41",
    caption: { zh: "细腻材质 · 克制光影", en: "Tactile Alive Clarity" },
    stageBg:
      "linear-gradient(155deg, #141416 0%, #2e2e2e 58%, #474a52 115%)",
    ridgeBg:
      "linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(16, 16, 18, 0.90) 78%)",
    accentHex: "#f5f5f7",
  },
];

export default function XiaomiHyperOSLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [themeId, setThemeId] = React.useState<LockThemeId>("sunset");
  const [depthOn, setDepthOn] = React.useState(true);

  const activeTheme = LOCK_THEMES.find((t) => t.id === themeId) ?? LOCK_THEMES[0];

  const ecosystemPillars = [
    {
      icon: Smartphone,
      badge: { zh: "人 · 随身终端", en: "Human · Mobile" },
      title: { zh: "Xiaomi 15 Ultra", en: "Xiaomi 15 Ultra" },
      desc: {
        zh: "杂志锁屏实时景深抠图、灵动控制中心与小爱多模态主动感知。",
        en: "Real-time Magazine Lockscreen depth segmentation, Alive Control Center, and multimodal XiaoAi.",
      },
      metric: "120Hz LTPO",
      tone: "blue" as const,
    },
    {
      icon: Car,
      badge: { zh: "车 · 智能座舱", en: "Car · Smart EV" },
      title: { zh: "Xiaomi SU7 Max", en: "Xiaomi SU7 Max" },
      desc: {
        zh: "手机应用原生流转上车，下班前远程一键备车、座椅加热与路线接力。",
        en: "Pin phone apps directly to the cockpit display with one-tap cabin pre-conditioning and route handoff.",
      },
      metric: "688 km",
      tone: "orange" as const,
    },
    {
      icon: Home,
      badge: { zh: "家 · 全屋米家", en: "Home · Mijia" },
      title: { zh: "空调 · 音箱 · 灯光", en: "AC · Speaker · Lights" },
      desc: {
        zh: "基于跨端智联总线自动发现全屋设备，人车临近即自动开启舒适家居环境。",
        en: "Auto-discovers every Mijia appliance over HyperConnect and adapts room climate as you arrive.",
      },
      metric: "24 Devices",
      tone: "blue" as const,
    },
  ];

  return (
    <div
      className="mi-alive-bg min-h-full pb-24"
      style={{
        color: "var(--mi-ink)",
        fontFamily: "var(--mi-font-sans)",
      }}
    >
      {/* Top Floating Nav */}
      <header
        className="mi-glass sticky top-0 z-20 border-b"
        style={{ borderColor: "var(--mi-border)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <HyperSquircleMark className="h-7.5 w-7.5" />
            <span
              className="text-[15.5px] font-bold tracking-[-0.02em]"
              style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
            >
              Xiaomi HyperOS
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-[13px] font-medium md:flex">
            {[
              { zh: "杂志锁屏", en: "Lockscreen" },
              { zh: "澎湃智联", en: "HyperConnect" },
              { zh: "灵动设计", en: "Alive Design" },
              { zh: "小爱同学", en: "XiaoAi" },
            ].map((item, idx) => (
              <span
                key={item.en}
                style={{
                  color: idx === 0 ? "var(--mi-primary-text)" : "var(--mi-ink-secondary)",
                }}
              >
                {isZh ? item.zh : item.en}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <MiBadge tone="orange">HyperOS 2</MiBadge>
            <MiButton variant="primary" size="sm">
              {isZh ? "体验升级" : "Explore"}
            </MiButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 pt-10 sm:px-8">
        {/* Hero Grid: Editorial Typography (6) + Magazine Lockscreen Interactive Stage (6) */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <MiBadge tone="orange">
                <MiIcon icon={Sparkles} size="xs" />
                {isZh ? "Alive Design 生命感美学" : "Alive Design Philosophy"}
              </MiBadge>
              <MiBadge tone="blue">{isZh ? "人车家全生态" : "Human x Car x Home"}</MiBadge>
            </div>

            <h1
              className="text-[36px] leading-[1.12] font-bold tracking-[-0.03em] sm:text-[46px]"
              style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
            >
              {isZh ? (
                <>
                  处处焕新，
                  <span style={{ color: "var(--mi-primary-text)" }}>一见如新</span>
                </>
              ) : (
                <>
                  Alive Design,
                  <span style={{ color: "var(--mi-primary-text)" }}> Fresh at First Sight</span>
                </>
              )}
            </h1>

            <p
              className="max-w-xl text-[15px] leading-[1.68]"
              style={{ color: "var(--mi-ink-secondary)" }}
            >
              {isZh
                ? "以 MiSans 几何人文排版、杂志锁屏景深分层与 22px 灵动磨砂表面，连接手机、小米 SU7 智能座舱与全屋米家设备，让每一次点亮屏幕都充满呼吸感。"
                : "Combining crisp geometric typography, layered Magazine Lockscreen depth, and 22px Alive frosted cards across Phone, SU7 cockpit, and Mijia smart home."}
            </p>

            {/* Theme Style Switcher Pills */}
            <div className="space-y-2.5 pt-1">
              <div className="text-[12px] font-semibold" style={{ color: "var(--mi-ink-muted)" }}>
                {isZh ? "切换杂志锁屏艺术风格" : "Switch Magazine Lockscreen Theme"}
              </div>
              <div className="flex flex-wrap gap-2">
                {LOCK_THEMES.map((t) => {
                  const selected = t.id === themeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setThemeId(t.id)}
                      className="mi-control inline-flex cursor-pointer items-center gap-2 px-3.5 py-2 text-[12.5px] font-medium focus-visible:outline-none"
                      style={{
                        borderRadius: "var(--mi-radius-pill)",
                        backgroundColor: selected ? "var(--mi-primary)" : "var(--mi-bg-surface)",
                        color: selected ? "var(--mi-primary-fg)" : "var(--mi-ink)",
                        border: `1px solid ${selected ? "transparent" : "var(--mi-border-strong)"}`,
                      }}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: selected ? "#ffffff" : t.accentHex }}
                      />
                      <span>{isZh ? t.label.zh : t.label.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MiButton variant="primary" size="lg">
                {isZh ? "进入澎湃智联" : "Open HyperConnect"}
                <MiIcon icon={ArrowRight} size="sm" />
              </MiButton>
              <MiButton variant="outline" size="lg" onClick={() => setDepthOn((d) => !d)}>
                <MiIcon icon={Layers} size="sm" />
                {depthOn
                  ? isZh
                    ? "景深前景层：开启"
                    : "Depth Layer: On"
                  : isZh
                    ? "景深前景层：关闭"
                    : "Depth Layer: Off"}
              </MiButton>
            </div>
          </div>

          {/* Right: Magazine Lockscreen Layered Depth Typography Frame */}
          <div className="flex justify-center lg:col-span-6">
            <div
              key={activeTheme.id}
              className="mi-sheet-in relative flex h-[430px] w-full max-w-[330px] flex-col justify-between overflow-hidden p-6 select-none"
              style={{
                borderRadius: "var(--mi-radius-hero)",
                backgroundImage: activeTheme.stageBg,
                color: "var(--mi-ink-stage)",
                boxShadow: "var(--mi-shadow-float)",
                border: "1px solid rgba(255,255,255,0.16)",
              }}
            >
              {/* Status Strip */}
              <div className="relative z-20 flex items-center justify-between text-[11.5px] font-medium opacity-85">
                <span className="inline-flex items-center gap-1.5">
                  <MiIcon icon={CloudSun} size="xs" />
                  <span>{isZh ? activeTheme.dateLabel.zh : activeTheme.dateLabel.en}</span>
                </span>
                <span className="mi-tabular font-mono">5G · 92%</span>
              </div>

              {/* Oversized Magazine Clock Numerals + Depth Foreground Plane */}
              <div className="relative my-auto flex flex-col items-center justify-center py-4 text-center">
                <div
                  className="mi-tabular relative z-10 text-[84px] leading-[0.88] font-bold tracking-[-0.055em]"
                  style={{
                    fontFamily: "var(--mi-font-display)",
                    color: "rgba(255,255,255,0.94)",
                  }}
                >
                  {activeTheme.clock}
                </div>

                {/* Translucent Depth Silhouette overlapping bottom third of numerals */}
                {depthOn ? (
                  <div
                    className="mi-alive-breathe relative z-20 -mt-7 flex h-24 w-full flex-col items-center justify-end p-3.5"
                    style={{
                      borderRadius: "var(--mi-radius-card)",
                      backgroundImage: activeTheme.ridgeBg,
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                      borderTop: "1px solid rgba(255,255,255,0.22)",
                    }}
                  >
                    <span
                      className="text-[11px] font-semibold tracking-[0.18em] uppercase"
                      style={{ color: activeTheme.accentHex }}
                    >
                      MAGAZINE DEPTH
                    </span>
                    <span className="mt-1 text-[16px] font-bold tracking-[0.02em] text-[#ffffff]">
                      {isZh ? activeTheme.caption.zh : activeTheme.caption.en}
                    </span>
                  </div>
                ) : (
                  <div className="relative z-20 mt-4 text-[16px] font-bold text-[#ffffff]">
                    {isZh ? activeTheme.caption.zh : activeTheme.caption.en}
                  </div>
                )}
              </div>

              {/* Bottom Lockscreen Live Cards */}
              <div className="relative z-20 grid grid-cols-2 gap-2.5">
                <div
                  className="flex items-center gap-2 p-2.5"
                  style={{
                    borderRadius: "var(--mi-radius-md)",
                    backgroundColor: "rgba(255,255,255,0.12)",
                    backdropFilter: "blur(14px)",
                  }}
                >
                  <MiIcon icon={Car} size="sm" />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold">SU7 Max</div>
                    <div className="mi-tabular font-mono text-[10px] opacity-80">688 km</div>
                  </div>
                </div>
                <div
                  className="flex items-center gap-2 p-2.5"
                  style={{
                    borderRadius: "var(--mi-radius-md)",
                    backgroundColor: "rgba(255,255,255,0.12)",
                    backdropFilter: "blur(14px)",
                  }}
                >
                  <MiIcon icon={Speaker} size="sm" />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold">Sound Pro</div>
                    <div className="truncate text-[10px] opacity-80">
                      {isZh ? "客厅待命" : "Living Room"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Human x Car x Home Pillars */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
              >
                {isZh ? "人车家全生态统一体验" : "Human x Car x Home Unified Experience"}
              </h2>
              <p className="text-[13.5px]" style={{ color: "var(--mi-ink-muted)" }}>
                {isZh
                  ? "同一套 22px 灵动磨砂卡片、色彩层级与动效曲线贯穿随身手机、智能座舱与全屋家电"
                  : "One 22px Alive frosted geometry and dual-accent palette shared across Phone, SU7, and Mijia"}
              </p>
            </div>
            <MiBadge tone="orange">{isZh ? "跨端低延迟总线" : "HyperConnect Bus"}</MiBadge>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {ecosystemPillars.map((item) => (
              <MiCard key={item.title.en} className="flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-10 w-10 items-center justify-center"
                      style={{
                        borderRadius: "var(--mi-radius-md)",
                        backgroundColor:
                          item.tone === "orange"
                            ? "var(--mi-primary-soft)"
                            : "var(--mi-blue-soft)",
                        color:
                          item.tone === "orange"
                            ? "var(--mi-primary-text)"
                            : "var(--mi-blue-text)",
                      }}
                    >
                      <MiIcon icon={item.icon} size="md" />
                    </span>
                    <MiBadge tone={item.tone}>{isZh ? item.badge.zh : item.badge.en}</MiBadge>
                  </div>
                  <div className="text-[16px] font-semibold" style={{ color: "var(--mi-ink)" }}>
                    {isZh ? item.title.zh : item.title.en}
                  </div>
                  <p className="text-[13px] leading-[1.6]" style={{ color: "var(--mi-ink-muted)" }}>
                    {isZh ? item.desc.zh : item.desc.en}
                  </p>
                </div>

                <div
                  className="flex items-center justify-between border-t pt-3"
                  style={{ borderColor: "var(--mi-border)" }}
                >
                  <span className="text-[12px]" style={{ color: "var(--mi-ink-muted)" }}>
                    {isZh ? "实时指标" : "Live Spec"}
                  </span>
                  <span
                    className="mi-tabular font-mono text-[13px] font-semibold"
                    style={{
                      color:
                        item.tone === "orange"
                          ? "var(--mi-primary-text)"
                          : "var(--mi-blue-text)",
                    }}
                  >
                    {item.metric}
                  </span>
                </div>
              </MiCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
