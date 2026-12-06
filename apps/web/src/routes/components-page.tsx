import { ToneBadge, ToneSheet } from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  Grid2x2,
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
    descZh: "中性液态玻璃、流体托盘、灵动胶囊与桌面/移动壳层",
    descEn: "Neutral Liquid Glass, fluid trays, dynamic pills & adaptive shells",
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

type SurfaceMaterial = "glass" | "paper" | "adaptive";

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

const GLASS_SLUGS = new Set([
  "glass",
  "glass-pill",
  "progressive-blur",
  "scroll-header",
  "fluid-tray",
  "dynamic-pill",
  "selection-toolbar",
  "dialog",
  "confirm-dialog",
  "sheet",
  "drawer",
  "lightbox",
  "popover",
  "hover-card",
  "dropdown-menu",
  "context-menu",
  "command-dialog",
  "shortcut-sheet",
  "navigation-menu",
  "menubar",
  "toaster",
  "mobile-header",
  "bottom-tab-bar",
  "floating-dock",
  "action-sheet",
  "prompt-composer",
  "slash-menu",
  "notification-center",
  "auth-glass-block",
  "onboarding-wizard-block",
]);

const ADAPTIVE_SLUGS = new Set([
  "button",
  "split-button",
  "stateful-button",
  "toolbar",
  "switch",
  "slider",
  "select",
  "combobox",
  "tree-select",
  "cascader",
  "time-picker",
  "date-time-picker",
  "mention-input",
  "color-picker",
  "date-picker",
  "date-range-picker",
  "filter-bar",
  "segmented-control",
  "app-shell",
  "desktop-titlebar",
  "model-switcher",
  "artifact-canvas",
  "chat-thread",
  "context-tray",
  "master-detail",
  "settings-workspace-block",
  "ai-workspace-block",
  "analytics-dashboard-block",
  "editorial-portal-block",
  "agent-studio-block",
  "issue-workspace-block",
  "billing-team-block",
  "knowledge-docs-block",
]);

const SLUG_SUMMARIES: Record<string, { zh: string; en: string }> = {
  button: {
    zh: "高对比黑白反色主按钮与多态次级动作，自带 1px 触感微斜角与键盘焦点环。",
    en: "High-contrast monochrome primary CTA and secondary actions with 1px tactile bevel.",
  },
  "button-group": {
    zh: "将相关动作组合为连续控件条，自动对齐边框圆角与相邻分隔发丝线。",
    en: "Joins related actions into a unified strip with shared radii and hairline dividers.",
  },
  card: {
    zh: "纯实色 Zinc 纸面内容容器，支持标题栏、内容区与同心圆角嵌套。",
    en: "Solid Zinc paper container for content groups with concentric nested corner geometry.",
  },
  badge: {
    zh: "紧凑语义状态标签，支持圆点指示与 5 组经 WCAG AA 校准的语义配色。",
    en: "Compact status indicator supporting status dots and 5 WCAG AA calibrated tones.",
  },
  input: {
    zh: "对齐基准字高与触控热区的单行文本输入框，自动承接表单校验状态。",
    en: "Single-line text input aligned with control height tokens and form validation context.",
  },
  select: {
    zh: "桌面端弹出液态玻璃下拉菜单，移动端自动降级为单手可达的底部抽屉选择。",
    en: "Liquid Glass menu on desktop that automatically degrades to a bottom sheet on mobile.",
  },
  combobox: {
    zh: "支持实时检索、键盘上下导航与异步/多选场景的可搜索选择器。",
    en: "Searchable picker for large option lists with keyboard navigation and filtering.",
  },
  switch: {
    zh: "即时生效的布尔状态开关，按压态自带液态玻璃水滴微放大反馈。",
    en: "Immediate boolean toggle with subtle Liquid Glass droplet press feedback.",
  },
  slider: {
    zh: "连续数值与区间调节滑块，支持键盘微调、刻度反馈与实时读数。",
    en: "Continuous value and range slider with keyboard nudging and live tabular readout.",
  },
  dialog: {
    zh: "承载聚焦任务与确认流的居中液态玻璃模态框，内置焦点陷阱与 ESC 关闭。",
    en: "Centered Liquid Glass modal for focused tasks with focus trap and ESC dismissal.",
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
    zh: "带共享弹簧滑块的视图切换标签，用于在同级内容面板间无跳动切换。",
    en: "View switcher with shared spring indicator for peer content panels.",
  },
  "segmented-control": {
    zh: "紧凑的互斥模式切换器，常用于亮/暗主题、视图形态或筛选维度切换。",
    en: "Compact mutually exclusive control for mode, viewport, or filter switching.",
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
  glass: {
    zh: "Tone UI 中性液态玻璃原语：默认纯 CSS 磨砂与 45° 菲涅尔高光，支持可选折射与自动防嵌套。",
    en: "Neutral Liquid Glass surface with 45° Fresnel edge, optional refraction & nested-glass guard.",
  },
  "scroll-header": {
    zh: "静止时与纸面无缝齐平，页面滚动超过阈值后平滑浮现为液态玻璃顶栏。",
    en: "Flush and borderless at rest, smoothly lifting into Liquid Glass once scrolled.",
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
    zh: "多步产品初始化向导区块，支持液态玻璃/实色表面与表单状态校验。",
    en: "Multi-step workspace onboarding wizard supporting Liquid Glass or solid surfaces.",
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
    zh: "移动端自动收窄面板并保持 44px 触控项高度；降低透明度时退回实色纸面。",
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
      noteZh: "正文、表单与数据卡片严禁使用玻璃，必须用实色纸面 Card",
      noteEn: "Content, forms & data cards must stay on solid paper Card",
    },
    {
      slug: "scroll-header",
      labelZh: "Scroll Header",
      labelEn: "Scroll Header",
      noteZh: "页面顶栏需随滚动从透明过渡为玻璃时直接用 Scroll Header",
      noteEn: "Use Scroll Header when a top bar transitions into glass on scroll",
    },
  ],
  card: [
    {
      slug: "glass",
      labelZh: "ToneGlass",
      labelEn: "ToneGlass",
      noteZh: "仅悬浮在内容之上的操控栏、浮岛与弹层才改用 ToneGlass",
      noteEn: "Use ToneGlass exclusively for floating chrome over scrolling content",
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
  const material: SurfaceMaterial = GLASS_SLUGS.has(entry.slug)
    ? "glass"
    : ADAPTIVE_SLUGS.has(entry.slug)
      ? "adaptive"
      : "paper";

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
  if (material === "glass") {
    return (
      <ToneBadge tone="info" dot>
        {isZh ? "液态玻璃浮控" : "Liquid Glass"}
      </ToneBadge>
    );
  }
  if (material === "adaptive") {
    return (
      <ToneBadge tone="accent" dot>
        {isZh ? "纸面 × 玻璃自适应" : "Adaptive Paper + Glass"}
      </ToneBadge>
    );
  }
  return (
    <ToneBadge tone="neutral" variant="outline" dot>
      {isZh ? "实色纸面" : "Solid Paper"}
    </ToneBadge>
  );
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
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isZh ? "搜索组件（中/英）..." : "Search components..."}
            aria-label={isZh ? "搜索组件" : "Search components"}
            className="tone-focus h-9 w-full min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] pr-3 pl-9 text-sm text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] placeholder:text-[var(--tone-ink-faint)]"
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
              "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              selectedCategory === "all"
                ? "border-[var(--tone-ink)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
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
                  "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "border-[var(--tone-ink)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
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
                  "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-transparent bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border)] hover:text-[var(--tone-ink)]",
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
        <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-6 py-16 text-center text-sm text-[var(--tone-ink-muted)]">
          <p>{isZh ? "没有匹配的组件" : "No matching components"}</p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={resetFilters}
              className="tone-focus inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-3 text-xs font-medium text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]"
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
                    className="tone-focus tone-hover-card group flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-xs)]"
                  >
                    <div className="pointer-events-none relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/55 p-4 select-none">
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

  const activeEntry = React.useMemo(() => findComponentEntry(slug) ?? COMPONENT_CATALOG[0], [slug]);
  const guidance = React.useMemo(() => deriveComponentGuidance(activeEntry), [activeEntry]);
  const activeLayer = CATEGORY_TO_LAYER.get(activeEntry.category) ?? ARCHITECTURE_LAYERS[0];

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
        <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isZh ? "搜索组件（中/英）..." : "Search components..."}
          aria-label={isZh ? "搜索组件" : "Search components"}
          className="tone-focus h-8 w-full min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-2.5 pl-8 text-xs text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)]"
        />
      </div>

      <Link
        to={indexRoute}
        onClick={onSelectItem}
        className="tone-focus flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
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
    <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 py-4 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10 lg:py-6">
      {/* Left Sidebar Navigation (Desktop) */}
      <aside className="hidden min-w-0 lg:block">
        <div
          ref={sidebarScrollRef}
          className="tone-scrollbar sticky top-20 max-h-[calc(100dvh-6.5rem)] overflow-y-auto pr-1"
        >
          {renderSidebarNav()}
        </div>
      </aside>

      {/* Mobile Component Switcher Bar + Drawer Sheet */}
      <div className="flex max-w-full min-w-0 items-center justify-between gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="tone-focus flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-left text-sm shadow-[var(--tone-shadow-xs)]"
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
          className="tone-focus inline-flex h-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-xs font-medium text-[var(--tone-ink-secondary)]"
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
        <section className="max-w-full min-w-0">
          <CodePreviewCard
            key={activeEntry.slug}
            locale={locale}
            code={activeEntry.code}
            align={activeEntry.wideStage ? "start" : "center"}
          >
            {activeEntry.renderDemo(locale)}
          </CodePreviewCard>
        </section>

        {/* Optional Curated Comparison & Mobile Note (Only Rendered When Hand-Authored) */}
        {guidance.compare.length > 0 || guidance.mobileNoteZh ? (
          <section className="space-y-3">
            {guidance.mobileNoteZh ? (
              <div className="flex items-start gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--tone-ink-secondary)]">
                <Smartphone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
                <span>{isZh ? guidance.mobileNoteZh : guidance.mobileNoteEn}</span>
              </div>
            ) : null}

            {guidance.compare.length > 0 ? (
              <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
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
                      className="tone-focus group flex flex-col gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/70 px-3 py-2 text-xs transition-colors hover:border-[var(--tone-border-hover)]"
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
        <section className="max-w-full min-w-0 space-y-3">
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
        <section className="max-w-full min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--tone-ink)]">Props</h2>
            <span className="tone-tabular text-xs text-[var(--tone-ink-faint)]">
              {mergedProps.length}
            </span>
          </div>
          <div className="tone-scrollbar max-w-full overflow-x-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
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
              className="tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{prevEntry.name}</span>
            </Link>
          ) : (
            <Link
              to={indexRoute}
              className="tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <Grid2x2 className="h-3.5 w-3.5" />
              <span>{isZh ? "全部组件" : "All"}</span>
            </Link>
          )}

          {nextEntry ? (
            <Link
              to={detailRoute}
              params={{ name: nextEntry.slug }}
              className="tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <span>{nextEntry.name}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </nav>
      </article>
    </div>
  );
}
