import {
  ArrowRight,
  BatteryCharging,
  Car,
  CloudSun,
  Compass,
  Headphones,
  Laptop,
  Music2,
  Navigation,
  Plane,
  Radio,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";
import * as React from "react";
import {
  HarmonyRingMark,
  HmBadge,
  HmButton,
  HmCard,
  HmIcon,
  HmLiveCapsule,
  HmServiceWidget,
} from "../primitives";

type LiveScenarioId = "flight" | "ride" | "nav" | "music";

interface LiveScenario {
  id: LiveScenarioId;
  tab: { zh: string; en: string };
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  metric: { zh: string; en: string };
  detailTitle: { zh: string; en: string };
  detailSub: { zh: string; en: string };
  progress: number;
}

const LIVE_SCENARIOS: LiveScenario[] = [
  {
    id: "flight",
    tab: { zh: "航班登机", en: "Flight" },
    icon: Plane,
    title: { zh: "国航 CA1832 · B24", en: "CA1832 · Gate B24" },
    metric: { zh: "14 分钟后登机", en: "14m to board" },
    detailTitle: { zh: "北京首都 T3 → 上海虹桥 T2", en: "Beijing PEK T3 → Shanghai SHA T2" },
    detailSub: {
      zh: "座位 12A · 优先登机通道已开放 · 准点率 98%",
      en: "Seat 12A · Priority lane open · On-time departure",
    },
    progress: 78,
  },
  {
    id: "ride",
    tab: { zh: "网约车", en: "Ride" },
    icon: Car,
    title: { zh: "粤B·D8291 · 距您 320m", en: "Plate D8291 · 320m away" },
    metric: { zh: "约 2 分钟到达", en: "Arrives in 2m" },
    detailTitle: { zh: "专车正在驶入西门上车点", en: "Driver approaching West Gate pickup" },
    detailSub: {
      zh: "深灰新能源轿车 · 车内空调已设为 23°C",
      en: "Graphite EV sedan · Cabin set to 23°C",
    },
    progress: 86,
  },
  {
    id: "nav",
    tab: { zh: "实时导航", en: "Navigation" },
    icon: Navigation,
    title: { zh: "前方 450m 右转进入深南大道", en: "Right in 450m onto Shennan Blvd" },
    metric: { zh: "预计 18:42 抵达", en: "ETA 18:42" },
    detailTitle: { zh: "已同步至手表震动提示与车机 HUD", en: "Synced to Watch haptics & Car HUD" },
    detailSub: {
      zh: "剩余 9.4 公里 · 前方 3 个红绿灯畅通",
      en: "9.4 km remaining · Smooth traffic ahead",
    },
    progress: 54,
  },
  {
    id: "music",
    tab: { zh: "空间音频", en: "Audio" },
    icon: Music2,
    title: { zh: "无损空间音频 · FreeBuds Pro", en: "Spatial Audio · FreeBuds Pro" },
    metric: { zh: "02:18 / 04:05", en: "02:18 / 04:05" },
    detailTitle: { zh: "星海交响 · 头部追踪已开启", en: "Stellar Horizon · Head tracking active" },
    detailSub: {
      zh: "L2HC 4.0 超清传输 · 48kHz / 24bit",
      en: "L2HC 4.0 lossless link · 48kHz / 24bit",
    },
    progress: 56,
  },
];

export default function HarmonyOSLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeLive, setActiveLive] = React.useState<LiveScenarioId>("flight");
  const [pinnedCount, setPinnedCount] = React.useState(4);
  const [activePillar, setActivePillar] = React.useState<"spatial" | "continuity" | "privacy">(
    "spatial"
  );

  const currentLive = LIVE_SCENARIOS.find((s) => s.id === activeLive) ?? LIVE_SCENARIOS[0];

  const pillars = [
    {
      id: "spatial" as const,
      icon: Compass,
      title: { zh: "原生精致 · 空间光影", en: "Refined Spatial Clarity" },
      summary: {
        zh: "以 24px 连续超椭圆卡片承托信息层次，配合雪灰浅底与纯黑 OLED 深底，减少无意义边框噪声。",
        en: "24px continuous superellipse cards rest cleanly over snowy-gray light and OLED dark grounds without visual clutter.",
      },
      stat: "24px / 120Hz",
    },
    {
      id: "continuity" as const,
      icon: Radio,
      title: { zh: "自由流转 · 一拉即合", en: "Fluid Multi-Device Continuity" },
      summary: {
        zh: "手机、平板、电脑、座舱与耳机组成统一逻辑终端，音频、画面与文档进度按需即时接续。",
        en: "Phone, tablet, laptop, cockpit, and audio nodes merge into one logical device for instant task handoff.",
      },
      stat: "< 12ms Sync",
    },
    {
      id: "privacy" as const,
      icon: ShieldCheck,
      title: { zh: "星盾安全 · 最小化授权", en: "StarShield Security" },
      summary: {
        zh: "实况窗与跨端剪贴板支持按次安全访问控件，仅传递当前选中的图片、文件或行程片段。",
        en: "Per-action security pickers ensure widgets and shared clipboards pass only the exact item you choose.",
      },
      stat: "TEE Isolated",
    },
  ];

  return (
    <div
      className="hm-horizon min-h-full pb-24"
      style={{
        color: "var(--hm-ink)",
        fontFamily: "var(--hm-font-sans)",
      }}
    >
      {/* Top OS Navigation Bar */}
      <header
        className="hm-glass sticky top-0 z-20 border-b"
        style={{ borderColor: "var(--hm-border)" }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--hm-primary)", color: "var(--hm-primary-fg)" }}
            >
              <HarmonyRingMark className="h-5 w-5" />
            </span>
            <span
              className="text-[15.5px] font-bold tracking-[-0.02em]"
              style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
            >
              HarmonyOS Design
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-[13px] font-medium md:flex">
            {[
              { zh: "设计理念", en: "Principles" },
              { zh: "超级终端", en: "Super Device" },
              { zh: "实况窗", en: "Live View" },
              { zh: "万能卡片", en: "Service Widgets" },
            ].map((item, idx) => (
              <span
                key={item.en}
                style={{
                  color: idx === 0 ? "var(--hm-primary-text)" : "var(--hm-ink-secondary)",
                }}
              >
                {isZh ? item.zh : item.en}
              </span>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <HmBadge tone="brand">NEXT 5.0</HmBadge>
            <HmButton variant="primary" size="sm">
              {isZh ? "探索规范" : "Explore"}
            </HmButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 pt-10 sm:px-8">
        {/* Hero Section with Interactive Live View Stage */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <HmBadge tone="brand">
                <HmIcon icon={Sparkles} size="xs" />
                {isZh ? "全场景分布式设计语言" : "All-Scenario Distributed OS"}
              </HmBadge>
              <HmBadge tone="neutral">{isZh ? "寰宇蓝 · 超椭圆" : "Cosmic Blue"}</HmBadge>
            </div>

            <h1
              className="text-[34px] leading-[1.14] font-bold tracking-[-0.03em] sm:text-[44px]"
              style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
            >
              {isZh ? (
                <>
                  万物互联，
                  <span style={{ color: "var(--hm-primary-text)" }}>原生精致</span>
                </>
              ) : (
                <>
                  One as All,
                  <span style={{ color: "var(--hm-primary-text)" }}> Fluid by Design</span>
                </>
              )}
            </h1>

            <p
              className="max-w-xl text-[15px] leading-[1.68]"
              style={{ color: "var(--hm-ink-secondary)" }}
            >
              {isZh
                ? "面向手机、平板、智慧屏、车机与穿戴设备的统一空间界面体系。通过雪灰画布上的 24px 连续超椭圆卡片、实况窗胶囊与超级终端球体流转，让高频服务一眼即达。"
                : "A unified spatial interface spanning phone, tablet, laptop, cockpit, and wearables. Built on 24px continuous superellipse cards, expandable Live View capsules, and effortless Super Device continuity."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <HmButton variant="primary" size="lg">
                {isZh ? "体验超级终端" : "Launch Super Device"}
                <HmIcon icon={ArrowRight} size="sm" />
              </HmButton>
              <HmButton
                variant="outline"
                size="lg"
                onClick={() => setPinnedCount((c) => (c >= 6 ? 4 : c + 1))}
              >
                {isZh ? `桌面已固定 ${pinnedCount} 张卡片` : `${pinnedCount} Widgets Pinned`}
              </HmButton>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { label: isZh ? "协同终端" : "Connected", val: "6" },
                { label: isZh ? "圆角曲率" : "Curvature", val: "24px" },
                { label: isZh ? "流转延迟" : "Handoff", val: "11ms" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3.5"
                  style={{
                    borderRadius: "var(--hm-radius-md)",
                    backgroundColor: "var(--hm-bg-surface)",
                    border: "1px solid var(--hm-border)",
                  }}
                >
                  <div
                    className="hm-tabular font-mono text-[18px] font-bold"
                    style={{ color: "var(--hm-ink-display)" }}
                  >
                    {stat.val}
                  </div>
                  <div className="text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Live View (实况窗) Showcase Card */}
          <HmCard elevated className="space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[15px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                  {isZh ? "实况窗动态胶囊" : "Live View Dynamic Capsule"}
                </div>
                <div className="text-[12.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                  {isZh
                    ? "切换场景观察状态栏胶囊与展开卡片的实时流转"
                    : "Switch scenarios to preview status-bar capsule expansion"}
                </div>
              </div>
              <HmBadge tone="success">{isZh ? "实时更新" : "Live"}</HmBadge>
            </div>

            <div className="flex flex-wrap gap-2">
              {LIVE_SCENARIOS.map((sc) => {
                const isSelected = sc.id === activeLive;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveLive(sc.id)}
                    className="hm-control inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium focus-visible:outline-none"
                    style={{
                      borderRadius: "var(--hm-radius-pill)",
                      backgroundColor: isSelected ? "var(--hm-primary)" : "var(--hm-bg-subtle)",
                      color: isSelected ? "var(--hm-primary-fg)" : "var(--hm-ink-secondary)",
                    }}
                  >
                    <HmIcon icon={sc.icon} size="xs" />
                    <span>{isZh ? sc.tab.zh : sc.tab.en}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="flex min-h-44 flex-col items-center justify-center p-5"
              style={{
                borderRadius: "var(--hm-radius-lg)",
                backgroundColor: "var(--hm-bg-canvas)",
                border: "1px solid var(--hm-border)",
              }}
            >
              <HmLiveCapsule
                key={currentLive.id}
                icon={currentLive.icon}
                title={isZh ? currentLive.title.zh : currentLive.title.en}
                metric={isZh ? currentLive.metric.zh : currentLive.metric.en}
                detailTitle={isZh ? currentLive.detailTitle.zh : currentLive.detailTitle.en}
                detailSub={isZh ? currentLive.detailSub.zh : currentLive.detailSub.en}
                progress={currentLive.progress}
                defaultExpanded
              />
            </div>

            {/* Connected device status strip */}
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { icon: Smartphone, name: "Mate 70 Pro", battery: "86%" },
                { icon: Tablet, name: "MatePad Pro", battery: "94%" },
                { icon: Headphones, name: "FreeBuds Pro", battery: "72%" },
              ].map((dev) => (
                <div
                  key={dev.name}
                  className="flex items-center gap-2 p-2.5"
                  style={{
                    borderRadius: "var(--hm-radius-md)",
                    backgroundColor: "var(--hm-bg-subtle)",
                  }}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "var(--hm-bg-surface)",
                      color: "var(--hm-primary-text)",
                    }}
                  >
                    <HmIcon icon={dev.icon} size="xs" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="truncate text-[11.5px] font-semibold"
                      style={{ color: "var(--hm-ink)" }}
                    >
                      {dev.name}
                    </div>
                    <div
                      className="hm-tabular font-mono text-[10.5px]"
                      style={{ color: "var(--hm-ink-muted)" }}
                    >
                      {dev.battery}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </HmCard>
        </section>

        {/* Service Widgets Showcase (万能卡片 2x2 / 2x4) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
              >
                {isZh ? "桌面万能卡片矩阵" : "Desktop Service Widgets Matrix"}
              </h2>
              <p className="text-[13.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                {isZh
                  ? "无需进入完整应用，轻扫上滑图标即可将核心服务以 2x2 或 2x4 超椭圆卡片常驻桌面"
                  : "Pin high-frequency services directly to the home screen in balanced 2x2 and 2x4 superellipse grids"}
              </p>
            </div>
            <HmBadge tone="brand">{isZh ? `${pinnedCount} 张卡片在线` : `${pinnedCount} Active`}</HmBadge>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <HmServiceWidget
              span="2x2"
              badge={isZh ? "2x2 气象" : "2x2 Weather"}
              title={isZh ? "杭州 · 西湖区" : "Hangzhou · West Lake"}
              subtitle={isZh ? "微风晴朗 · 体感 22°C · 适宜出行" : "Clear sky · Feels 22°C · Low humidity"}
              metric="23°C"
              icon={CloudSun}
            />
            <HmServiceWidget
              span="2x4"
              badge={isZh ? "2x4 多端电量" : "2x4 Power Hub"}
              title={isZh ? "超级终端电量与超级快充" : "Super Device Power & Fast Charge"}
              subtitle={
                isZh
                  ? "MateBook X Pro 正在 66W 充电，预计 22 分钟充满；手表与耳机电量健康。"
                  : "MateBook X Pro charging at 66W (22m to full); Watch and FreeBuds healthy."
              }
              metric="92% · 66W"
              icon={BatteryCharging}
              actionLabel={isZh ? "省电策略" : "Eco Mode"}
            />
            <HmServiceWidget
              span="2x4"
              badge={isZh ? "2x4 办公接续" : "2x4 Continuity"}
              title={isZh ? "Q4 产品评审演示文稿" : "Q4 Product Review Deck"}
              subtitle={
                isZh
                  ? "刚刚在 MatePad Pro 编辑至第 14 页，点击可立即在本机接续批注与演讲。"
                  : "Edited on MatePad Pro at slide 14. Tap to continue annotating on this device."
              }
              metric={isZh ? "第 14 / 28 页" : "Slide 14 / 28"}
              icon={Laptop}
              actionLabel={isZh ? "接续编辑" : "Resume"}
            />
            <HmServiceWidget
              span="2x2"
              badge={isZh ? "2x2 智慧出行" : "2x2 Cockpit"}
              title={isZh ? "智驾座舱已就绪" : "Smart Cockpit Ready"}
              subtitle={isZh ? "车内温度 22°C · 导航路线已预加载" : "Cabin 22°C · Route preloaded"}
              metric="612 km"
              icon={Car}
            />
          </div>
        </section>

        {/* Three Design Pillars Interactive Strip */}
        <section className="grid gap-4 md:grid-cols-3">
          {pillars.map((item) => {
            const active = activePillar === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActivePillar(item.id)}
                className="hm-control cursor-pointer p-5 text-left focus-visible:outline-none"
                style={{
                  borderRadius: "var(--hm-radius-card)",
                  backgroundColor: "var(--hm-bg-surface)",
                  border: `1.5px solid ${active ? "var(--hm-primary)" : "var(--hm-border)"}`,
                  boxShadow: active ? "var(--hm-shadow-float)" : "var(--hm-shadow-card)",
                }}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className="flex h-10 w-10 items-center justify-center"
                    style={{
                      borderRadius: "var(--hm-radius-sm)",
                      backgroundColor: active ? "var(--hm-primary)" : "var(--hm-primary-soft)",
                      color: active ? "var(--hm-primary-fg)" : "var(--hm-primary-text)",
                    }}
                  >
                    <HmIcon icon={item.icon} size="md" />
                  </span>
                  <span
                    className="hm-tabular font-mono text-[11.5px] font-semibold"
                    style={{ color: "var(--hm-primary-text)" }}
                  >
                    {item.stat}
                  </span>
                </div>
                <div className="mb-1.5 text-[15.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                  {isZh ? item.title.zh : item.title.en}
                </div>
                <p className="text-[13px] leading-[1.6]" style={{ color: "var(--hm-ink-muted)" }}>
                  {isZh ? item.summary.zh : item.summary.en}
                </p>
              </button>
            );
          })}
        </section>
      </main>
    </div>
  );
}
