import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Eye,
  Grid,
  Layers,
  Play,
  Scan,
  SlidersHorizontal,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  StoryBadge,
  StoryBenchMark,
  StoryButton,
  StoryPane,
  StorySegmented,
  type StoryButtonVariant,
} from "../primitives";

type MiniStoryId = "primary" | "secondary" | "outline";

const MINI_STORIES: Record<
  MiniStoryId,
  {
    label: { zh: string; en: string };
    variant: StoryButtonVariant;
    actionText: { zh: string; en: string };
  }
> = {
  primary: {
    label: { zh: "Primary 珊瑚主钮", en: "Primary" },
    variant: "primary",
    actionText: { zh: "部署版本", en: "Deploy Build" },
  },
  secondary: {
    label: { zh: "Secondary 天蓝辅钮", en: "Secondary" },
    variant: "secondary",
    actionText: { zh: "运行测试", en: "Run Tests" },
  },
  outline: {
    label: { zh: "Outline 线框钮", en: "Outline" },
    variant: "outline",
    actionText: { zh: "导出快照", en: "Export Snapshot" },
  },
};

const FRAMEWORKS = ["React", "Vue 3", "Angular", "Svelte", "Next.js", "Vite", "Web Components"];

export default function StorybookLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [storyId, setStoryId] = React.useState<MiniStoryId>("primary");
  const [showGrid, setShowGrid] = React.useState(true);
  const [showOutline, setShowOutline] = React.useState(false);
  const [btnSize, setBtnSize] = React.useState<"sm" | "md" | "lg">("md");
  const [clickCount, setClickCount] = React.useState(2);
  const [copiedCli, setCopiedCli] = React.useState(false);
  const [selectedFw, setSelectedFw] = React.useState("React");

  const activeStory = MINI_STORIES[storyId];
  const initCmd = "npx storybench@latest init";

  return (
    <div
      style={{
        backgroundColor: "var(--sbk-bg)",
        color: "var(--sbk-ink)",
        fontFamily: "var(--sbk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Official Storybook-Style Top Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--sbk-bg-toolbar)",
          borderColor: "var(--sbk-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex items-center gap-2">
              <StoryBenchMark className="h-7 w-7" />
              <span className="text-base font-extrabold tracking-[-0.025em]">StoryBench</span>
              <StoryBadge tone="coral">v8.6</StoryBadge>
            </div>
            <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
              {(isZh
                ? ["文档", "插件市场", "精选案例", "测试套件", "更新日志"]
                : ["Docs", "Addons", "Showcase", "Testing", "Blog"]
              ).map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  style={{ color: idx === 0 ? "var(--sbk-ink)" : "var(--sbk-ink-muted)" }}
                  className="sbk-ctrl sbk-focus cursor-pointer rounded-[4px] px-1 py-0.5 text-xs font-bold hover:text-[var(--sbk-cyan-ink)]"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <StoryButton variant="ghost" size="sm" className="hidden sm:inline-flex">
              <span>{isZh ? "在线沙箱" : "Live Demo"}</span>
            </StoryButton>
            <StoryButton variant="primary" size="sm">
              <span>{isZh ? "快速接入" : "Get Started"}</span>
              <ArrowRight size={13} />
            </StoryButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-9 px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        {/* Hero Headline + Framework Pills + CLI Copy */}
        <section className="mx-auto max-w-3xl space-y-5 text-center">
          <div className="flex justify-center">
            <span
              style={{
                backgroundColor: "var(--sbk-primary-soft)",
                borderColor: "var(--sbk-primary-border)",
                color: "var(--sbk-primary-ink)",
                borderRadius: "var(--sbk-radius-pill)",
              }}
              className="inline-flex items-center gap-2 border px-3 py-1 text-xs font-bold"
            >
              <span
                style={{ backgroundColor: "var(--sbk-brand-pink)" }}
                className="h-2 w-2 rounded-full"
              />
              <span>
                {isZh ? "开源前端 UI 组件隔离工坊" : "Frontend workshop for UI components & pages"}
              </span>
            </span>
          </div>

          <h1 className="text-3xl leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-5xl">
            {isZh ? (
              <>
                在隔离工坊里，把每个
                <span style={{ color: "var(--sbk-primary-ink)" }}>UI 组件打磨到位</span>
              </>
            ) : (
              <>
                Build UIs without the{" "}
                <span style={{ color: "var(--sbk-primary-ink)" }}>grunt work.</span>
              </>
            )}
          </h1>

          <p
            style={{ color: "var(--sbk-ink-secondary)" }}
            className="mx-auto max-w-2xl text-sm leading-relaxed sm:text-base"
          >
            {isZh
              ? "无需启动整套后端与业务路由，即可在独立画布中开发、调试、测试并自动生成组件文档。原生支持 React、Vue、Svelte 与 Next.js。"
              : "Develop, test, and document UI components in complete isolation — without spinning up your entire backend stack or clicking through complex app flows."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <StoryButton variant="primary" size="lg">
              <Play size={14} />
              <span>{isZh ? "阅读入门文档" : "Get Started"}</span>
            </StoryButton>
            <button
              type="button"
              onClick={() => {
                setCopiedCli(true);
                window.setTimeout(() => setCopiedCli(false), 1400);
              }}
              style={{
                backgroundColor: "var(--sbk-bg-surface)",
                borderColor: "var(--sbk-border-strong)",
                borderRadius: "var(--sbk-radius-md)",
                fontFamily: "var(--sbk-font-mono)",
              }}
              className="sbk-ctrl sbk-focus inline-flex h-10 cursor-pointer items-center gap-2.5 border px-3.5 text-xs font-semibold"
            >
              <Terminal size={13} style={{ color: "var(--sbk-cyan-ink)" }} />
              <span>{initCmd}</span>
              {copiedCli ? (
                <Check size={13} style={{ color: "var(--sbk-success-ink)" }} />
              ) : (
                <Copy size={13} style={{ color: "var(--sbk-ink-muted)" }} />
              )}
            </button>
          </div>

          {/* Multi-Framework Support Strip */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
            {FRAMEWORKS.map((fw) => {
              const sel = selectedFw === fw;
              return (
                <button
                  key={fw}
                  type="button"
                  onClick={() => setSelectedFw(fw)}
                  style={{
                    backgroundColor: sel ? "var(--sbk-cyan-soft)" : "var(--sbk-bg-surface)",
                    borderColor: sel ? "var(--sbk-cyan-border)" : "var(--sbk-border)",
                    color: sel ? "var(--sbk-cyan-ink)" : "var(--sbk-ink-secondary)",
                    borderRadius: "var(--sbk-radius-pill)",
                  }}
                  className="sbk-ctrl sbk-focus cursor-pointer border px-3 py-1 text-xs font-bold"
                >
                  {fw}
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Embedded 3-Pane Storybook Workshop Preview */}
        <section
          style={{
            backgroundColor: "var(--sbk-bg-surface)",
            borderColor: "var(--sbk-border)",
            borderRadius: "var(--sbk-radius-xl)",
            boxShadow: "var(--sbk-shadow-stage)",
          }}
          className="overflow-hidden border"
        >
          {/* Top Accent Ribbon */}
          <div
            style={{
              background:
                "linear-gradient(90deg, var(--sbk-brand-pink) 0%, var(--sbk-brand-blue) 100%)",
            }}
            className="h-[3px] w-full"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sidebar Explorer Tree */}
            <aside
              style={{
                backgroundColor: "var(--sbk-bg)",
                borderColor: "var(--sbk-border)",
              }}
              className="space-y-3 border-b p-4 lg:col-span-3 lg:border-r lg:border-b-0"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                  className="text-[10.5px] font-bold tracking-wider uppercase"
                >
                  {selectedFw} Stories
                </span>
                <StoryBadge tone="component">CSF 3.0</StoryBadge>
              </div>

              <div className="space-y-1">
                <div
                  style={{ color: "var(--sbk-comp-ink)" }}
                  className="flex items-center gap-1.5 px-2 py-1 text-xs font-extrabold"
                >
                  <Layers size={13} />
                  <span>ActionButton</span>
                </div>
                {(Object.keys(MINI_STORIES) as MiniStoryId[]).map((id) => {
                  const sel = storyId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setStoryId(id)}
                      style={{
                        backgroundColor: sel ? "var(--sbk-secondary)" : "transparent",
                        color: sel ? "var(--sbk-ink-on-secondary)" : "var(--sbk-ink-secondary)",
                        borderRadius: "var(--sbk-radius-sm)",
                      }}
                      className="sbk-ctrl sbk-focus flex w-full cursor-pointer items-center gap-2 py-1.5 pr-2.5 pl-6 text-left text-xs font-bold"
                    >
                      <span
                        style={{
                          backgroundColor: sel ? "#ffffff" : "var(--sbk-brand-blue)",
                        }}
                        className="h-1.5 w-1.5 rounded-full"
                      />
                      <span>{MINI_STORIES[id].label[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Canvas Toolbar + Interactive Stage + Mini Bottom Controls */}
            <div className="flex min-w-0 flex-col lg:col-span-9">
              {/* Canvas Toolbar */}
              <div
                style={{
                  backgroundColor: "var(--sbk-bg-toolbar)",
                  borderColor: "var(--sbk-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <StoryBadge tone="cyan">Canvas</StoryBadge>
                  <span
                    style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                    className="text-[11px]"
                  >
                    button--{storyId}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <StoryButton
                    size="xs"
                    variant={showGrid ? "soft-cyan" : "outline"}
                    onClick={() => setShowGrid((g) => !g)}
                  >
                    <Grid size={12} />
                    <span>{isZh ? "点阵网格" : "Grid"}</span>
                  </StoryButton>
                  <StoryButton
                    size="xs"
                    variant={showOutline ? "soft-cyan" : "outline"}
                    onClick={() => setShowOutline((o) => !o)}
                  >
                    <Scan size={12} />
                    <span>{isZh ? "边界轮廓" : "Outline"}</span>
                  </StoryButton>
                </div>
              </div>

              {/* Isolated Stage */}
              <div
                style={{ backgroundColor: "var(--sbk-bg-canvas)" }}
                className={`flex min-h-[190px] flex-col items-center justify-center gap-3 p-6 ${
                  showGrid ? "sbk-canvas-grid" : ""
                } ${showOutline ? "sbk-outline-debug" : ""}`}
              >
                <StoryButton
                  variant={activeStory.variant}
                  size={btnSize}
                  onClick={() => setClickCount((c) => c + 1)}
                >
                  <Zap size={14} />
                  <span>{activeStory.actionText[locale]}</span>
                </StoryButton>
                <span
                  style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                  className="text-[11px]"
                >
                  {isZh
                    ? `点击组件触发 Actions 事件（已捕获 ${clickCount} 次 onClick）`
                    : `Click component to fire Actions log (${clickCount} onClick events captured)`}
                </span>
              </div>

              {/* Mini Bottom Addon Bar */}
              <div
                style={{
                  backgroundColor: "var(--sbk-bg-subtle)",
                  borderColor: "var(--sbk-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3"
              >
                <div className="flex items-center gap-3 text-xs font-bold">
                  <span style={{ color: "var(--sbk-cyan-ink)" }}>Controls</span>
                  <span style={{ color: "var(--sbk-ink-muted)" }}>Actions ({clickCount})</span>
                  <span style={{ color: "var(--sbk-success-ink)" }}>Interactions ✓</span>
                </div>

                <StorySegmented
                  ariaLabel="Button size"
                  value={btnSize}
                  onChange={setBtnSize}
                  options={[
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4 Essential Addon Pillars */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: SlidersHorizontal,
              tone: "cyan" as const,
              badge: "Controls",
              title: isZh ? "实时参数面板" : "Interactive Controls",
              desc: isZh
                ? "根据 TypeScript 类型自动生成属性编辑器，实时调试边界状态。"
                : "Auto-generate live prop editors from TypeScript types to test edge states.",
            },
            {
              icon: Play,
              tone: "coral" as const,
              badge: "Play",
              title: isZh ? "交互剧本测试" : "Interaction Tests",
              desc: isZh
                ? "在浏览器中直接回放点击、输入与表单校验断言，毫秒级定位回归。"
                : "Replay user clicks, typing, and assertions directly in the browser.",
            },
            {
              icon: Eye,
              tone: "success" as const,
              badge: "Visual",
              title: isZh ? "像素级视觉快照" : "Visual Snapshots",
              desc: isZh
                ? "每次 PR 自动抓取亮暗主题与多端视口差异，避免样式意外回退。"
                : "Capture pixel diffs across themes and viewports on every pull request.",
            },
            {
              icon: BookOpen,
              tone: "component" as const,
              badge: "Autodocs",
              title: isZh ? "零维护组件文档" : "Zero-Config Autodocs",
              desc: isZh
                ? "将 Story 文件自动转化为含源码折叠与属性表的团队活文档。"
                : "Turn your stories into searchable living documentation with ArgTypes tables.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <StoryPane key={card.badge} className="space-y-2.5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--sbk-bg-subtle)",
                      color: "var(--sbk-ink)",
                      borderRadius: "var(--sbk-radius-md)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center"
                  >
                    <Icon size={15} />
                  </span>
                  <StoryBadge tone={card.tone}>{card.badge}</StoryBadge>
                </div>
                <h2 className="text-sm font-extrabold">{card.title}</h2>
                <p
                  style={{ color: "var(--sbk-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {card.desc}
                </p>
              </StoryPane>
            );
          })}
        </section>
      </main>
    </div>
  );
}
