import { ToneBadge, ToneSheet } from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUp,
  BarChart3,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  Grid2x2,
  Minus,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";
import { CodePreviewCard } from "@/components/docs/code-preview-card";
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  findComponentEntry,
  matchesComponentQuery,
  type ComponentCategoryId,
  type ComponentDocEntry,
} from "@/components/docs/component-catalog";
import { InstallCommand } from "@/components/docs/install-command";
import { getLocalizedComponentDetailRoute, getLocalizedComponentsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * 5-Layer Architecture (L0–L4) & Business Scenario Kits
 * ========================================================================== */

type LayerId = "L1" | "L2" | "L3" | "L4";

interface LayerSpec {
  id: LayerId;
  code: string;
  labelZh: string;
  labelEn: string;
  descZh: string;
  descEn: string;
  categories: readonly ComponentCategoryId[];
}

const ARCHITECTURE_LAYERS: readonly LayerSpec[] = [
  {
    id: "L1",
    code: "L1",
    labelZh: "原子原语",
    labelEn: "Core Primitives",
    descZh: "无障碍基础控件、表单、浮层、导航与反馈状态",
    descEn: "Accessible actions, forms, overlays, navigation & feedback",
    categories: ["core", "form", "overlay", "navigation", "feedback"],
  },
  {
    id: "L2",
    code: "L2",
    labelZh: "空间壳层与流体",
    labelEn: "Spatial & Fluid",
    descZh: "全液态玻璃光学引擎、流体托盘、灵动胶囊与跨端壳层",
    descEn: "Liquid Glass optical engine, fluid trays, dynamic pills & adaptive shells",
    categories: ["fluid", "mobile"],
  },
  {
    id: "L3",
    code: "L3",
    labelZh: "垂直业务套件",
    labelEn: "Vertical Suites",
    descZh: "SaaS 业务模式、AI Agent 协作、数据图表与内容门户套件",
    descEn: "SaaS workspace patterns, AI Agent workflows, data charts & editorial layouts",
    categories: ["patterns", "ai", "data", "editorial"],
  },
  {
    id: "L4",
    code: "L4",
    labelZh: "业务区块 Blocks",
    labelEn: "Production Blocks",
    descZh: "可直接落地的认证、设置、AI、分析与门户完整区块",
    descEn: "Drop-in auth, settings, AI workspace, analytics & portal blocks",
    categories: ["blocks"],
  },
] as const;

const CATEGORY_TO_LAYER = new Map<ComponentCategoryId, LayerSpec>(
  ARCHITECTURE_LAYERS.flatMap((layer) => layer.categories.map((cat) => [cat, layer] as const))
);

type ScenarioId = "saas" | "ai" | "analytics" | "mobile" | "portal";

interface ScenarioKitSpec {
  id: ScenarioId;
  icon: React.ComponentType<{ className?: string }>;
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  matches: (entry: ComponentDocEntry) => boolean;
}

const SCENARIO_KITS: readonly ScenarioKitSpec[] = [
  {
    id: "saas",
    icon: Briefcase,
    titleZh: "SaaS 工作台",
    titleEn: "SaaS Workspace",
    descZh: "表单、筛选、表格与设置框架",
    descEn: "Forms, filters, tables & settings",
    matches: (e) =>
      e.category === "patterns" ||
      e.category === "form" ||
      e.category === "overlay" ||
      [
        "button",
        "button-group",
        "split-button",
        "inline-edit",
        "badge",
        "card",
        "tabs",
        "sidebar-nav",
        "split-pane",
        "app-shell",
        "page-header",
        "settings-section",
        "data-table",
        "descriptions",
        "empty-state",
        "toaster",
        "settings-workspace-block",
        "auth-glass-block",
        "issue-workspace-block",
        "billing-team-block",
        "onboarding-wizard-block",
      ].includes(e.slug),
  },
  {
    id: "ai",
    icon: Sparkles,
    titleZh: "AI Agent 工作台",
    titleEn: "AI Agent Studio",
    descZh: "流式对话、轨迹审批与浮空托盘",
    descEn: "Streaming chat, traces & fluid trays",
    matches: (e) =>
      e.category === "ai" ||
      [
        "command-dialog",
        "fluid-tray",
        "dynamic-pill",
        "selection-toolbar",
        "mention-input",
        "slash-menu",
        "code-block",
        "copy-button",
        "stateful-button",
        "ai-workspace-block",
        "agent-studio-block",
      ].includes(e.slug),
  },
  {
    id: "analytics",
    icon: BarChart3,
    titleZh: "数据与 BI 看板",
    titleEn: "Analytics & BI",
    descZh: "虚拟网格、KPI 卡与 8 阶图表",
    descEn: "Virtual grid, KPI cards & charts",
    matches: (e) =>
      e.category === "data" ||
      [
        "filter-bar",
        "date-picker",
        "date-range-picker",
        "time-picker",
        "date-time-picker",
        "segmented-control",
        "tabs",
        "progress",
        "progress-ring",
        "meter",
        "analytics-dashboard-block",
      ].includes(e.slug),
  },
  {
    id: "mobile",
    icon: Smartphone,
    titleZh: "跨端与移动应用",
    titleEn: "Mobile & Adaptive",
    descZh: "液态玻璃浮岛、手势与底部抽屉",
    descEn: "Floating docks, gestures & sheets",
    matches: (e) =>
      e.category === "mobile" ||
      e.category === "fluid" ||
      [
        "sheet",
        "drawer",
        "dialog",
        "lightbox",
        "carousel",
        "select",
        "dropdown-menu",
        "context-menu",
        "app-shell",
        "auth-glass-block",
        "onboarding-wizard-block",
      ].includes(e.slug),
  },
  {
    id: "portal",
    icon: BookOpen,
    titleZh: "内容门户与文档",
    titleEn: "Docs & Portal",
    descZh: "首屏编排、长文排印与知识库",
    descEn: "Heroes, CJK prose & knowledge docs",
    matches: (e) =>
      e.category === "editorial" ||
      [
        "prose",
        "code-block",
        "callout",
        "toc",
        "accordion",
        "breadcrumb",
        "navigation-menu",
        "scroll-header",
        "progressive-blur",
        "image-compare",
        "editorial-portal-block",
        "knowledge-docs-block",
      ].includes(e.slug),
  },
];

/* ==========================================================================
 * Documentation-Grade Metadata Derivation (Material, Mobile Fallback, Guidance)
 * ========================================================================== */

type SurfaceMaterial = "clear" | "radial" | "lens" | "structural";

interface CompareTarget {
  slug: string;
  labelZh: string;
  labelEn: string;
  noteZh: string;
  noteEn: string;
}

interface ComponentGuidance {
  summaryZh?: string;
  summaryEn?: string;
  material: SurfaceMaterial;
  mobileNoteZh?: string;
  mobileNoteEn?: string;
  compare: readonly CompareTarget[];
}

const CLEAR_GLASS_SLUGS = new Set([
  "button",
  "button-group",
  "split-button",
  "copy-button",
  "stateful-button",
  "liquid-action-button",
  "badge",
  "input",
  "input-group",
  "textarea",
  "glass",
  "glass-pill",
  "dialog",
  "confirm-dialog",
  "sheet",
  "drawer",
  "lightbox",
  "popover",
  "hover-card",
  "tooltip",
  "dropdown-menu",
  "context-menu",
  "select",
  "combobox",
  "command-dialog",
  "shortcut-sheet",
  "navigation-menu",
  "menubar",
  "toaster",
  "dynamic-pill",
  "selection-toolbar",
  "slash-menu",
  "notification-center",
]);

const RADIAL_GLASS_SLUGS = new Set([
  "card",
  "kpi-card",
  "preset-tile",
  "scroll-header",
  "fluid-tray",
  "mobile-header",
  "bottom-tab-bar",
  "floating-dock",
  "action-sheet",
  "desktop-titlebar",
  "prompt-composer",
  "progressive-blur",
  "auth-glass-block",
  "onboarding-wizard-block",
]);

const LENS_CONTROL_SLUGS = new Set([
  "switch",
  "slider",
  "arc-slider",
  "segmented-control",
  "tabs",
  "slide-to-confirm",
  "checkbox",
  "checkbox-group",
  "radio-group",
  "toggle",
  "toggle-group",
  "toolbar",
  "rating",
]);

const COMPONENT_SLUG_ALIASES: Record<string, string> = {
  toast: "toaster",
};

const GRID_BACKDROP_SLUGS = new Set([
  "button",
  "button-group",
  "split-button",
  "copy-button",
  "stateful-button",
  "liquid-action-button",
  "badge",
  "input",
  "input-group",
  "textarea",
  "dialog",
  "confirm-dialog",
  "popover",
  "dropdown-menu",
  "context-menu",
  "select",
  "combobox",
  "command-dialog",
  "hover-card",
  "menubar",
  "navigation-menu",
  "sheet",
  "drawer",
  "glass",
  "dynamic-pill",
  "selection-toolbar",
  "tooltip",
  "slash-menu",
  "toaster",
]);

const PILLS_LIVE_BACKDROP_SLUGS = new Set(["card"]);

const PILLS_BACKDROP_SLUGS = new Set(["kpi-card", "preset-tile", "floating-dock", "fluid-tray"]);

const POPUP_STAGE_SLUGS = new Set([
  "select",
  "dropdown-menu",
  "popover",
  "combobox",
  "context-menu",
  "tree-select",
  "cascader",
  "date-picker",
  "time-picker",
  "date-time-picker",
]);

function resolvePreviewBackdrop(slug: string): "none" | "grid" | "pills" | "pills-live" {
  if (PILLS_LIVE_BACKDROP_SLUGS.has(slug)) return "pills-live";
  if (PILLS_BACKDROP_SLUGS.has(slug)) return "pills";
  if (GRID_BACKDROP_SLUGS.has(slug)) return "grid";
  return "none";
}

interface UsageGuidance {
  recommendedZh: readonly string[];
  recommendedEn: readonly string[];
  avoidZh: readonly string[];
  avoidEn: readonly string[];
}

const SLUG_USAGE_GUIDANCE: Record<string, UsageGuidance> = {
  button: {
    recommendedZh: [
      "页面核心动作与触发器，透明玻璃可自然折弯背后网格或媒体。",
      "主操作使用着色玻璃（Primary / Destructive），辅动作使用透明玻璃。",
    ],
    recommendedEn: [
      "Primary and secondary actions where clear glass bends background geometry.",
      "Use tinted glass for primary/destructive CTAs and clear glass over visual backdrops.",
    ],
    avoidZh: [
      "不要把页面跳转链接伪装成玻璃按钮：路由切换请用文本链接。",
      "不要在纯空白区域堆砌十几个高饱和着色按钮。",
    ],
    avoidEn: [
      "Navigating between pages: use plain links instead.",
      "Repeating many tinted buttons on one row; keep one focal action per cluster.",
    ],
  },
  card: {
    recommendedZh: [
      "默认素面卡片用于信息分组、表单与设置面板。",
      'variant="glass" 用于叠加在色彩、图片或动态背景上的紧凑焦点卡片。',
    ],
    recommendedEn: [
      "Default plain architectural cards for settings, forms, and content grouping.",
      'variant="glass" for compact focal cards floating over colour, photos, or motion.',
    ],
    avoidZh: [
      "不要把整屏布局容器或大段文档包进玻璃卡片。",
      "避免多层玻璃卡片彼此嵌套，保持清晰层次。",
    ],
    avoidEn: [
      "Full-screen layout wrappers or long-form reading surfaces.",
      "Nesting glass cards inside glass cards.",
    ],
  },
  slider: {
    recommendedZh: [
      "连续区间数值调节（如亮度、音量、缩放、色温），按住展开 0 模糊放大透镜。",
      "实时反馈类参数调整，无需精确键入小数。",
    ],
    recommendedEn: [
      "Picking a value on a continuous range: brightness, volume, zoom, or frost.",
      "Live-preview adjustments where physical feel matters.",
    ],
    avoidZh: [
      "需要精确键入数字或带单位校验时，改用 Number Field 或 Input。",
      "仅有少数离散枚举值时，改用 Segmented Control。",
    ],
    avoidEn: [
      "Exact numbers the user must type: use a Number Field or Input.",
      "Small sets of discrete choices: use a Segmented Control.",
    ],
  },
  switch: {
    recommendedZh: [
      "即时生效的布尔开关（如通知、暗黑模式、自动同步），支持点击与拖拽切换。",
      "设置列表中的独立开关项。",
    ],
    recommendedEn: [
      "A setting that takes effect immediately: notifications, Wi-Fi, dark mode.",
      "Independent on/off toggles in settings lists.",
    ],
    avoidZh: [
      "需要跟随表单一起点击「保存」提交的多选项，请用 Checkbox。",
      "互斥的多状态切换请用 Segmented Control。",
    ],
    avoidEn: [
      "A choice saved later with a form submit: use Checkbox.",
      "Switching between 3+ mutually exclusive views: use Segmented Control.",
    ],
  },
  checkbox: {
    recommendedZh: [
      "列表多选、权限勾选或随表单提交保存的确认项。",
      "独立勾选状态与 indeterminate 半选父级。",
    ],
    recommendedEn: [
      "Choosing any number of items in a list or options saved with a form.",
      "Parent/child selections requiring an indeterminate state.",
    ],
    avoidZh: [
      "切换后立即生效的系统设置，请用 Switch。",
      "单项互斥选择请用 Radio Group 或 Select。",
    ],
    avoidEn: [
      "A setting that takes effect at once: use Switch.",
      "Single mutually exclusive choices: use Radio Group or Select.",
    ],
  },
  dialog: {
    recommendedZh: [
      "需要打断当前流并完成明确确认或重命名的聚焦任务。",
      "内部按钮使用 ToneDialogAction，避免双层嵌套玻璃。",
    ],
    recommendedEn: [
      "Focused tasks requiring confirmation, renaming, or explicit user input.",
      "Pair with ToneDialogAction pills inside the footer for crisp single-layer optics.",
    ],
    avoidZh: [
      "轻量提示或操作反馈，改用 Toast 或 Popover。",
      "承载长表单或持久详情检查器，改用 Sheet 或独立路由。",
    ],
    avoidEn: [
      "Lightweight status feedback: use Toast or Popover.",
      "Long multi-section forms or persistent inspectors: use Sheet or a route.",
    ],
  },
  "segmented-control": {
    recommendedZh: [
      "2–5 个平级视图或时间维度（日/周/月/年）的原地切换，带滑行晶体透镜。",
      "紧凑工具栏中的互斥模式开关。",
    ],
    recommendedEn: [
      "Switching a view or range in place: Day / Week / Month / Year.",
      "Compact mutually exclusive mode switches.",
    ],
    avoidZh: ["页面级路由导航请用导航栏链接。", "超过 5 个选项的长列表请改用 Select。"],
    avoidEn: ["Navigating between pages: use links.", "Long lists of options: use a Select."],
  },
  input: {
    recommendedZh: [
      '单行文本、邮箱、搜索词或命令输入；surface="glass" 适合悬浮在网格或媒体上。',
      "支持一键清空水滴与表单校验上下文。",
    ],
    recommendedEn: [
      'Single-line text, email, or search input; use surface="glass" over visual stages.',
      "Inline clear button and automatic field validation styling.",
    ],
    avoidZh: ["多行段落输入请用 Textarea。", "固定枚举项选择请用 Select 或 Combobox。"],
    avoidEn: [
      "Multi-line paragraphs: use Textarea.",
      "Selecting from a fixed list: use Select or Combobox.",
    ],
  },
};

function resolveUsageGuidance(entry: ComponentDocEntry, material: SurfaceMaterial): UsageGuidance {
  if (SLUG_USAGE_GUIDANCE[entry.slug]) return SLUG_USAGE_GUIDANCE[entry.slug]!;
  if (material === "clear" || material === "radial" || material === "lens") {
    return {
      recommendedZh: [
        "作为交互控件、浮层或焦点卡片叠加在有清晰线条、色彩或文字的背景上。",
        "依托内置 WebGL2 物理光学与无障碍键盘/实色降级开箱即用。",
      ],
      recommendedEn: [
        "Interactive controls, overlays, or focal cards over crisp lines, colour, or content.",
        "Built-in WebGL2 physical optics with keyboard access and solid reduced-transparency fallback.",
      ],
      avoidZh: [
        "不要把整页大面积静态骨架面板包裹在玻璃层内。",
        "纯空白背景上透明玻璃存在感较弱，可改用着色或素面变体。",
      ],
      avoidEn: [
        "Wrapping large static page layouts in frosted glass.",
        "Clear glass over empty flat panels where tinted or plain panels read clearer.",
      ],
    };
  }
  return {
    recommendedZh: [
      "承载页面结构、高密度数据展示或长文内容，保持克制的建筑级素面。",
      "与 WebGL2 玻璃控件搭配使用，突出主次信息层次。",
    ],
    recommendedEn: [
      "Structuring dense data, navigation rails, or reading surfaces on plain neutral panels.",
      "Pairing quietly behind WebGL2 glass controls and overlays so focal actions stand out.",
    ],
    avoidZh: [
      "不要给结构面板额外叠加多层模糊或炫彩描边。",
      "高频浮动交互操作请交给 Glass Button、Popover 或 Dialog。",
    ],
    avoidEn: [
      "Adding decorative blur or glowing borders onto structural layout panels.",
      "Transient floating interactions better served by Dialog, Popover, or Toast.",
    ],
  };
}

const SLUG_SUMMARIES: Record<string, { zh: string; en: string }> = {
  button: {
    zh: "由 WebGL2 实时渲染的物理玻璃按钮：透明变体以 0 模糊折射背后线条，着色变体提供镜面高光、按压光斑与弹性拖拽。",
    en: "Physical WebGL2 glass button: clear glass bends background geometry at 0 blur; tinted glass carries specular rim, press glow & pull.",
  },
  "button-group": {
    zh: "将相关玻璃动作组合为连续控件条，自动对齐圆角与微线分隔。",
    en: "Joins related glass actions into a unified strip with shared radii and hairline dividers.",
  },
  card: {
    zh: '支持素面结构卡与 WebGL2 径向磨砂玻璃卡（variant="glass"）：28px 圆角边缘自然拉弯背后色块，文字始终清晰可读。',
    en: 'Clean architectural panel by default, or WebGL2 frosted radial glass (variant="glass") pulling color smoothly around a 28px rim.',
  },
  badge: {
    zh: "精炼语义状态胶囊，支持圆点指示与 5 组经 WCAG AA 校准的语义配色。",
    en: "Crisp status capsule supporting status dots and 5 WCAG AA calibrated semantic tones.",
  },
  input: {
    zh: "Sculptural 胶囊与圆角单行输入框，支持透明折射聚焦高光与表单校验状态。",
    en: "Sculptural pill or rounded input with crisp focus ring and form validation context.",
  },
  select: {
    zh: "桌面端弹出 WebGL2 径向磨砂下拉菜单，移动端自动适配单手可达的底部抽屉。",
    en: "WebGL2 frosted glass menu on desktop adapting to a bottom sheet on mobile.",
  },
  combobox: {
    zh: "支持实时检索、键盘上下导航与异步/多选场景的玻璃搜索选择器。",
    en: "Searchable picker for large option lists with keyboard navigation and filtering.",
  },
  switch: {
    zh: "静止时为纯净白胶囊，按压与滑动间膨胀为 0 模糊 WebGL2 放大晶体透镜并实时折射轨道。",
    en: "Crisp white pill at rest that expands into a 0-frost WebGL2 magnifying crystal lens as it crosses the track.",
  },
  slider: {
    zh: "柔和中性轨道与天蓝进度条上的连续滑块：按住手柄即膨胀为 0 模糊物理水滴透镜，放大折弯背后轨道。",
    en: "Range slider whose white resting pill swells into a crystal-clear 0-frost WebGL2 magnifying lens while held.",
  },
  "segmented-control": {
    zh: "选项切换时以 WebGL2 透明晶体透镜在柔和轨道上滑行，带速度形变与弹簧落位。",
    en: "Segmented control whose selection travels as a live WebGL2 crystal lens with spring settling.",
  },
  glass: {
    zh: "Tone UI 核心物理光学原语：基于单例 WebGL2 引擎（静止 0-rAF），提供 clear / tinted / card / dialog / pill 预设与完整无障碍降级。",
    en: "Core WebGL2 Liquid Glass primitive (Idle 0-rAF) with calibrated clear / tinted / card / dialog / pill presets.",
  },
  "scroll-header": {
    zh: "随页面滚动渐进增强层次感的顶栏容器，保持内容主次清晰。",
    en: "Scroll-aware top header that smoothly elevates as page content scrolls beneath.",
  },
  "slide-to-confirm": {
    zh: "带物理水滴折射滑块的滑动确认轨道，支持标准、大号与首页雕塑级 hero 尺寸。",
    en: "Physical WebGL2 slide-to-confirm track with magnifying crystal droplet and hero sizing.",
  },
  "liquid-action-button": {
    zh: "带环境反光、按压弹性拉拽与异步加载闭环的焦距级 WebGL2 液态玻璃按钮。",
    en: "Focal WebGL2 Liquid Glass action button with edge mirror reflection, pull physics & async states.",
  },
  dialog: {
    zh: "38px 雕塑感圆角的 WebGL2 径向磨砂弹窗，边缘折射背后淡暗文字，内置焦点陷阱与 ESC 关闭。",
    en: "Sculptural 38px-radius WebGL2 frosted dialog bending dimmed backdrop text along its rim.",
  },
  sheet: {
    zh: "从四侧滑出的非阻塞抽屉面板，兼任移动端底部操作容器与桌面详情侧栏。",
    en: "Edge-anchored slide-over panel for desktop inspectors and mobile bottom drawers.",
  },
  drawer: {
    zh: "贴合底部手势与安全区的拖拽抽屉，适合移动端筛选器与快捷操作。",
    en: "Gesture-friendly bottom drawer with safe-area padding for mobile filters and actions.",
  },
  "dropdown-menu": {
    zh: "触发器锚定的上下文命令菜单，支持分组、快捷键标注与移动端 ActionSheet 降级。",
    en: "Anchored command menu with groups, shortcuts, and mobile ActionSheet adaptation.",
  },
  "command-dialog": {
    zh: "全局 ⌘K 快速指令与检索浮窗，以液态玻璃承载键盘优先的工作流。",
    en: "Global ⌘K command palette on elevated Liquid Glass for keyboard-first navigation.",
  },
  tabs: {
    zh: "带共享弹簧透镜滑块的视图切换标签，用于在同级内容面板间无跳动切换。",
    en: "View switcher with shared spring crystal lens indicator for peer content panels.",
  },
  "app-shell": {
    zh: "桌面侧栏 + 滚动玻璃顶栏，在移动端自动折叠为 52px 顶栏、抽屉菜单与底栏。",
    en: "Desktop sidebar & sticky glass header that adapts to mobile header, drawer & tab bar.",
  },
  "data-table": {
    zh: "高密度结构化表格，支持排序、分面筛选、分页与等宽数字右对齐。",
    en: "Structured data table with sorting, facet filtering, pagination & tabular numerals.",
  },
  "virtual-data-grid": {
    zh: "基于 TanStack Virtual 的万行级虚拟滚动网格，保持 60fps 流畅滚动与固定列。",
    en: "TanStack-powered 2,000+ row virtualized grid with pinned columns and smooth scrolling.",
  },
  prose: {
    zh: "面向中英双语长文优化的排印容器，校准中文行高、40ic 行宽与代码块基线。",
    en: "Bilingual long-form typography container calibrated for CJK leading and measure.",
  },
  "prompt-composer": {
    zh: "面向 AI 对话与 Agent 任务的浮空玻璃输入台，集成模型切换、附件与流式中止。",
    en: "Floating Liquid Glass AI composer with model selector, attachments & stream stop.",
  },
  "stream-markdown": {
    zh: "零闪烁流式 Markdown 渲染器，支持代码高亮、表格横滚与内联引用。",
    en: "Flicker-free streaming Markdown renderer with syntax highlighting and inline citations.",
  },
  "progressive-blur": {
    zh: "多层梯度掩膜渐进边缘模糊，消除滚动内容被硬切边缘截断的视觉割裂感。",
    en: "Multi-layer masked progressive edge blur to soften scrolled content transitions.",
  },
  "fluid-tray": {
    zh: "单表面动态高度变形托盘，让多步骤流在同一块玻璃容器内连续过渡。",
    en: "Single-surface morphing tray for seamless multi-step flows without modal stacking.",
  },
  "dynamic-pill": {
    zh: "紧凑灵动胶囊状态指示器，在后台任务进行与完成间平滑展开收起。",
    en: "Dynamic status capsule that smoothly expands and collapses across async states.",
  },
  "floating-dock": {
    zh: "贴合底部安全区的液态玻璃悬浮导航岛，支持内置检索与双态图标反馈。",
    en: "Safe-area-aware floating Liquid Glass dock with optional inline search & duotone icons.",
  },
  "split-button": {
    zh: "高频主动作与关联二级操作合一的分段按钮，支持分隔微线与键盘下拉菜单。",
    en: "Primary CTA paired with an attached dropdown menu for secondary action variants.",
  },
  "inline-edit": {
    zh: "双击或点击即可原地编辑的轻量文本控件，支持 Enter 保存、Esc 撤销与中文 IME 防护。",
    en: "Click-to-edit inline text with Enter save, Esc revert, and CJK IME guard.",
  },
  "time-picker": {
    zh: "24 小时制滚轮/分栏时间选择器，支持秒级精度、步长与快捷预设时间点。",
    en: "24h column time picker with optional seconds, minute steps & quick presets.",
  },
  "date-time-picker": {
    zh: "日历日期与精确时间一体化选择器，适合定时发布、审计查询与排班预约。",
    en: "Combined calendar date and time picker for scheduling, releases & audit queries.",
  },
  "progress-ring": {
    zh: "紧凑 SVG 环形进度指示器，支持等宽百分比中心读数、语义配色与不确定旋转态。",
    en: "Compact SVG circular progress ring with tabular readout and indeterminate mode.",
  },
  "tree-select": {
    zh: "支持搜索过滤与多级折叠节点的层级树选择器，适合部门、目录与权限范围选择。",
    en: "Searchable hierarchical tree picker for departments, folders & scoped permissions.",
  },
  cascader: {
    zh: "多级横向展开的联级菜单选择器，适合省市区、分类路径与多维类目定位。",
    en: "Multi-column cascading picker for geographic regions and multi-level taxonomies.",
  },
  lightbox: {
    zh: "全屏高对比媒体灯箱，支持缩放、旋转、缩略图条、键盘方向切换与安全区手势。",
    en: "Fullscreen media lightbox with zoom, rotate, filmstrip thumbnails & keyboard navigation.",
  },
  "image-compare": {
    zh: "可拖拽与键盘微调的左右图像对比滑块，适合亮暗主题、设计稿与前后画质对照。",
    en: "Draggable & keyboard-accessible before/after image comparison slider.",
  },
  "mention-input": {
    zh: "支持 `@` / `#` 实时触发浮层菜单与高亮提及芯片的智能输入框，完整兼容中文 IME。",
    en: "Rich mention input with live @/# suggestion popup and IME composition safety.",
  },
  "color-picker": {
    zh: "支持 HEX / RGB / OKLCH 切换、2D 饱和度明度面板与色板预设的精密取色器。",
    en: "Precision color picker with 2D saturation-lightness pad, swatches & HEX/RGB/OKLCH.",
  },
  callout: {
    zh: "面向文档与知识库的 5 态语义标注框（Note / Tip / Warning / Caution / Info），支持折叠。",
    en: "5-variant knowledge-base callout (note, tip, warning, caution, info) with optional collapse.",
  },
  toc: {
    zh: "支持 IntersectionObserver 滚动高亮与平滑跳转的粘性文档目录导航。",
    en: "Sticky table of contents with scroll-spy active indicator and smooth heading jumps.",
  },
  rating: {
    zh: "支持半星精度、键盘方向调节与只读展示态的评分控件。",
    en: "Accessible star/heart rating control supporting half-steps and keyboard input.",
  },
  carousel: {
    zh: "基于 CSS Scroll Snap 的平滑轮播画廊，支持键盘切换、分页点与自动播放控制。",
    en: "Scroll-snap carousel gallery with keyboard controls, dot pagination & reduced-motion support.",
  },
  "model-switcher": {
    zh: "面向 AI 工作台的模型切换弹层，内置分组检索、上下文窗口标签与温度/思考深度调参。",
    en: "AI model picker with grouped search, context badges & temperature/reasoning knobs.",
  },
  "artifact-canvas": {
    zh: "AI 分屏产物协作画布，集成多版本切换、Live Preview / Code / Diff / Outline 与视口切换。",
    en: "Split-pane AI artifact canvas with version history, Preview/Code/Diff/Outline & viewport toggle.",
  },
  "chat-thread": {
    zh: "生产级 AI 对话流容器，内置智能吸底滚动、玻璃回到底部胶囊与多版本回复分支切换。",
    en: "Production chat stream with smart stick-to-bottom, glass jump-to-latest pill & reply branches.",
  },
  "tool-call-card": {
    zh: "针对 Terminal 日志、SQL 查询表、网页检索与浏览器截图定制的重型工具调用输出卡。",
    en: "Structured tool execution card tailored for terminal logs, SQL tables, search & screenshots.",
  },
  "context-tray": {
    zh: "可视化上下文 Token 预算与来源管理面板，支持按类启停、一键 Compact 与 Prune。",
    en: "Context token budget manager with category breakdown, item toggles, Compact & Prune.",
  },
  "agent-graph": {
    zh: "多智能体并行 DAG 执行拓扑图，支持拓扑分层连线、缩放与点击节点展开入参/出参检查。",
    en: "Multi-agent parallel DAG execution graph with zoom controls and node inspector.",
  },
  "shortcut-recorder": {
    zh: "按键捕获与快捷键绑定录制器，自动格式化 macOS / Windows 修饰键并检测冲突。",
    en: "Live keystroke shortcut recorder with platform modifier formatting and conflict detection.",
  },
  "property-inspector": {
    zh: "高密度分组属性检查侧栏，适合设计工具、工单详情与对象配置面板。",
    en: "High-density grouped property inspector for editors, issue details & config panels.",
  },
  "master-detail": {
    zh: "桌面双栏联动列表与详情视图，移动端自动切换为单页压栈与返回条。",
    en: "Responsive master-detail split view that transitions into stacked navigation on mobile.",
  },
  "notification-center": {
    zh: "带未读计数、分类筛选、单条已读与一键清空的液态玻璃通知中心。",
    en: "Liquid Glass notification center with unread counts, filters & bulk mark-read.",
  },
  "activity-feed": {
    zh: "结构化操作审计与团队动态时间流，支持筛选、人物头像与等宽时间戳。",
    en: "Structured team activity and audit stream with actor avatars and tabular timestamps.",
  },
  "kanban-board": {
    zh: "键盘可达的多列任务看板，支持列 WIP 计数、卡片流转与紧凑密度切换。",
    en: "Keyboard-accessible multi-column Kanban board with WIP counts and card moves.",
  },
  "permission-matrix": {
    zh: "角色 × 资源多维 RBAC 权限矩阵，支持行/列级联勾选与待保存变更提示。",
    en: "Role-by-resource RBAC permission matrix with row/column toggles and dirty state.",
  },
  "api-key-list": {
    zh: "开发者 API 密钥全生命周期列表，支持掩码脱敏、一键复制、轮换与安全吊销。",
    en: "Developer API key manager with masked secrets, one-click copy, rotation & revocation.",
  },
  "pricing-table": {
    zh: "支持月付/年付切换、推荐档位高亮与权益对比的 SaaS 定价方案表。",
    en: "SaaS pricing tier matrix with monthly/yearly billing switch and feature comparison.",
  },
  "combo-chart": {
    zh: "双 Y 轴柱状与折线组合图，支持独立刻度格式化、警戒参考线与多图联动。",
    en: "Dual-axis bar and line combo chart with independent formatters and cross-chart sync.",
  },
  "matrix-heatmap": {
    zh: "二维 X×Y 矩阵热力图，支持单元格直标数值、悬停行列高亮与点击下钻。",
    en: "2D X×Y matrix heatmap with optional value labels, row/col highlight & click drill-down.",
  },
  "funnel-chart": {
    zh: "多阶段转化漏斗图，同时呈现绝对值、步间留存率、整体转化率与对比基准组。",
    en: "Multi-stage conversion funnel showing volume, step retention, overall rate & comparison.",
  },
  "radial-gauge": {
    zh: "半圆/全圆 SVG 仪表盘，支持多段阈值着色、等宽中心读数与减少动效降级。",
    en: "Semi or full circular SVG gauge with threshold coloring and tabular center readout.",
  },
  "chart-card": {
    zh: "标准化 BI 分析图卡容器，内置指标摘要、加载/空态、CSV 导出与图表↔数据表一键切换。",
    en: "Standard analytics card with headline KPI, CSV export & instant chart-to-table toggle.",
  },
  "chart-sync-provider": {
    zh: "多图联动 Context 容器，为相同 syncId 的折线/柱状/组合图同步悬停十字准星。",
    en: "Context provider synchronizing hover crosshairs across charts sharing a syncId.",
  },
  "slash-menu": {
    zh: "编辑器 `/` 斜杠指令浮层，支持分组检索、键盘上下选择与桌面端右侧命令预览。",
    en: "Editor slash command menu with grouped filtering, keyboard nav & side preview.",
  },
  "annotation-thread": {
    zh: "文档划词批注与修订建议线索面板，支持行内回复、采纳建议与已解决归档。",
    en: "Inline document annotation thread with replies, one-click suggestion apply & resolve.",
  },
  "document-header": {
    zh: "知识库文档元信息头，支持标题原地编辑、状态徽标、协作者与阅读时长。",
    en: "Knowledge-base document header with inline title edit, status, authors & read time.",
  },
  "bookmark-card": {
    zh: "克制优雅的外链与文档引用书签卡，自动提取域名并提供标准/紧凑两种密度。",
    en: "Restrained rich link bookmark card with auto domain readout and compact mode.",
  },
  "editorial-section": {
    zh: "双轨瑞士网格编辑式章节容器，支持编号印记、可选吸顶左轨与统一留白节奏。",
    en: "Two-track Swiss editorial section with ordinal stamp, sticky rail & rhythm tokens.",
  },
  "directory-header": {
    zh: "门户与资产目录页头，整合维护者头像组、等宽大号统计指标与主操作槽位。",
    en: "Catalog directory masthead combining contributor avatars, tabular metrics & CTAs.",
  },
  "agent-studio-block": {
    zh: "完整 AI Agent 工作室区块：对话分支、DAG 拓扑、工具卡与 Artifact 分屏画布联动。",
    en: "Full AI Agent Studio block linking branched chat, DAG graph, tool cards & artifact canvas.",
  },
  "issue-workspace-block": {
    zh: "Linear 风格研发工单工作台区块：支持表格 / 看板 / 动态三视图与属性检查侧栏。",
    en: "Issue tracker workspace block switching across table, Kanban & activity views with inspector.",
  },
  "billing-team-block": {
    zh: "SaaS 团队与计费管理区块：整合套餐定价、RBAC 权限矩阵与 API 密钥管理三页签。",
    en: "SaaS billing & team block unifying pricing plans, RBAC matrix & API key tabs.",
  },
  "onboarding-wizard-block": {
    zh: "多步产品初始化向导区块，支持 WebGL2 玻璃卡片、表单状态校验与无障碍实色回退。",
    en: "Multi-step workspace onboarding wizard on T4 Liquid Glass with validation and reduced-transparency fallback.",
  },
  "knowledge-docs-block": {
    zh: "三栏知识库文档工作台区块：树形目录、斜杠编辑、Callout、TOC 与行内批注线索。",
    en: "Three-pane knowledge docs workspace with tree nav, slash menu, TOC & annotations.",
  },
};

const MOBILE_FALLBACK_NOTES: Record<string, { zh: string; en: string }> = {
  select: {
    zh: "视口 < 768px 自动切换为底部 ToneSheet 选择面板，避免小屏下拉溢屏并保证 44px 触控行高。",
    en: "Below 768px, switches to a bottom ToneSheet picker with 44px touch targets.",
  },
  combobox: {
    zh: "移动端弹窗自动约束最大视口高度并避让虚拟键盘（--tone-keyboard-inset）。",
    en: "Constrains popover height on mobile and respects virtual keyboard inset.",
  },
  "dropdown-menu": {
    zh: "移动端（useToneIsMobile）自动降级为底部 ToneActionSheet，拇指单手即可点选。",
    en: "Automatically adapts to a bottom ToneActionSheet on mobile viewports.",
  },
  "context-menu": {
    zh: "触控端自动适配长按触发并降级为底部 ToneActionSheet。",
    en: "Adapts touch interactions to a bottom ToneActionSheet on mobile devices.",
  },
  dialog: {
    zh: '小屏自动收窄边距并支持底部 ToneSheet 降级；开启 data-tone-surface="solid" 时自动切换实色。',
    en: "Adapts viewport padding on mobile with optional bottom ToneSheet fallback and solid opt-out.",
  },
  "command-dialog": {
    zh: "小屏自动贴顶展开以避让软键盘，并保留完整的键盘与触控点击操作。",
    en: "Top-aligns on mobile screens to stay clear of the software keyboard.",
  },
  "app-shell": {
    zh: "视口 < 768px 自动隐藏桌面侧栏，切换为 52px ToneMobileHeader + 左侧抽屉 + 底部 TabBar。",
    en: "Collapses desktop sidebar below 768px into a 52px mobile header, drawer & bottom tab bar.",
  },
  "split-pane": {
    zh: "窄屏自动堆叠或支持单侧折叠与边缘玻璃恢复把手，杜绝横向挤压。",
    en: "Stacks or collapses gracefully on narrow viewports with edge restore handles.",
  },
  "data-table": {
    zh: "窄屏自动启用容器级平滑横滚（tone-scrollbar）并保持表头与数字列对齐。",
    en: "Enables smooth horizontal container scrolling on mobile while keeping tabular alignment.",
  },
  "virtual-data-grid": {
    zh: "移动端支持惯性横滚与首列冻结，同时维持虚拟窗口低内存渲染。",
    en: "Supports horizontal touch scrolling and pinned leading columns while staying virtualized.",
  },
  "hover-card": {
    zh: "无悬停态的触控设备自动回退为点击切换，不阻塞核心信息阅读。",
    en: "Falls back to tap-to-toggle on touch devices without hover pointers.",
  },
  tooltip: {
    zh: "触控端不强依赖 hover，请仅用于补充说明而非承载核心操作信息。",
    en: "Avoid placing essential actions inside tooltips on touch devices.",
  },
  lightbox: {
    zh: "移动端铺满安全区视口，支持底部浮空控制条与左右切换浏览。",
    en: "Uses full safe-area viewport on mobile with floating bottom controls.",
  },
  "master-detail": {
    zh: "视口 < 768px 自动由双栏切换为单栏压栈详情视图，顶部自动出现返回列表栏。",
    en: "Switches from dual-pane to stacked mobile navigation with automatic back header below 768px.",
  },
  "kanban-board": {
    zh: "窄屏启用横向惯性滚动列轨道，保持卡片固定可读宽度不挤压。",
    en: "Uses smooth horizontal snap lanes on narrow screens to keep cards readable.",
  },
  "permission-matrix": {
    zh: "窄屏自动开启冻结角色列与平滑横滚，保证大规模权限勾选不换行错位。",
    en: "Enables horizontal scrolling with sticky leading role column on narrow viewports.",
  },
  "artifact-canvas": {
    zh: "内置桌面/移动视口宽度一键切换，便于直接预览产物的响应式效果。",
    en: "Includes built-in desktop/mobile viewport switching for inspecting responsive previews.",
  },
  "notification-center": {
    zh: "移动端自动收窄面板并保持 44px 触控项高度；降低透明度时自动切换无障碍实色模式。",
    en: "Adapts popover width and 44px touch rows on mobile with solid fallback under reduced transparency.",
  },
};

const COMPARE_RULES: Record<string, readonly CompareTarget[]> = {
  button: [
    {
      slug: "toggle",
      labelZh: "Toggle",
      labelEn: "Toggle",
      noteZh: "需要保留按下/抬起开关态时选用 Toggle",
      noteEn: "Use Toggle when the control holds an on/off pressed state",
    },
    {
      slug: "stateful-button",
      labelZh: "Stateful Button",
      labelEn: "Stateful Button",
      noteZh: "需要内置 idle → loading → success 动效闭环时选用",
      noteEn: "Use Stateful Button for built-in idle → loading → success transitions",
    },
  ],
  dialog: [
    {
      slug: "confirm-dialog",
      labelZh: "Confirm Dialog",
      labelEn: "Confirm Dialog",
      noteZh: "破坏性二次确认（删除/不可逆操作）优先用 Confirm Dialog",
      noteEn: "Use Confirm Dialog for destructive or irreversible confirmations",
    },
    {
      slug: "sheet",
      labelZh: "Sheet",
      labelEn: "Sheet",
      noteZh: "长表单或详情检查器优先用侧边 Sheet，避免遮断上下文",
      noteEn: "Use Sheet for long forms or detail inspectors without blocking context",
    },
  ],
  sheet: [
    {
      slug: "drawer",
      labelZh: "Drawer",
      labelEn: "Drawer",
      noteZh: "移动端底部手势下拉关闭场景优先用 Drawer",
      noteEn: "Use Drawer for swipe-to-dismiss mobile bottom panels",
    },
    {
      slug: "dialog",
      labelZh: "Dialog",
      labelEn: "Dialog",
      noteZh: "需要强焦点聚焦的简短任务使用居中 Dialog",
      noteEn: "Use Dialog for concise, high-focus centered tasks",
    },
  ],
  select: [
    {
      slug: "combobox",
      labelZh: "Combobox",
      labelEn: "Combobox",
      noteZh: "选项超过 10 项、需要搜索或远程加载时改用 Combobox",
      noteEn: "Switch to Combobox when >10 options, search, or async lookup is needed",
    },
    {
      slug: "radio-group",
      labelZh: "Radio Group",
      labelEn: "Radio Group",
      noteZh: "仅 2–4 个关键选项且希望全部直出可见时用 Radio Group",
      noteEn: "Use Radio Group when 2–4 choices should stay visible at once",
    },
  ],
  combobox: [
    {
      slug: "select",
      labelZh: "Select",
      labelEn: "Select",
      noteZh: "固定少量枚举且无需检索输入时使用更轻量的 Select",
      noteEn: "Use lighter Select for small static lists that need no typing",
    },
    {
      slug: "tag-input",
      labelZh: "Tag Input",
      labelEn: "Tag Input",
      noteZh: "允许用户自由键入任意新标签时改用 Tag Input",
      noteEn: "Use Tag Input when users enter arbitrary free-form tags",
    },
  ],
  tabs: [
    {
      slug: "segmented-control",
      labelZh: "Segmented Control",
      labelEn: "Segmented Control",
      noteZh: "切换工具栏视图模式/密度等紧凑控件优先用 Segmented Control",
      noteEn: "Use Segmented Control for compact toolbar mode or view switches",
    },
    {
      slug: "navigation-menu",
      labelZh: "Navigation Menu",
      labelEn: "Navigation Menu",
      noteZh: "跨页面全局站点路由导航使用 Navigation Menu",
      noteEn: "Use Navigation Menu for top-level cross-route navigation",
    },
  ],
  "segmented-control": [
    {
      slug: "tabs",
      labelZh: "Tabs",
      labelEn: "Tabs",
      noteZh: "切换下方完整内容面板（含 ARIA tabpanel）时用 Tabs",
      noteEn: "Use Tabs when switching full ARIA tabpanel sections",
    },
    {
      slug: "toggle-group",
      labelZh: "Toggle Group",
      labelEn: "Toggle Group",
      noteZh: "允许多选（如粗体/斜体/下划线）时改用 Toggle Group",
      noteEn: "Use Toggle Group when multiple options can be active simultaneously",
    },
  ],
  "data-table": [
    {
      slug: "virtual-data-grid",
      labelZh: "Virtual Data Grid",
      labelEn: "Virtual Data Grid",
      noteZh: "超过 500 行或需列冻结/列宽拖拽时升级为 Virtual Data Grid",
      noteEn: "Upgrade to Virtual Data Grid for 500+ rows or pinned columns",
    },
    {
      slug: "table",
      labelZh: "Table",
      labelEn: "Table",
      noteZh: "仅展示静态小表格且无需排序筛选时用原生语义 Table",
      noteEn: "Use lightweight semantic Table for small static datasets",
    },
  ],
  "virtual-data-grid": [
    {
      slug: "data-table",
      labelZh: "Data Table",
      labelEn: "Data Table",
      noteZh: "常规分页列表（< 200 行/页）用 Data Table 更轻量",
      noteEn: "Use Data Table for paginated datasets under 200 rows per page",
    },
  ],
  glass: [
    {
      slug: "card",
      labelZh: "Card",
      labelEn: "Card",
      noteZh:
        '标准卡片优先用 Card（支持 variant="glass" 径向玻璃）；需自定义光学参数时直接用 ToneGlass',
      noteEn:
        "Use T2 Vessel Card for standard content containers; ToneGlass for custom optics & floating chrome",
    },
    {
      slug: "scroll-header",
      labelZh: "Scroll Header",
      labelEn: "Scroll Header",
      noteZh: "页面顶栏需随滚动增强折射景深时直接使用 Scroll Header",
      noteEn: "Use Scroll Header when a top bar deepens Liquid Glass refraction on scroll",
    },
  ],
  card: [
    {
      slug: "glass",
      labelZh: "ToneGlass",
      labelEn: "ToneGlass",
      noteZh: "需要自定义通透度、WebGL2 折射预设或浮层圆角时改用 ToneGlass",
      noteEn: "Use ToneGlass when customizing frost, Snell bezel optics, or T4 floating elevation",
    },
  ],
  "stream-markdown": [
    {
      slug: "prose",
      labelZh: "Prose",
      labelEn: "Prose",
      noteZh: "静态文档与 JSX 长文排版直接使用零解析开销的 Prose",
      noteEn: "Use zero-parser Prose for static JSX editorial content",
    },
  ],
  "empty-state": [
    {
      slug: "status-view",
      labelZh: "Status View",
      labelEn: "Status View",
      noteZh: "404 / 403 / 离线 / 错误页等整页状态改用 Status View",
      noteEn: "Use Status View for full-page error, offline, or permission states",
    },
  ],
  "split-button": [
    {
      slug: "button-group",
      labelZh: "Button Group",
      labelEn: "Button Group",
      noteZh: "多个平级高频动作并列暴露时用 Button Group",
      noteEn: "Use Button Group when multiple peer actions should stay visible side by side",
    },
    {
      slug: "dropdown-menu",
      labelZh: "Dropdown Menu",
      labelEn: "Dropdown Menu",
      noteZh: "没有单一主默认动作时直接使用 Dropdown Menu",
      noteEn: "Use Dropdown Menu when there is no single primary default action",
    },
  ],
  "time-picker": [
    {
      slug: "date-time-picker",
      labelZh: "Date Time Picker",
      labelEn: "Date Time Picker",
      noteZh: "同时需要选日期与时刻时直接使用 Date Time Picker",
      noteEn: "Use Date Time Picker when both calendar date and time are required",
    },
  ],
  "tree-select": [
    {
      slug: "cascader",
      labelZh: "Cascader",
      labelEn: "Cascader",
      noteZh: "固定深度的省市区/类目逐级选择优先用 Cascader",
      noteEn: "Use Cascader for fixed-depth multi-column path selection",
    },
    {
      slug: "tree-view",
      labelZh: "Tree View",
      labelEn: "Tree View",
      noteZh: "常驻页面左侧的目录树导航改用 Tree View",
      noteEn: "Use Tree View for persistent sidebar directory trees",
    },
  ],
  callout: [
    {
      slug: "alert",
      labelZh: "Alert",
      labelEn: "Alert",
      noteZh: "表单校验或系统操作结果反馈优先使用 Alert",
      noteEn: "Use Alert for transient system or form feedback messages",
    },
  ],
  "progress-ring": [
    {
      slug: "progress",
      labelZh: "Progress",
      labelEn: "Progress",
      noteZh: "长任务水平进度条用 Progress，紧凑指标角标用 Progress Ring",
      noteEn:
        "Use linear Progress for horizontal bars; Progress Ring for compact radial indicators",
    },
    {
      slug: "radial-gauge",
      labelZh: "Radial Gauge",
      labelEn: "Radial Gauge",
      noteZh: "BI 看板带阈值色段与刻度的仪表盘改用 Radial Gauge",
      noteEn: "Use Radial Gauge for analytics dials with threshold segments",
    },
  ],
  "agent-graph": [
    {
      slug: "agent-tree",
      labelZh: "Agent Tree",
      labelEn: "Agent Tree",
      noteZh: "纯父子层级执行瀑布用 Agent Tree，多路汇合 DAG 拓扑用 Agent Graph",
      noteEn:
        "Use Agent Tree for strict parent-child timelines; Agent Graph for parallel DAG topologies",
    },
  ],
  "chat-thread": [
    {
      slug: "chat-message",
      labelZh: "Chat Message",
      labelEn: "Chat Message",
      noteZh: "仅需渲染单条对话气泡时直接组合 Chat Message",
      noteEn: "Use Chat Message directly for standalone message bubbles",
    },
  ],
  "combo-chart": [
    {
      slug: "bar-chart",
      labelZh: "Bar Chart",
      labelEn: "Bar Chart",
      noteZh: "单一量纲分类对比用 Bar Chart，双 Y 轴复合趋势用 Combo Chart",
      noteEn: "Use Bar Chart for single-unit comparisons; Combo Chart for dual-axis metrics",
    },
  ],
};

function deriveComponentGuidance(entry: ComponentDocEntry): ComponentGuidance {
  const material: SurfaceMaterial = LENS_CONTROL_SLUGS.has(entry.slug)
    ? "lens"
    : RADIAL_GLASS_SLUGS.has(entry.slug)
      ? "radial"
      : CLEAR_GLASS_SLUGS.has(entry.slug)
        ? "clear"
        : "structural";

  const customSummary = SLUG_SUMMARIES[entry.slug];
  const mobileNote = MOBILE_FALLBACK_NOTES[entry.slug];

  const rawCompare = COMPARE_RULES[entry.slug] ?? [];
  const compare = rawCompare.filter(
    (item) => item.slug !== entry.slug && Boolean(findComponentEntry(item.slug))
  );

  return {
    summaryZh: customSummary?.zh,
    summaryEn: customSummary?.en,
    material,
    mobileNoteZh: mobileNote?.zh,
    mobileNoteEn: mobileNote?.en,
    compare,
  };
}

function MaterialBadge({ material, isZh }: { material: SurfaceMaterial; isZh: boolean }) {
  if (material === "clear") {
    return (
      <ToneBadge tone="info" dot>
        {isZh ? "WebGL2 透明折射" : "WebGL2 Clear"}
      </ToneBadge>
    );
  }
  if (material === "radial") {
    return (
      <ToneBadge tone="accent" dot>
        {isZh ? "WebGL2 径向玻璃" : "WebGL2 Radial Glass"}
      </ToneBadge>
    );
  }
  if (material === "lens") {
    return (
      <ToneBadge tone="success" dot>
        {isZh ? "WebGL2 物理透镜" : "WebGL2 Lens"}
      </ToneBadge>
    );
  }
  return <ToneBadge tone="neutral">{isZh ? "结构原语" : "Structural Primitive"}</ToneBadge>;
}

/* ==========================================================================
 * Manifest Props Merger
 * ========================================================================== */

interface ToneManifestPropEntry {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  default?: string;
  description?: string;
}

interface ToneManifestComponentEntry {
  name?: string;
  installCommand?: string;
  registryItem?: string;
  category?: string;
  description?: string;
  props?: ToneManifestPropEntry[];
}

interface ToneManifestPayload {
  components?: Record<string, ToneManifestComponentEntry> | ToneManifestComponentEntry[];
}

interface MergedPropRow {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  descriptionZh?: string;
  descriptionEn?: string;
}

function mergeComponentProps(
  docEntry: ComponentDocEntry,
  manifestEntry: ToneManifestComponentEntry | null
): MergedPropRow[] {
  const docByName = new Map(docEntry.props.map((p) => [p.name, p]));
  const manifestProps = manifestEntry?.props ?? [];

  if (manifestProps.length === 0) {
    return docEntry.props.map((p) => ({
      name: p.name,
      type: p.type,
      defaultValue: p.defaultValue,
      descriptionZh: p.descriptionZh,
      descriptionEn: p.descriptionEn,
    }));
  }

  const seen = new Set<string>();
  const rows: MergedPropRow[] = [];

  for (const mp of manifestProps) {
    if (!mp.name || seen.has(mp.name)) continue;
    seen.add(mp.name);
    const manual = docByName.get(mp.name);
    rows.push({
      name: mp.name,
      type: mp.type || manual?.type || "unknown",
      required: mp.required,
      defaultValue: mp.defaultValue ?? mp.default ?? manual?.defaultValue,
      descriptionZh: manual?.descriptionZh,
      descriptionEn: manual?.descriptionEn ?? mp.description,
    });
  }

  return rows;
}

/* ==========================================================================
 * /components Index Gallery (L0–L4 Layered IA + Business Scenario Kits)
 * ========================================================================== */

function ComponentIndexGallery() {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | ComponentCategoryId>(
    "all"
  );
  const [selectedScenario, setSelectedScenario] = React.useState<ScenarioId | null>(null);

  React.useEffect(() => {
    document.title = isZh ? "组件 ｜ Tone UI" : "Components — Tone UI";
  }, [isZh]);

  const activeScenarioObj = React.useMemo(
    () => SCENARIO_KITS.find((s) => s.id === selectedScenario) ?? null,
    [selectedScenario]
  );

  const visibleCategories = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((cat) => ({
      category: cat,
      total: COMPONENT_CATALOG.filter(
        (item) =>
          item.category === cat.id && (!activeScenarioObj || activeScenarioObj.matches(item))
      ).length,
    })).filter((g) => g.total > 0);
  }, [activeScenarioObj]);

  const filteredGroups = React.useMemo(() => {
    return COMPONENT_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || selectedCategory === cat.id
    )
      .map((cat) => {
        const items = COMPONENT_CATALOG.filter(
          (item) =>
            item.category === cat.id &&
            matchesComponentQuery(item, query) &&
            (!activeScenarioObj || activeScenarioObj.matches(item))
        );
        return { category: cat, items };
      })
      .filter((g) => g.items.length > 0);
  }, [activeScenarioObj, query, selectedCategory]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const hasActiveFilters =
    Boolean(query.trim()) || selectedCategory !== "all" || selectedScenario !== null;

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedScenario(null);
  };

  return (
    <div className="max-w-full min-w-0 space-y-6 py-4 sm:py-8">
      {/* Header */}
      <header className="flex flex-col gap-4 border-b border-[var(--tone-border)] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
            {isZh ? "组件" : "Components"}
          </h1>
          <ToneBadge tone="neutral">{COMPONENT_CATALOG.length}</ToneBadge>
        </div>

        <div className="relative w-full min-w-0 sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 z-10 h-4 w-4 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isZh ? "搜索组件（中/英）..." : "Search components..."}
            aria-label={isZh ? "搜索组件" : "Search components"}
            className="tone-focus h-9 w-full min-w-0 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] pr-3 pl-9 text-sm text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)]"
          />
        </div>
      </header>

      {/* Compact Two-Row Filter Bar: Categories + Lightweight Scenario Chips */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={[
              "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              selectedCategory === "all"
                ? "border border-[var(--tone-ink)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <span>{isZh ? "全部" : "All"}</span>
            <span className="tone-tabular opacity-75">
              {visibleCategories.reduce((acc, g) => acc + g.total, 0)}
            </span>
          </button>

          {visibleCategories.map(({ category, total }) => {
            const active = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) => (prev === category.id ? "all" : category.id))
                }
                className={[
                  "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "border border-[var(--tone-ink)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <span>{isZh ? category.labelZh : category.labelEn}</span>
                <span className="tone-tabular opacity-65">{total}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-[var(--tone-ink-faint)]">
            {isZh ? "场景" : "Scenario"}
          </span>
          {SCENARIO_KITS.map((kit) => {
            const Icon = kit.icon;
            const active = selectedScenario === kit.id;
            return (
              <button
                key={kit.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedScenario((prev) => (prev === kit.id ? null : kit.id));
                  setSelectedCategory("all");
                }}
                className={[
                  "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "border border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                    : "border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <Icon className="h-3 w-3 opacity-80" />
                <span>{isZh ? kit.titleZh : kit.titleEn}</span>
              </button>
            );
          })}

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="tone-focus ml-auto inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X className="h-3 w-3" />
              <span>{isZh ? "清空" : "Reset"}</span>
            </button>
          ) : null}
        </div>
      </div>

      {/* Visual Preview Grid */}
      {matchedCount === 0 ? (
        <div className="space-y-3 rounded-[20px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-6 py-16 text-center text-sm text-[var(--tone-ink-muted)]">
          <p>{isZh ? "没有匹配的组件" : "No matching components"}</p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="tone-focus inline-flex h-8 cursor-pointer items-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 text-xs font-medium text-[var(--tone-ink)]"
            >
              {isZh ? "重置筛选" : "Reset filters"}
            </button>
          ) : null}
        </div>
      ) : (
        <div className="space-y-10">
          {filteredGroups.map(({ category, items }) => (
            <section key={category.id} className="min-w-0 space-y-3.5">
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2">
                <h2 className="text-sm font-semibold tracking-tight text-[var(--tone-ink)]">
                  {isZh ? category.labelZh : category.labelEn}
                </h2>
                <span className="tone-tabular font-mono text-xs text-[var(--tone-ink-faint)]">
                  {items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    to={detailRoute}
                    params={{ name: item.slug }}
                    style={{
                      contentVisibility: "auto",
                      containIntrinsicSize: "212px",
                    }}
                    className="tone-sleeve-card tone-focus group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]"
                  >
                    <div className="tone-stage-canvas pointer-events-none relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[var(--tone-rail,var(--tone-border-subtle))] p-4 select-none">
                      {item.renderThumbnail
                        ? item.renderThumbnail(locale)
                        : item.renderDemo(locale)}
                    </div>

                    <div className="flex items-center justify-between gap-2 px-4 py-3">
                      <div className="flex min-w-0 items-baseline gap-2">
                        <span className="truncate text-sm font-semibold text-[var(--tone-ink)]">
                          {item.name}
                        </span>
                        {isZh ? (
                          <span className="truncate text-xs text-[var(--tone-ink-muted)]">
                            {item.nameZh}
                          </span>
                        ) : null}
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export function ComponentsPage({ initialComponent }: { initialComponent?: string }) {
  if (!initialComponent) {
    return <ComponentIndexGallery />;
  }
  return <ComponentDetailView slug={initialComponent} />;
}

/* ==========================================================================
 * Component Detail View (Layered Sidebar + Docs Guidance + Live Preview + Props)
 * ========================================================================== */

function ComponentDetailView({ slug }: { slug: string }) {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  const resolvedSlug = COMPONENT_SLUG_ALIASES[slug] ?? slug;
  const activeEntry = React.useMemo(
    () => findComponentEntry(resolvedSlug) ?? COMPONENT_CATALOG[0],
    [resolvedSlug]
  );
  const guidance = React.useMemo(() => deriveComponentGuidance(activeEntry), [activeEntry]);
  const usageNotes = React.useMemo(
    () => resolveUsageGuidance(activeEntry, guidance.material),
    [activeEntry, guidance.material]
  );
  const activeLayer = CATEGORY_TO_LAYER.get(activeEntry.category) ?? ARCHITECTURE_LAYERS[0];
  const isPopupStage = POPUP_STAGE_SLUGS.has(activeEntry.slug);

  const [query, setQuery] = React.useState("");
  const [mobileSheetOpen, setMobileSheetOpen] = React.useState(false);
  const [collapsedCats, setCollapsedCats] = React.useState<Record<string, boolean>>({});
  const [manifestData, setManifestData] = React.useState<ToneManifestPayload | null>(null);
  const [showAllProps, setShowAllProps] = React.useState(false);
  const sidebarScrollRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setShowAllProps(false);
    setCollapsedCats((prev) =>
      prev[activeEntry.category] ? { ...prev, [activeEntry.category]: false } : prev
    );
    const raf = window.requestAnimationFrame(() => {
      const activeEl =
        sidebarScrollRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
      activeEl?.scrollIntoView({ block: "nearest", behavior: "instant" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeEntry.category, activeEntry.slug]);

  React.useEffect(() => {
    document.title = isZh
      ? `${activeEntry.name} — 组件 ｜ Tone UI`
      : `${activeEntry.name} — Components | Tone UI`;
  }, [activeEntry.name, isZh]);

  // Enrich props & install command from /r/tone/manifest.json
  React.useEffect(() => {
    let cancelled = false;
    fetch("/r/tone/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<ToneManifestPayload>) : null))
      .then((json) => {
        if (!cancelled && json) setManifestData(json);
      })
      .catch(() => {
        // Static catalog metadata acts as fallback.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const manifestEntry = React.useMemo<ToneManifestComponentEntry | null>(() => {
    if (!manifestData?.components) return null;
    if (Array.isArray(manifestData.components)) {
      return (
        manifestData.components.find(
          (item) =>
            item.name?.toLowerCase() === activeEntry.exportName.toLowerCase() ||
            item.name?.toLowerCase() === activeEntry.slug.toLowerCase()
        ) ?? null
      );
    }
    return (
      manifestData.components[activeEntry.exportName] ??
      manifestData.components[activeEntry.slug] ??
      null
    );
  }, [activeEntry.exportName, activeEntry.slug, manifestData]);

  const resolvedRegistryItem = activeEntry.registryItem;
  const registryUrl = `https://tonenote.chendahuang.com/r/tone/${resolvedRegistryItem}.json`;

  const mergedProps = React.useMemo(
    () => mergeComponentProps(activeEntry, manifestEntry),
    [activeEntry, manifestEntry]
  );

  const visibleProps = React.useMemo(() => {
    if (showAllProps || mergedProps.length <= 8) return mergedProps;
    const described = mergedProps.filter((p) => Boolean(p.descriptionZh || p.descriptionEn));
    if (described.length >= 4 && described.length < mergedProps.length) {
      return described;
    }
    return mergedProps.slice(0, 8);
  }, [mergedProps, showAllProps]);

  const sidebarLayers = React.useMemo(() => {
    return ARCHITECTURE_LAYERS.map((layer) => {
      const groups = layer.categories
        .map((catId) => {
          const cat = COMPONENT_CATEGORIES.find((c) => c.id === catId)!;
          const items = COMPONENT_CATALOG.filter(
            (item) => item.category === catId && matchesComponentQuery(item, query)
          );
          return { category: cat, items };
        })
        .filter((g) => g.items.length > 0);
      return { layer, groups };
    }).filter((entry) => entry.groups.length > 0);
  }, [query]);

  const activeCategoryLabel = React.useMemo(() => {
    const found = COMPONENT_CATEGORIES.find((c) => c.id === activeEntry.category);
    return found ? (isZh ? found.labelZh : found.labelEn) : activeEntry.category;
  }, [activeEntry.category, isZh]);

  const activeIndex = COMPONENT_CATALOG.findIndex((item) => item.slug === activeEntry.slug);
  const prevEntry: ComponentDocEntry | null =
    activeIndex > 0 ? COMPONENT_CATALOG[activeIndex - 1] : null;
  const nextEntry: ComponentDocEntry | null =
    activeIndex >= 0 && activeIndex < COMPONENT_CATALOG.length - 1
      ? COMPONENT_CATALOG[activeIndex + 1]
      : null;

  const indexRoute = getLocalizedComponentsRoute(locale);
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const toggleCategory = (id: string) => {
    setCollapsedCats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderSidebarNav = (onSelectItem?: () => void) => (
    <div className="min-w-0 space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 z-10 h-3.5 w-3.5 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isZh ? "搜索组件（中/英）..." : "Search components..."}
          aria-label={isZh ? "搜索组件" : "Search components"}
          className="tone-focus h-8 w-full min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] pr-2.5 pl-8 text-xs text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)]"
        />
      </div>

      <Link
        to={indexRoute}
        onClick={onSelectItem}
        className="tone-focus flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Grid2x2 className="h-3.5 w-3.5" />
          <span>{isZh ? "全部组件" : "All Components"}</span>
        </span>
        <span className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]">
          {COMPONENT_CATALOG.length}
        </span>
      </Link>

      <nav aria-label={isZh ? "组件目录" : "Component catalog"} className="space-y-5">
        {sidebarLayers.map(({ layer, groups }) => (
          <div key={layer.id} className="space-y-2.5">
            <div className="flex items-center gap-1.5 px-2 text-[10px] font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
              <span className="font-mono text-[var(--tone-ink-muted)]">{layer.code}</span>
              <span>·</span>
              <span>{isZh ? layer.labelZh : layer.labelEn}</span>
            </div>

            {groups.map(({ category, items }) => {
              const isCollapsed = !query.trim() && (collapsedCats[category.id] ?? false);
              return (
                <div key={category.id} className="space-y-1">
                  <button
                    type="button"
                    onClick={() => toggleCategory(category.id)}
                    className="tone-focus flex w-full cursor-pointer items-center justify-between rounded px-2 py-1 text-left text-[11px] font-semibold text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span>{isZh ? category.labelZh : category.labelEn}</span>
                      <span className="tone-tabular font-normal text-[var(--tone-ink-faint)]">
                        {items.length}
                      </span>
                    </span>
                    <ChevronDown
                      className={`h-3 w-3 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] ${
                        isCollapsed ? "-rotate-90" : ""
                      }`}
                    />
                  </button>

                  {!isCollapsed ? (
                    <ul className="space-y-0.5">
                      {items.map((item) => {
                        const active = item.slug === activeEntry.slug;
                        return (
                          <li key={item.slug}>
                            <Link
                              to={detailRoute}
                              params={{ name: item.slug }}
                              onClick={onSelectItem}
                              aria-current={active ? "page" : undefined}
                              className={[
                                "tone-focus flex items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-sm transition-colors duration-[var(--tone-dur-micro)]",
                                active
                                  ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                                  : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                              ].join(" ")}
                            >
                              <span className="truncate">{item.name}</span>
                              {isZh ? (
                                <span
                                  className={[
                                    "shrink-0 text-[11px]",
                                    active
                                      ? "text-[var(--tone-ink-muted)]"
                                      : "text-[var(--tone-ink-faint)]",
                                  ].join(" ")}
                                >
                                  {item.nameZh}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </div>
        ))}
      </nav>
    </div>
  );

  return (
    <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 py-4 lg:grid-cols-[232px_minmax(0,1fr)] lg:gap-10 lg:py-6 xl:grid-cols-[232px_minmax(0,1fr)_184px]">
      {/* Left Sidebar Navigation (Desktop) — Seamless Architectural Rail */}
      <aside className="hidden min-w-0 lg:block">
        <div
          ref={sidebarScrollRef}
          className="tone-scrollbar sticky top-20 max-h-[calc(100dvh-6.5rem)] overflow-y-auto border-r border-[var(--tone-rail,var(--tone-border))] pr-5"
        >
          {renderSidebarNav()}
        </div>
      </aside>

      {/* Mobile Component Switcher Bar + Drawer Sheet */}
      <div className="flex max-w-full min-w-0 items-center justify-between gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="tone-focus flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3 text-left text-sm"
        >
          <span className="flex min-w-0 items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
            <span className="truncate text-xs text-[var(--tone-ink-faint)]">
              {activeLayer.code} · {activeCategoryLabel}
            </span>
            <span className="text-[var(--tone-border-strong)]">/</span>
            <span className="truncate font-medium text-[var(--tone-ink)]">{activeEntry.name}</span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]" />
        </button>

        <Link
          to={indexRoute}
          aria-label={isZh ? "全部组件" : "All components"}
          className="tone-focus inline-flex h-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3 text-xs font-medium text-[var(--tone-ink-secondary)]"
        >
          <Grid2x2 className="h-4 w-4" />
        </Link>

        <ToneSheet
          open={mobileSheetOpen}
          onClose={() => setMobileSheetOpen(false)}
          side="bottom"
          title={
            isZh
              ? `组件目录 (${COMPONENT_CATALOG.length})`
              : `Components (${COMPONENT_CATALOG.length})`
          }
          locale={locale}
        >
          <div className="pb-6">{renderSidebarNav(() => setMobileSheetOpen(false))}</div>
        </ToneSheet>
      </div>

      {/* Main Component Documentation Column */}
      <article className="max-w-full min-w-0 space-y-8">
        {/* Heading + Optional Concise Summary */}
        <header className="space-y-3 border-b border-[var(--tone-border)] pb-5">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-baseline gap-2.5">
              <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
                {activeEntry.name}
              </h1>
              {isZh ? (
                <span className="text-base font-medium text-[var(--tone-ink-muted)]">
                  {activeEntry.nameZh}
                </span>
              ) : null}
            </div>
            <div className="flex items-center gap-2">
              <MaterialBadge material={guidance.material} isZh={isZh} />
              <code
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-xs text-[var(--tone-ink-secondary)]"
              >
                {activeEntry.exportName}
              </code>
            </div>
          </div>

          {guidance.summaryZh ? (
            <p className="max-w-[66ch] text-sm leading-relaxed text-[var(--tone-ink-secondary)]">
              {isZh ? guidance.summaryZh : guidance.summaryEn}
            </p>
          ) : null}
        </header>

        {/* Live Preview & Highlighted Code */}
        <section id="preview" className="max-w-full min-w-0 scroll-mt-24">
          <CodePreviewCard
            key={activeEntry.slug}
            locale={locale}
            code={activeEntry.code}
            align={activeEntry.wideStage ? "start" : "center"}
            verticalAlign={isPopupStage ? "top" : "center"}
            minHeightClass={isPopupStage ? "min-h-[380px]" : "min-h-[280px]"}
            backdrop={resolvePreviewBackdrop(activeEntry.slug)}
            fileLabel={`${activeEntry.slug}.tsx`}
          >
            {activeEntry.renderDemo(locale)}
          </CodePreviewCard>
        </section>

        {/* 2-Column Use It For / Not For Architectural Decision Card */}
        <section id="usage" className="max-w-full min-w-0 scroll-mt-24">
          <div className="grid grid-cols-1 divide-y divide-[var(--tone-rail,var(--tone-border))] overflow-hidden rounded-[20px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="space-y-2.5 p-5">
              <div className="text-xs font-semibold text-[var(--tone-ink)]">
                {isZh ? "适用场景" : "Use it for"}
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--tone-ink-secondary)]">
                {(isZh ? usageNotes.recommendedZh : usageNotes.recommendedEn).map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tone-success)]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2.5 p-5">
              <div className="text-xs font-semibold text-[var(--tone-ink)]">
                {isZh ? "不适合" : "Not for"}
              </div>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--tone-ink-muted)]">
                {(isZh ? usageNotes.avoidZh : usageNotes.avoidEn).map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Optional Curated Comparison & Mobile Note (Only Rendered When Hand-Authored) */}
        {guidance.compare.length > 0 || guidance.mobileNoteZh ? (
          <section className="space-y-3">
            {guidance.mobileNoteZh ? (
              <div className="flex items-start gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--tone-ink-secondary)]">
                <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
                <span>{isZh ? guidance.mobileNoteZh : guidance.mobileNoteEn}</span>
              </div>
            ) : null}

            {guidance.compare.length > 0 ? (
              <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--tone-ink)]">
                  <GitCompareArrows className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
                  <span>{isZh ? "相关组件" : "Related"}</span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {guidance.compare.map((target) => (
                    <Link
                      key={target.slug}
                      to={detailRoute}
                      params={{ name: target.slug }}
                      className="tone-focus group flex flex-col gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-rail,var(--tone-border-subtle))] bg-[var(--tone-bg-subtle)] px-3 py-2 text-xs transition-colors hover:border-[var(--tone-border-hover)]"
                    >
                      <span className="inline-flex items-center gap-1 font-medium text-[var(--tone-accent-ink)] group-hover:underline">
                        <span>{isZh ? target.labelZh : target.labelEn}</span>
                        <ArrowRight className="h-3 w-3" />
                      </span>
                      <span className="text-[11px] text-[var(--tone-ink-muted)]">
                        {isZh ? target.noteZh : target.noteEn}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {/* Installation */}
        <section id="install" className="max-w-full min-w-0 scroll-mt-24 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--tone-ink)]">
              {isZh ? "安装" : "Install"}
            </h2>
            <a
              href={`/r/tone/${resolvedRegistryItem}.json`}
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="text-xs text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              {resolvedRegistryItem}.json ↗
            </a>
          </div>
          <InstallCommand registryUrl={registryUrl} locale={locale} />
        </section>

        {/* Props Table (Hydrated from /r/tone/manifest.json AST) */}
        <section id="props" className="max-w-full min-w-0 scroll-mt-24 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--tone-ink)]">Props</h2>
            <span className="tone-tabular text-xs text-[var(--tone-ink-faint)]">
              {mergedProps.length}
            </span>
          </div>
          <div className="tone-scrollbar max-w-full overflow-x-auto rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--tone-border)] text-[var(--tone-ink-muted)]">
                  <th className="px-4 py-2.5 font-medium">{isZh ? "属性" : "Prop"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "类型" : "Type"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "默认值" : "Default"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "说明" : "Description"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                {visibleProps.map((prop) => {
                  const desc = isZh
                    ? (prop.descriptionZh ?? prop.descriptionEn ?? "—")
                    : (prop.descriptionEn ?? prop.descriptionZh ?? "—");
                  return (
                    <tr key={prop.name} className="align-top">
                      <td
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="px-4 py-3 font-medium whitespace-nowrap text-[var(--tone-ink)]"
                      >
                        {prop.name}
                        {prop.required ? (
                          <span className="ml-0.5 text-[var(--tone-danger)]">*</span>
                        ) : null}
                      </td>
                      <td
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="px-4 py-3 break-words text-[var(--tone-accent-ink)]"
                      >
                        {prop.type}
                      </td>
                      <td
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="px-4 py-3 whitespace-nowrap text-[var(--tone-ink-faint)]"
                      >
                        {prop.defaultValue ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-[var(--tone-ink-secondary)]">{desc}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {mergedProps.length > visibleProps.length || showAllProps ? (
              <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/40 px-4 py-2 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllProps((prev) => !prev)}
                  className="tone-focus cursor-pointer text-xs font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
                >
                  {showAllProps
                    ? isZh
                      ? "收起次要属性"
                      : "Show core props only"
                    : isZh
                      ? `展开全部 ${mergedProps.length} 个属性`
                      : `Show all ${mergedProps.length} props`}
                </button>
              </div>
            ) : null}
          </div>
        </section>

        {/* Prev / Next Component Navigation */}
        <nav
          aria-label={isZh ? "上下组件导航" : "Component pagination"}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border)] pt-6"
        >
          {prevEntry ? (
            <Link
              to={detailRoute}
              params={{ name: prevEntry.slug }}
              className="tone-focus inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{prevEntry.name}</span>
            </Link>
          ) : (
            <Link
              to={indexRoute}
              className="tone-focus inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <Grid2x2 className="h-3.5 w-3.5" />
              <span>{isZh ? "全部组件" : "All"}</span>
            </Link>
          )}

          {nextEntry ? (
            <Link
              to={detailRoute}
              params={{ name: nextEntry.slug }}
              className="tone-focus inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <span>{nextEntry.name}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </nav>
      </article>

      {/* Right Sticky On-This-Page TOC Rail (Desktop xl:) */}
      <aside className="hidden min-w-0 xl:block">
        <div className="sticky top-20 space-y-5 text-xs">
          <div className="space-y-2.5">
            <div className="font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "本页目录" : "On this page"}
            </div>
            <nav
              aria-label={isZh ? "页面章节" : "Page sections"}
              className="space-y-1.5 border-l border-[var(--tone-rail,var(--tone-border))] pl-3"
            >
              {[
                { id: "preview", zh: "实时预览", en: "Preview" },
                { id: "usage", zh: "适用场景", en: "Usage" },
                { id: "install", zh: "安装", en: "Installation" },
                { id: "props", zh: "API 属性", en: "API reference" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="tone-focus block py-0.5 text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
                >
                  {isZh ? item.zh : item.en}
                </a>
              ))}
            </nav>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="tone-focus inline-flex cursor-pointer items-center gap-1.5 text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{isZh ? "返回顶部" : "Back to top"}</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
