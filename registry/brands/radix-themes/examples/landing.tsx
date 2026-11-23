import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Eye,
  Keyboard,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  RadixBadge,
  RadixButton,
  RadixCard,
  type RadixCardVariant,
  RadixKbd,
  RadixSegmented,
  ScaleFrameMark,
} from "../primitives";

type PkgManager = "pnpm" | "npm" | "bun";
type ModuleFilter = "all" | "scales" | "surfaces" | "keyboard";

export default function RadixLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cardVariant, setCardVariant] = React.useState<RadixCardVariant>("surface");
  const [pm, setPm] = React.useState<PkgManager>("pnpm");
  const [filter, setFilter] = React.useState<ModuleFilter>("all");
  const [copied, setCopied] = React.useState(false);

  const installCmd: Record<PkgManager, string> = {
    pnpm: "pnpm add @scaleframe/themes @scaleframe/colors @scaleframe/icons",
    npm: "npm install @scaleframe/themes @scaleframe/colors @scaleframe/icons",
    bun: "bun add @scaleframe/themes @scaleframe/colors @scaleframe/icons",
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const kpis = [
    {
      label: { zh: "感知色阶步进", en: "Perceptual Steps" },
      value: "12 Steps",
      badge: "Slate + Iris",
      tone: "iris" as const,
    },
    {
      label: { zh: "材质变体语法", en: "Surface Materials" },
      value: "3 Tiers",
      badge: "classic · glass",
      tone: "indigo" as const,
    },
    {
      label: { zh: "Iris 9 对比度", en: "Iris 9 Contrast" },
      value: "5.37:1",
      badge: { zh: "暗色悬停 4.79:1", en: "Dark Hover 4.79:1" },
      tone: "success" as const,
    },
    {
      label: { zh: "光学图标线宽", en: "Optical Stroke" },
      value: "1.5 px",
      badge: "Keyboard-First",
      tone: "cyan" as const,
    },
  ];

  const modules = [
    {
      id: "rdx-colors",
      pkg: "@scaleframe/colors",
      cat: "scales" as const,
      tone: "iris" as const,
      title: { zh: "12 阶 Slate / Iris / Indigo 色标", en: "12-Step Slate, Iris & Indigo Scales" },
      desc: {
        zh: "每阶承载固定语义职责：1–2 为画布背景，3–5 为交互填充，6–8 为精致描边，9–10 为主填充，11–12 为可读正文。",
        en: "Deterministic functional mapping: 1–2 backgrounds, 3–5 interactive fills, 6–8 hairlines, 9–10 solid accents, 11–12 text.",
      },
      meta: "Light #FCFCFD ↔ Dark #111113",
      icon: <Eye size={15} />,
    },
    {
      id: "rdx-glass",
      pkg: "@scaleframe/surfaces",
      cat: "surfaces" as const,
      tone: "indigo" as const,
      title: { zh: "translucent 毛玻璃与 Classic 斜面", en: "Translucent Glass & Classic Bevels" },
      desc: {
        zh: "支持在 classic 内高光卡片、surface 半透明毛玻璃与 soft 柔和槽间无缝切换，自动保持 WCAG AA 字色清晰度。",
        en: "Switch seamlessly between classic beveled cards, translucent frosted glass surfaces, and borderless soft panels.",
      },
      meta: "blur(12px) · alpha-verified",
      icon: <Layers size={15} />,
    },
    {
      id: "rdx-kbd",
      pkg: "@scaleframe/keyboard",
      cat: "keyboard" as const,
      tone: "cyan" as const,
      title: { zh: "键盘优先焦点与微距控制", en: "Keyboard-First Focus & Micro-Controls" },
      desc: {
        zh: "为高密度设计工坊打造的微距排版、等宽数字标尺、清晰焦点光晕与无鼠标全键盘快捷键导航体验。",
        en: "Micro-typography, tabular-nums scale telemetry, crisp focus halos, and full roving keyboard navigation.",
      },
      meta: "90ms optical cadence",
      icon: <Keyboard size={15} />,
    },
    {
      id: "rdx-theme",
      pkg: "@scaleframe/themes",
      cat: "scales" as const,
      tone: "success" as const,
      title: { zh: "双极无漂移 Theme Provider", en: "Zero-Drift Dual Polarity Theme" },
      desc: {
        zh: "通过严格语义令牌完成亮暗色反转，包含 alpha 合成后的 soft 徽章与暗色悬停态均不低于 4.79:1。",
        en: "Strict dual-polarity inversion keeping dark hovers and alpha-composited soft controls >= 4.79:1.",
      },
      meta: "MIT · CSS Variables",
      icon: <Command size={15} />,
    },
  ];

  const visibleModules = filter === "all" ? modules : modules.filter((m) => m.cat === filter);

  const irisSteps = Array.from({ length: 12 }, (_, idx) => `--rdx-iris-${idx + 1}`);
  const slateSteps = Array.from({ length: 12 }, (_, idx) => `--rdx-slate-${idx + 1}`);

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: "var(--rdx-glass-glow)",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Translucent Glass Sticky Header */}
      <header
        style={{ borderColor: "var(--rdx-border)" }}
        className="rdx-glass border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ScaleFrameMark className="h-7 w-7" />
            <span className="text-sm font-bold tracking-[-0.015em]">
              {isZh ? "ScaleFrame Studio · 标尺帧工坊" : "ScaleFrame Studio"}
            </span>
            <RadixBadge tone="iris" variant="soft">
              12-Step v3
            </RadixBadge>
            <RadixBadge tone="indigo" variant="outline">
              Iris · Indigo
            </RadixBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <RadixKbd>⌘ K</RadixKbd>
            <RadixButton variant="soft" size="sm">
              <span>{isZh ? "色标手册" : "Color Guide"}</span>
            </RadixButton>
            <RadixButton variant="classic" size="sm">
              <span>{isZh ? "启动 Theme" : "Launch Theme"}</span>
              <ArrowUpRight size={13} />
            </RadixButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Hero Glass Card */}
        <RadixCard variant={cardVariant} className="p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <RadixBadge tone="iris" variant="surface">
                  <Sparkles size={11} />
                  <span>
                    {isZh ? "Radix Colors 十二阶感知精度" : "Radix Colors 12-Step Precision"}
                  </span>
                </RadixBadge>
                <RadixBadge tone="neutral" variant="outline">
                  panelBackground=&quot;{cardVariant === "surface" ? "translucent" : cardVariant}
                  &quot;
                </RadixBadge>
              </div>
              <h1 className="text-2xl leading-[1.18] font-bold tracking-[-0.025em] sm:text-3xl">
                {isZh
                  ? "以十二阶感知色标与毛玻璃材质，雕琢精密 React 界面"
                  : "Precision React interfaces crafted with 12-step scales & translucent glass"}
              </h1>
              <p
                style={{ color: "var(--rdx-ink-secondary)" }}
                className="max-w-2xl text-[13.5px] leading-relaxed"
              >
                {isZh
                  ? "完整构建 Slate 1–12（#FCFCFD 亮 ↔ #111113 暗）与 Iris #5B5BD6 / Indigo #3E63DD 阶梯，实时预览 classic 内斜面、surface 玻璃质感与 soft 半透明材质。"
                  : "Built on deterministic Slate 1–12 (#FCFCFD Light ↔ #111113 Dark) and Iris #5B5BD6 / Indigo #3E63DD scales with classic bevels, frosted glass surfaces, and alpha-composited soft washes."}
              </p>

              {/* Live Card Material Switcher */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <RadixButton variant="classic" size="md">
                  <span>{isZh ? "探索 12 阶标尺" : "Explore 12 Steps"}</span>
                </RadixButton>
                <RadixButton variant="soft" size="md">
                  <span>{isZh ? "复制 CSS 变量" : "Copy Tokens"}</span>
                </RadixButton>
                <RadixSegmented
                  ariaLabel="Preview card material"
                  value={cardVariant}
                  onChange={setCardVariant}
                  options={[
                    { value: "classic", label: "classic" },
                    { value: "surface", label: "surface (glass)" },
                    { value: "soft", label: "soft" },
                  ]}
                />
              </div>
            </div>

            {/* Right: CLI Installer + Dual 12-Step Swatch Strip */}
            <div className="min-w-0 space-y-3.5 lg:col-span-5">
              <div
                style={{
                  backgroundColor: "var(--rdx-bg-subtle)",
                  borderColor: "var(--rdx-border)",
                  borderRadius: "var(--rdx-radius-4)",
                }}
                className="space-y-3 border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Terminal size={13} style={{ color: "var(--rdx-primary-ink)" }} />
                    <span>{isZh ? "安装十二阶主题包" : "Install Theme Package"}</span>
                  </div>
                  <RadixSegmented
                    ariaLabel="Package manager"
                    value={pm}
                    onChange={setPm}
                    options={[
                      { value: "pnpm", label: "pnpm" },
                      { value: "npm", label: "npm" },
                      { value: "bun", label: "bun" },
                    ]}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--rdx-bg-surface)",
                    borderColor: "var(--rdx-border)",
                    borderRadius: "var(--rdx-radius-3)",
                    fontFamily: "var(--rdx-font-mono)",
                  }}
                  className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
                >
                  <code className="min-w-0 truncate">{installCmd[pm]}</code>
                  <RadixButton size="xs" variant="soft" onClick={handleCopy}>
                    {copied ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                  </RadixButton>
                </div>

                {/* 12-Step Iris + Slate Mini Strips */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span style={{ color: "var(--rdx-ink-muted)" }}>Iris 1–12 · #5B5BD6</span>
                    <span
                      style={{ color: "var(--rdx-ink-muted)" }}
                      className="rdx-tabular font-mono"
                    >
                      1 ··· 9 ··· 12
                    </span>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--rdx-border)",
                      borderRadius: "var(--rdx-radius-2)",
                    }}
                    className="grid grid-cols-12 gap-0.5 border p-1"
                  >
                    {irisSteps.map((token) => (
                      <span
                        key={token}
                        style={{ backgroundColor: `var(${token})` }}
                        className="h-4 rounded-[1px]"
                        title={token}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      borderColor: "var(--rdx-border)",
                      borderRadius: "var(--rdx-radius-2)",
                    }}
                    className="grid grid-cols-12 gap-0.5 border p-1"
                  >
                    {slateSteps.map((token) => (
                      <span
                        key={token}
                        style={{ backgroundColor: `var(${token})` }}
                        className="h-3.5 rounded-[1px]"
                        title={token}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RadixCard>

        {/* KPI Telemetry Row */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <RadixCard key={kpi.value} variant={cardVariant} className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--rdx-ink-muted)" }} className="text-xs font-medium">
                  {isZh ? kpi.label.zh : kpi.label.en}
                </span>
                <RadixBadge tone={kpi.tone} variant="soft">
                  {typeof kpi.badge === "string" ? kpi.badge : isZh ? kpi.badge.zh : kpi.badge.en}
                </RadixBadge>
              </div>
              <div className="rdx-tabular text-xl font-bold tracking-[-0.02em] sm:text-2xl">
                {kpi.value}
              </div>
            </RadixCard>
          ))}
        </div>

        {/* Filterable Precision Architecture Cards */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold tracking-[-0.015em]">
                {isZh ? "十二阶体系核心模块" : "Core 12-Step System Architecture"}
              </h2>
              <p style={{ color: "var(--rdx-ink-muted)" }} className="text-xs">
                {isZh
                  ? "按色标、材质或键盘工学筛选 ScaleFrame 套件模块。"
                  : "Filter precision packages by scale engine, glass surfaces, or keyboard ergonomics."}
              </p>
            </div>
            <RadixSegmented
              ariaLabel="Filter system modules"
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", label: isZh ? "全部" : "All" },
                { value: "scales", label: isZh ? "12 阶色标" : "Scales" },
                { value: "surfaces", label: isZh ? "玻璃材质" : "Surfaces" },
                { value: "keyboard", label: isZh ? "键盘优先" : "Keyboard" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleModules.map((mod) => (
              <RadixCard
                key={mod.id}
                variant={cardVariant}
                className="flex flex-col justify-between gap-4 p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--rdx-primary-soft)",
                        color: "var(--rdx-primary-ink-soft)",
                        borderRadius: "var(--rdx-radius-3)",
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center"
                    >
                      {mod.icon}
                    </span>
                    <RadixBadge tone={mod.tone} variant="surface">
                      {mod.pkg}
                    </RadixBadge>
                  </div>
                  <h3 className="text-sm font-bold">{isZh ? mod.title.zh : mod.title.en}</h3>
                  <p
                    style={{ color: "var(--rdx-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh ? mod.desc.zh : mod.desc.en}
                  </p>
                </div>
                <div
                  style={{ borderColor: "var(--rdx-border)" }}
                  className="flex items-center justify-between border-t pt-3 text-xs"
                >
                  <span
                    style={{ color: "var(--rdx-ink-muted)", fontFamily: "var(--rdx-font-mono)" }}
                    className="rdx-tabular"
                  >
                    {mod.meta}
                  </span>
                  <RadixButton variant="surface" size="xs">
                    <span>{isZh ? "检查令牌" : "Inspect"}</span>
                  </RadixButton>
                </div>
              </RadixCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
