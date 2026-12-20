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
  | "Users"
  | "Cpu"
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

export interface SystemTopicExtraSection {
  readonly chunk: SystemChunkId;
  readonly slug: string;
}

export interface SystemTopic {
  slug: string;
  group: SystemGroupId;
  chunk: SystemChunkId;
  readonly extraSections?: readonly SystemTopicExtraSection[];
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
  // ── Group 1: Getting Started & Brand (01–02) ──
  {
    slug: "principles",
    group: "brand",
    chunk: "brand",
    order: 1,
    titleZh: "设计原则与品质基准",
    titleEn: "Principles & Craft",
    platforms: ALL_PLATFORMS,
    iconName: "Compass",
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
      "撤销",
      "人人可用",
      "无障碍",
      "品质",
      "基准",
      "准则",
      "规范",
      "细节",
    ],
  },
  {
    slug: "identity",
    group: "brand",
    chunk: "brand",
    order: 2,
    titleZh: "品牌标志与图形",
    titleEn: "Brand & Graphics",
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
  },

  // ── Group 2: Foundations (03–10) ──
  {
    slug: "tokens",
    group: "foundations",
    chunk: "foundations-core",
    order: 3,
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
    order: 4,
    titleZh: "色彩与深色模式",
    titleEn: "Color & Dark Mode",
    platforms: ALL_PLATFORMS,
    iconName: "Palette",
    keywords: [
      "color",
      "palette",
      "neutral",
      "sand",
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
  },
  {
    slug: "typography",
    group: "foundations",
    chunk: "foundations-core",
    order: 5,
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
    order: 6,
    titleZh: "布局与密度",
    titleEn: "Layout & Density",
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
  },
  {
    slug: "shape",
    group: "foundations",
    chunk: "foundations-craft",
    order: 7,
    titleZh: "几何、阴影与层级",
    titleEn: "Shape, Elevation & Layering",
    platforms: ALL_PLATFORMS,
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
  },
  {
    slug: "materials",
    group: "foundations",
    chunk: "foundations-craft",
    order: 8,
    titleZh: "材质与玻璃",
    titleEn: "Materials",
    platforms: WEB_IOS_ANDROID,
    iconName: "Layers",
    keywords: [
      "materials",
      "glass",
      "overlay glass",
      "blur",
      "substrate",
      "floating",
      "solid",
      "材质",
      "玻璃",
      "浮层",
    ],
  },
  {
    slug: "icons",
    group: "foundations",
    chunk: "foundations-craft",
    order: 9,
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
    order: 10,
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

  // ── Group 3: Inputs & Interaction (11–14) ──
  {
    slug: "states",
    group: "inputs",
    chunk: "inputs",
    extraSections: [{ chunk: "patterns-core", slug: "loading" }],
    order: 11,
    titleZh: "交互与加载状态",
    titleEn: "States & Loading",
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
  },
  {
    slug: "keyboards",
    group: "inputs",
    chunk: "inputs",
    order: 12,
    titleZh: "键盘、焦点与指针",
    titleEn: "Keyboard & Focus",
    platforms: WEB_IOS_ANDROID,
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
  },
  {
    slug: "touch-gestures",
    group: "inputs",
    chunk: "inputs",
    order: 13,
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
    order: 14,
    titleZh: "动效与页面转场",
    titleEn: "Motion & Transitions",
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
  },

  // ── Group 4: Patterns (15–23) ──
  {
    slug: "charting",
    group: "patterns",
    chunk: "patterns-core",
    order: 15,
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
    order: 16,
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
    extraSections: [{ chunk: "inputs", slug: "sound-haptics" }],
    order: 17,
    titleZh: "反馈、通知与微声",
    titleEn: "Feedback & Acoustics",
    platforms: ALL_PLATFORMS,
    iconName: "Bell",
    keywords: [
      "feedback",
      "toast",
      "alert",
      "banner",
      "notification",
      "sound",
      "audio",
      "haptics",
      "acoustics",
      "web audio",
      "tactile",
      "反馈",
      "通知",
      "提示",
      "微声",
      "触觉",
      "音效",
      "声音",
    ],
  },
  {
    slug: "modality",
    group: "patterns",
    chunk: "patterns-core",
    extraSections: [{ chunk: "patterns-flow", slug: "undo-destructive" }],
    order: 18,
    titleZh: "弹窗、确认与容错",
    titleEn: "Modality & Recovery",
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
  },
  {
    slug: "searching",
    group: "patterns",
    chunk: "patterns-core",
    order: 19,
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
    extraSections: [{ chunk: "resilience", slug: "privacy" }],
    order: 20,
    titleZh: "设置、隐私与权限",
    titleEn: "Settings & Privacy",
    platforms: ALL_PLATFORMS,
    iconName: "Settings",
    keywords: [
      "settings",
      "preferences",
      "account",
      "unsaved",
      "danger zone",
      "privacy",
      "security",
      "permission",
      "mask",
      "secret",
      "consent",
      "trust",
      "设置",
      "偏好",
      "账户",
      "隐私",
      "权限",
      "脱敏",
      "信任",
    ],
  },
  {
    slug: "onboarding",
    group: "patterns",
    chunk: "patterns-flow",
    order: 21,
    titleZh: "引导与空状态",
    titleEn: "Onboarding & Empty",
    platforms: ALL_PLATFORMS,
    iconName: "Compass",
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
    order: 22,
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
    order: 23,
    titleZh: "生成式 AI 体验",
    titleEn: "Generative AI",
    platforms: ALL_PLATFORMS,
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
    ],
  },

  // ── Group 5: Inclusivity, Privacy & Platforms (24–27) ──
  {
    slug: "accessibility",
    group: "resilience",
    chunk: "resilience",
    order: 24,
    titleZh: "无障碍与多语言",
    titleEn: "Accessibility & I18n",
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
      "rtl",
      "i18n",
      "l10n",
      "bidi",
      "arabic",
      "localization",
      "truncation",
      "无障碍",
      "旁白",
      "适老",
      "读屏",
      "国际化",
      "从右到左",
      "多语言",
    ],
  },
  {
    slug: "printing",
    group: "resilience",
    chunk: "resilience",
    order: 25,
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
    slug: "platforms",
    group: "resilience",
    chunk: "resilience",
    order: 26,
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
      "openui",
      "ag-ui",
      "a2ui",
      "json-render",
      "webmcp",
      "channels",
      "genui",
      "devtools",
      "跨端",
      "原生",
      "交付",
    ],
  },
  {
    slug: "component-architecture",
    group: "resilience",
    chunk: "resilience",
    order: 27,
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

export const SYSTEM_CHUNK_TO_GROUP: Readonly<Record<SystemChunkId, SystemGroupId>> = {
  brand: "brand",
  "foundations-core": "foundations",
  "foundations-craft": "foundations",
  inputs: "inputs",
  "patterns-core": "patterns",
  "patterns-flow": "patterns",
  resilience: "resilience",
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
  "sound-haptics": "feedback",
  loading: "states",
  "undo-destructive": "modality",
  privacy: "settings",
  "rtl-i18n": "accessibility",
};

export function resolveSystemTopicSlug(topicSlug?: string): string | undefined {
  if (!topicSlug) return undefined;
  return LEGACY_SYSTEM_TOPIC_ALIASES[topicSlug] ?? topicSlug;
}

export function formatTopicIndex(order: number): string {
  return String(order).padStart(2, "0");
}
