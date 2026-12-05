import { useRouter } from "@tanstack/react-router";
import type { ColorMode, SystemSceneId } from "@tonenote/core";
import {
  Check,
  Code2,
  Copy,
  Eye,
  Languages,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
} from "lucide-react";
import * as React from "react";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import {
  type HudSceneItem,
  PreviewFloatingHud,
  type PreviewViewportMode,
  ViewportDeviceFrame,
} from "@/components/preview-hud";
import { getLocalizedHomeRoute } from "@/lib/locale-url";
import { fetchPackText } from "@/lib/pack-client";
import { getCompactSceneLabel, isBrandOverlayOrInputFocused } from "@/lib/preview-utils";
import { useGallery } from "@/state/gallery-store";

export type ShowcaseSceneId = "landing" | "workspace" | "content-or-chat" | "auth-and-settings";

export interface ShowcaseComponentTag {
  id: string;
  label: string;
}

export interface ShowcaseSceneMeta {
  id: ShowcaseSceneId;
  index: string;
  file: string;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  summary: { zh: string; en: string };
  highlights: { zh: readonly string[]; en: readonly string[] };
  components: readonly ShowcaseComponentTag[];
}

export const TONE_FONT_IMPORT_URLS: readonly string[] = [
  "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&family=JetBrains+Mono:wght@400;500;600&display=swap",
];

export const SHOWCASE_SCENES: readonly ShowcaseSceneMeta[] = [
  {
    id: "landing",
    index: "01",
    file: "examples/landing.tsx",
    title: { zh: "产品官网", en: "Product Landing" },
    subtitle: { zh: "编辑级排版与交互画廊", en: "Editorial Typography & Interactive Lab" },
    summary: {
      zh: "高对比黑白内容平面搭配 Liquid Glass 顶栏、交互控件实验室、部署状态表与按需 CLI 安装条。",
      en: "High-contrast monochrome planes paired with a Liquid Glass navbar, interactive lab, deploy table, and on-demand CLI.",
    },
    highlights: {
      zh: ["Liquid Glass 吸顶导航", "交互控件实验室", "单组件 CLI 按需安装"],
      en: ["Liquid Glass header", "Live control lab", "On-demand CLI"],
    },
    components: [
      { id: "button", label: "Button" },
      { id: "card", label: "Card" },
      { id: "badge", label: "Badge" },
      { id: "tabs", label: "Tabs" },
      { id: "slider", label: "Slider" },
      { id: "switch", label: "Switch" },
      { id: "dialog", label: "Dialog" },
      { id: "kbd", label: "Kbd" },
    ],
  },
  {
    id: "workspace",
    index: "02",
    file: "examples/workspace.tsx",
    title: { zh: "效率工作台", en: "Admin Workspace" },
    subtitle: { zh: "响应式侧栏与数据表格", en: "Responsive Sidebar & Data Table" },
    summary: {
      zh: "多工作区切换侧栏、KPI 指标卡、可筛选排序的任务数据表、⌘K 全局命令面板与任务创建抽屉。",
      en: "Workspace switcher sidebar, KPI cards, filterable & sortable task table, ⌘K command palette, and task drawer.",
    },
    highlights: {
      zh: ["可折叠工作区侧栏", "高密度数据表格", "⌘K 命令面板与表单抽屉"],
      en: ["Collapsible sidebar", "High-density table", "⌘K palette & drawer"],
    },
    components: [
      { id: "button", label: "Button" },
      { id: "card", label: "Card" },
      { id: "input", label: "Input" },
      { id: "select", label: "Select" },
      { id: "dropdown-menu", label: "DropdownMenu" },
      { id: "tabs", label: "Tabs" },
      { id: "avatar", label: "Avatar" },
      { id: "dialog", label: "Dialog" },
    ],
  },
  {
    id: "content-or-chat",
    index: "03",
    file: "examples/content-or-chat.tsx",
    title: { zh: "AI 智能对话", en: "AI Workbench" },
    subtitle: { zh: "推理面板、引用与 Diff 审批", en: "Reasoning, Citations & Diff Review" },
    summary: {
      zh: "面向 Agent 与深度阅读的双模式工作台，涵盖推理过程折叠、Multi-Agent 执行树、来源引用与代码块。",
      en: "Dual-mode AI & editorial workbench with reasoning trace, Multi-Agent execution tree, citations, and code blocks.",
    },
    highlights: {
      zh: ["推理链路与执行树", "代码 Diff 与来源引用", "技术文档长文排版"],
      en: ["Reasoning & agent tree", "Diff & citations", "Technical prose"],
    },
    components: [
      { id: "button", label: "Button" },
      { id: "card", label: "Card" },
      { id: "tabs", label: "Tabs" },
      { id: "textarea", label: "Textarea" },
      { id: "badge", label: "Badge" },
      { id: "popover", label: "Popover" },
      { id: "separator", label: "Separator" },
      { id: "progress", label: "Progress" },
    ],
  },
  {
    id: "auth-and-settings",
    index: "04",
    file: "examples/auth-and-settings.tsx",
    title: { zh: "认证与设置", en: "Auth & Settings" },
    subtitle: { zh: "登录表单与人体工学设置", en: "Sign-In Flow & Ergonomic Settings" },
    summary: {
      zh: "完整双栏认证页与多分组设置中心，内置相对字号标尺、布局密度切换、安全策略与移动端操作表单。",
      en: "Split-layout sign-in flow and structured settings hub with relative font sizing, density controls, and mobile sheets.",
    },
    highlights: {
      zh: ["登录与双因素验证", "字号与密度实时调控", "移动端触控操作行"],
      en: ["Sign-in & 2FA", "Live typography scale", "Touch action rows"],
    },
    components: [
      { id: "button", label: "Button" },
      { id: "card", label: "Card" },
      { id: "input", label: "Input" },
      { id: "checkbox", label: "Checkbox" },
      { id: "switch", label: "Switch" },
      { id: "select", label: "Select" },
      { id: "alert", label: "Alert" },
      { id: "separator", label: "Separator" },
    ],
  },
];

export function isShowcaseSceneId(value?: string): value is ShowcaseSceneId {
  return (
    value === "landing" ||
    value === "workspace" ||
    value === "content-or-chat" ||
    value === "auth-and-settings"
  );
}

export function getShowcaseSceneMeta(sceneId: ShowcaseSceneId): ShowcaseSceneMeta {
  return SHOWCASE_SCENES.find((item) => item.id === sceneId) ?? SHOWCASE_SCENES[0];
}

const HUD_SCENES: readonly HudSceneItem[] = SHOWCASE_SCENES.map((scene) => ({
  id: scene.id,
  title: scene.title,
  summary: scene.summary,
}));

export interface ShowcaseStageProps {
  scene: ShowcaseSceneId;
  onSelectScene: (scene: ShowcaseSceneId) => void;
  fullscreen?: boolean;
  onFullscreenChange?: (next: boolean) => void;
  initialMode?: ColorMode;
  showSourceByDefault?: boolean;
}

export function ShowcaseStage({
  scene,
  onSelectScene,
  fullscreen = false,
  onFullscreenChange,
  initialMode = "light",
  showSourceByDefault = false,
}: ShowcaseStageProps) {
  const router = useRouter();
  const { locale, setLocale, cjkEnabled, setCjkEnabled, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";

  const [mode, setMode] = React.useState<ColorMode>(initialMode);
  const [viewport, setViewport] = React.useState<PreviewViewportMode>("desktop");
  const [activeTab, setActiveTab] = React.useState<"preview" | "source">(
    showSourceByDefault ? "source" : "preview"
  );
  const [hudCollapsed, setHudCollapsed] = React.useState<boolean>(false);

  const [sourceCache, setSourceCache] = React.useState<Record<string, string>>({});
  const [sourceLoading, setSourceLoading] = React.useState<boolean>(false);
  const [sourceError, setSourceError] = React.useState<string | null>(null);
  const [copiedSource, setCopiedSource] = React.useState<boolean>(false);

  const activeMeta = getShowcaseSceneMeta(scene);
  const sourceText = sourceCache[scene] ?? "";

  // Fetch scene source lazily when user opens Source tab
  React.useEffect(() => {
    if (activeTab !== "source") return;
    if (sourceCache[scene]) {
      setSourceError(null);
      return;
    }

    let active = true;
    setSourceLoading(true);
    setSourceError(null);

    fetchPackText(`/packs/tone/${activeMeta.file}`)
      .then((text) => {
        if (!active) return;
        setSourceCache((prev) => ({ ...prev, [scene]: text }));
        setSourceLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setSourceError(err instanceof Error ? err.message : "Failed to load source file");
        setSourceLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeMeta.file, activeTab, scene, sourceCache]);

  // Keyboard shortcuts while in fullscreen immersive stage
  React.useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (isBrandOverlayOrInputFocused()) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onFullscreenChange?.(false);
        return;
      }
      if (event.key === "m" || event.key === "M") {
        event.preventDefault();
        setMode((prev) => (prev === "dark" ? "light" : "dark"));
        return;
      }
      const idx = Number(event.key) - 1;
      if (idx >= 0 && idx < SHOWCASE_SCENES.length) {
        event.preventDefault();
        onSelectScene(SHOWCASE_SCENES[idx].id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen, onFullscreenChange, onSelectScene]);

  const handleCopySource = React.useCallback(() => {
    if (!sourceText || typeof navigator === "undefined" || !navigator.clipboard) return;
    void navigator.clipboard.writeText(sourceText).then(() => {
      setCopiedSource(true);
      window.setTimeout(() => setCopiedSource(false), 1800);
    });
  }, [sourceText]);

  const handleNavigateComponent = React.useCallback(
    (componentId: string) => {
      void router.navigate({ href: `/${locale}/components/${componentId}` });
    },
    [locale, router]
  );

  const iframeSrc = `/${locale}/brands/tone/preview/${scene}?embed=1&mode=${mode}&cjk=${
    cjkEnabled ? "1" : "0"
  }&lang=${locale}`;
  const iframeKey = `tone-${scene}-${mode}-${cjkEnabled ? "cjk" : "raw"}-${locale}-${viewport}`;
  const iframeTitle = `Tone UI · ${activeMeta.title[locale]} (${viewport})`;

  const handleHudSelectScene = React.useCallback(
    (nextScene: SystemSceneId) => {
      if (isShowcaseSceneId(nextScene)) {
        onSelectScene(nextScene);
      }
    },
    [onSelectScene]
  );

  // Fullscreen immersive overlay reusing BrandPreviewFrame + ViewportDeviceFrame + PreviewFloatingHud
  if (fullscreen) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={
          isZh ? `全屏预览：${activeMeta.title.zh}` : `Fullscreen: ${activeMeta.title.en}`
        }
        data-tone-mode={mode === "dark" ? "dark" : "light"}
        className="fixed inset-0 z-50 overflow-y-auto bg-[var(--tone-bg)] text-[var(--tone-ink)]"
      >
        {viewport === "desktop" ? (
          <BrandPreviewFrame
            slug="tone"
            fontImportUrls={TONE_FONT_IMPORT_URLS}
            sceneId={scene}
            mode={mode}
            locale={locale}
            cjkEnabled={cjkEnabled}
            className="min-h-dvh"
          />
        ) : (
          <ViewportDeviceFrame
            viewport={viewport}
            mode={mode}
            title={`Tone UI · ${activeMeta.title[locale]}`}
            iframeSrc={iframeSrc}
            iframeTitle={iframeTitle}
            iframeKey={iframeKey}
          />
        )}

        <PreviewFloatingHud
          systemName="Tone UI"
          locale={locale}
          mode={mode}
          viewport={viewport}
          scenes={HUD_SCENES}
          activeScene={scene}
          getSceneLabel={(sceneId, fullTitle) => getCompactSceneLabel(sceneId, fullTitle, locale)}
          galleryRoute={getLocalizedHomeRoute(locale)}
          backLabel={isZh ? "返回 Tone UI 首页" : "Back to Tone UI"}
          modeHint={isZh ? "切换明暗模式 (M)" : "Toggle Light/Dark (M)"}
          collapsed={hudCollapsed}
          onSetCollapsed={setHudCollapsed}
          onSelectScene={handleHudSelectScene}
          onToggleMode={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
          onSelectViewport={setViewport}
          onToggleLocale={() => setLocale(locale === "zh" ? "en" : "zh")}
          onOpenDelivery={() => openDeliveryFor("tone", scene)}
          onInspectSpec={() => {
            onFullscreenChange?.(false);
            setActiveTab("source");
          }}
        />
      </div>
    );
  }

  return (
    <section
      aria-label={isZh ? "样板房交互舞台" : "Interactive showcase stage"}
      className="space-y-4"
    >
      {/* Stage Controls Toolbar */}
      <div className="flex flex-col gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-xs)] lg:flex-row lg:items-center lg:justify-between">
        {/* Scene Tabs */}
        <div
          role="tablist"
          aria-label={isZh ? "样板房场景切换" : "Showcase scene switcher"}
          className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto"
        >
          {SHOWCASE_SCENES.map((item) => {
            const active = item.id === scene;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectScene(item.id)}
                className={[
                  "tone-focus tone-pressable inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className={
                    active ? "text-[10px] opacity-75" : "text-[10px] text-[var(--tone-ink-faint)]"
                  }
                >
                  {item.index}
                </span>
                <span>{item.title[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* Viewport / Theme / CJK / Source / Fullscreen Controls */}
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Preview / Source segmented switch */}
          <div
            role="group"
            aria-label={isZh ? "视图切换" : "View mode"}
            className="inline-flex items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5"
          >
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              aria-pressed={activeTab === "preview"}
              className={[
                "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                activeTab === "preview"
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{isZh ? "预览" : "Preview"}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("source")}
              aria-pressed={activeTab === "source"}
              className={[
                "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                activeTab === "source"
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>{isZh ? "源码与组件" : "Source"}</span>
            </button>
          </div>

          {/* Viewport Switcher */}
          {activeTab === "preview" ? (
            <div
              role="group"
              aria-label={isZh ? "视口尺寸" : "Viewport size"}
              className="hidden items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5 sm:inline-flex"
            >
              {(
                [
                  { id: "desktop", icon: Monitor, label: isZh ? "桌面端" : "Desktop" },
                  { id: "tablet", icon: Tablet, label: isZh ? "平板 768px" : "Tablet 768px" },
                  { id: "mobile", icon: Smartphone, label: isZh ? "移动端 390px" : "Mobile 390px" },
                ] as const
              ).map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewport(id)}
                  aria-label={label}
                  aria-pressed={viewport === id}
                  title={label}
                  className={[
                    "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                    viewport === id
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          ) : null}

          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
            aria-label={isZh ? "切换舞台明暗模式" : "Toggle stage color mode"}
            title={
              mode === "dark" ? (isZh ? "切换亮色" : "Light mode") : isZh ? "切换暗色" : "Dark mode"
            }
            className="tone-surface tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">
              {mode === "dark" ? (isZh ? "暗色" : "Dark") : isZh ? "亮色" : "Light"}
            </span>
          </button>

          {/* CJK Mixed Typography Toggle */}
          <button
            type="button"
            onClick={() => setCjkEnabled((prev) => !prev)}
            aria-pressed={cjkEnabled}
            aria-label={isZh ? "切换 CJK 混排优化" : "Toggle CJK typography rules"}
            title={isZh ? "切换 CJK 混排优化" : "Toggle CJK typography rules"}
            className={[
              "tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
              cjkEnabled
                ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <Languages className="h-3.5 w-3.5" />
            <span>CJK</span>
          </button>

          {/* AI Delivery Trigger */}
          <button
            type="button"
            onClick={() => openDeliveryFor("tone", scene)}
            className="tone-surface tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{isZh ? "给 AI 使用" : "Use with AI"}</span>
          </button>

          {/* Fullscreen Toggle */}
          {onFullscreenChange ? (
            <button
              type="button"
              onClick={() => onFullscreenChange(!fullscreen)}
              aria-label={isZh ? "全屏沉浸体验" : "Enter fullscreen stage"}
              title={isZh ? "全屏沉浸体验" : "Enter fullscreen stage"}
              className="tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[11px] font-medium text-[var(--tone-ink-on-primary)] transition-colors hover:bg-[var(--tone-primary-hover)]"
            >
              {fullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">{isZh ? "全屏" : "Fullscreen"}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Used Tone Components Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "本样板房用到的 Tone 组件：" : "Tone components in this showcase:"}
          </span>
          {activeMeta.components.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onClick={() => handleNavigateComponent(comp.id)}
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-focus inline-flex h-6 cursor-pointer items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 text-[11px] text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]"
            >
              {comp.label}
            </button>
          ))}
        </div>
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="text-[11px] text-[var(--tone-ink-faint)]"
        >
          registry/systems/brands/tone/{activeMeta.file}
        </span>
      </div>

      {/* Stage Canvas or Source Panel */}
      {activeTab === "preview" ? (
        <div
          data-tone-mode={mode === "dark" ? "dark" : "light"}
          className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-md)]"
        >
          {viewport === "desktop" ? (
            <div className="max-h-[78vh] overflow-y-auto">
              <BrandPreviewFrame
                slug="tone"
                fontImportUrls={TONE_FONT_IMPORT_URLS}
                sceneId={scene}
                mode={mode}
                locale={locale}
                cjkEnabled={cjkEnabled}
                contained
              />
            </div>
          ) : (
            <ViewportDeviceFrame
              viewport={viewport}
              mode={mode}
              title={`Tone UI · ${activeMeta.title[locale]}`}
              iframeSrc={iframeSrc}
              iframeTitle={iframeTitle}
              iframeKey={iframeKey}
            />
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-[var(--tone-ink-muted)]" />
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-xs font-medium text-[var(--tone-ink)]"
              >
                {activeMeta.file}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopySource}
              disabled={!sourceText}
              className="tone-surface tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copiedSource ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>
                {copiedSource
                  ? isZh
                    ? "已复制源码"
                    : "Copied"
                  : isZh
                    ? "复制源码"
                    : "Copy source"}
              </span>
            </button>
          </div>

          <div className="max-h-[72vh] overflow-auto bg-[var(--tone-bg)] p-4">
            {sourceLoading ? (
              <p
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="py-12 text-center text-xs text-[var(--tone-ink-muted)]"
              >
                {isZh ? "正在加载样板房源码…" : "Loading showcase source..."}
              </p>
            ) : sourceError ? (
              <p className="py-12 text-center text-xs text-[var(--tone-danger-ink)]">
                {sourceError}
              </p>
            ) : (
              <pre
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-[12px] leading-[1.65] text-[var(--tone-ink-secondary)]"
              >
                <code>{sourceText}</code>
              </pre>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
