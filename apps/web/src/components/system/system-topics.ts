export type SystemGroupId =
  | "brand"
  | "foundations"
  | "interaction"
  | "guidelines"
  | "resilience"
  | "architecture";

export type SystemChunkId =
  | "brand"
  | "foundations-core"
  | "foundations-craft"
  | "interaction"
  | "guidelines-core"
  | "guidelines-flow"
  | "resilience"
  | "architecture";

export type SystemIconName =
  | "Compass"
  | "Scale"
  | "Stamp"
  | "Palette"
  | "Type"
  | "LayoutGrid"
  | "Squircle"
  | "Layers"
  | "Shapes"
  | "ToggleRight"
  | "Keyboard"
  | "Hand"
  | "Wind"
  | "Volume2"
  | "PenLine"
  | "TextCursorInput"
  | "BarChart3"
  | "Bell"
  | "AppWindow"
  | "Search"
  | "Settings"
  | "BookOpen"
  | "Users"
  | "Accessibility"
  | "Languages"
  | "ShieldCheck"
  | "Printer"
  | "SlidersHorizontal"
  | "Blocks"
  | "Smartphone"
  | "Cpu"
  | "MousePointerClick"
  | "LayoutList"
  | "Globe"
  | "Layers2";

export type SystemRelatedLink =
  | { readonly kind: "component"; readonly slug: string }
  | { readonly kind: "pattern"; readonly slug: string }
  | { readonly kind: "ai" };

export interface SystemGroupMeta {
  id: SystemGroupId;
  order: number;
  titleZh: string;
  titleEn: string;
  shortZh: string;
  shortEn: string;
  iconName: SystemIconName;
}

export interface SystemTopic {
  slug: string;
  group: SystemGroupId;
  chunk: SystemChunkId;
  order: number;
  titleZh: string;
  titleEn: string;
  iconName: SystemIconName;
  keywords: readonly string[];
  related?: readonly SystemRelatedLink[];
}

export const SYSTEM_GROUPS: readonly SystemGroupMeta[] = [
  {
    id: "brand",
    order: 1,
    titleZh: "入门与品牌",
    titleEn: "Getting Started & Brand",
    shortZh: "入门",
    shortEn: "Start",
    iconName: "Compass",
  },
  {
    id: "foundations",
    order: 2,
    titleZh: "视觉基础",
    titleEn: "Foundations",
    shortZh: "基础",
    shortEn: "Foundations",
    iconName: "Palette",
  },
  {
    id: "interaction",
    order: 3,
    titleZh: "交互与动效",
    titleEn: "Interaction & Motion",
    shortZh: "交互",
    shortEn: "Interaction",
    iconName: "MousePointerClick",
  },
  {
    id: "guidelines",
    order: 4,
    titleZh: "界面规范",
    titleEn: "Guidelines",
    shortZh: "规范",
    shortEn: "Guidelines",
    iconName: "LayoutList",
  },
  {
    id: "resilience",
    order: 5,
    titleZh: "无障碍、隐私与离线",
    titleEn: "Inclusivity, Privacy & Offline",
    shortZh: "包容",
    shortEn: "Inclusivity",
    iconName: "Globe",
  },
  {
    id: "architecture",
    order: 6,
    titleZh: "架构与工程交付",
    titleEn: "Architecture & Delivery",
    shortZh: "架构",
    shortEn: "Architecture",
    iconName: "Layers2",
  },
] as const;

export const SYSTEM_TOPICS: readonly SystemTopic[] = [
  // ── Group 1: Getting Started & Brand (01–03) ──
  {
    slug: "getting-started",
    group: "brand",
    chunk: "brand",
    order: 1,
    titleZh: "快速开始与导览",
    titleEn: "Getting Started",
    iconName: "Compass",
    keywords: [
      "getting started",
      "quickstart",
      "install",
      "setup",
      "guide",
      "onboarding",
      "site map",
      "cli",
      "shadcn",
      "快速开始",
      "入门",
      "安装",
      "导览",
      "接入",
      "分工",
    ],
    related: [
      { kind: "component", slug: "button" },
      { kind: "pattern", slug: "app-shell" },
      { kind: "ai" },
    ],
  },
  {
    slug: "principles",
    group: "brand",
    chunk: "brand",
    order: 2,
    titleZh: "设计原则与品质基准",
    titleEn: "Principles & Craft",
    iconName: "Scale",
    keywords: [
      "principles",
      "philosophy",
      "occams razor",
      "separation of concerns",
      "progressive disclosure",
      "intuition first",
      "recognition over recall",
      "jakobs law",
      "forgiveness",
      "undo",
      "accessibility",
      "90/9/1",
      "restraint",
      "craft",
      "standards",
      "benchmarks",
      "quality",
      "redlines",
      "charter",
      "rules",
      "原则",
      "简约不简单",
      "克制不放肆",
      "奥卡姆剃刀",
      "关注点分离",
      "渐进披露",
      "层次分明",
      "单一焦点",
      "清晰可辨",
      "习惯一致",
      "即时反馈",
      "容错可逆",
      "人人可用",
      "无障碍",
      "品质",
      "基准",
      "准则",
      "规范",
      "细节",
    ],
    related: [
      { kind: "component", slug: "button" },
      { kind: "component", slug: "card" },
      { kind: "ai" },
    ],
  },
  {
    slug: "identity",
    group: "brand",
    chunk: "brand",
    order: 3,
    titleZh: "品牌标志与图形",
    titleEn: "Brand & Graphics",
    iconName: "Stamp",
    keywords: [
      "logo",
      "mark",
      "icon",
      "app icon",
      "brand",
      "lockup",
      "clearspace",
      "svg",
      "graphics",
      "images",
      "grid",
      "reticle",
      "screenshot",
      "illustration",
      "留白",
      "标志",
      "印章",
      "图标",
      "辅助图形",
      "影像",
      "截图",
      "网格",
    ],
    related: [
      { kind: "component", slug: "empty-state" },
      { kind: "component", slug: "avatar" },
    ],
  },

  // ── Group 2: Foundations (04–09) ──
  {
    slug: "color",
    group: "foundations",
    chunk: "foundations-core",
    order: 4,
    titleZh: "色彩与深色模式",
    titleEn: "Color & Dark Mode",
    iconName: "Palette",
    keywords: [
      "color",
      "palette",
      "neutral",
      "oklch",
      "semantic",
      "contrast",
      "wcag",
      "hex",
      "dark",
      "light",
      "polarity",
      "theme",
      "obsidian",
      "色彩",
      "配色",
      "中性灰",
      "深色",
      "暗色",
      "夜间模式",
    ],
    related: [
      { kind: "component", slug: "badge" },
      { kind: "component", slug: "color-picker" },
    ],
  },
  {
    slug: "typography",
    group: "foundations",
    chunk: "foundations-core",
    order: 5,
    titleZh: "字体与排版",
    titleEn: "Typography",
    iconName: "Type",
    keywords: [
      "typography",
      "font",
      "inter",
      "instrument-sans",
      "ibm-plex",
      "misans",
      "harmonyos",
      "oppo",
      "opsz",
      "cjk",
      "tabular",
      "weight",
      "scale",
      "prose",
      "字体",
      "排印",
      "等宽数字",
    ],
    related: [
      { kind: "component", slug: "kbd" },
      { kind: "component", slug: "toc" },
    ],
  },
  {
    slug: "layout",
    group: "foundations",
    chunk: "foundations-core",
    order: 6,
    titleZh: "布局与密度",
    titleEn: "Layout & Density",
    iconName: "LayoutGrid",
    keywords: [
      "layout",
      "spacing",
      "grid",
      "breakpoints",
      "gutter",
      "65ch",
      "container",
      "density",
      "compact",
      "spacious",
      "rhythm",
      "height",
      "productivity",
      "布局",
      "间距",
      "栅格",
      "行宽",
      "密度",
      "紧凑",
      "宽松",
    ],
    related: [
      { kind: "pattern", slug: "app-shell" },
      { kind: "component", slug: "sidebar-nav" },
      { kind: "component", slug: "split-pane" },
    ],
  },
  {
    slug: "shape",
    group: "foundations",
    chunk: "foundations-craft",
    order: 7,
    titleZh: "几何、阴影与层级",
    titleEn: "Shape, Elevation & Layering",
    iconName: "Squircle",
    keywords: [
      "shape",
      "radius",
      "squircle",
      "g2",
      "concentric",
      "border",
      "elevation",
      "shadow",
      "depth",
      "specular",
      "highlight",
      "layering",
      "z-index",
      "stacking",
      "scrim",
      "modal",
      "popover",
      "toast",
      "tooltip",
      "圆角",
      "边框",
      "曲率",
      "同心",
      "阴影",
      "海拔",
      "高光",
      "轮廓影",
      "堆叠",
      "层级",
    ],
    related: [
      { kind: "component", slug: "card" },
      { kind: "component", slug: "dialog" },
      { kind: "component", slug: "popover" },
    ],
  },
  {
    slug: "materials",
    group: "foundations",
    chunk: "foundations-craft",
    order: 8,
    titleZh: "材质与玻璃",
    titleEn: "Materials",
    iconName: "Layers",
    keywords: [
      "materials",
      "glass",
      "overlay glass",
      "media glass",
      "blur",
      "substrate",
      "floating",
      "solid",
      "材质",
      "玻璃",
      "浮层",
      "实底",
    ],
    related: [
      { kind: "component", slug: "segmented-control" },
      { kind: "component", slug: "sheet" },
    ],
  },
  {
    slug: "icons",
    group: "foundations",
    chunk: "foundations-craft",
    order: 9,
    titleZh: "图标与符号",
    titleEn: "Icons & Symbols",
    iconName: "Shapes",
    keywords: [
      "icons",
      "symbols",
      "lucide",
      "sf symbols",
      "material",
      "stroke",
      "图标",
      "符号",
      "描边",
    ],
    related: [
      { kind: "component", slug: "button" },
      { kind: "component", slug: "copy-button" },
    ],
  },

  // ── Group 3: Interaction & Motion (10–14) ──
  {
    slug: "states",
    group: "interaction",
    chunk: "interaction",
    order: 10,
    titleZh: "交互与加载状态",
    titleEn: "States & Loading",
    iconName: "ToggleRight",
    keywords: [
      "states",
      "hover",
      "active",
      "disabled",
      "loading",
      "error",
      "selected",
      "skeleton",
      "optimistic",
      "progress",
      "spinner",
      "cls",
      "状态",
      "交互状态",
      "锁宽",
      "加载",
      "骨架屏",
      "进度条",
    ],
    related: [
      { kind: "component", slug: "stateful-button" },
      { kind: "component", slug: "skeleton" },
      { kind: "component", slug: "progress" },
    ],
  },
  {
    slug: "keyboards",
    group: "interaction",
    chunk: "interaction",
    order: 11,
    titleZh: "键盘、焦点与指针",
    titleEn: "Keyboard & Focus",
    iconName: "Keyboard",
    keywords: [
      "keyboard",
      "shortcut",
      "kbd",
      "ime",
      "composing",
      "a11y",
      "focus",
      "pointer",
      "cursor",
      "selection",
      "context menu",
      "focus-visible",
      "键盘",
      "快捷键",
      "输入法",
      "聚焦",
      "指针",
      "选择",
      "右键",
    ],
    related: [
      { kind: "component", slug: "kbd" },
      { kind: "component", slug: "context-menu" },
      { kind: "component", slug: "command-dialog" },
    ],
  },
  {
    slug: "touch-gestures",
    group: "interaction",
    chunk: "interaction",
    order: 12,
    titleZh: "触控与手势",
    titleEn: "Touch & Gestures",
    iconName: "Hand",
    keywords: [
      "touch",
      "gestures",
      "44px",
      "hit area",
      "drag",
      "swipe",
      "slide",
      "触控",
      "手势",
      "热区",
      "拖拽",
    ],
    related: [
      { kind: "component", slug: "swipe-row" },
      { kind: "component", slug: "slide-to-confirm" },
      { kind: "component", slug: "slider" },
    ],
  },
  {
    slug: "motion",
    group: "interaction",
    chunk: "interaction",
    order: 13,
    titleZh: "动效与页面转场",
    titleEn: "Motion & Transitions",
    iconName: "Wind",
    keywords: [
      "motion",
      "animation",
      "spring",
      "snappy",
      "tactile",
      "fluid",
      "gentle",
      "reduced-motion",
      "transitions",
      "page transition",
      "view transition",
      "route",
      "navigation",
      "drill-in",
      "sibling",
      "动效",
      "弹簧",
      "页面切换",
      "页面转场",
      "路由转场",
    ],
    related: [
      { kind: "component", slug: "page-transition" },
      { kind: "component", slug: "accordion" },
      { kind: "component", slug: "tabs" },
    ],
  },
  {
    slug: "sound-haptics",
    group: "interaction",
    chunk: "interaction",
    order: 14,
    titleZh: "微声与触感反馈",
    titleEn: "Sound & Haptics",
    iconName: "Volume2",
    keywords: [
      "sound",
      "audio",
      "haptics",
      "acoustics",
      "web audio",
      "feedback",
      "tactile",
      "uifeedbackgenerator",
      "微声",
      "触觉",
      "触感",
      "音效",
      "声音",
      "静音",
    ],
    related: [
      { kind: "component", slug: "switch" },
      { kind: "component", slug: "slide-to-confirm" },
    ],
  },

  // ── Group 4: Guidelines (15–23) ──
  {
    slug: "writing",
    group: "guidelines",
    chunk: "guidelines-core",
    order: 15,
    titleZh: "文案与格式",
    titleEn: "Writing & Format",
    iconName: "PenLine",
    keywords: [
      "writing",
      "copy",
      "voice",
      "tone",
      "format",
      "number",
      "error",
      "微文案",
      "文案",
      "格式",
      "数字",
      "错误",
    ],
    related: [
      { kind: "component", slug: "alert" },
      { kind: "component", slug: "field" },
    ],
  },
  {
    slug: "entering-data",
    group: "guidelines",
    chunk: "guidelines-core",
    order: 16,
    titleZh: "表单与输入",
    titleEn: "Entering Data",
    iconName: "TextCursorInput",
    keywords: ["form", "input", "validation", "entering data", "field", "表单", "数据输入", "校验"],
    related: [
      { kind: "component", slug: "form" },
      { kind: "component", slug: "input" },
      { kind: "component", slug: "select" },
    ],
  },
  {
    slug: "charting",
    group: "guidelines",
    chunk: "guidelines-core",
    order: 17,
    titleZh: "数据可视化",
    titleEn: "Charting Data",
    iconName: "BarChart3",
    keywords: [
      "chart",
      "charting",
      "dataviz",
      "graph",
      "heatmap",
      "diverging",
      "table",
      "数据可视化",
      "图表",
    ],
    related: [
      { kind: "pattern", slug: "chart-card" },
      { kind: "component", slug: "line-area-chart" },
      { kind: "component", slug: "data-table" },
    ],
  },
  {
    slug: "feedback",
    group: "guidelines",
    chunk: "guidelines-core",
    order: 18,
    titleZh: "反馈与通知",
    titleEn: "Feedback & Notifications",
    iconName: "Bell",
    keywords: [
      "feedback",
      "toast",
      "alert",
      "banner",
      "notification",
      "inbox",
      "反馈",
      "通知",
      "提示",
      "横幅",
    ],
    related: [
      { kind: "component", slug: "toaster" },
      { kind: "component", slug: "banner" },
      { kind: "pattern", slug: "notification-center" },
    ],
  },
  {
    slug: "modality",
    group: "guidelines",
    chunk: "guidelines-core",
    order: 19,
    titleZh: "弹窗、确认与容错",
    titleEn: "Modality & Recovery",
    iconName: "AppWindow",
    keywords: [
      "modality",
      "modal",
      "dialog",
      "sheet",
      "drawer",
      "popover",
      "fullscreen",
      "undo",
      "redo",
      "destructive",
      "confirm",
      "delete",
      "archive",
      "safety",
      "模态",
      "弹窗",
      "抽屉",
      "撤销",
      "容错",
      "删除确认",
    ],
    related: [
      { kind: "component", slug: "dialog" },
      { kind: "component", slug: "confirm-dialog" },
      { kind: "component", slug: "sheet" },
    ],
  },
  {
    slug: "searching",
    group: "guidelines",
    chunk: "guidelines-core",
    order: 20,
    titleZh: "搜索与命令",
    titleEn: "Searching",
    iconName: "Search",
    keywords: [
      "search",
      "command",
      "palette",
      "filter",
      "zero result",
      "cmdk",
      "搜索",
      "命令面板",
      "过滤",
    ],
    related: [
      { kind: "component", slug: "command-dialog" },
      { kind: "component", slug: "combobox" },
      { kind: "component", slug: "mobile-search-bar" },
    ],
  },
  {
    slug: "settings",
    group: "guidelines",
    chunk: "guidelines-flow",
    order: 21,
    titleZh: "设置与偏好",
    titleEn: "Settings & Preferences",
    iconName: "Settings",
    keywords: [
      "settings",
      "preferences",
      "account",
      "unsaved",
      "danger zone",
      "workspace",
      "设置",
      "偏好",
      "账户",
    ],
    related: [
      { kind: "pattern", slug: "settings-section" },
      { kind: "pattern", slug: "settings-workspace-block" },
    ],
  },
  {
    slug: "onboarding",
    group: "guidelines",
    chunk: "guidelines-flow",
    order: 22,
    titleZh: "引导与空状态",
    titleEn: "Onboarding & Empty",
    iconName: "BookOpen",
    keywords: [
      "onboarding",
      "empty",
      "empty state",
      "callout",
      "help",
      "first run",
      "引导",
      "空状态",
      "新手",
    ],
    related: [
      { kind: "component", slug: "empty-state" },
      { kind: "pattern", slug: "tour" },
      { kind: "pattern", slug: "onboarding-wizard-block" },
    ],
  },
  {
    slug: "collaboration",
    group: "guidelines",
    chunk: "guidelines-flow",
    order: 23,
    titleZh: "协作、分享与文件",
    titleEn: "Collaboration",
    iconName: "Users",
    keywords: [
      "collaboration",
      "share",
      "avatar",
      "presence",
      "permissions",
      "file",
      "export",
      "协作",
      "分享",
      "权限",
      "文件",
    ],
    related: [
      { kind: "component", slug: "avatar" },
      { kind: "component", slug: "file-dropzone" },
    ],
  },

  // ── Group 5: Inclusivity, Privacy & Offline (24–27) ──
  {
    slug: "accessibility",
    group: "resilience",
    chunk: "resilience",
    order: 24,
    titleZh: "无障碍",
    titleEn: "Accessibility",
    iconName: "Accessibility",
    keywords: [
      "accessibility",
      "a11y",
      "aria",
      "wcag",
      "voiceover",
      "reduced motion",
      "contrast",
      "high contrast",
      "无障碍",
      "旁白",
      "适老",
      "读屏",
      "对比度",
    ],
    related: [
      { kind: "component", slug: "button" },
      { kind: "component", slug: "dialog" },
    ],
  },
  {
    slug: "i18n-rtl",
    group: "resilience",
    chunk: "resilience",
    order: 25,
    titleZh: "国际化与 RTL",
    titleEn: "I18n & RTL",
    iconName: "Languages",
    keywords: [
      "rtl",
      "i18n",
      "l10n",
      "bidi",
      "arabic",
      "localization",
      "logical properties",
      "truncation",
      "cjk",
      "国际化",
      "从右到左",
      "多语言",
      "本地化",
      "逻辑属性",
    ],
    related: [
      { kind: "component", slug: "date-picker" },
      { kind: "component", slug: "number-field" },
    ],
  },
  {
    slug: "privacy",
    group: "resilience",
    chunk: "resilience",
    order: 26,
    titleZh: "隐私、脱敏与权限",
    titleEn: "Privacy & Trust",
    iconName: "ShieldCheck",
    keywords: [
      "privacy",
      "security",
      "permission",
      "mask",
      "secret",
      "consent",
      "trust",
      "redaction",
      "隐私",
      "权限",
      "脱敏",
      "授权",
      "信任",
    ],
    related: [
      { kind: "component", slug: "otp-input" },
      { kind: "pattern", slug: "settings-section" },
    ],
  },
  {
    slug: "printing",
    group: "resilience",
    chunk: "resilience",
    order: 27,
    titleZh: "打印与离线",
    titleEn: "Printing & Offline",
    iconName: "Printer",
    keywords: [
      "printing",
      "print",
      "offline",
      "resilience",
      "retry",
      "pdf",
      "打印",
      "离线",
      "断网",
      "韧性",
    ],
    related: [
      { kind: "component", slug: "table" },
      { kind: "component", slug: "banner" },
    ],
  },

  // ── Group 6: Architecture & Delivery (28–31) ──
  {
    slug: "tokens",
    group: "architecture",
    chunk: "architecture",
    order: 28,
    titleZh: "Token 与换肤",
    titleEn: "Tokens & Theming",
    iconName: "SlidersHorizontal",
    keywords: [
      "tokens",
      "theming",
      "oklch",
      "css variables",
      "accent",
      "preset",
      "shadcn",
      "换肤",
      "令牌",
      "主题",
      "调色台",
    ],
    related: [{ kind: "component", slug: "color-picker" }, { kind: "ai" }],
  },
  {
    slug: "component-architecture",
    group: "architecture",
    chunk: "architecture",
    order: 29,
    titleZh: "组件架构",
    titleEn: "Component Architecture",
    iconName: "Blocks",
    keywords: [
      "component",
      "architecture",
      "components.build",
      "composition",
      "compound",
      "data-slot",
      "data-state",
      "polymorphism",
      "render",
      "base-ui",
      "controlled",
      "uncontrolled",
      "styling",
      "toneCn",
      "types",
      "registry",
      "组件架构",
      "组合",
      "多态",
      "受控",
      "非受控",
      "数据属性",
      "源码归属",
    ],
    related: [
      { kind: "component", slug: "button" },
      { kind: "component", slug: "card" },
      { kind: "ai" },
    ],
  },
  {
    slug: "platforms",
    group: "architecture",
    chunk: "architecture",
    order: 30,
    titleZh: "多端适配与交付",
    titleEn: "Platforms & Delivery",
    iconName: "Smartphone",
    keywords: [
      "platforms",
      "native",
      "swiftui",
      "compose",
      "kotlin",
      "flutter",
      "react native",
      "arkui",
      "miniprogram",
      "wxss",
      "vue",
      "svelte",
      "dtcg",
      "figma",
      "delivery",
      "bridges",
      "跨端",
      "原生",
      "交付",
      "多端",
    ],
    related: [{ kind: "ai" }, { kind: "pattern", slug: "app-shell" }],
  },
  {
    slug: "generative-ai",
    group: "architecture",
    chunk: "architecture",
    order: 31,
    titleZh: "生成式 AI 与协议",
    titleEn: "Generative AI",
    iconName: "Cpu",
    keywords: [
      "ai",
      "generative",
      "agent",
      "streaming",
      "reasoning",
      "tool call",
      "diff",
      "approval",
      "openui",
      "ag-ui",
      "a2ui",
      "json-render",
      "webmcp",
      "channels",
      "genui",
      "devtools",
      "生成式",
      "智能体",
      "协议",
    ],
    related: [
      { kind: "ai" },
      { kind: "pattern", slug: "prompt-composer" },
      { kind: "pattern", slug: "approval-card" },
      { kind: "pattern", slug: "diff-viewer" },
    ],
  },
] as const;

const GROUP_MAP = new Map<SystemGroupId, SystemGroupMeta>(
  SYSTEM_GROUPS.map((group) => [group.id, group])
);

const TOPIC_MAP = new Map<string, SystemTopic>(SYSTEM_TOPICS.map((topic) => [topic.slug, topic]));

export function getSystemGroup(id: SystemGroupId): SystemGroupMeta | undefined {
  return GROUP_MAP.get(id);
}

export function getSystemTopic(slug: string): SystemTopic | undefined {
  return TOPIC_MAP.get(slug);
}

export function getTopicsByGroup(group: SystemGroupId): readonly SystemTopic[] {
  return SYSTEM_TOPICS.filter((topic) => topic.group === group);
}

export function getAdjacentTopics(slug: string): {
  prev: SystemTopic | null;
  next: SystemTopic | null;
} {
  const index = SYSTEM_TOPICS.findIndex((topic) => topic.slug === slug);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? (SYSTEM_TOPICS[index - 1] ?? null) : null,
    next: index < SYSTEM_TOPICS.length - 1 ? (SYSTEM_TOPICS[index + 1] ?? null) : null,
  };
}

export const SYSTEM_CHUNK_TO_GROUP: Readonly<Record<SystemChunkId, SystemGroupId>> = {
  brand: "brand",
  "foundations-core": "foundations",
  "foundations-craft": "foundations",
  interaction: "interaction",
  "guidelines-core": "guidelines",
  "guidelines-flow": "guidelines",
  resilience: "resilience",
  architecture: "architecture",
};

export const LEGACY_SYSTEM_GROUP_ALIASES: Readonly<Record<string, SystemGroupId>> = {
  inputs: "interaction",
  patterns: "guidelines",
};

export const LEGACY_SYSTEM_TOPIC_ALIASES: Readonly<Record<string, string>> = {
  inputs: "states",
  redlines: "principles",
  graphics: "identity",
  "dark-mode": "color",
  density: "layout",
  elevation: "shape",
  layering: "shape",
  "focus-pointer": "keyboards",
  transitions: "motion",
  loading: "states",
  "undo-destructive": "modality",
  "rtl-i18n": "i18n-rtl",
};

export function resolveSystemTopicSlug(topicSlug?: string): string | undefined {
  if (!topicSlug) return undefined;
  return LEGACY_SYSTEM_TOPIC_ALIASES[topicSlug] ?? topicSlug;
}

export function formatTopicIndex(order: number): string {
  return String(order).padStart(2, "0");
}
