import {
  Accessibility,
  Activity,
  Bookmark,
  Box,
  Check,
  Copy,
  Grid,
  Monitor,
  Scan,
  Sliders,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { StoryBadge, StoryBenchMark, StoryButton, StoryPane, StorySegmented } from "../primitives";

type PkgManager = "pnpm" | "npm" | "bun";
type MiniStoryId = "btn-coral" | "btn-cyan" | "a11y-badge";
type AddonFilter = "all" | "interactive" | "testing";

export default function StorybookLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pm, setPm] = React.useState<PkgManager>("pnpm");
  const [copied, setCopied] = React.useState(false);
  const [miniStory, setMiniStory] = React.useState<MiniStoryId>("btn-coral");
  const [gridOn, setGridOn] = React.useState(true);
  const [outlineOn, setOutlineOn] = React.useState(false);
  const [addonFilter, setAddonFilter] = React.useState<AddonFilter>("all");

  const initCmd: Record<PkgManager, string> = {
    pnpm: "pnpm create storybench@latest --template react-vite",
    npm: "npm create storybench@latest -- --template react-vite",
    bun: "bun create storybench@latest --template react-vite",
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const addons = [
    {
      id: "addon-controls",
      cat: "interactive" as const,
      tone: "coral" as const,
      badge: "Args",
      title: { zh: "Controls 实时参数台", en: "Live Controls Addon" },
      desc: {
        zh: "基于组件 TypeScript 类型自动生成布尔、文案与枚举控件，所见即所得修改画布舞台。",
        en: "Auto-generates boolean, text, and radio controls from TypeScript props to mutate the stage live.",
      },
      meta: "@storybench/addon-controls",
      icon: <Sliders size={15} />,
    },
    {
      id: "addon-actions",
      cat: "interactive" as const,
      tone: "cyan" as const,
      badge: "Events",
      title: { zh: "Actions 事件流记录仪", en: "Actions Event Logger" },
      desc: {
        zh: "捕获隔离组件触发的每一次 onClick / onChange 回调，按等宽时间戳与 JSON 载荷实时记录。",
        en: "Captures every onClick and onChange callback fired on stage with tabular timestamps and payloads.",
      },
      meta: "@storybench/addon-actions",
      icon: <Activity size={15} />,
    },
    {
      id: "addon-a11y",
      cat: "testing" as const,
      tone: "success" as const,
      badge: "WCAG AA",
      title: { zh: "A11y 无障碍实时审计", en: "A11y Contrast & ARIA Audit" },
      desc: {
        zh: "随参数变化即时输出 Passes / Incomplete / Violations 检查报告，将无障碍验收融入日常开发。",
        en: "Continuously verifies WCAG contrast and ARIA roles as props change, surfacing Passes and Violations.",
      },
      meta: "@storybench/addon-a11y",
      icon: <Accessibility size={15} />,
    },
    {
      id: "addon-viewport",
      cat: "testing" as const,
      tone: "component" as const,
      badge: "390px",
      title: { zh: "Viewport 与网格边界检查", en: "Viewport, Grid & Outline" },
      desc: {
        zh: "一键切换 Desktop / Tablet / 390px 视口，并叠加 16px 点阵标尺与青蓝轮廓线核对盒模型。",
        en: "Toggle Desktop, Tablet, and 390px viewports with 16px blueprint dots and cyan layout outlines.",
      },
      meta: "@storybench/addon-viewport",
      icon: <Monitor size={15} />,
    },
  ];

  const visibleAddons = addons.filter((a) => addonFilter === "all" || a.cat === addonFilter);

  return (
    <div
      style={{
        backgroundColor: "var(--sbk-bg)",
        color: "var(--sbk-ink)",
        fontFamily: "var(--sbk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Workshop Bar */}
      <header
        style={{
          backgroundColor: "var(--sbk-bg-toolbar)",
          borderColor: "var(--sbk-border)",
        }}
        className="sticky top-0 z-20 border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <StoryBenchMark className="h-6 w-6" />
            <span className="text-sm font-extrabold tracking-[-0.02em]">StoryBench</span>
            <StoryBadge tone="coral">Coral + Cyan</StoryBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StoryBadge tone="success">WCAG 2.1 AA</StoryBadge>
            <StoryButton variant="primary" size="sm">
              {isZh ? "启动组件工坊" : "Launch Workshop"}
            </StoryButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Hero Split + Live Mini 3-Pane Preview */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <StoryBadge tone="component">MIT Open Source</StoryBadge>
              <StoryBadge tone="cyan">3-Pane Workshop</StoryBadge>
            </div>
            <h1 className="text-2xl leading-[1.16] font-extrabold tracking-[-0.025em] sm:text-3xl">
              {isZh
                ? "在隔离舞台中构建、调试与验收每一个 UI 组件"
                : "Build, inspect, and verify every UI component in isolation."}
            </h1>
            <p style={{ color: "var(--sbk-ink-secondary)" }} className="text-sm leading-relaxed">
              {isZh
                ? "结合亮暗双极 AA 校准的珊瑚粉主色与青蓝交互辅色，通过组件树 Explorer、画布工具条与底部 Controls / Actions / A11y 检查器，让每个边界状态都触手可及。"
                : "Pairing AA-calibrated Coral-Pink and Secondary Cyan-Blue across a crisp 3-pane Component Explorer, Canvas toolbar, and live Controls, Actions, and A11y addon panels."}
            </p>

            {/* CLI Installer */}
            <StoryPane className="overflow-hidden">
              <div
                style={{
                  backgroundColor: "var(--sbk-bg-subtle)",
                  borderColor: "var(--sbk-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
              >
                <StorySegmented
                  ariaLabel="Package manager"
                  value={pm}
                  onChange={setPm}
                  options={[
                    { value: "pnpm", label: "pnpm" },
                    { value: "npm", label: "npm" },
                    { value: "bun", label: "bun" },
                  ]}
                />
                <StoryButton variant="outline" size="xs" onClick={handleCopy}>
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy"}</span>
                </StoryButton>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto px-3.5 py-2.5 font-mono text-xs">
                <Terminal
                  size={13}
                  style={{ color: "var(--sbk-primary-ink)" }}
                  className="shrink-0"
                />
                <code className="whitespace-nowrap">{initCmd[pm]}</code>
              </div>
            </StoryPane>
          </div>

          {/* Interactive Mini 3-Pane Workshop Preview */}
          <StoryPane
            style={{ boxShadow: "var(--sbk-shadow-stage)" }}
            className="min-w-0 overflow-hidden lg:col-span-6"
          >
            {/* Mini Toolbar */}
            <div
              style={{
                backgroundColor: "var(--sbk-bg-toolbar)",
                borderColor: "var(--sbk-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
            >
              <span style={{ color: "var(--sbk-cyan-ink)" }} className="text-xs font-extrabold">
                Canvas · 100%
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <StoryButton
                  size="xs"
                  variant={gridOn ? "soft-cyan" : "outline"}
                  onClick={() => setGridOn((g) => !g)}
                >
                  <Grid size={12} />
                  <span>{isZh ? "点阵" : "Grid"}</span>
                </StoryButton>
                <StoryButton
                  size="xs"
                  variant={outlineOn ? "soft-cyan" : "outline"}
                  onClick={() => setOutlineOn((o) => !o)}
                >
                  <Scan size={12} />
                  <span>{isZh ? "轮廓" : "Outline"}</span>
                </StoryButton>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12">
              {/* Mini Explorer Tree */}
              <div
                style={{
                  backgroundColor: "var(--sbk-bg)",
                  borderColor: "var(--sbk-border)",
                }}
                className="space-y-1 border-b p-2.5 text-xs sm:col-span-5 sm:border-r sm:border-b-0"
              >
                <div
                  style={{ color: "var(--sbk-comp-ink)" }}
                  className="flex items-center gap-1.5 px-1.5 py-1 font-bold"
                >
                  <Box size={13} />
                  <span>Primitives</span>
                </div>
                {(
                  [
                    { id: "btn-coral", label: isZh ? "珊瑚粉主按钮" : "Coral Primary" },
                    { id: "btn-cyan", label: isZh ? "青蓝交互按钮" : "Cyan Secondary" },
                    { id: "a11y-badge", label: isZh ? "A11y 审查徽章" : "A11y Badges" },
                  ] as const
                ).map((s) => {
                  const active = miniStory === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setMiniStory(s.id)}
                      style={{
                        backgroundColor: active ? "var(--sbk-secondary)" : "transparent",
                        color: active ? "var(--sbk-ink-on-secondary)" : "var(--sbk-ink-secondary)",
                        borderRadius: "var(--sbk-radius-sm)",
                      }}
                      className="sbk-ctrl sbk-focus flex w-full cursor-pointer items-center gap-1.5 px-2 py-1.5 text-left font-semibold"
                    >
                      <Bookmark size={12} className="shrink-0" />
                      <span className="truncate">{s.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Mini Isolated Stage */}
              <div
                style={{ backgroundColor: "var(--sbk-bg-canvas)" }}
                className={`flex min-h-40 items-center justify-center p-5 sm:col-span-7 ${
                  gridOn ? "sbk-canvas-grid" : ""
                } ${outlineOn ? "sbk-outline-debug" : ""}`}
              >
                <div key={miniStory} className="sbk-canvas-pop flex flex-col items-center gap-2.5">
                  {miniStory === "btn-coral" && (
                    <StoryButton variant="primary" size="md">
                      {isZh ? "发布故事快照" : "Publish Snapshot"}
                    </StoryButton>
                  )}
                  {miniStory === "btn-cyan" && (
                    <StoryButton variant="secondary" size="md">
                      {isZh ? "检视组件文档" : "Inspect Autodocs"}
                    </StoryButton>
                  )}
                  {miniStory === "a11y-badge" && (
                    <div className="flex flex-wrap justify-center gap-1.5">
                      <StoryBadge tone="success">6 Passes</StoryBadge>
                      <StoryBadge tone="warning">0 Incomplete</StoryBadge>
                      <StoryBadge tone="danger">0 Violations</StoryBadge>
                    </div>
                  )}
                  <span
                    style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                    className="text-[11px]"
                  >
                    story: primitives--{miniStory}
                  </span>
                </div>
              </div>
            </div>
          </StoryPane>
        </div>

        {/* Addon Ecosystem Filter Grid */}
        <section className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold tracking-[-0.015em]">
                {isZh ? "核心工坊插件生态（Addons）" : "Essential Workshop Addons"}
              </h2>
              <p style={{ color: "var(--sbk-ink-muted)" }} className="text-xs">
                {isZh
                  ? "开箱即用的实时参数、事件流、无障碍审计与视口工具。"
                  : "Zero-config Controls, Actions, A11y audits, and Viewport overlays."}
              </p>
            </div>
            <StorySegmented
              ariaLabel="Addon category"
              value={addonFilter}
              onChange={setAddonFilter}
              options={[
                { value: "all", label: isZh ? "全部插件" : "All" },
                { value: "interactive", label: isZh ? "实时交互" : "Interactive" },
                { value: "testing", label: isZh ? "质量验收" : "Verification" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleAddons.map((addon) => (
              <StoryPane key={addon.id} className="flex flex-col justify-between gap-3 p-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--sbk-bg-subtle)",
                          color: "var(--sbk-primary-ink)",
                          borderRadius: "var(--sbk-radius-md)",
                        }}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                      >
                        {addon.icon}
                      </span>
                      <h3 className="truncate text-sm font-bold">
                        {isZh ? addon.title.zh : addon.title.en}
                      </h3>
                    </div>
                    <StoryBadge tone={addon.tone}>{addon.badge}</StoryBadge>
                  </div>
                  <p
                    style={{ color: "var(--sbk-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh ? addon.desc.zh : addon.desc.en}
                  </p>
                </div>
                <div
                  style={{ borderColor: "var(--sbk-border)" }}
                  className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5"
                >
                  <code
                    style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                    className="truncate text-[11px]"
                  >
                    {addon.meta}
                  </code>
                  <StoryBadge tone="neutral">Built-in</StoryBadge>
                </div>
              </StoryPane>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
