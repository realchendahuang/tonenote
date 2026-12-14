export type SystemGroupId = "brand" | "foundations" | "inputs" | "patterns" | "resilience";

export type SystemPlatform = "web" | "ios" | "android" | "miniprogram";

export type SystemChunkId =
  | "brand"
  | "foundations-core"
  | "foundations-craft"
  | "inputs"
  | "patterns-core"
  | "patterns-flow"
  | "resilience";

export type SystemIconName =
  | "Compass"
  | "Stamp"
  | "Frame"
  | "Scale"
  | "SlidersHorizontal"
  | "Palette"
  | "Moon"
  | "Type"
  | "LayoutGrid"
  | "AlignJustify"
  | "Squircle"
  | "Layers"
  | "Box"
  | "Layers2"
  | "Shapes"
  | "PenLine"
  | "ToggleRight"
  | "MousePointerClick"
  | "Keyboard"
  | "Hand"
  | "Wind"
  | "ArrowLeftRight"
  | "Volume2"
  | "BarChart3"
  | "TextCursorInput"
  | "Bell"
  | "Loader2"
  | "AppWindow"
  | "Search"
  | "Settings"
  | "Undo2"
  | "Sparkles"
  | "Users"
  | "Wand2"
  | "Accessibility"
  | "Languages"
  | "Printer"
  | "ShieldCheck"
  | "Smartphone"
  | "BookOpen"
  | "Blocks"
  | "Globe";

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
  platforms: readonly SystemPlatform[];
  iconName: SystemIconName;
  keywords: readonly string[];
}

export const SYSTEM_PLATFORM_LABELS: Record<SystemPlatform, { zh: string; en: string }> = {
  web: { zh: "Web", en: "Web" },
  ios: { zh: "iOS", en: "iOS" },
  android: { zh: "Android", en: "Android" },
  miniprogram: { zh: "小程序", en: "MiniProgram" },
};

export const SYSTEM_GROUPS: readonly SystemGroupMeta[] = [
  {
    id: "brand",
    order: 1,
    titleZh: "入门与品牌",
    titleEn: "Getting Started & Brand",
    shortZh: "品牌",
    shortEn: "Brand",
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
    id: "inputs",
    order: 3,
    titleZh: "输入与交互",
    titleEn: "Inputs & Interaction",
    shortZh: "交互",
    shortEn: "Inputs",
    iconName: "MousePointerClick",
  },
  {
    id: "patterns",
    order: 4,
    titleZh: "体验模式",
    titleEn: "Patterns",
    shortZh: "模式",
    shortEn: "Patterns",
    iconName: "Blocks",
  },
  {
    id: "resilience",
    order: 5,
    titleZh: "无障碍、隐私与多端",
    titleEn: "Inclusivity & Platforms",
    shortZh: "多端",
    shortEn: "Resilience",
    iconName: "Globe",
  },
] as const;

const ALL_PLATFORMS: readonly SystemPlatform[] = ["web", "ios", "android", "miniprogram"];
const WEB_IOS_ANDROID: readonly SystemPlatform[] = ["web", "ios", "android"];

export const SYSTEM_TOPICS: readonly SystemTopic[] = [
  // ── Group 1: Getting Started & Brand (01–04) ──
  {
    slug: "principles",
    group: "brand",
    chunk: "brand",
    order: 1,
    titleZh: "设计原则",
    titleEn: "Principles",
    platforms: ALL_PLATFORMS,
    iconName: "Compass",
    keywords: [
      "principles",
      "philosophy",
      "90/9/1",
      "restraint",
      "brand",
      "workspace",
      "原则",
      "克制",
      "展陈",
      "工作台",
    ],
  },
  {
    slug: "identity",
    group: "brand",
    chunk: "brand",
    order: 2,
    titleZh: "品牌与标志",
    titleEn: "Brand & App Icons",
    platforms: ALL_PLATFORMS,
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
      "留白",
      "标志",
      "印章",
      "图标",
    ],
  },
  {
    slug: "graphics",
    group: "brand",
    chunk: "brand",
    order: 3,
    titleZh: "图形与图片",
    titleEn: "Graphics & Images",
    platforms: ALL_PLATFORMS,
    iconName: "Frame",
    keywords: [
      "graphics",
      "images",
      "grid",
      "reticle",
      "screenshot",
      "illustration",
      "辅助图形",
      "影像",
      "截图",
      "网格",
    ],
  },
  {
    slug: "redlines",
    group: "brand",
    chunk: "brand",
    order: 4,
    titleZh: "品质基准",
    titleEn: "Craft Standards",
    platforms: ALL_PLATFORMS,
    iconName: "Scale",
    keywords: [
      "craft",
      "standards",
      "benchmarks",
      "quality",
      "redlines",
      "charter",
      "rules",
      "品质",
      "基准",
      "准则",
      "规范",
      "细节",
    ],
  },

  // ── Group 2: Foundations (05–16) ──
  {
    slug: "tokens",
    group: "foundations",
    chunk: "foundations-core",
    order: 5,
    titleZh: "Token 与换肤",
    titleEn: "Tokens & Theming",
    platforms: ALL_PLATFORMS,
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
  },
  {
    slug: "color",
    group: "foundations",
    chunk: "foundations-core",
    order: 6,
    titleZh: "色彩",
    titleEn: "Color",
    platforms: ALL_PLATFORMS,
    iconName: "Palette",
    keywords: [
      "color",
      "palette",
      "sand",
      "flexoki",
      "semantic",
      "contrast",
      "wcag",
      "hex",
      "色彩",
      "配色",
      "中性灰",
    ],
  },
  {
    slug: "dark-mode",
    group: "foundations",
    chunk: "foundations-core",
    order: 7,
    titleZh: "深色模式",
    titleEn: "Dark Mode",
    platforms: ALL_PLATFORMS,
    iconName: "Moon",
    keywords: [
      "dark",
      "light",
      "polarity",
      "theme",
      "obsidian",
      "contrast",
      "深色",
      "暗色",
      "夜间模式",
    ],
  },
  {
    slug: "typography",
    group: "foundations",
    chunk: "foundations-core",
    order: 8,
    titleZh: "字体与排版",
    titleEn: "Typography",
    platforms: ALL_PLATFORMS,
    iconName: "Type",
    keywords: [
      "typography",
      "font",
      "inter",
      "instrument-sans",
      "ibm-plex",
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
  },
  {
    slug: "layout",
    group: "foundations",
    chunk: "foundations-core",
    order: 9,
    titleZh: "布局与间距",
    titleEn: "Layout & Spacing",
    platforms: ALL_PLATFORMS,
    iconName: "LayoutGrid",
    keywords: [
      "layout",
      "spacing",
      "grid",
      "breakpoints",
      "gutter",
      "65ch",
      "container",
      "布局",
      "间距",
      "栅格",
      "行宽",
    ],
  },
  {
    slug: "density",
    group: "foundations",
    chunk: "foundations-core",
    order: 10,
    titleZh: "信息密度",
    titleEn: "Density",
    platforms: WEB_IOS_ANDROID,
    iconName: "AlignJustify",
    keywords: [
      "density",
      "compact",
      "spacious",
      "rhythm",
      "height",
      "productivity",
      "密度",
      "紧凑",
      "宽松",
    ],
  },
  {
    slug: "shape",
    group: "foundations",
    chunk: "foundations-craft",
    order: 11,
    titleZh: "圆角与边框",
    titleEn: "Shape & Borders",
    platforms: ALL_PLATFORMS,
    iconName: "Squircle",
    keywords: [
      "shape",
      "radius",
      "squircle",
      "g2",
      "concentric",
      "border",
      "圆角",
      "边框",
      "曲率",
      "同心",
    ],
  },
  {
    slug: "materials",
    group: "foundations",
    chunk: "foundations-craft",
    order: 12,
    titleZh: "材质与玻璃",
    titleEn: "Materials",
    platforms: WEB_IOS_ANDROID,
    iconName: "Layers",
    keywords: [
      "materials",
      "glass",
      "liquid glass",
      "blur",
      "substrate",
      "vessel",
      "lens",
      "floating",
      "材质",
      "玻璃",
      "浮层",
    ],
  },
  {
    slug: "elevation",
    group: "foundations",
    chunk: "foundations-craft",
    order: 13,
    titleZh: "阴影与层级",
    titleEn: "Elevation & Shadows",
    platforms: ALL_PLATFORMS,
    iconName: "Box",
    keywords: [
      "elevation",
      "shadow",
      "depth",
      "specular",
      "highlight",
      "阴影",
      "海拔",
      "高光",
      "轮廓影",
    ],
  },
  {
    slug: "layering",
    group: "foundations",
    chunk: "foundations-craft",
    order: 14,
    titleZh: "堆叠层级",
    titleEn: "Layering & Z-Index",
    platforms: WEB_IOS_ANDROID,
    iconName: "Layers2",
    keywords: [
      "layering",
      "z-index",
      "stacking",
      "scrim",
      "modal",
      "popover",
      "toast",
      "tooltip",
      "堆叠",
      "层级",
    ],
  },
  {
    slug: "icons",
    group: "foundations",
    chunk: "foundations-craft",
    order: 15,
    titleZh: "图标与符号",
    titleEn: "Icons & Symbols",
    platforms: ALL_PLATFORMS,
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
  },
  {
    slug: "writing",
    group: "foundations",
    chunk: "foundations-craft",
    order: 16,
    titleZh: "文案与格式",
    titleEn: "Writing & Format",
    platforms: ALL_PLATFORMS,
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
  },

  // ── Group 3: Inputs & Interaction (17–23) ──
  {
    slug: "states",
    group: "inputs",
    chunk: "inputs",
    order: 17,
    titleZh: "交互状态",
    titleEn: "Interaction States",
    platforms: ALL_PLATFORMS,
    iconName: "ToggleRight",
    keywords: [
      "states",
      "hover",
      "active",
      "disabled",
      "loading",
      "error",
      "selected",
      "状态",
      "交互状态",
      "锁宽",
    ],
  },
  {
    slug: "focus-pointer",
    group: "inputs",
    chunk: "inputs",
    order: 18,
    titleZh: "焦点与指针",
    titleEn: "Focus & Pointer",
    platforms: WEB_IOS_ANDROID,
    iconName: "MousePointerClick",
    keywords: [
      "focus",
      "pointer",
      "cursor",
      "selection",
      "context menu",
      "focus-visible",
      "聚焦",
      "指针",
      "选择",
      "右键",
    ],
  },
  {
    slug: "keyboards",
    group: "inputs",
    chunk: "inputs",
    order: 19,
    titleZh: "键盘与快捷键",
    titleEn: "Keyboards",
    platforms: WEB_IOS_ANDROID,
    iconName: "Keyboard",
    keywords: [
      "keyboard",
      "shortcut",
      "kbd",
      "ime",
      "composing",
      "a11y",
      "键盘",
      "快捷键",
      "输入法",
    ],
  },
  {
    slug: "touch-gestures",
    group: "inputs",
    chunk: "inputs",
    order: 20,
    titleZh: "触控与手势",
    titleEn: "Touch & Gestures",
    platforms: ALL_PLATFORMS,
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
  },
  {
    slug: "motion",
    group: "inputs",
    chunk: "inputs",
    order: 21,
    titleZh: "动态效果",
    titleEn: "Motion",
    platforms: ALL_PLATFORMS,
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
      "动效",
      "弹簧",
    ],
  },
  {
    slug: "transitions",
    group: "inputs",
    chunk: "inputs",
    order: 22,
    titleZh: "页面转场",
    titleEn: "Page Transitions",
    platforms: ALL_PLATFORMS,
    iconName: "ArrowLeftRight",
    keywords: [
      "transitions",
      "page transition",
      "view transition",
      "route",
      "navigation",
      "drill-in",
      "sibling",
      "页面切换",
      "页面转场",
      "路由转场",
    ],
  },
  {
    slug: "sound-haptics",
    group: "inputs",
    chunk: "inputs",
    order: 23,
    titleZh: "音效与触感",
    titleEn: "Audio & Haptics",
    platforms: WEB_IOS_ANDROID,
    iconName: "Volume2",
    keywords: [
      "sound",
      "audio",
      "haptics",
      "acoustics",
      "web audio",
      "tactile",
      "微声",
      "触觉",
      "音效",
      "声音",
    ],
  },

  // ── Group 4: Patterns (24–34) ──
  {
    slug: "charting",
    group: "patterns",
    chunk: "patterns-core",
    order: 24,
    titleZh: "数据可视化",
    titleEn: "Charting Data",
    platforms: ALL_PLATFORMS,
    iconName: "BarChart3",
    keywords: [
      "chart",
      "charting",
      "dataviz",
      "graph",
      "heatmap",
      "diverging",
      "数据可视化",
      "图表",
    ],
  },
  {
    slug: "entering-data",
    group: "patterns",
    chunk: "patterns-core",
    order: 25,
    titleZh: "表单与输入",
    titleEn: "Entering Data",
    platforms: ALL_PLATFORMS,
    iconName: "TextCursorInput",
    keywords: ["form", "input", "validation", "entering data", "field", "表单", "数据输入", "校验"],
  },
  {
    slug: "feedback",
    group: "patterns",
    chunk: "patterns-core",
    order: 26,
    titleZh: "反馈与通知",
    titleEn: "Feedback & Alerts",
    platforms: ALL_PLATFORMS,
    iconName: "Bell",
    keywords: ["feedback", "toast", "alert", "banner", "notification", "反馈", "通知", "提示"],
  },
  {
    slug: "loading",
    group: "patterns",
    chunk: "patterns-core",
    order: 27,
    titleZh: "加载策略",
    titleEn: "Loading",
    platforms: ALL_PLATFORMS,
    iconName: "Loader2",
    keywords: [
      "loading",
      "skeleton",
      "optimistic",
      "progress",
      "spinner",
      "cls",
      "加载",
      "骨架屏",
      "进度条",
    ],
  },
  {
    slug: "modality",
    group: "patterns",
    chunk: "patterns-core",
    order: 28,
    titleZh: "弹窗与浮层",
    titleEn: "Modality",
    platforms: ALL_PLATFORMS,
    iconName: "AppWindow",
    keywords: [
      "modality",
      "modal",
      "dialog",
      "sheet",
      "drawer",
      "popover",
      "fullscreen",
      "模态",
      "弹窗",
      "抽屉",
    ],
  },
  {
    slug: "searching",
    group: "patterns",
    chunk: "patterns-core",
    order: 29,
    titleZh: "搜索与命令",
    titleEn: "Searching",
    platforms: ALL_PLATFORMS,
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
  },
  {
    slug: "settings",
    group: "patterns",
    chunk: "patterns-flow",
    order: 30,
    titleZh: "设置与偏好",
    titleEn: "Settings",
    platforms: ALL_PLATFORMS,
    iconName: "Settings",
    keywords: [
      "settings",
      "preferences",
      "account",
      "unsaved",
      "danger zone",
      "设置",
      "偏好",
      "账户",
    ],
  },
  {
    slug: "undo-destructive",
    group: "patterns",
    chunk: "patterns-flow",
    order: 31,
    titleZh: "撤销与容错",
    titleEn: "Undo & Destructive",
    platforms: ALL_PLATFORMS,
    iconName: "Undo2",
    keywords: [
      "undo",
      "redo",
      "destructive",
      "confirm",
      "delete",
      "archive",
      "safety",
      "撤销",
      "容错",
      "删除确认",
    ],
  },
  {
    slug: "onboarding",
    group: "patterns",
    chunk: "patterns-flow",
    order: 32,
    titleZh: "引导与空状态",
    titleEn: "Onboarding & Empty",
    platforms: ALL_PLATFORMS,
    iconName: "Sparkles",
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
  },
  {
    slug: "collaboration",
    group: "patterns",
    chunk: "patterns-flow",
    order: 33,
    titleZh: "协作、分享与文件",
    titleEn: "Collaboration",
    platforms: ALL_PLATFORMS,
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
  },
  {
    slug: "generative-ai",
    group: "patterns",
    chunk: "patterns-flow",
    order: 34,
    titleZh: "生成式 AI 体验",
    titleEn: "Generative AI",
    platforms: ALL_PLATFORMS,
    iconName: "Wand2",
    keywords: [
      "ai",
      "generative",
      "agent",
      "streaming",
      "reasoning",
      "tool call",
      "diff",
      "approval",
      "生成式",
      "智能体",
    ],
  },

  // ── Group 5: Inclusivity, Privacy & Platforms (35–40) ──
  {
    slug: "accessibility",
    group: "resilience",
    chunk: "resilience",
    order: 35,
    titleZh: "无障碍与系统偏好",
    titleEn: "Accessibility",
    platforms: ALL_PLATFORMS,
    iconName: "Accessibility",
    keywords: [
      "accessibility",
      "a11y",
      "aria",
      "wcag",
      "voiceover",
      "reduced motion",
      "contrast",
      "无障碍",
      "旁白",
      "适老",
      "读屏",
    ],
  },
  {
    slug: "rtl-i18n",
    group: "resilience",
    chunk: "resilience",
    order: 36,
    titleZh: "多语言与排版方向",
    titleEn: "RTL & I18n",
    platforms: ALL_PLATFORMS,
    iconName: "Languages",
    keywords: [
      "rtl",
      "i18n",
      "l10n",
      "bidi",
      "arabic",
      "localization",
      "truncation",
      "国际化",
      "从右到左",
      "多语言",
    ],
  },
  {
    slug: "printing",
    group: "resilience",
    chunk: "resilience",
    order: 37,
    titleZh: "打印与离线",
    titleEn: "Printing & Offline",
    platforms: WEB_IOS_ANDROID,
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
  },
  {
    slug: "privacy",
    group: "resilience",
    chunk: "resilience",
    order: 38,
    titleZh: "隐私、权限与信任",
    titleEn: "Privacy & Trust",
    platforms: ALL_PLATFORMS,
    iconName: "ShieldCheck",
    keywords: [
      "privacy",
      "security",
      "permission",
      "mask",
      "secret",
      "consent",
      "trust",
      "隐私",
      "权限",
      "脱敏",
      "信任",
    ],
  },
  {
    slug: "platforms",
    group: "resilience",
    chunk: "resilience",
    order: 39,
    titleZh: "多端适配",
    titleEn: "Platforms & Delivery",
    platforms: ALL_PLATFORMS,
    iconName: "Smartphone",
    keywords: [
      "platforms",
      "native",
      "swiftui",
      "compose",
      "miniprogram",
      "wxss",
      "dtcg",
      "figma",
      "mcp",
      "跨端",
      "原生",
      "交付",
    ],
  },
  {
    slug: "component-architecture",
    group: "resilience",
    chunk: "resilience",
    order: 40,
    titleZh: "组件架构",
    titleEn: "Component Architecture",
    platforms: ALL_PLATFORMS,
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
      "a11y",
      "registry",
      "组件架构",
      "组合",
      "多态",
      "受控",
      "非受控",
      "数据属性",
      "源码归属",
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

export function formatTopicIndex(order: number): string {
  return String(order).padStart(2, "0");
}
