import {
  Bookmark,
  Box,
  ChevronDown,
  ChevronRight,
  FileText,
  Grid,
  Monitor,
  RotateCcw,
  Scan,
  Search,
  Smartphone,
  Tablet,
  Trash2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import * as React from "react";
import {
  StoryAddonTab,
  StoryBadge,
  StoryBenchMark,
  StoryButton,
  type StoryButtonSize,
  type StoryButtonVariant,
  StorySegmented,
  StorySwitch,
} from "../primitives";

interface ExplorerStory {
  id: string;
  component: string;
  title: { zh: string; en: string };
  kind: "story" | "docs";
  presetVariant: StoryButtonVariant;
  presetLabel: { zh: string; en: string };
  presetBadge: string;
}

const EXPLORER_STORIES: ExplorerStory[] = [
  {
    id: "button--coral-primary",
    component: "ActionButton",
    title: { zh: "Coral Primary 主按钮", en: "Coral Primary" },
    kind: "story",
    presetVariant: "primary",
    presetLabel: { zh: "发布组件版本", en: "Publish Release" },
    presetBadge: "v4.2",
  },
  {
    id: "button--cyan-secondary",
    component: "ActionButton",
    title: { zh: "Cyan Secondary 辅按钮", en: "Cyan Secondary" },
    kind: "story",
    presetVariant: "secondary",
    presetLabel: { zh: "运行交互测试", en: "Run Play Tests" },
    presetBadge: "Play",
  },
  {
    id: "button--soft-outline",
    component: "ActionButton",
    title: { zh: "Soft Coral 轻量按钮", en: "Soft Coral" },
    kind: "story",
    presetVariant: "soft-coral",
    presetLabel: { zh: "拷贝 CSF 片段", en: "Copy CSF Snippet" },
    presetBadge: "MIT",
  },
  {
    id: "button--docs",
    component: "ActionButton",
    title: { zh: "Docs 规范说明", en: "Docs Overview" },
    kind: "docs",
    presetVariant: "outline",
    presetLabel: { zh: "查看 ArgTypes", en: "Inspect ArgTypes" },
    presetBadge: "MDX",
  },
];

interface ActionLogEntry {
  id: string;
  time: string;
  event: string;
  payload: string;
}

export default function StorybookWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [treeQuery, setTreeQuery] = React.useState("");
  const [folderOpen, setFolderOpen] = React.useState(true);
  const [selectedStoryId, setSelectedStoryId] = React.useState<string>("button--coral-primary");

  // Canvas Toolbar State
  const [canvasMode, setCanvasMode] = React.useState<"canvas" | "docs">("canvas");
  const [zoom, setZoom] = React.useState<75 | 100 | 125>(100);
  const [viewport, setViewport] = React.useState<"desktop" | "tablet" | "mobile">("desktop");
  const [gridOverlay, setGridOverlay] = React.useState(true);
  const [outlineOverlay, setOutlineOverlay] = React.useState(false);

  // Live Controls State (drives staged component in real time!)
  const [argVariant, setArgVariant] = React.useState<StoryButtonVariant>("primary");
  const [argSize, setArgSize] = React.useState<StoryButtonSize>("md");
  const [argLabel, setArgLabel] = React.useState(isZh ? "发布组件版本" : "Publish Release");
  const [argDisabled, setArgDisabled] = React.useState(false);
  const [argShowBadge, setArgShowBadge] = React.useState(true);

  // Bottom Addon Tabs & Actions Stream
  const [addonTab, setAddonTab] = React.useState<"controls" | "actions" | "a11y">("controls");
  const [actionsLog, setActionsLog] = React.useState<ActionLogEntry[]>([
    {
      id: "act-init",
      time: "09:41:02",
      event: "story:mounted",
      payload: '{ storyId: "button--coral-primary", mode: "canvas" }',
    },
  ]);

  const selectStory = (story: ExplorerStory) => {
    setSelectedStoryId(story.id);
    setCanvasMode(story.kind === "docs" ? "docs" : "canvas");
    setArgVariant(story.presetVariant);
    setArgLabel(isZh ? story.presetLabel.zh : story.presetLabel.en);
    setArgDisabled(false);
    setActionsLog((prev) => [
      {
        id: `act-${Date.now()}`,
        time: new Date().toTimeString().slice(0, 8),
        event: "story:selected",
        payload: `{ id: "${story.id}", variant: "${story.presetVariant}" }`,
      },
      ...prev.slice(0, 9),
    ]);
  };

  const handleStageClick = () => {
    setActionsLog((prev) => [
      {
        id: `act-${Date.now()}`,
        time: new Date().toTimeString().slice(0, 8),
        event: "onClick",
        payload: `{ label: "${argLabel}", variant: "${argVariant}", size: "${argSize}" }`,
      },
      ...prev.slice(0, 9),
    ]);
  };

  const filteredStories = EXPLORER_STORIES.filter(
    (s) =>
      !treeQuery.trim() ||
      s.id.toLowerCase().includes(treeQuery.toLowerCase()) ||
      s.title.zh.toLowerCase().includes(treeQuery.toLowerCase()) ||
      s.title.en.toLowerCase().includes(treeQuery.toLowerCase())
  );

  const a11yChecks = [
    {
      id: "color-contrast",
      status: "pass" as const,
      rule: isZh ? "文本与背景可读性检查" : "Foreground / Background Contrast",
      detail:
        argVariant === "primary"
          ? isZh
            ? "主按钮文本与背景层级清晰"
            : "Primary button foreground passes threshold"
          : argVariant === "secondary"
            ? isZh
              ? "辅按钮文本与背景层级清晰"
              : "Secondary button foreground passes threshold"
            : isZh
              ? "所有变体状态均通过可读性校验"
              : "All button variants pass contrast audit",
    },
    {
      id: "button-name",
      status: argLabel.trim().length > 0 ? ("pass" as const) : ("violation" as const),
      rule: isZh ? "按钮可访问名称（button-name）" : "Accessible Button Name",
      detail:
        argLabel.trim().length > 0
          ? `aria-text="${argLabel.trim()}"`
          : isZh
            ? "文案为空：请在 Controls 中填写 label"
            : "Empty label: enter text in Controls",
    },
    {
      id: "disabled-state",
      status: argDisabled ? ("incomplete" as const) : ("pass" as const),
      rule: isZh ? "键盘焦点与禁用态语义" : "Keyboard Focus & Disabled State",
      detail: argDisabled
        ? isZh
          ? "当前已禁用（opacity 0.5），请人工复核提示文案"
          : "Disabled state active; verify helper explanation"
        : "focus-visible ring (--sbk-border-focus) active",
    },
  ];

  const passCount = a11yChecks.filter((c) => c.status === "pass").length;
  const violationCount = a11yChecks.filter((c) => c.status === "violation").length;

  const viewportWidthClass =
    viewport === "mobile"
      ? "max-w-[320px]"
      : viewport === "tablet"
        ? "max-w-[540px]"
        : "max-w-full";

  return (
    <div
      style={{
        backgroundColor: "var(--sbk-bg)",
        color: "var(--sbk-ink)",
        fontFamily: "var(--sbk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-3 sm:p-5"
    >
      {/* 3-Pane Workshop Frame */}
      <div
        style={{
          borderColor: "var(--sbk-border)",
          borderRadius: "var(--sbk-radius-xl)",
          boxShadow: "var(--sbk-shadow-pane)",
        }}
        className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden border lg:grid-cols-12"
      >
        {/* PANE 1: Left Component Explorer Sidebar */}
        <aside
          style={{
            backgroundColor: "var(--sbk-bg)",
            borderColor: "var(--sbk-border)",
          }}
          className="min-w-0 space-y-3 border-b p-3.5 lg:col-span-3 lg:border-r lg:border-b-0"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <StoryBenchMark className="h-6 w-6" />
              <span className="truncate text-sm font-extrabold tracking-[-0.02em]">StoryBench</span>
            </div>
            <StoryBadge tone="coral">v8.4</StoryBadge>
          </div>

          <div className="relative">
            <Search
              size={13}
              style={{ color: "var(--sbk-ink-muted)" }}
              className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
            />
            <input
              type="text"
              value={treeQuery}
              onChange={(e) => setTreeQuery(e.target.value)}
              placeholder={isZh ? "筛选组件或故事..." : "Find components..."}
              style={{
                backgroundColor: "var(--sbk-bg-surface)",
                borderColor: "var(--sbk-border-strong)",
                color: "var(--sbk-ink)",
                borderRadius: "var(--sbk-radius-pill)",
              }}
              className="sbk-ctrl sbk-focus h-8 w-full min-w-0 border pr-3 pl-8 text-xs"
            />
          </div>

          <div className="space-y-1">
            <div
              style={{ color: "var(--sbk-ink-muted)" }}
              className="px-1.5 text-[10.5px] font-bold tracking-[0.07em] uppercase"
            >
              {isZh ? "COMPONENTS · 组件树" : "COMPONENTS"}
            </div>

            <button
              type="button"
              onClick={() => setFolderOpen((o) => !o)}
              style={{ color: "var(--sbk-ink)", borderRadius: "var(--sbk-radius-sm)" }}
              className="sbk-ctrl sbk-focus flex w-full cursor-pointer items-center gap-1.5 px-1.5 py-1.5 text-left text-xs font-bold hover:bg-[var(--sbk-bg-hover)]"
            >
              {folderOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
              <Box size={13} style={{ color: "var(--sbk-comp-ink)" }} className="shrink-0" />
              <span className="truncate">ActionButton</span>
            </button>

            {folderOpen && (
              <div className="space-y-0.5 pl-4">
                {filteredStories.length === 0 ? (
                  <div className="space-y-2 py-3 text-center">
                    <div style={{ color: "var(--sbk-ink-muted)" }} className="text-xs">
                      {isZh ? "无匹配故事节点" : "No stories match"}
                    </div>
                    <StoryButton variant="outline" size="xs" onClick={() => setTreeQuery("")}>
                      <RotateCcw size={11} />
                      <span>{isZh ? "重置" : "Reset"}</span>
                    </StoryButton>
                  </div>
                ) : (
                  filteredStories.map((story) => {
                    const active = story.id === selectedStoryId;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        onClick={() => selectStory(story)}
                        style={{
                          backgroundColor: active ? "var(--sbk-secondary)" : "transparent",
                          color: active
                            ? "var(--sbk-ink-on-secondary)"
                            : "var(--sbk-ink-secondary)",
                          borderRadius: "var(--sbk-radius-sm)",
                        }}
                        className="sbk-ctrl sbk-focus flex w-full cursor-pointer items-center gap-1.5 px-2 py-1.5 text-left text-xs font-semibold hover:bg-[var(--sbk-bg-hover)]"
                      >
                        {story.kind === "docs" ? (
                          <FileText size={12} className="shrink-0" />
                        ) : (
                          <Bookmark
                            size={12}
                            style={{
                              color: active ? "var(--sbk-ink-on-secondary)" : "var(--sbk-cyan-ink)",
                            }}
                            className="shrink-0"
                          />
                        )}
                        <span className="truncate">{isZh ? story.title.zh : story.title.en}</span>
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </aside>

        {/* RIGHT COLUMN: PANE 2 (Canvas Toolbar + Isolated Stage) + PANE 3 (Bottom Addons) */}
        <div className="flex min-w-0 flex-col lg:col-span-9">
          {/* Canvas Toolbar */}
          <div
            style={{
              backgroundColor: "var(--sbk-bg-toolbar)",
              borderColor: "var(--sbk-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2"
          >
            <div className="flex flex-wrap items-center gap-2">
              <StorySegmented
                ariaLabel="Canvas or Docs"
                value={canvasMode}
                onChange={setCanvasMode}
                options={[
                  { value: "canvas", label: "Canvas" },
                  { value: "docs", label: "Docs" },
                ]}
              />

              <div className="flex items-center gap-1">
                <StoryButton
                  variant="ghost"
                  size="xs"
                  aria-label="Zoom out"
                  onClick={() => setZoom((z) => (z === 125 ? 100 : 75))}
                >
                  <ZoomOut size={13} />
                </StoryButton>
                <span
                  style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                  className="sbk-tabular text-[11.5px] font-semibold"
                >
                  {zoom}%
                </span>
                <StoryButton
                  variant="ghost"
                  size="xs"
                  aria-label="Zoom in"
                  onClick={() => setZoom((z) => (z === 75 ? 100 : 125))}
                >
                  <ZoomIn size={13} />
                </StoryButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <StoryButton
                size="xs"
                variant={viewport === "desktop" ? "soft-cyan" : "ghost"}
                onClick={() => setViewport("desktop")}
                aria-label="Desktop viewport"
              >
                <Monitor size={13} />
              </StoryButton>
              <StoryButton
                size="xs"
                variant={viewport === "tablet" ? "soft-cyan" : "ghost"}
                onClick={() => setViewport("tablet")}
                aria-label="Tablet viewport"
              >
                <Tablet size={13} />
              </StoryButton>
              <StoryButton
                size="xs"
                variant={viewport === "mobile" ? "soft-cyan" : "ghost"}
                onClick={() => setViewport("mobile")}
                aria-label="Mobile viewport"
              >
                <Smartphone size={13} />
              </StoryButton>
              <StoryButton
                size="xs"
                variant={gridOverlay ? "soft-cyan" : "outline"}
                onClick={() => setGridOverlay((g) => !g)}
              >
                <Grid size={12} />
                <span>{isZh ? "网格" : "Grid"}</span>
              </StoryButton>
              <StoryButton
                size="xs"
                variant={outlineOverlay ? "soft-cyan" : "outline"}
                onClick={() => setOutlineOverlay((o) => !o)}
              >
                <Scan size={12} />
                <span>{isZh ? "轮廓" : "Outline"}</span>
              </StoryButton>
            </div>
          </div>

          {/* Isolated Preview Stage */}
          <div
            style={{ backgroundColor: "var(--sbk-bg-subtle)" }}
            className="flex min-h-56 items-center justify-center p-4 sm:p-6"
          >
            <div
              style={{
                backgroundColor: "var(--sbk-bg-canvas)",
                borderColor: "var(--sbk-border)",
                borderRadius: "var(--sbk-radius-lg)",
                boxShadow: "var(--sbk-shadow-stage)",
              }}
              className={`w-full border p-6 transition-all ${viewportWidthClass} ${
                gridOverlay ? "sbk-canvas-grid" : ""
              } ${outlineOverlay ? "sbk-outline-debug" : ""}`}
            >
              {canvasMode === "canvas" ? (
                <div
                  style={{ transform: `scale(${zoom / 100})` }}
                  className="flex min-h-32 flex-col items-center justify-center gap-3 transition-transform"
                >
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <StoryButton
                      variant={argVariant}
                      size={argSize}
                      disabled={argDisabled}
                      onClick={handleStageClick}
                    >
                      <span>{argLabel || (isZh ? "未命名按钮" : "Untitled")}</span>
                    </StoryButton>
                    {argShowBadge && (
                      <StoryBadge tone={argVariant === "primary" ? "coral" : "cyan"}>
                        {argVariant}
                      </StoryBadge>
                    )}
                  </div>
                  <span
                    style={{ color: "var(--sbk-ink-muted)", fontFamily: "var(--sbk-font-mono)" }}
                    className="text-[11px]"
                  >
                    {isZh
                      ? "点击舞台按钮将在底部 Actions 记录实时事件"
                      : "Click staged button to log live events in Actions"}
                  </span>
                </div>
              ) : (
                <div className="space-y-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-extrabold">ActionButton</h2>
                    <StoryBadge tone="component">CSF 3.0</StoryBadge>
                  </div>
                  <p style={{ color: "var(--sbk-ink-secondary)" }} className="leading-relaxed">
                    {isZh
                      ? "工坊核心按钮组件，支持珊瑚主色、天蓝辅色、轻量柔底与线框四种交互变体。"
                      : "Core action trigger supporting Coral Primary, Cyan Secondary, Soft, and Outline variants."}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* PANE 3: Bottom Addon Inspector (Controls / Actions / A11y) */}
          <div
            style={{
              backgroundColor: "var(--sbk-bg-surface)",
              borderColor: "var(--sbk-border)",
            }}
            className="border-t"
          >
            <div
              style={{ borderColor: "var(--sbk-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-3"
            >
              <div
                role="tablist"
                aria-label="Bottom addons"
                className="flex flex-wrap items-center"
              >
                <StoryAddonTab
                  active={addonTab === "controls"}
                  label="Controls"
                  count={5}
                  onClick={() => setAddonTab("controls")}
                />
                <StoryAddonTab
                  active={addonTab === "actions"}
                  label="Actions"
                  count={actionsLog.length}
                  onClick={() => setAddonTab("actions")}
                />
                <StoryAddonTab
                  active={addonTab === "a11y"}
                  label="A11y"
                  count={violationCount > 0 ? violationCount : passCount}
                  countTone={violationCount > 0 ? "danger" : "success"}
                  onClick={() => setAddonTab("a11y")}
                />
              </div>

              {addonTab === "actions" && (
                <StoryButton variant="ghost" size="xs" onClick={() => setActionsLog([])}>
                  <Trash2 size={12} />
                  <span>{isZh ? "清空日志" : "Clear"}</span>
                </StoryButton>
              )}
            </div>

            <div key={addonTab} className="sbk-addon-in p-4">
              {addonTab === "controls" && (
                <div className="w-full overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--sbk-bg-subtle)",
                          borderColor: "var(--sbk-border)",
                          color: "var(--sbk-ink-muted)",
                        }}
                        className="border-b"
                      >
                        <th className="px-3 py-2 font-bold">{isZh ? "属性 Name" : "Name"}</th>
                        <th className="px-3 py-2 font-bold">{isZh ? "类型" : "Type"}</th>
                        <th className="px-3 py-2 font-bold">
                          {isZh ? "实时控制 Control" : "Control"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderColor: "var(--sbk-border)" }} className="border-b">
                        <td className="px-3 py-2 font-mono font-semibold">label</td>
                        <td
                          style={{ color: "var(--sbk-ink-muted)" }}
                          className="px-3 py-2 font-mono"
                        >
                          string
                        </td>
                        <td className="px-3 py-2">
                          <input
                            type="text"
                            value={argLabel}
                            onChange={(e) => setArgLabel(e.target.value)}
                            aria-label="Control label"
                            style={{
                              backgroundColor: "var(--sbk-bg-surface)",
                              borderColor: "var(--sbk-border-strong)",
                              color: "var(--sbk-ink)",
                              borderRadius: "var(--sbk-radius-sm)",
                            }}
                            className="sbk-ctrl sbk-focus h-7 w-full max-w-xs border px-2 text-xs"
                          />
                        </td>
                      </tr>
                      <tr style={{ borderColor: "var(--sbk-border)" }} className="border-b">
                        <td className="px-3 py-2 font-mono font-semibold">variant</td>
                        <td
                          style={{ color: "var(--sbk-ink-muted)" }}
                          className="px-3 py-2 font-mono"
                        >
                          enum
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex flex-wrap gap-1">
                            {(
                              [
                                "primary",
                                "secondary",
                                "soft-coral",
                                "soft-cyan",
                                "outline",
                              ] as const
                            ).map((v) => (
                              <StoryButton
                                key={v}
                                size="xs"
                                variant={argVariant === v ? "secondary" : "outline"}
                                onClick={() => setArgVariant(v)}
                              >
                                {v}
                              </StoryButton>
                            ))}
                          </div>
                        </td>
                      </tr>
                      <tr style={{ borderColor: "var(--sbk-border)" }} className="border-b">
                        <td className="px-3 py-2 font-mono font-semibold">size</td>
                        <td
                          style={{ color: "var(--sbk-ink-muted)" }}
                          className="px-3 py-2 font-mono"
                        >
                          sm | md | lg
                        </td>
                        <td className="px-3 py-2">
                          <StorySegmented
                            ariaLabel="Button size"
                            value={argSize}
                            onChange={setArgSize}
                            options={[
                              { value: "sm", label: "sm" },
                              { value: "md", label: "md" },
                              { value: "lg", label: "lg" },
                            ]}
                          />
                        </td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2 font-mono font-semibold">flags</td>
                        <td
                          style={{ color: "var(--sbk-ink-muted)" }}
                          className="px-3 py-2 font-mono"
                        >
                          boolean
                        </td>
                        <td className="px-3 py-2">
                          <div className="flex flex-wrap items-center gap-4">
                            <StorySwitch
                              checked={argDisabled}
                              onChange={setArgDisabled}
                              label="disabled"
                            />
                            <StorySwitch
                              checked={argShowBadge}
                              onChange={setArgShowBadge}
                              label="showBadge"
                            />
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {addonTab === "actions" && (
                <div className="space-y-1.5">
                  {actionsLog.length === 0 ? (
                    <div
                      style={{ color: "var(--sbk-ink-muted)" }}
                      className="py-5 text-center text-xs"
                    >
                      {isZh
                        ? "暂无事件日志，请点击上方画布中的组件触发 onClick。"
                        : "No actions yet. Click the staged component above to fire onClick."}
                    </div>
                  ) : (
                    actionsLog.map((entry) => (
                      <div
                        key={entry.id}
                        style={{
                          backgroundColor: "var(--sbk-bg-subtle)",
                          borderRadius: "var(--sbk-radius-sm)",
                          fontFamily: "var(--sbk-font-mono)",
                        }}
                        className="flex flex-wrap items-center gap-2 px-3 py-1.5 text-[11.5px]"
                      >
                        <span style={{ color: "var(--sbk-ink-muted)" }} className="sbk-tabular">
                          {entry.time}
                        </span>
                        <StoryBadge tone="coral">{entry.event}</StoryBadge>
                        <span
                          style={{ color: "var(--sbk-ink-secondary)" }}
                          className="min-w-0 truncate"
                        >
                          {entry.payload}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}

              {addonTab === "a11y" && (
                <div className="space-y-2">
                  {a11yChecks.map((chk) => (
                    <div
                      key={chk.id}
                      style={{
                        backgroundColor: "var(--sbk-bg-subtle)",
                        borderColor: "var(--sbk-border)",
                        borderRadius: "var(--sbk-radius-md)",
                      }}
                      className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold">{chk.rule}</div>
                        <div
                          style={{
                            color: "var(--sbk-ink-muted)",
                            fontFamily: "var(--sbk-font-mono)",
                          }}
                          className="text-[11px]"
                        >
                          {chk.detail}
                        </div>
                      </div>
                      <StoryBadge
                        tone={
                          chk.status === "pass"
                            ? "success"
                            : chk.status === "incomplete"
                              ? "warning"
                              : "danger"
                        }
                      >
                        {chk.status === "pass"
                          ? isZh
                            ? "通过 Pass"
                            : "Pass"
                          : chk.status === "incomplete"
                            ? isZh
                              ? "复核 Incomplete"
                              : "Incomplete"
                            : isZh
                              ? "违规 Violation"
                              : "Violation"}
                      </StoryBadge>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
