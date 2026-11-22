import * as React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  LayoutGrid,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  ANT_SEED_PRESETS,
  AntAlert,
  AntButton,
  AntIcon,
  AntPrismMark,
  AntSeedToolbar,
  AntStatusDot,
  AntTag,
  AntThemeScope,
  type AntDensity,
  type AntLocale,
  type AntSeedId,
} from "../primitives";

export default function AntDesignLandingDemo({
  locale = "zh",
}: {
  locale?: AntLocale;
}) {
  const isZh = locale === "zh";
  const [seed, setSeed] = React.useState<AntSeedId>("blue");
  const [density, setDensity] = React.useState<AntDensity>("default");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeCapability, setActiveCapability] = React.useState(0);

  const activePreset = ANT_SEED_PRESETS.find((p) => p.id === seed) ?? ANT_SEED_PRESETS[0];

  const capabilities = [
    {
      icon: Palette,
      zhTitle: "Seed → Map → Alias 动态主题",
      enTitle: "Seed → Map → Alias Tokens",
      zhDesc:
        "只需修改单一 colorPrimary 种子色，内置算法自动派生 10 级明度阶梯、浅色背景、描边与深色映射。",
      enDesc:
        "Adjust one colorPrimary seed and deterministic algorithms compute hover, active, tinted fills, borders, and Dark Mode pairs.",
      metric: "4 Seeds · Live CSS Vars",
    },
    {
      icon: LayoutGrid,
      zhTitle: "Default / Compact 双密度算法",
      enTitle: "Default & Compact Algorithms",
      zhDesc:
        "一键在标准 32px 中台视图与高密度 26px 交易监控视图间切换，卡片内边距与表格行距同步自适应。",
      enDesc:
        "Toggle effortlessly between standard 32px dashboards and compact 26px trading consoles with synchronized padding.",
      metric: "32px ↔ 26px",
    },
    {
      icon: Cpu,
      zhTitle: "企业级 ProTable 与侧滑抽屉",
      enTitle: "ProTable & Slide-over Drawer",
      zhDesc:
        "高频筛选栏、批量操作提示条、动态脉冲状态点与右侧抽屉表单，保障千条数据零上下文丢失。",
      enDesc:
        "Query toolbars, batch selection alerts, animated status dots, and right-docked Drawers keep operators in flow.",
      metric: "Zero Page Jump",
    },
    {
      icon: Zap,
      zhTitle: "0.645 理性效率动效曲线",
      enTitle: "0.645 Rational Motion Grammar",
      zhDesc:
        "采用实测 cubic-bezier(0.645, 0.045, 0.355, 1) 与 300ms OutCirc 抽屉滑入，响应干脆不喧宾夺主。",
      enDesc:
        "Live-measured cubic-bezier(0.645, 0.045, 0.355, 1) transitions and 300ms OutCirc drawers stay snappy and calm.",
      metric: "200ms / 300ms",
    },
  ];

  const filteredCaps = capabilities.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.zhTitle.toLowerCase().includes(q) ||
      c.enTitle.toLowerCase().includes(q) ||
      c.zhDesc.toLowerCase().includes(q) ||
      c.enDesc.toLowerCase().includes(q)
    );
  });

  return (
    <AntThemeScope seed={seed} density={density}>
      {/* Authentic 64px Ant Design Top Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-[var(--ant-text)]">
              <AntPrismMark className="h-7 w-7 shrink-0" />
              <span className="truncate">Ant Design 5</span>
            </span>
            <AntTag tone="primary">v5.24</AntTag>
          </div>

          <div className="hidden max-w-xs flex-1 items-center sm:flex">
            <div className="relative w-full">
              <AntIcon
                icon={Search}
                size="xs"
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--ant-text-tertiary)]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isZh ? "筛选设计能力或令牌..." : "Filter design capabilities..."}
                className="ant-input h-8 w-full pl-8 pr-3 text-xs"
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <AntButton
              variant="default"
              onClick={() =>
                setDensity((d) => (d === "default" ? "compact" : "default"))
              }
            >
              {density === "compact"
                ? isZh
                  ? "切换标准密度"
                  : "Default Density"
                : isZh
                  ? "体验紧凑密度"
                  : "Compact Density"}
            </AntButton>
            <AntButton
              variant="primary"
              onClick={() => {
                const idx = ANT_SEED_PRESETS.findIndex((p) => p.id === seed);
                const next = ANT_SEED_PRESETS[(idx + 1) % ANT_SEED_PRESETS.length];
                setSeed(next.id);
              }}
            >
              {isZh ? "切换种子色" : "Cycle Seed"}
            </AntButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Live ConfigProvider Bar */}
        <AntSeedToolbar
          seed={seed}
          onSeedChange={setSeed}
          density={density}
          onDensityChange={setDensity}
          locale={locale}
        />

        {/* Hero 8px Split Showcase */}
        <section
          style={{ padding: "var(--ant-card-pad)" }}
          className="ant-card"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <AntTag tone="primary" icon={<AntIcon icon={Sparkles} size="xs" />}>
                  {isZh ? "企业级中台设计语言" : "Enterprise UI Design Language"}
                </AntTag>
                <AntTag tone="success" icon={<AntIcon icon={ShieldCheck} size="xs" />}>
                  WCAG 2.2 AA
                </AntTag>
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--ant-text)] sm:text-4xl">
                {isZh
                  ? "助力设计者与开发者构建自然、确定且高效的企业级中台"
                  : "Build calm, high-density enterprise platforms with dynamic Seed Tokens"}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--ant-text-secondary)] sm:text-base">
                {isZh
                  ? "以 #f5f5f5 浅灰底板托起 8px 圆角纯白功能卡片，通过 ConfigProvider 动态驱动种子色、暗色算法与紧凑密度，让复杂业务系统始终清晰克制。"
                  : "Crisp 8px cards floating over a #f5f5f5 canvas (#141414/#1f1f1f in Dark Mode), powered by live Seed Color derivation and Default/Compact density algorithms."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <AntButton
                  variant="primary"
                  size="lg"
                  icon={<AntIcon icon={ArrowRight} size="sm" />}
                  onClick={() =>
                    setActiveCapability((prev) => (prev + 1) % capabilities.length)
                  }
                >
                  {isZh ? "切换核心架构亮点" : "Next Architecture Pillar"}
                </AntButton>
                <AntButton
                  variant="default"
                  size="lg"
                  onClick={() =>
                    setDensity((d) => (d === "default" ? "compact" : "default"))
                  }
                >
                  {isZh
                    ? `当前算法：${density === "compact" ? "Compact" : "Default"}`
                    : `Algorithm: ${density === "compact" ? "Compact" : "Default"}`}
                </AntButton>
              </div>
            </div>

            {/* Right Interactive Live Token Config Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-[8px] border border-[var(--ant-border)] bg-[var(--ant-bg-spotlight)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ant-border-secondary)] pb-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ant-text)]">
                    <AntIcon icon={Layers} size="sm" className="text-[var(--ant-primary-text)]" />
                    <span>ConfigProvider Live Preview</span>
                  </span>
                  <AntStatusDot
                    status="processing"
                    label={isZh ? "实时生效" : "Live Sync"}
                  />
                </div>

                <pre
                  style={{ fontFamily: "var(--ant-font-mono)" }}
                  className="mt-3 overflow-x-auto rounded-[6px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)] p-3 text-xs leading-relaxed text-[var(--ant-text)]"
                >{`<ConfigProvider
  theme={{
    algorithm: "${density === "compact" ? "compactAlgorithm" : "defaultAlgorithm"}",
    token: {
      colorPrimary: "${activePreset.hex}",
      borderRadius: 6,
      controlHeight: ${density === "compact" ? 26 : 32},
    },
  }}
/>`}</pre>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="min-w-0 rounded-[6px] border border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] p-2.5">
                    <div className="text-[11px] text-[var(--ant-text-secondary)]">
                      {isZh ? "当前种子色" : "Active Seed"}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-semibold text-[var(--ant-primary-text)]">
                      {isZh ? activePreset.zhName : activePreset.enName}
                    </div>
                  </div>
                  <div className="min-w-0 rounded-[6px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)] p-2.5">
                    <div className="text-[11px] text-[var(--ant-text-secondary)]">
                      {isZh ? "卡片内边距" : "Card Padding"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--ant-font-mono)" }}
                      className="mt-0.5 text-sm font-semibold text-[var(--ant-text)]"
                    >
                      {density === "compact" ? "12px (Compact)" : "20px (Default)"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Card Capability Grid */}
        <section
          style={{ gap: "var(--ant-section-gap)" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredCaps.map((cap, idx) => {
            const isHighlighted = idx === activeCapability;
            return (
              <button
                key={cap.enTitle}
                type="button"
                onClick={() => setActiveCapability(idx)}
                style={{ padding: "var(--ant-card-pad)" }}
                className={`ant-card ant-focus min-w-0 cursor-pointer text-left ${
                  isHighlighted ? "!border-[var(--ant-primary-border)]" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] text-[var(--ant-primary-text)]">
                    <AntIcon icon={cap.icon} size="md" />
                  </span>
                  <span
                    style={{ fontFamily: "var(--ant-font-mono)" }}
                    className="text-[11px] font-medium text-[var(--ant-text-tertiary)]"
                  >
                    {cap.metric}
                  </span>
                </div>
                <h2 className="mt-3 text-sm font-semibold text-[var(--ant-text)] sm:text-base">
                  {isZh ? cap.zhTitle : cap.enTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ant-text-secondary)]">
                  {isZh ? cap.zhDesc : cap.enDesc}
                </p>
              </button>
            );
          })}
        </section>

        {/* Bottom Enterprise Readiness Banner */}
        <AntAlert
          type="success"
          message={
            isZh
              ? "全套中台场景已接入 Seed Token 实时引擎"
              : "All enterprise scenes connected to the live Seed Token engine"
          }
          description={
            isZh
              ? "继续浏览「ProTable 工作台」「Steps 向导与通知」与「登录与主题配置」，检验复杂业务表格、右侧抽屉与三态校验在不同种子色与紧凑密度下的稳定表现。"
              : "Explore ProTable, Steps & Alerts, and Auth & Config scenes to inspect dynamic table density, slide-over drawers, and validation states."
          }
        />

        {/* Compact Status Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ant-border-secondary)] pt-4 text-xs text-[var(--ant-text-tertiary)]">
          <span className="inline-flex items-center gap-1.5">
            <AntIcon icon={CheckCircle2} size="xs" className="text-[var(--ant-success-text)]" />
            <span>
              {isZh
                ? "Ant Design 5 净室设计语言研究 · 全套 WCAG AA 对比度校准"
                : "Ant Design 5 clean-room design study · WCAG AA calibrated"}
            </span>
          </span>
          <span style={{ fontFamily: "var(--ant-font-mono)" }}>
            cubic-bezier(0.645, 0.045, 0.355, 1)
          </span>
        </footer>
      </main>
    </AntThemeScope>
  );
}
