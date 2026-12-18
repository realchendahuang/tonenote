/* ==========================================================================
 * Tone UI · Single-Source Static Site Metadata, Route Enumeration & Assets
 *
 * Pure build-time metadata module consumed by `scripts/build-registry.ts` and
 * `scripts/prerender-static.ts`. Zero runtime server / Cloudflare Worker deps.
 * ========================================================================== */

import {
  COMPONENT_CATALOG_INDEX,
  findComponentIndexEntry,
} from "../apps/web/src/components/docs/catalog-index.ts";
import {
  ACTIVE_LOCALE_PREFIX_REGEX,
  ACTIVE_SITE_LOCALES,
  blendHexColors,
  computeWcagContrast,
  DEFAULT_SITE_LOCALE,
  getThemeCluster,
  getToneLocaleMeta,
  isActiveSiteLocale,
  normalizeHexOrNull,
  pickReadableForeground,
  stripToneLocalePrefix,
  THEME_CLUSTER_IDS,
  TONE_AUDIT_RULES_CATALOG,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_UI_DISPLAY_VERSION,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
  type Locale,
  type SystemManifestIndexEntry,
  type ThemeClusterId,
  type ToneLocaleDirection,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";
import {
  buildAiPageSeo,
  buildComponentDetailSeo,
  COMPARISONS_GENUI_PAGE_SEO,
  COMPARISONS_PAGE_SEO,
  type FullLocaleTextMap,
  resolveSystemTopicSeo,
  SHOWCASE_PAGE_SEO,
} from "./site-meta-i18n.ts";

export const CANONICAL_PRODUCTION_ORIGIN = "https://tonenote.chendahuang.com";
export const SITE_META_DATE_MODIFIED = "2026-12-18";
export const TONE_UI_GITHUB_REPO = "https://github.com/realchendahuang/tonenote";
export const TONE_UI_MIT_LICENSE_URL = "https://opensource.org/licenses/MIT";

export interface SystemTopicSeoEntry {
  readonly slug: string;
  readonly zhTitle: string;
  readonly enTitle: string;
  readonly zhDescription: string;
  readonly enDescription: string;
}

export const SYSTEM_TOPIC_SEO: readonly SystemTopicSeoEntry[] = [
  // Group 1 · Getting Started & Brand (4)
  {
    slug: "principles",
    zhTitle: "设计原则",
    enTitle: "Principles",
    zhDescription:
      "以「简约不简单，克制不放肆」为总纲的 Tone UI 十条核心设计原则：奥卡姆剃刀、关注点分离、高频外露高阶收纳、留白材质、90/9/1 焦点、识别优于回忆与交互易用对比指南。",
    enDescription:
      "Tone UI's 10 core design principles—guided by 'Simple, not simplistic; restrained, not loud'—covering Occam's Razor, separation of concerns, progressive disclosure, visual order, conventions, forgiveness, and accessibility with live comparisons.",
  },
  {
    slug: "identity",
    zhTitle: "品牌与标志",
    enTitle: "Brand & App Icons",
    zhDescription:
      "不依赖字母的 Apple G² 徽标、0.25× 安全留白、最小尺寸、组合方式与浅色/深色/单色 Brand Kit 素材。",
    enDescription:
      "Letter-agnostic Apple G² architectural emblem, 0.25x clearspace, minimum sizing, lockup geometry, and light/dark/mono Brand Kit assets.",
  },
  {
    slug: "graphics",
    zhTitle: "图形与图片",
    enTitle: "Graphics & Images",
    zhDescription:
      "网格背景、四角定位线、1.5px 单色空状态插画、浅底截图加描边防融进背景，以及深色模式下压暗配图。",
    enDescription:
      "Precision optical grids, corner crosshairs, 1.5px monochrome empty illustrations, screenshot shadow-border framing, and dark-mode image dimming.",
  },
  {
    slug: "redlines",
    zhTitle: "品质基准",
    enTitle: "Craft Standards",
    zhDescription:
      "10 项精选品质基准：90/9/1 色彩分配、同心圆角、浮层玻璃边界、三档字重、等宽数字、锁宽加载、动词文案、双环焦点、≤250ms 动效与暖黑顶高光。",
    enDescription:
      "Ten curated craft standards covering 90/9/1 color balance, concentric radii, overlay glass boundaries, three-tier weights, tabular figures, width-locked loading, concrete copy, focus rings, <=250ms motion, and warm dark elevation.",
  },
  // Group 2 · Foundations (12)
  {
    slug: "tokens",
    zhTitle: "Token 与换肤",
    enTitle: "Tokens & Theming",
    zhDescription:
      "Primitive → Semantic → Component 三层单向引用、按用途命名变量、OKLCH 动态换肤与 shadcn/ui 变量映射。",
    enDescription:
      "Three-tier Primitive → Semantic → Component token architecture, intent naming, dynamic OKLCH brand derivation, and shadcn/ui mapping.",
  },
  {
    slug: "color",
    zhTitle: "色彩",
    enTitle: "Color",
    zhDescription:
      "90% Radix Sand 14 档暖中性灰、9% 四级文字深浅、1% 纯墨单色 / OKLCH 品牌强调色与 5 组 WCAG 2.1 AA 状态色。",
    enDescription:
      "90% Radix Sand 14-step warm neutrals, 9% monochrome ink hierarchy, 1% Pure Ink Monochrome / OKLCH brand accent, and 5 WCAG 2.1 AA semantic status palettes.",
  },
  {
    slug: "dark-mode",
    zhTitle: "深色模式",
    enTitle: "Dark Mode",
    zhDescription:
      "不是简单反色的暖黑分层（#111110 → #151514 → #222220）、层级越高底色越亮、1px 顶部高光，浅深色对比度均达标。",
    enDescription:
      "Calibrated warm-obsidian elevation (#111110 → #151514 → #222220), dark-mode luminance lifting, 1px top specular rims, and dual-mode contrast parity.",
  },
  {
    slug: "typography",
    zhTitle: "字体与排版",
    enTitle: "Typography",
    zhDescription:
      "精选大厂可变双语字体方案：默认小米 MiSans VF，支持一键切换华为鸿蒙 HarmonyOS Sans / OPPO Sans 4.0 / 系统原生苹方，搭配 Instrument Sans、Inter v4.1 opsz 与 IBM Plex Mono。",
    enDescription:
      "Curated flagship bilingual typography: MiSans VF default with switchable HarmonyOS Sans, OPPO Sans 4.0, and OS Native presets paired with Instrument Sans, Inter v4.1 opsz, and IBM Plex Mono.",
  },
  {
    slug: "layout",
    zhTitle: "布局与间距",
    enTitle: "Layout & Spacing",
    zhDescription:
      "4px 基准间距、6 档响应式断点、4/8/12 栏栅格、容器最大宽度、65ch 阅读行宽与多端安全区。",
    enDescription:
      "4px spacing ladder, 6 responsive breakpoints, 4/8/12-column grids, container bounds, 65ch prose measure, and cross-platform safe areas.",
  },
  {
    slug: "density",
    zhTitle: "信息密度",
    enTitle: "Density",
    zhDescription:
      "通过 data-tone-density 控制三档信息密度（紧凑 / 默认 / 宽松），保持同页节奏一致。",
    enDescription:
      "Container-scoped three-tier information density (compact, default, spacious) controlling height, row rhythm, and card padding consistently.",
  },
  {
    slug: "shape",
    zhTitle: "圆角与边框",
    enTitle: "Shape & Borders",
    zhDescription:
      "Apple G² 连续曲率 superellipse(1.75)、5 档圆角、同心圆角公式 R_inner = max(2px, R_outer - pad) 与 4 档描边。",
    enDescription:
      "Apple G² continuous squircle geometry (superellipse(1.75)), locked 5-step radius ladder, concentric nesting math, and 4 hairline border tiers.",
  },
  {
    slug: "materials",
    zhTitle: "材质与玻璃",
    enTitle: "Materials",
    zhDescription:
      "常规布局保持实色中性面板，浮层使用 3 种纯 CSS 磨砂玻璃（.tone-glass-bar / .tone-glass-floating / .tone-glass-pill-active），并在低透明或高对比环境下自动退回实色。",
    enDescription:
      "Opaque neutral layout panels paired with 3 overlay-only pure-CSS glass primitives (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) and automatic solid fallback.",
  },
  {
    slug: "elevation",
    zhTitle: "阴影与层级",
    enTitle: "Elevation & Shadows",
    zhDescription: "5 档层级阴影：浅色下用暖灰描边投影，深色下用 1px 顶部高光来拉开层次。",
    enDescription:
      "Five elevation levels pairing warm-ink Shadow-Borders in light mode with subtle 1px top specular catchlights in dark mode.",
  },
  {
    slug: "layering",
    zhTitle: "堆叠层级",
    enTitle: "Layering & Z-Index",
    zhDescription:
      "8 档语义 Z-Index（0 → 80）与遮罩规则，确保 Popover(60) 永远叠在 Modal(50) 上方不被裁切。",
    enDescription:
      "Eight semantic z-index tiers (0 to 80) and scrim rules ensuring popovers (60) layer cleanly above modals (50) without clipping.",
  },
  {
    slug: "icons",
    zhTitle: "图标与符号",
    enTitle: "Icons & Symbols",
    zhDescription:
      "任意尺寸保持 1.5px 描边、5 档大小、3 种填充形态（线框 / 双色 / 实心）与 32 组 Lucide / SF Symbols / Material 对应表。",
    enDescription:
      "Constant 1.5px optical stroke icons across 5 sizes, 3 visual weights (outline, duotone, filled), and 32 Lucide / SF Symbols / Material mappings.",
  },
  {
    slug: "writing",
    zhTitle: "文案与格式",
    enTitle: "Writing & Format",
    zhDescription:
      "直接、准确、不吵闹的界面文案、动词对照表、三段式报错，以及标准减号 −、空值 — 和中英文数字缩写。",
    enDescription:
      "Direct, precise, calm UX writing, concrete verb vocabulary, three-part errors, true minus signs, em-dash fallbacks, and localized compact numbers.",
  },
  // Group 3 · Inputs & Interaction (7)
  {
    slug: "states",
    zhTitle: "交互状态",
    enTitle: "Interaction States",
    zhDescription:
      "8 种交互状态（rest / hover / selected / focus-visible / active / error / loading / disabled）、优先级顺序与加载时不抖动宽度的按钮。",
    enDescription:
      "Complete 8-state control matrix, precedence rules, and width-locked loading buttons that prevent layout shift.",
  },
  {
    slug: "focus-pointer",
    zhTitle: "焦点与指针",
    enTitle: "Focus & Pointer",
    zhDescription:
      "双环 :focus-visible 键盘焦点、避免触屏 hover 卡住不消、多选高亮与右键菜单光标提示。",
    enDescription:
      "Double-ring :focus-visible keyboard focus, coarse-pointer hover hygiene, multi-selection highlights, and context menu pointer cues.",
  },
  {
    slug: "keyboards",
    zhTitle: "键盘与快捷键",
    enTitle: "Keyboards",
    zhDescription:
      "通用快捷键（⌘K / / / Esc 逐层关闭 / ↑↓ 切换）、弹窗焦点管理，以及中文输入法拼字时按回车不误提交。",
    enDescription:
      "Global keyboard conventions (⌘K, /, layered Esc, arrow navigation), focus trapping, and CJK IME isComposing submission guards.",
  },
  {
    slug: "touch-gestures",
    zhTitle: "触控与手势",
    enTitle: "Touch & Gestures",
    zhDescription:
      "移动端 ≥44×44px 透明外扩点击区（.tone-touch-target）、滑动确认与拖拽排序防误触。",
    enDescription:
      "Minimum 44x44px coarse-pointer touch targets (.tone-touch-target), slide-to-confirm intent gates, and reorder gestures.",
  },
  {
    slug: "motion",
    zhTitle: "动态效果",
    enTitle: "Motion",
    zhDescription:
      "单源物理弹簧与加速退场曲线（常规 ≤250ms）、零依赖 WAAPI motion-kit、首帧反应力与 12 条运行时动效安检。",
    enDescription:
      "Single-source spring physics & accelerating exits (<=250ms), zero-dependency WAAPI motion-kit, first-frame responsiveness, and 12 runtime motion accident checks.",
  },
  {
    slug: "transitions",
    zhTitle: "页面转场",
    enTitle: "Page Transitions",
    zhDescription:
      "页面转场规则：顶栏与侧栏保持不动、同级页面 180ms 淡入、下钻与返回轻移 14px，支持 View Transitions API 与多端映射。",
    enDescription:
      "Spatial navigation transitions: anchored chrome with zero redraw, 180ms sibling cross-fade, 14px hierarchical drill-in/back, View Transitions API, and cross-platform mapping.",
  },
  {
    slug: "sound-haptics",
    zhTitle: "音效与触感",
    enTitle: "Audio & Haptics",
    zhDescription:
      "默认静音、可手动开启的 6 种 8–24ms Web Audio 提示音（25ms 内防连发），并对应 iOS / Android 原生触感。",
    enDescription:
      "Opt-in zero-asset Web Audio micro-acoustics (6 cues, 8–24ms, 25ms throttle) mapped 1:1 to iOS and Android native haptics.",
  },
  // Group 4 · Patterns (11)
  {
    slug: "charting",
    zhTitle: "数据可视化",
    enTitle: "Charting Data",
    zhDescription:
      "8 色分类、5 阶顺序与 3 阶发散图配色，兼顾色弱区分、去掉多余装饰，并用 tabular-nums 对齐数字。",
    enDescription:
      "Categorical (8), sequential (5), and diverging (3) chart palettes with color-blind dual encoding, clean grids, and tabular numbers.",
  },
  {
    slug: "entering-data",
    zhTitle: "表单与输入",
    enTitle: "Entering Data",
    zhDescription: "表单分组与排版、失焦报错且修改时立刻消错的校验时机，以及更克制的选填项标注。",
    enDescription:
      "Form hierarchy, Reward Early / Punish Late validation timing (onBlur error, live onChange recovery), and minimal optional-field labeling.",
  },
  {
    slug: "feedback",
    zhTitle: "反馈与通知",
    enTitle: "Feedback & Alerts",
    zhDescription:
      "4 类反馈选型：就地提示（Inline Alert）、页顶横幅（Banner）、轻提示（Toast）与阻断确认弹窗（ConfirmDialog）。",
    enDescription:
      "Four-tier feedback escalation tree defining clear boundaries across Inline Alerts, top Banners, transient Toasts, and blocking Dialogs.",
  },
  {
    slug: "loading",
    zhTitle: "加载策略",
    enTitle: "Loading",
    zhDescription:
      "按耗时分 4 档处理：<150ms 先响应、提交按钮锁定宽度防抖动、与真实布局同尺寸的骨架屏，以及确定进度指示。",
    enDescription:
      "Duration-tiered loading patterns: <150ms optimistic updates, width-locked button spinners, layout-matched skeletons, and determinate progress.",
  },
  {
    slug: "modality",
    zhTitle: "弹窗与浮层",
    enTitle: "Modality",
    zhDescription:
      "按打断程度选择气泡浮层、抽屉、对话框或全屏模式，配合完整的焦点管理与 Esc 关闭。",
    enDescription:
      "Choosing presentation surfaces by interruption level — Popover, Sheet/Drawer, Dialog, and full-screen focus — with clean Esc dismissal.",
  },
  {
    slug: "searching",
    zhTitle: "搜索与命令",
    enTitle: "Searching",
    zhDescription: "即时过滤、全局 ⌘K 命令面板、关键词高亮、分组筛选，以及无结果时给出下一步建议。",
    enDescription:
      "Instant filtering, global ⌘K command menus, match highlighting, scoped groups, and constructive zero-result recovery states.",
  },
  {
    slug: "settings",
    zhTitle: "设置与偏好",
    enTitle: "Settings",
    zhDescription:
      "设置项分组方式、开关即时生效、敏感配置用底部保存栏确认，以及单独隔离的危险操作区。",
    enDescription:
      "Structured settings architecture separating instant-save switches from explicit save bars with unsaved-change prompts and isolated danger zones.",
  },
  {
    slug: "undo-destructive",
    zhTitle: "撤销与容错",
    enTitle: "Undo & Destructive",
    zhDescription:
      "三级保护：可撤销操作直接执行配轻提示撤销、一般删除弹确认框并默认聚焦取消、高风险删除要求输入名称或滑动确认。",
    enDescription:
      "Three-tier destructive safeguards: instant Toast Undo for reversible actions, Cancel-focused ConfirmDialog, and typed/slide confirmation for high-risk deletion.",
  },
  {
    slug: "onboarding",
    zhTitle: "引导与空状态",
    enTitle: "Onboarding & Empty",
    zhDescription:
      "空状态结构（1.5px 图形 + 一句说明 + 一个主按钮）、功能逐步展开与不打扰的引导提示。",
    enDescription:
      "Empty-state formula (1.5px illustration, one factual line, single action), progressive disclosure, and restrained contextual guidance.",
  },
  {
    slug: "collaboration",
    zhTitle: "协作、分享与文件",
    enTitle: "Collaboration",
    zhDescription: "多人头像堆叠与在线状态、按角色控权的分享面板、复制链接即时反馈与上传导出进度。",
    enDescription:
      "Presence avatar stacks, role-based sharing controls, instant link-copy feedback, and structured file upload/export states.",
  },
  {
    slug: "generative-ai",
    zhTitle: "生成式 AI 体验",
    enTitle: "Generative AI",
    zhDescription:
      "独立 --tone-ai 紫靛语义、流式思考与工具调用卡片、高风险 Diff 人工确认，以及 GenUI 2.0 受约束界面规范（59 组件目录、dirtyPaths、W3C WebMCP、OpenUI/AG-UI/A2UI 与 8 路 IM/Email 渠道）。",
    enDescription:
      "Dedicated --tone-ai semantic palette, non-hijacking streaming reasoning and tool calls, HITL Diff approvals, and Constrained GenUI 2.0 architecture (59-component allowlist, dirtyPaths, W3C WebMCP, OpenUI/AG-UI/A2UI & 8 IM/Email channels).",
  },
  // Group 5 · Inclusivity, Privacy & Platforms (6)
  {
    slug: "accessibility",
    zhTitle: "无障碍与系统偏好",
    enTitle: "Accessibility",
    zhDescription:
      "WCAG 2.1 AA/AAA 对比度、ARIA 实时播报（polite 与 alert），以及减弱动效、降低透明、高对比、强制色四种系统偏好适配。",
    enDescription:
      "WCAG 2.1 contrast, ARIA live regions (polite vs alert), and graceful degradation across reduced-motion, reduced-transparency, contrast:more, and forced-colors.",
  },
  {
    slug: "rtl-i18n",
    zhTitle: "多语言与排版方向",
    enTitle: "RTL & I18n",
    zhDescription:
      "CSS 逻辑属性左右镜像、方向性图标自动翻转（对勾与时钟保持不翻），以及德语/俄语文本拉长 35% 不撑破布局。",
    enDescription:
      "CSS logical property mirroring, selective directional icon flipping (keeping checkmarks and clocks invariant), and +35% expansion truncation guards.",
  },
  {
    slug: "printing",
    zhTitle: "打印与离线",
    enTitle: "Printing & Offline",
    zhDescription:
      "@media print 隐藏玻璃和阴影输出白底黑字、避免分页切断卡片，以及离线只读提示、本地修改队列与重试状态。",
    enDescription:
      "@media print white-paper styling (.tone-no-print & break-inside: avoid) paired with offline read-only banners, local edit queues, and retry controls.",
  },
  {
    slug: "privacy",
    zhTitle: "隐私、权限与信任",
    enTitle: "Privacy & Trust",
    zhDescription:
      "API Key 和手机号默认打码并在查看后自动重新打码、权限弹窗拒绝与同意同等显眼，以及可随时关闭的数据/AI 授权开关。",
    enDescription:
      "Masked-by-default credentials with auto-remask timers, contextual permission prompts with equal-weight Decline, and reversible telemetry/AI switches.",
  },
  {
    slug: "platforms",
    zhTitle: "多端适配",
    enTitle: "Platforms & Delivery",
    zhDescription:
      "一份源配置同步输出 Web Tailwind/shadcn、59 组件原生 GenUI 包（iOS SwiftUI / Android Compose / 微信小程序）、W3C DTCG、Figma Variables、OpenUI/A2UI 1.0 目录与 8 路 IM/Email 卡片编译。",
    enDescription:
      "Single-source static delivery across Web Tailwind/shadcn, 59-component native GenUI packages (SwiftUI, Jetpack Compose, WeChat Mini Program), W3C DTCG, Figma Variables, OpenUI/A2UI 1.0 catalogs, and 8 IM/Email channel compilers.",
  },
  {
    slug: "component-architecture",
    zhTitle: "组件架构",
    enTitle: "Component Architecture",
    zhDescription:
      "吸收并本地化 components.build 工程规范：组合优先、data-slot 与 data-state 契约、Base UI render 多态渲染、受控与非受控双模式、toneCn 样式优先级、类型透传与源码归属。",
    enDescription:
      "Tone UI component engineering specification absorbing components.build: compound composition, data-slot & data-state contracts, Base UI render polymorphism, controllable state, toneCn styling precedence, TypeScript HTML forwarding, and registry ownership.",
  },
] as const;

export const SYSTEM_TOPIC_SEO_MAP = new Map<string, SystemTopicSeoEntry>(
  SYSTEM_TOPIC_SEO.map((entry) => [entry.slug, entry])
);

export type StaticSeoRouteBucket =
  | "home"
  | "system"
  | "components"
  | "ai"
  | "showcase"
  | "comparisons"
  | "about";

/**
 * Determines whether a `(locale, bucket)` pair ships full native copy and
 * should be indexed independently (`index,follow`, self-canonical, emitted in
 * `sitemap.xml` and `hreflang`).
 *
 * - Core routes (`/`, `/system*`, `/components*`, `/ai`, `/showcase`, `/about`)
 *   ship full 10-locale native copy via the static content engine.
 * - `/comparisons` and `/comparisons/genui` ship concise bilingual (`en` / `zh`)
 *   editorial matrices; the other 8 locales remain statically prerendered for
 *   smooth locale switching, but emit `noindex,follow` + canonical pointing to
 *   `/en/...` and are omitted from `sitemap.xml` and `hreflang`.
 */
export function hasIndexablePageLocalization(
  locale: Locale,
  bucket: StaticSeoRouteBucket
): boolean {
  if (bucket === "comparisons") {
    return locale === "en" || locale === "zh";
  }
  return true;
}

export function getIndexableLocalesForBucket(bucket: StaticSeoRouteBucket): readonly Locale[] {
  return ACTIVE_SITE_LOCALES.filter((locale) => hasIndexablePageLocalization(locale, bucket));
}

export type PageSeoKind =
  | "home"
  | "system-index"
  | "system-topic"
  | "components-index"
  | "component-detail"
  | "ai"
  | "showcase"
  | "comparisons"
  | "comparisons-genui"
  | "about"
  | "not-found";

export interface PageBreadcrumbItem {
  readonly name: string;
  readonly url: string;
}

export interface PageComponentSchemaMeta {
  readonly slug: string;
  readonly name: string;
  readonly exportName: string;
  readonly registryItem: string;
  readonly category: string;
}

export interface PageArticleSchemaMeta {
  readonly headline: string;
  readonly about: readonly string[];
  readonly dateModified: string;
}

export interface PageMetaAlternate {
  readonly locale: Locale;
  readonly hreflang: string;
  readonly href: string;
}

export interface PageMeta {
  status: 200 | 404;
  robots: string;
  locale: Locale;
  pageKind: PageSeoKind;
  htmlLang: string;
  dir: ToneLocaleDirection;
  ogLocale: string;
  title: string;
  description: string;
  canonicalUrl: string;
  zhAlternateUrl: string;
  enAlternateUrl: string;
  defaultAlternateUrl: string;
  alternates: readonly PageMetaAlternate[];
  ogImageUrl: string;
  markdownAlternateUrl: string;
  breadcrumbs: readonly PageBreadcrumbItem[];
  componentMeta?: PageComponentSchemaMeta;
  articleMeta?: PageArticleSchemaMeta;
}

export interface StaticRouteEntry {
  routePath: string;
  outputRelPath: string;
  isNotFound?: boolean;
}

export function listAllStaticRoutes(): StaticRouteEntry[] {
  const routes: StaticRouteEntry[] = [{ routePath: "/", outputRelPath: "index.html" }];
  for (const locale of ACTIVE_SITE_LOCALES) {
    routes.push({ routePath: `/${locale}`, outputRelPath: `${locale}/index.html` });
    routes.push({
      routePath: `/${locale}/system`,
      outputRelPath: `${locale}/system/index.html`,
    });
    for (const topic of SYSTEM_TOPIC_SEO) {
      routes.push({
        routePath: `/${locale}/system/${topic.slug}`,
        outputRelPath: `${locale}/system/${topic.slug}/index.html`,
      });
    }
    routes.push({
      routePath: `/${locale}/components`,
      outputRelPath: `${locale}/components/index.html`,
    });
    for (const comp of COMPONENT_CATALOG_INDEX) {
      routes.push({
        routePath: `/${locale}/components/${comp.slug}`,
        outputRelPath: `${locale}/components/${comp.slug}/index.html`,
      });
    }
    routes.push({ routePath: `/${locale}/ai`, outputRelPath: `${locale}/ai/index.html` });
    routes.push({
      routePath: `/${locale}/showcase`,
      outputRelPath: `${locale}/showcase/index.html`,
    });
    routes.push({
      routePath: `/${locale}/comparisons`,
      outputRelPath: `${locale}/comparisons/index.html`,
    });
    routes.push({
      routePath: `/${locale}/comparisons/genui`,
      outputRelPath: `${locale}/comparisons/genui/index.html`,
    });
    routes.push({ routePath: `/${locale}/about`, outputRelPath: `${locale}/about/index.html` });
  }
  routes.push({ routePath: "/404", outputRelPath: "404.html", isNotFound: true });
  return routes;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function resolveMarkdownAlternateUrl(normalizedSection: string, origin: string): string {
  const compMatch = normalizedSection.match(/^\/components\/([a-z0-9-]+)$/i);
  if (compMatch) {
    const comp = findComponentIndexEntry(compMatch[1]!.toLowerCase());
    if (comp) return `${origin}/r/tone/api/${comp.slug}.md`;
  }
  if (normalizedSection === "/components") {
    return `${origin}/r/tone/llms.txt`;
  }
  if (normalizedSection === "/comparisons") {
    return `${origin}/r/tone/comparisons.md`;
  }
  if (normalizedSection === "/comparisons/genui") {
    return `${origin}/r/tone/comparisons-genui.md`;
  }
  return `${origin}/r/tone/start.md`;
}

function buildLocalizedAlternates(
  origin: string,
  sectionSuffix: string,
  bucket: StaticSeoRouteBucket
): {
  alternates: readonly PageMetaAlternate[];
  enAlternateUrl: string;
  zhAlternateUrl: string;
  defaultAlternateUrl: string;
  canonicalFor: (locale: Locale) => string;
  robotsFor: (locale: Locale) => "index,follow" | "noindex,follow";
} {
  const indexableLocales = getIndexableLocalesForBucket(bucket);
  const alternates: PageMetaAlternate[] = indexableLocales.map((code) => {
    const meta = getToneLocaleMeta(code);
    return {
      locale: code,
      hreflang: meta.htmlLang,
      href: `${origin}/${code}${sectionSuffix}`,
    };
  });
  const enAlternateUrl = `${origin}/en${sectionSuffix}`;
  const zhAlternateUrl = `${origin}/zh${sectionSuffix}`;
  const defaultAlternateUrl = `${origin}/${DEFAULT_SITE_LOCALE}${sectionSuffix}`;
  return {
    alternates,
    enAlternateUrl,
    zhAlternateUrl,
    defaultAlternateUrl,
    canonicalFor: (locale: Locale) =>
      hasIndexablePageLocalization(locale, bucket)
        ? `${origin}/${locale}${sectionSuffix}`
        : defaultAlternateUrl,
    robotsFor: (locale: Locale) =>
      hasIndexablePageLocalization(locale, bucket) ? "index,follow" : "noindex,follow",
  };
}

function pickSeoText(locale: Locale, texts: FullLocaleTextMap): string {
  return texts[locale];
}

const BREADCRUMB_LABELS: Record<
  "system" | "components" | "ai" | "showcase" | "comparisons" | "genui" | "about",
  FullLocaleTextMap
> = {
  system: {
    en: "System",
    zh: "系统",
    ja: "システム",
    "zh-tw": "系統",
    ko: "시스템",
    fr: "Système",
    de: "System",
    es: "Sistema",
    pt: "Sistema",
    ar: "النظام",
  },
  components: {
    en: "Components",
    zh: "组件",
    ja: "コンポーネント",
    "zh-tw": "元件",
    ko: "컴포넌트",
    fr: "Composants",
    de: "Komponenten",
    es: "Componentes",
    pt: "Componentes",
    ar: "المكوّنات",
  },
  ai: {
    en: "For AI",
    zh: "给 AI 用",
    ja: "AI 向け",
    "zh-tw": "給 AI 用",
    ko: "AI 가이드",
    fr: "Pour l'IA",
    de: "Für KI",
    es: "Para IA",
    pt: "Para IA",
    ar: "للذكاء الاصطناعي",
  },
  showcase: {
    en: "Showcase",
    zh: "作品展",
    ja: "ショーケース",
    "zh-tw": "作品展",
    ko: "쇼케이스",
    fr: "Vitrine",
    de: "Showcase",
    es: "Muestras",
    pt: "Vitrine",
    ar: "المعرض",
  },
  comparisons: {
    en: "Comparisons",
    zh: "选型对比",
    ja: "比較",
    "zh-tw": "選型比較",
    ko: "비교",
    fr: "Comparatifs",
    de: "Vergleich",
    es: "Comparativa",
    pt: "Comparativo",
    ar: "المقارنة",
  },
  genui: {
    en: "Generative UI",
    zh: "生成式 UI 协议",
    ja: "生成 UI プロトコル",
    "zh-tw": "生成式 UI 協議",
    ko: "생성형 UI",
    fr: "UI Générative",
    de: "Generative UI",
    es: "UI Generativa",
    pt: "UI Generativa",
    ar: "الواجهات التوليدية",
  },
  about: {
    en: "About",
    zh: "关于",
    ja: "概要",
    "zh-tw": "關於",
    ko: "소개",
    fr: "À propos",
    de: "Über",
    es: "Acerca de",
    pt: "Sobre",
    ar: "حول",
  },
};

export function resolvePageMeta(url: URL, origin: string = CANONICAL_PRODUCTION_ORIGIN): PageMeta {
  const defaultOgImageUrl = `${origin}/og-image.png`;
  const queryLang = url.searchParams.get("lang");
  const prefixMatch = url.pathname.match(ACTIVE_LOCALE_PREFIX_REGEX);
  const locale: Locale = isActiveSiteLocale(queryLang)
    ? queryLang
    : prefixMatch && isActiveSiteLocale(prefixMatch[1])
      ? prefixMatch[1]
      : DEFAULT_SITE_LOCALE;
  const localeMeta = getToneLocaleMeta(locale);
  const htmlLang = localeMeta.htmlLang;
  const dir = localeMeta.dir;
  const ogLocale = localeMeta.ogLocale;
  const strippedRaw = stripToneLocalePrefix(url.pathname) || "/";
  const normalizedSection = strippedRaw.replace(/\/+$/, "") || "/";
  const markdownAlternateUrl = resolveMarkdownAlternateUrl(normalizedSection, origin);
  const homeCrumb: PageBreadcrumbItem = { name: "Tone UI", url: `${origin}/${locale}` };

  if (normalizedSection === "/system") {
    const alt = buildLocalizedAlternates(origin, "/system", "system");
    const topicCount = SYSTEM_TOPIC_SEO.length;
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "system-index",
      htmlLang,
      dir,
      ogLocale,
      title: pickSeoText(locale, {
        en: "Design System & CSS Tokens Architecture — Tone UI",
        zh: "设计系统规范与 CSS Tokens ｜ Tone UI",
        ja: "デザインシステム・CSS Tokens 仕様 ｜ Tone UI",
        "zh-tw": "設計系統規範與 CSS Tokens ｜ Tone UI",
        ko: "디자인 시스템 및 CSS Tokens — Tone UI",
        fr: "Design System et CSS Tokens — Tone UI",
        de: "Designsystem & CSS Tokens — Tone UI",
        es: "Design System y CSS Tokens — Tone UI",
        pt: "Design System e CSS Tokens — Tone UI",
        ar: "نظام التصميم ورموز CSS — Tone UI",
      }),
      description: pickSeoText(locale, {
        en: `Tone UI complete design system across 5 groups and ${topicCount} interactive specifications: Brand, Visual Foundations, Inputs, Experience Patterns, Accessibility & Cross-Platform Delivery.`,
        zh: `Tone UI 设计系统（5 大分组、${topicCount} 项交互规范）：入门与品牌、视觉基础、输入与交互、体验模式、无障碍隐私与多端。`,
        ja: `Tone UI デザインシステム（5 グループ・${topicCount} のインタラクティブ仕様）：ブランド、ビジュアル基盤、入力、体験パターン、アクセシビリティとマルチプラットフォーム配信。`,
        "zh-tw": `Tone UI 設計系統（5 大分組、${topicCount} 項互動規範）：品牌、視覺基礎、輸入互動、體驗模式、無障礙與多端交付。`,
        ko: `Tone UI 디자인 시스템 (5개 그룹, ${topicCount}개 인터랙티브 규격): 브랜드, 비주얼 기반, 입력, UX 패턴, 접근성 및 멀티 플랫폼.`,
        fr: `Design system complet Tone UI en 5 groupes et ${topicCount} spécifications interactives : marque, fondations, saisie, patrons UX et accessibilité.`,
        de: `Vollständiges Tone UI Designsystem in 5 Gruppen und ${topicCount} interaktiven Spezifikationen: Marke, Grundlagen, Eingaben, UX-Muster und Barrierefreiheit.`,
        es: `Sistema de diseño Tone UI en 5 grupos y ${topicCount} especificaciones interactivas: marca, fundamentos visuales, entradas, patrones UX y accesibilidad.`,
        pt: `Design system completo Tone UI em 5 grupos e ${topicCount} especificações interativas: marca, fundamentos visuais, entradas, padrões UX e acessibilidade.`,
        ar: `نظام تصميم Tone UI المتكامل عبر 5 مجموعات و${topicCount} مواصفة تفاعلية: الهوية، الأسس البصرية، الإدخال، أنماط التجربة، وإمكانية الوصول.`,
      }),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [
        homeCrumb,
        { name: pickSeoText(locale, BREADCRUMB_LABELS.system), url: `${origin}/${locale}/system` },
      ],
    };
  }

  const systemTopicMatch = normalizedSection.match(/^\/system\/([a-z0-9-]+)$/i);
  if (systemTopicMatch) {
    const topicSlug = systemTopicMatch[1]!.toLowerCase();
    const topic = SYSTEM_TOPIC_SEO_MAP.get(topicSlug);
    if (topic) {
      const alt = buildLocalizedAlternates(origin, `/system/${topic.slug}`, "system");
      const topicSeo = resolveSystemTopicSeo(topic, locale);
      const topicHeading = topicSeo.title.split(/\s+—\s+/)[0] || topic.enTitle;
      return {
        status: 200,
        robots: alt.robotsFor(locale),
        locale,
        pageKind: "system-topic",
        htmlLang,
        dir,
        ogLocale,
        title: topicSeo.title,
        description: topicSeo.description,
        canonicalUrl: alt.canonicalFor(locale),
        zhAlternateUrl: alt.zhAlternateUrl,
        enAlternateUrl: alt.enAlternateUrl,
        defaultAlternateUrl: alt.defaultAlternateUrl,
        alternates: alt.alternates,
        ogImageUrl: defaultOgImageUrl,
        markdownAlternateUrl,
        breadcrumbs: [
          homeCrumb,
          {
            name: pickSeoText(locale, BREADCRUMB_LABELS.system),
            url: `${origin}/${locale}/system`,
          },
          { name: topicHeading, url: `${origin}/${locale}/system/${topic.slug}` },
        ],
        articleMeta: {
          headline: topicSeo.title,
          about: [topic.enTitle, "Tone UI Design System", "Tailwind CSS v4", "CSS Design Tokens"],
          dateModified: SITE_META_DATE_MODIFIED,
        },
      };
    }
  }

  if (normalizedSection === "/components") {
    const alt = buildLocalizedAlternates(origin, "/components", "components");
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "components-index",
      htmlLang,
      dir,
      ogLocale,
      title: pickSeoText(locale, {
        en: "React 19, Base UI & Tailwind v4 Components — Tone UI",
        zh: "React 19 与 Base UI 组件库 ｜ Tone UI",
        ja: "React 19・Base UI コンポーネント ｜ Tone UI",
        "zh-tw": "React 19 與 Base UI 元件庫 ｜ Tone UI",
        ko: "React 19 · Base UI 컴포넌트 — Tone UI",
        fr: "Composants React 19 & Base UI — Tone UI",
        de: "React 19 & Base UI Komponenten — Tone UI",
        es: "Componentes React 19 y Base UI — Tone UI",
        pt: "Componentes React 19 e Base UI — Tone UI",
        ar: "مكوّنات React 19 وBase UI — Tone UI",
      }),
      description: pickSeoText(locale, {
        en: "Tone UI L1–L4 React component system built on @base-ui/react & Tailwind CSS v4 with tactile springs, pure CSS refined glass, and shadcn CLI install.",
        zh: "Tone UI React 组件库：基于 @base-ui/react 与 Tailwind CSS v4，支持用 shadcn CLI 按需安装。",
        ja: "@base-ui/react と Tailwind CSS v4 で構築された Tone UI React コンポーネントカタログ。shadcn CLI で必要なパーツだけ導入可能。",
        "zh-tw":
          "Tone UI React 元件庫：基於 @base-ui/react 與 Tailwind CSS v4，支援透過 shadcn CLI 按需安裝。",
        ko: "@base-ui/react와 Tailwind CSS v4 기반 Tone UI React 컴포넌트 라이브러리. shadcn CLI로 필요한 컴포넌트만 설치하세요.",
        fr: "Bibliothèque de composants React Tone UI sur @base-ui/react et Tailwind CSS v4, installable à la demande via shadcn CLI.",
        de: "Tone UI React-Komponentenbibliothek auf Basis von @base-ui/react & Tailwind CSS v4, modular per shadcn CLI installierbar.",
        es: "Biblioteca de componentes React Tone UI basada en @base-ui/react y Tailwind CSS v4, instalable bajo demanda con shadcn CLI.",
        pt: "Biblioteca de componentes React Tone UI baseada em @base-ui/react e Tailwind CSS v4, instalável sob demanda via shadcn CLI.",
        ar: "مكتبة مكوّنات React من Tone UI المبنية على @base-ui/react وTailwind CSS v4 مع التثبيت الانتقائي عبر shadcn CLI.",
      }),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [
        homeCrumb,
        {
          name: pickSeoText(locale, BREADCRUMB_LABELS.components),
          url: `${origin}/${locale}/components`,
        },
      ],
    };
  }

  const componentDetailMatch = normalizedSection.match(/^\/components\/([a-z0-9-]+)$/i);
  if (componentDetailMatch) {
    const rawSlug = componentDetailMatch[1]!.toLowerCase();
    const comp = findComponentIndexEntry(rawSlug);
    if (comp) {
      const alt = buildLocalizedAlternates(origin, `/components/${comp.slug}`, "components");
      const compSeo = buildComponentDetailSeo(comp);
      const compCrumbName =
        locale === "zh" && comp.nameZh !== comp.name ? `${comp.nameZh} (${comp.name})` : comp.name;
      return {
        status: 200,
        robots: alt.robotsFor(locale),
        locale,
        pageKind: "component-detail",
        htmlLang,
        dir,
        ogLocale,
        title: pickSeoText(locale, compSeo.title),
        description: pickSeoText(locale, compSeo.description),
        canonicalUrl: alt.canonicalFor(locale),
        zhAlternateUrl: alt.zhAlternateUrl,
        enAlternateUrl: alt.enAlternateUrl,
        defaultAlternateUrl: alt.defaultAlternateUrl,
        alternates: alt.alternates,
        ogImageUrl: defaultOgImageUrl,
        markdownAlternateUrl,
        breadcrumbs: [
          homeCrumb,
          {
            name: pickSeoText(locale, BREADCRUMB_LABELS.components),
            url: `${origin}/${locale}/components`,
          },
          { name: compCrumbName, url: `${origin}/${locale}/components/${comp.slug}` },
        ],
        componentMeta: {
          slug: comp.slug,
          name: comp.name,
          exportName: comp.exportName,
          registryItem: comp.registryItem,
          category: comp.category,
        },
      };
    }
  }

  if (normalizedSection === "/ai") {
    const alt = buildLocalizedAlternates(origin, "/ai", "ai");
    const aiSeo = buildAiPageSeo(TONE_TOTAL_AUDIT_RULE_COUNT);
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "ai",
      htmlLang,
      dir,
      ogLocale,
      title: pickSeoText(locale, aiSeo.title),
      description: pickSeoText(locale, aiSeo.description),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [
        homeCrumb,
        { name: pickSeoText(locale, BREADCRUMB_LABELS.ai), url: `${origin}/${locale}/ai` },
      ],
    };
  }

  if (normalizedSection === "/showcase") {
    const alt = buildLocalizedAlternates(origin, "/showcase", "showcase");
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "showcase",
      htmlLang,
      dir,
      ogLocale,
      title: pickSeoText(locale, SHOWCASE_PAGE_SEO.title),
      description: pickSeoText(locale, SHOWCASE_PAGE_SEO.description),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [
        homeCrumb,
        {
          name: pickSeoText(locale, BREADCRUMB_LABELS.showcase),
          url: `${origin}/${locale}/showcase`,
        },
      ],
    };
  }

  if (normalizedSection === "/comparisons") {
    const alt = buildLocalizedAlternates(origin, "/comparisons", "comparisons");
    const title = pickSeoText(locale, COMPARISONS_PAGE_SEO.title);
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "comparisons",
      htmlLang,
      dir,
      ogLocale,
      title,
      description: pickSeoText(locale, COMPARISONS_PAGE_SEO.description),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [
        homeCrumb,
        {
          name: pickSeoText(locale, BREADCRUMB_LABELS.comparisons),
          url: `${origin}/${locale}/comparisons`,
        },
      ],
      articleMeta: {
        headline: title,
        about: [
          "Tone UI",
          "Base UI",
          "Radix UI",
          "shadcn/ui",
          "Oil UI",
          "Impeccable",
          "React 19",
          "Tailwind CSS v4",
        ],
        dateModified: SITE_META_DATE_MODIFIED,
      },
    };
  }

  if (normalizedSection === "/comparisons/genui") {
    const alt = buildLocalizedAlternates(origin, "/comparisons/genui", "comparisons");
    const title = pickSeoText(locale, COMPARISONS_GENUI_PAGE_SEO.title);
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "comparisons-genui",
      htmlLang,
      dir,
      ogLocale,
      title,
      description: pickSeoText(locale, COMPARISONS_GENUI_PAGE_SEO.description),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [
        homeCrumb,
        {
          name: pickSeoText(locale, BREADCRUMB_LABELS.comparisons),
          url: `${origin}/${locale}/comparisons`,
        },
        {
          name: pickSeoText(locale, BREADCRUMB_LABELS.genui),
          url: `${origin}/${locale}/comparisons/genui`,
        },
      ],
      articleMeta: {
        headline: title,
        about: [
          "Generative UI",
          "OpenUI",
          "Google A2UI",
          "AG-UI",
          "Vercel json-render",
          "@tone-ui/json-render",
          "Tone UI",
        ],
        dateModified: SITE_META_DATE_MODIFIED,
      },
    };
  }

  if (normalizedSection === "/about") {
    const alt = buildLocalizedAlternates(origin, "/about", "about");
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "about",
      htmlLang,
      dir,
      ogLocale,
      title: pickSeoText(locale, {
        en: "About — Tone UI",
        zh: "关于 ｜ Tone UI",
        ja: "概要 ｜ Tone UI",
        "zh-tw": "關於 ｜ Tone UI",
        ko: "소개 — Tone UI",
        fr: "À propos — Tone UI",
        de: "Über — Tone UI",
        es: "Acerca de — Tone UI",
        pt: "Sobre — Tone UI",
        ar: "حول — Tone UI",
      }),
      description: pickSeoText(locale, {
        en: "Tone UI architectural house design system with OKLCH custom theming, pure CSS refined glass, @tone-ui/sdk, @tone-ui/json-render, and native iOS/Android/MiniProgram token bridges.",
        zh: "Tone UI 开源设计系统：OKLCH 自定义主题色、纯 CSS 浮层玻璃、@tone-ui/sdk、@tone-ui/json-render 与多端原生变量导出。",
        ja: "OKLCH テーマ生成、純 CSS オーバーレイガラス、@tone-ui/sdk、@tone-ui/json-render、iOS/Android ネイティブトークン連携を備えた Tone UI デザインシステム。",
        "zh-tw":
          "Tone UI 開源設計系統：OKLCH 自訂主題色、純 CSS 浮層玻璃、@tone-ui/sdk、@tone-ui/json-render 與多端原生變數匯出。",
        ko: "OKLCH 테마 생성, 순수 CSS 오버레이 글래스, @tone-ui/sdk, @tone-ui/json-render 및 네이티브 토큰 브리지를 갖춘 Tone UI 디자인 시스템.",
        fr: "Design system open source Tone UI : thèmes OKLCH, verre pur CSS, @tone-ui/sdk, @tone-ui/json-render et passerelles de tokens natifs.",
        de: "Open-Source-Designsystem Tone UI mit OKLCH-Theming, reinem CSS-Overlay-Glas, @tone-ui/sdk, @tone-ui/json-render und nativen Token-Brücken.",
        es: "Sistema de diseño open source Tone UI con temas OKLCH, vidrio CSS puro, @tone-ui/sdk, @tone-ui/json-render y puentes de tokens nativos.",
        pt: "Design system open source Tone UI com temas OKLCH, vidro CSS puro, @tone-ui/sdk, @tone-ui/json-render e pontes de tokens nativos.",
        ar: "نظام تصميم Tone UI مفتوح المصدر: ألوان OKLCH المخصّصة، زجاج CSS النقي، @tone-ui/sdk، @tone-ui/json-render، وجسور رموز التصميم الأصلية.",
      }),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [
        homeCrumb,
        { name: pickSeoText(locale, BREADCRUMB_LABELS.about), url: `${origin}/${locale}/about` },
      ],
    };
  }

  if (normalizedSection === "/") {
    const alt = buildLocalizedAlternates(origin, "", "home");
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "home",
      htmlLang,
      dir,
      ogLocale,
      title: "Tone UI",
      description: pickSeoText(locale, {
        en: "Reusable React design system built on Base UI & Tailwind v4: neutral canvas, pure CSS overlay glass, tactile springs, OKLCH theming & CJK typography.",
        zh: "Tone UI 开源设计系统：暖中性画布、纯 CSS 浮层玻璃、自然弹簧动效与 OKLCH 自定义主题色。",
        ja: "Base UI と Tailwind CSS v4 基盤の Tone UI デザインシステム：静かな暖色ニュートラル、純 CSS ガラス、スプリング物理、OKLCH テーマと多言語組版。",
        "zh-tw":
          "Tone UI 開源設計系統：暖中性畫布、純 CSS 浮層玻璃、自然彈簧動效、OKLCH 自訂主題色與多語排版。",
        ko: "Base UI와 Tailwind CSS v4 기반 Tone UI 디자인 시스템: 따뜻한 뉴트럴 캔버스, 순수 CSS 글래스, 스프링 물리, OKLCH 테마 및 다국어 타이포그래피.",
        fr: "Design system React sur Base UI et Tailwind v4 : toile neutre, verre pur CSS, physique ressort, thèmes OKLCH et typographie multilingue.",
        de: "React-Designsystem auf Base UI & Tailwind v4: neutrale Leinwand, reines CSS-Glas, Federphysik, OKLCH-Theming und mehrsprachige Typografie.",
        es: "Sistema de diseño React sobre Base UI y Tailwind v4: lienzo neutro, vidrio CSS puro, física de resortes, temas OKLCH y tipografía multilingüe.",
        pt: "Design system React em Base UI e Tailwind v4: tela neutra, vidro CSS puro, física de molas, temas OKLCH e tipografia multilíngue.",
        ar: "نظام تصميم React مبني على Base UI وTailwind v4: خلفية محايدة هادئة، زجاج CSS نقي، حركة نابضية، ألوان OKLCH ودعم متعدد اللغات وRTL.",
      }),
      canonicalUrl: alt.canonicalFor(locale),
      zhAlternateUrl: alt.zhAlternateUrl,
      enAlternateUrl: alt.enAlternateUrl,
      defaultAlternateUrl: alt.defaultAlternateUrl,
      alternates: alt.alternates,
      ogImageUrl: defaultOgImageUrl,
      markdownAlternateUrl,
      breadcrumbs: [homeCrumb],
    };
  }

  const alt = buildLocalizedAlternates(origin, "", "home");
  return {
    status: 404,
    robots: "noindex,nofollow",
    locale,
    pageKind: "not-found",
    htmlLang,
    dir,
    ogLocale,
    title: pickSeoText(locale, {
      en: "404 — Tone UI",
      zh: "404 ｜ Tone UI",
      ja: "404 ｜ Tone UI",
      "zh-tw": "404 ｜ Tone UI",
      ko: "404 — Tone UI",
      fr: "404 — Tone UI",
      de: "404 — Tone UI",
      es: "404 — Tone UI",
      pt: "404 — Tone UI",
      ar: "404 — Tone UI",
    }),
    description: pickSeoText(locale, {
      en: "The requested page could not be found.",
      zh: "您访问的页面不存在。",
      ja: "お探しのページは見つかりませんでした。",
      "zh-tw": "您造訪的頁面不存在。",
      ko: "요청하신 페이지를 찾을 수 없습니다.",
      fr: "La page demandée est introuvable.",
      de: "Die angeforderte Seite wurde nicht gefunden.",
      es: "No se pudo encontrar la página solicitada.",
      pt: "A página solicitada não foi encontrada.",
      ar: "تعذّر العثور على الصفحة المطلوبة.",
    }),
    canonicalUrl: alt.canonicalFor(locale),
    zhAlternateUrl: alt.zhAlternateUrl,
    enAlternateUrl: alt.enAlternateUrl,
    defaultAlternateUrl: alt.defaultAlternateUrl,
    alternates: alt.alternates,
    ogImageUrl: defaultOgImageUrl,
    markdownAlternateUrl,
    breadcrumbs: [],
  };
}

interface FaqEntry {
  readonly question: string;
  readonly answer: string;
}

function getPageFaqEntries(pageKind: "home" | "ai", locale: Locale): readonly FaqEntry[] {
  const isZh = locale === "zh";
  if (pageKind === "ai") {
    if (isZh) {
      return [
        {
          question: "如何在 Claude Code、Cursor、Codex 或 Antigravity 中安装 Tone UI Agent Skill？",
          answer:
            "执行 npx skills add realchendahuang/tonenote 或 curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh，脚本会按 /.well-known/skills/index.json 校验 SHA-256 并同步离线 CLI tone.mjs。",
        },
        {
          question: "Tone UI 如何避免在 AI 编程时撑爆上下文窗口？",
          answer:
            "采用 L0–L3 渐进式披露：代理先读 2.3 KB 的 L0 入口 start.md，再按当前任务只拉取约 3 KB 的单组件 L2 卡片 api/<slug>.md，不整包灌入 170 KB 的 tokens.css 或完整组件源码。",
        },
        {
          question: "Tone UI 的 52 条三层合规门禁检查哪些内容？",
          answer:
            "包含 24 条离线静态规则（TONE-001–TONE-024，拦截硬编码色值、transition-all、Radix UI 与语义极性错误）、16 条原生 CDP 视觉门禁（TONE-VIS-*）与 12 条动效安全门禁（TONE-MOT-001–012）。",
        },
        {
          question: "@tone-ui/json-render 如何对接 OpenUI、Google A2UI 与 AG-UI？",
          answer:
            "提供 59 个受约束组件白名单与模块化注册表（json-render-core / openui / protocols / channels），支持将校验后的生成式 UI 规范编译至 React、Vue、原生端及 8 路 IM/邮件渠道。",
        },
      ];
    }
    return [
      {
        question: "How do I install the Tone UI Agent Skill in Claude Code, Cursor, or Codex?",
        answer:
          "Run `npx skills add realchendahuang/tonenote` or `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh`. Both verify SHA-256 checksums against `/.well-known/skills/index.json` and install the zero-dependency `tone.mjs` CLI.",
      },
      {
        question: "How does Tone UI prevent AI context window bloat?",
        answer:
          "Tone UI uses progressive disclosure (L0–L3): coding agents read the ~2.3 KB L0 entrypoint (`start.md`) first and pull only ~3 KB per-component L2 API cards (`api/<slug>.md`) instead of loading full CSS or TSX source files.",
      },
      {
        question: "What does the 52-rule Tone UI compliance audit verify?",
        answer:
          "It runs 24 offline static AST/CSS rules (`TONE-001`–`TONE-024`), 16 native CDP runtime visual checks (`TONE-VIS-*` for contrast, alignment, and dark elevation), and 12 runtime motion safety checks (`TONE-MOT-001`–`012`).",
      },
      {
        question: "How does @tone-ui/json-render work with OpenUI, Google A2UI, and AG-UI?",
        answer:
          "It ships a constrained 59-component allowlist with modular registries (`json-render-core`, `json-render-openui`, `json-render-protocols`, `json-render-channels`) that compile validated specs across React, Vue, native platforms, and 8 IM/Email channels.",
      },
    ];
  }

  if (isZh) {
    return [
      {
        question: "Tone UI 是什么？它和 shadcn/ui、Base UI、Radix UI 有什么区别？",
        answer:
          "Tone UI 是基于 React 19、@base-ui/react（零 Radix UI）与 Tailwind CSS v4 构建的 MIT 开源设计系统，在 shadcn v3 CLI 分发模型之上提供完整 90/9/1 暖中性 Token、Apple G² 圆角、3 种浮层纯 CSS 玻璃、弹簧动效与 52 条合规门禁。",
      },
      {
        question: "如何在现有 React 19、Vue 3 或纯 HTML 项目中接入 Tone UI？",
        answer:
          "React 项目可用 `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json` 按需安装；Vue 3 可通过 `/r/tone-vue/registry.json` 安装；原生 HTML、Astro 或 Svelte 5 可直接引入 `tone.css` 与 `tone-vanilla.js`。",
      },
      {
        question: "Tone UI 是否支持自定义品牌色、深色模式与多端原生 Token 导出？",
        answer:
          "支持。通过 `tone.mjs theme` 可从任意品牌色派生符合 WCAG 与 APCA 对比度的浅/深色 OKLCH 主题，并同步导出 SwiftUI、Jetpack Compose、Flutter、React Native、HarmonyOS ArkUI 与微信小程序 WXSS。",
      },
      {
        question: "Tone UI 如何配合 AI 编程代理与生成式 UI（GenUI）使用？",
        answer:
          "站点纯静态托管 `llms.txt`、L0–L2 精简文档、52 条离线/CDP 门禁 Skill 与 59 组件 `@tone-ui/json-render` 引擎，兼容 OpenUI、Google A2UI 与 AG-UI 协议。",
      },
    ];
  }

  return [
    {
      question: "What is Tone UI and how does it differ from shadcn/ui and Radix UI?",
      answer:
        "Tone UI is an MIT-licensed React 19 design system built on @base-ui/react (zero Radix UI) and Tailwind CSS v4. Distributed via the shadcn v3 CLI, it adds 90/9/1 Radix Sand neutral tokens, Apple G² squircles, 3 overlay-only pure CSS glass primitives, tactile springs, and a 52-rule compliance audit.",
    },
    {
      question: "How do I install Tone UI in React, Vue 3, or Vanilla HTML projects?",
      answer:
        "Install React components on demand with `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`, Vue 3 SFCs via `/r/tone-vue/registry.json`, or load `tone.css` and `tone-vanilla.js` for Vanilla HTML, Astro, and Svelte 5.",
    },
    {
      question: "Does Tone UI support OKLCH brand theming, dark mode, and native mobile tokens?",
      answer:
        "Yes. `tone.mjs theme` derives WCAG/APCA-verified light and warm-obsidian dark OKLCH palettes from any accent hex, and static bridges export tokens to SwiftUI, Jetpack Compose, Flutter, React Native, HarmonyOS ArkUI, and WeChat WXSS.",
    },
    {
      question: "How does Tone UI support AI coding agents and Generative UI protocols?",
      answer:
        "Tone UI publishes pure-static progressive-disclosure docs (`llms.txt`, `start.md`, `api/<slug>.md`), a 52-rule Agent Skill (`npx skills add realchendahuang/tonenote`), and `@tone-ui/json-render` with OpenUI, Google A2UI, and AG-UI adapters.",
    },
  ];
}

export function buildWebSiteJsonLd(
  meta: PageMeta,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): string {
  const isIndexable = meta.status === 200 && meta.robots === "index,follow";
  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      name: "Tone UI",
      url: meta.canonicalUrl || `${origin}/`,
      inLanguage: meta.htmlLang,
      description: meta.description,
      license: TONE_UI_MIT_LICENSE_URL,
    },
  ];

  if (isIndexable && meta.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  if (isIndexable && meta.pageKind === "component-detail" && meta.componentMeta) {
    const comp = meta.componentMeta;
    graph.push({
      "@type": "SoftwareSourceCode",
      name: `Tone UI ${comp.name} (${comp.exportName})`,
      description: meta.description,
      url: meta.canonicalUrl,
      inLanguage: meta.htmlLang,
      programmingLanguage: ["TypeScript", "TSX", "CSS"],
      runtimePlatform: "React 19, @base-ui/react, Tailwind CSS v4",
      license: TONE_UI_MIT_LICENSE_URL,
      codeRepository: TONE_UI_GITHUB_REPO,
      targetProduct: {
        "@type": "SoftwareApplication",
        name: "Tone UI",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web",
        softwareVersion: TONE_UI_DISPLAY_VERSION,
        url: `${origin}/`,
      },
    });
  }

  if (
    isIndexable &&
    (meta.pageKind === "system-topic" ||
      meta.pageKind === "comparisons" ||
      meta.pageKind === "comparisons-genui") &&
    meta.articleMeta
  ) {
    const article = meta.articleMeta;
    graph.push({
      "@type": "TechArticle",
      headline: article.headline,
      description: meta.description,
      url: meta.canonicalUrl,
      inLanguage: meta.htmlLang,
      dateModified: article.dateModified,
      author: {
        "@type": "Organization",
        name: "Tone UI",
        url: `${origin}/`,
      },
      publisher: {
        "@type": "Organization",
        name: "Tone UI",
        url: `${origin}/`,
      },
      about: article.about,
      license: TONE_UI_MIT_LICENSE_URL,
    });
  }

  if (isIndexable && (meta.pageKind === "home" || meta.pageKind === "ai")) {
    graph.push({
      "@type": "SoftwareApplication",
      name: "Tone UI",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web, iOS, Android, HarmonyOS, WeChat Mini Program",
      softwareVersion: TONE_UI_DISPLAY_VERSION,
      url: `${origin}/`,
      description: meta.description,
      license: TONE_UI_MIT_LICENSE_URL,
      codeRepository: TONE_UI_GITHUB_REPO,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    });

    const faqs = getPageFaqEntries(meta.pageKind, meta.locale);
    graph.push({
      "@type": "FAQPage",
      inLanguage: meta.htmlLang,
      mainEntity: faqs.map((entry) => ({
        "@type": "Question",
        name: entry.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: entry.answer,
        },
      })),
    });
  }

  const payload = {
    "@context": "https://schema.org",
    "@graph": graph,
  };
  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

export const buildPageJsonLd = buildWebSiteJsonLd;

function getSystemCluster(system: SystemManifestIndexEntry): ThemeClusterId | undefined {
  if (system.cluster && (THEME_CLUSTER_IDS as readonly string[]).includes(system.cluster)) {
    return system.cluster;
  }
  if (system.kind === "theme") {
    return getThemeCluster(system.slug);
  }
  return undefined;
}

export function renderLlmsTxt(origin: string = CANONICAL_PRODUCTION_ORIGIN): string {
  const ruleCount = TONE_AUDIT_RULES_CATALOG.length;
  const visualRuleCount = TONE_VISUAL_AUDIT_RULES_CATALOG.length;
  const motionRuleCount = TONE_MOTION_AUDIT_RULES_CATALOG.length;
  const totalRuleCount = TONE_TOTAL_AUDIT_RULE_COUNT;
  const lastRuleId = TONE_AUDIT_RULES_CATALOG[ruleCount - 1]?.id ?? "TONE-024";
  const lastMotionRuleNum = String(motionRuleCount).padStart(3, "0");
  const catalogCount = COMPONENT_CATALOG_INDEX.length;
  return `# Tone UI

> Pure-static Brand House design system (\`TN-BRAND-111\`, ${TONE_UI_DISPLAY_VERSION}). Full-tier React 19 + Tailwind CSS v4 + \`@base-ui/react\` + \`motion/react\` (zero Radix UI, zero WebGL2), Core-tier Vue 3 (38 SFCs + \`@tone-ui/sdk\` Vue adapter), Core-tier Vanilla CSS/JS runtime, and Svelte 5 CSS & DOM Contract v1 blueprint. Radix Sand warm-neutral surfaces, 3 overlay-only pure CSS glass primitives, tactile spring micro-physics, OKLCH custom brand theming (\`@tonenote/core\`), \`@tone-ui/sdk\`, \`@tone-ui/json-render\`, and built-in CJK typography.

## Progressive Disclosure (L0 → L2 · Start Here to Minimize Context Cost)
- **L0 Agent Entrypoint (~2.3 KB — Read First)**: ${origin}/r/tone/start.md
- **L1 Compact Constitution & Redlines (~4.5 KB)**: ${origin}/r/tone/lite.md
- **L1 Golden Page Recipes Index**: ${origin}/r/tone/recipes/index.md
- **L1 Retrieval Routing Map (JSON)**: ${origin}/r/tone/retrieval-map.json
- **L1 Compact Component Slug Index (~25 KB)**: ${origin}/r/tone/slug-index.json
- **L2 Per-Component Compact API Card (~3 KB each)**: ${origin}/r/tone/api/<slug>.md
- **L1/L2 Task & Blind-Review Guides**: ${origin}/r/tone/guides/align.md · ${origin}/r/tone/guides/review-dispatch.md · ${origin}/r/tone/guides/critic.md · ${origin}/r/tone/guides/ux-walkthrough.md · ${origin}/r/tone/guides/workdir.md · ${origin}/r/tone/guides/genui.md
- **L2 Stack Guides (React / Vue / Svelte / HTML / Docs & Solid / Desktop / Native)**: ${origin}/r/tone/stacks/{react,vue,svelte,html,docs,desktop,native}.md
- **Objective Comparisons (Design Systems & GenUI Protocols)**: ${origin}/en/comparisons · ${origin}/en/comparisons/genui · ${origin}/r/tone/comparisons.md · ${origin}/r/tone/comparisons-genui.md
- **Compact Component & Architecture Directory (${catalogCount} Catalog Components)**: ${origin}/r/tone/llms.txt

## Primary Static Endpoints & Registries
- **For AI & Copy-Paste Design Review**: ${origin}/ai · ${origin}/skill/review.md
- **Live-Sync Agent Skill Discovery**: ${origin}/.well-known/skills/index.json
- **Cross-Platform Global Skill Installer (${totalRuleCount}-Rule Gate + Align + Theme + Spring + CDP Verify/Compare)**: \`npx skills add realchendahuang/tonenote\` (or \`npx skills add ${origin}\` / \`curl -fsSL ${origin}/skill/install.sh | sh\`)
- **${totalRuleCount}-Rule Three-Layer Audit Catalog (${ruleCount} Static TONE-001–${lastRuleId} + ${visualRuleCount} Visual TONE-VIS-* + ${motionRuleCount} Motion TONE-MOT-001–${lastMotionRuleNum})**: ${origin}/r/tone/audit-rules.json
- **shadcn/ui v3 React Registry (Full Tier + Next.js Satori OG)**: ${origin}/r/tone/registry.json · ${origin}/r/tone/og-image.json
- **shadcn-vue Registry (Core Tier · 38 SFCs + SDK + GenUI + Takumi OG)**: ${origin}/r/tone-vue/registry.json · ${origin}/r/tone-vue/base.json · ${origin}/r/tone-vue/sdk.json · ${origin}/r/tone-vue/genui.json · ${origin}/r/tone-vue/og-image.json
- **Unified DOM Contracts v1 (Vanilla / Svelte / Multi-Framework)**: ${origin}/r/tone/contracts.json
- **Framework-Agnostic CSS & Browser Bundles (incl. Hypermedia autoInit)**: ${origin}/packs/tone/tone.css · ${origin}/packs/tone/tone.min.css · ${origin}/packs/tone/tone-vanilla.js · ${origin}/packs/tone/tone-inspector.js
- **Docs-Site Pure CSS Theme Bridges (VitePress / Starlight / Fumadocs)**: ${origin}/packs/tone/bridges/{vitepress,starlight,fumadocs}.css
- **Headless Runtime SDK (React / Vue / SolidJS / Vanilla · Zero-Build ESM & Registry)**: ${origin}/packs/tone/tone-sdk.js · ${origin}/r/tone/sdk.json
- **Constrained Generative UI (Modular Registries & Catalogs)**: ${origin}/r/tone/json-render.json · ${origin}/r/tone/json-render-core.json · ${origin}/r/tone/json-render-openui.json · ${origin}/r/tone/json-render-protocols.json · ${origin}/r/tone/json-render-channels.json · ${origin}/r/tone/json-render-devtools.json · ${origin}/r/tone/catalog.json · ${origin}/r/tone/a2ui-catalog.json · ${origin}/r/tone/openui-library.json
- **Static Preset Theme Overrides**: ${origin}/r/tone/theme.json · ${origin}/r/tone/themes/{obsidian,terracotta,cobalt,forest,indigo,crimson}.json
- **Static Curated Font Presets**: ${origin}/r/tone/fonts.json · ${origin}/r/tone/fonts-{misans,harmony,oppo,system}.json
- **Full AST Component Manifest (L3 Reference)**: ${origin}/r/tone/manifest.json
- **Full Agent Skill & Design Bible (L3 Deep Reference)**: ${origin}/packs/tone/SKILL.md · ${origin}/packs/tone/DESIGN.md
- **Native Token Bridges (6 Platforms)**:
  - SwiftUI (iOS 26): ${origin}/r/tone/native/ToneTokens.swift
  - Jetpack Compose (Android): ${origin}/r/tone/native/ToneTheme.kt
  - Flutter (Material 3 / Dart): ${origin}/r/tone/native/ToneTokens.dart
  - React Native / Expo (+ NativeWind): ${origin}/r/tone/native/ToneTokens.rn.ts
  - HarmonyOS ArkUI (ArkTS): ${origin}/r/tone/native/ToneTokens.ets
  - WeChat / UniApp / Taro (WXSS): ${origin}/r/tone/native/tone.wxss
- **Full Expanded Index**: ${origin}/llms-full.txt
`;
}

export function renderLlmsFullTxt(
  manifestIndex: ToneNoteManifestIndex,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): string {
  const ruleCount = TONE_AUDIT_RULES_CATALOG.length;
  const lastRuleId = TONE_AUDIT_RULES_CATALOG[ruleCount - 1]?.id ?? "TONE-024";
  const systemSections = manifestIndex.systems
    .map((s) => {
      const slug = s.slug;
      const cluster = getSystemCluster(s);
      const examples = s.scenes
        .filter((scene) => scene.id !== "primitives")
        .map((scene) => `  - ${scene.title.en}: ${origin}/packs/${slug}/${scene.file}`)
        .join("\n");
      return `## ${s.name.en} (\`${slug}\` · ${s.kind}${cluster ? ` · ${cluster}` : ""})
> ${s.tagline.en}

- L0 Agent Entrypoint (~2.3 KB): ${origin}/r/${slug}/start.md
- L1 Compact Constitution (~4.5 KB): ${origin}/r/${slug}/lite.md
- L1 Compact Slug Index (~25 KB): ${origin}/r/${slug}/slug-index.json
- L2 Compact Component API Card: ${origin}/r/${slug}/api/<slug>.md
- L3 Full Entry Skill: ${origin}/packs/${slug}/SKILL.md
- Manifest Metadata: ${origin}/packs/${slug}/pack.json
- L3 Complete Design Bible: ${origin}/packs/${slug}/DESIGN.md
- Design Tokens CSS: ${origin}/packs/${slug}/tokens.css
- Framework-Agnostic Pure CSS Core: ${origin}/packs/${slug}/tone.css | ${origin}/packs/${slug}/tone.min.css
- Vanilla JS Progressive Runtime & Visual Inspector: ${origin}/packs/${slug}/tone-vanilla.js | ${origin}/packs/${slug}/tone-inspector.js
- Headless Runtime SDK (ESM): ${origin}/packs/${slug}/tone-sdk.js
- Tailwind CSS v4 Theme: ${origin}/packs/${slug}/tailwind-v4.css
- shadcn/ui CSS Variables: ${origin}/packs/${slug}/shadcn-theme.css
- shadcn v3 Theme Registry JSON: ${origin}/r/${slug}/theme.json
- Constrained Generative UI Registries & Guides: ${origin}/r/${slug}/guides/genui.md | ${origin}/r/${slug}/comparisons-genui.md | ${origin}/r/${slug}/json-render-{core,openui,protocols,channels,devtools}.json
- Constrained Generative UI Catalogs: ${origin}/r/${slug}/catalog.json | ${origin}/r/${slug}/a2ui-catalog.json | ${origin}/r/${slug}/openui-library.json
- W3C DTCG 2025.10 Tokens: ${origin}/packs/${slug}/tokens.json
- Figma Variables JSON: ${origin}/packs/${slug}/figma-variables.json
- Docs-Site Theme Bridges: ${origin}/packs/${slug}/bridges/{vitepress,starlight,fumadocs}.css
- Next.js Satori OG Card Registry: ${origin}/r/${slug}/og-image.json
- Native Token Bridges: ${origin}/r/${slug}/native/ToneTokens.swift | ${origin}/r/${slug}/native/ToneTheme.kt | ${origin}/r/${slug}/native/ToneTokens.dart | ${origin}/r/${slug}/native/ToneTokens.rn.ts | ${origin}/r/${slug}/native/ToneTokens.ets | ${origin}/r/${slug}/native/tone.wxss
- Signature Primitives: ${origin}/packs/${slug}/primitives.tsx
- Dynamic OG Card SVG: ${origin}/og/${slug}.svg
- Full Archive ZIP: ${origin}/packs/${slug}/bundle.zip
- Scene Examples:
${examples}`;
    })
    .join("\n\n");

  return `# Tone UI (Full Static Index)

> Pure-static Brand House design system (\`TN-BRAND-111\`, ${TONE_UI_DISPLAY_VERSION}) with Radix Sand warm-neutral surfaces, 3 overlay-only pure CSS glass primitives, tactile spring physics, OKLCH custom brand theming (\`@tonenote/core\`), \`@tone-ui/sdk\`, \`@tone-ui/json-render\`, and built-in CJK typography.
> Compact Index: ${origin}/llms.txt
> Tone Component Guide: ${origin}/r/tone/llms.txt
> Offline Skill CLI (${ruleCount}-Rule Audit TONE-001–${lastRuleId} + Align + Theme + Verify): ${origin}/.well-known/skills/tone-ui/scripts/tone.mjs

## Five Non-Negotiable Architecture Redlines
1. **90/9/1 Warm-Neutral Color Discipline**: Consume semantic \`--tone-*\` tokens only (zero hardcoded hex/rgb, zero gray/slate/zinc utility classes). Light base \`#FAFAF9\` (subtle \`#F7F7F5\`), dark obsidian \`#111110\`, pure ink primary CTA (\`--tone-primary\`), curated OKLCH accent strictly ≤1% of viewport.
2. **Polarity Discipline**: Pair inverting \`--tone-primary\` with \`--tone-ink-on-primary\` / \`--tone-bevel-primary\`; pair non-inverting colored surfaces (\`--tone-accent*\`, \`--tone-danger*\`, \`--tone-success*\`, \`--tone-warning*\`, \`--tone-info*\`, \`--tone-ai*\`) exclusively with \`--tone-ink-on-accent\` / \`--tone-bevel-solid\`.
3. **Overlay-Only Pure CSS Glass**: Only 3 glass primitives exist (\`.tone-glass-bar\`, \`.tone-glass-floating\`, \`.tone-glass-pill-active\`). Never apply \`backdrop-filter\` / \`backdrop-blur\` on layout cards, sidebars, forms, or tables.
4. **Zero Radix UI, Zero \`transition-all\`, Zero Hand-Coded Micro-Controls**: React primitives build exclusively on \`@base-ui/react\` + \`motion/react\` + \`lucide-react\` (1.5px stroke). Animate transform/opacity/color explicitly within ≤250ms and honor \`prefers-reduced-motion: reduce\`.
5. **No Font Hotlinking & Calm Visual Rhythm**: Install self-hosted fonts via \`/r/tone/fonts*.json\` (never hotlink \`${origin}/fonts/*\`). Enforce \`font-variant-numeric: tabular-nums\`, avoid stacked eyebrow/badge/subcopy clutter, and never place decorative status dots next to text.

## Progressive Retrieval Layers (L0 → L3)
| Layer | Endpoint | Typical Size | Purpose |
| --- | --- | --- | --- |
| L0 | \`${origin}/r/tone/start.md\` | ~2.3 KB | Mandatory first read: 5 redlines, CLI workflow, routing pointers |
| L1 | \`${origin}/r/tone/lite.md\` | ~4.5 KB | Compact design constitution, token cheat sheet, polarity rules |
| L1 | \`${origin}/r/tone/recipes/index.md\` | ~2 KB | 6 golden page recipes (workspace, SaaS, settings, form, table, AI chat) |
| L1 | \`${origin}/r/tone/slug-index.json\` | ~25 KB | Lightweight component slug, export, and import-path directory |
| L2 | \`${origin}/r/tone/api/<slug>.md\` | ~3 KB | Self-contained Props table, canonical import path, minimal JSX, guardrails |
| L2 | \`${origin}/r/tone/stacks/<stack>.md\` | ~2 KB | Stack recipes for \`react\`, \`vue\`, \`svelte\`, \`html\`, \`docs\`, \`desktop\`, and \`native\` |
| L2 | \`${origin}/r/tone/guides/<guide>.md\` | ~3 KB | Execution guides for \`align\` (retrofit), \`review-dispatch\` (blind review), \`critic\` (visual audit), \`ux-walkthrough\`, \`workdir\` (\`.tone/\`), and \`genui\` (GenUI 2.0 / OpenUI / AG-UI / A2UI / channels) |
| L2 | \`${origin}/r/tone/comparisons.md\` | ~10 KB | Objective React 19 design system comparison (${origin}/en/comparisons: Tone UI vs. Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable) |
| L2 | \`${origin}/r/tone/comparisons-genui.md\` | ~12 KB | Objective 5-way Generative UI protocol comparison (${origin}/en/comparisons/genui: Tone UI vs. OpenUI, Vercel json-render, Google A2UI, AG-UI) |
| L3 | \`${origin}/packs/tone/DESIGN.md\` | ~60 KB | Complete reference bible (load only when deep specification details are needed) |

## Multi-Framework Delivery Tiers
- **React 19 (Full Tier)**: 110 atomic L1 UI primitives + L2/L3/L4 modules, Next.js \`next/og\` Satori OG card (\`${origin}/r/tone/og-image.json\`), \`@tone-ui/sdk\` React adapter, \`@tone-ui/json-render\` 59-component generative UI engine with WebMCP, offline DevTools, A2UI/AG-UI/OpenUI adapters & 8 IM/Email channel compilers (\`${origin}/r/tone/registry.json\`).
- **Vue 3 / Nuxt (Core Tier)**: 38 Vue SFC adapters implementing Tone DOM Contract v1 + reactive composables with OKLCH \`applyTheme\` + \`@tone-ui/sdk\` Vue adapter + Vue GenUI + Nuxt Takumi OG card (\`${origin}/r/tone-vue/registry.json\`, \`${origin}/r/tone-vue/sdk.json\`, \`${origin}/r/tone-vue/og-image.json\`).
- **Vanilla HTML / HTMX / Turbo / Astro / SolidJS (Core Runtime)**: Layered \`tone.css\` / \`tone.min.css\`, \`tone-vanilla.js\` with hypermedia \`autoInit()\`, \`tone-sdk.js\` (incl. zero-dep SolidJS adapter), docs-site pure CSS bridges (\`${origin}/packs/tone/bridges/{vitepress,starlight,fumadocs}.css\`), and \`tone-inspector.js\` (\`${origin}/r/tone/contracts.json\`).
- **Svelte 5 (CSS & Contract Blueprint)**: Consumes \`tone.css\` + \`tone-sdk.js\` + Tone DOM Contract v1 (\`${origin}/r/tone/stacks/svelte.md\`; no official \`.svelte\` component package yet).
- **Desktop & Browser Extensions**: Offline strict-CSP guide for Electron, Tauri, and Chrome MV3 Extensions (\`${origin}/r/tone/stacks/desktop.md\`).
- **Native Bridges (6 Platforms)**: SwiftUI (\`${origin}/r/tone/native/ToneTokens.swift\`), Jetpack Compose (\`${origin}/r/tone/native/ToneTheme.kt\`), Flutter (\`${origin}/r/tone/native/ToneTokens.dart\`), React Native / Expo (\`${origin}/r/tone/native/ToneTokens.rn.ts\`), HarmonyOS ArkUI (\`${origin}/r/tone/native/ToneTokens.ets\`), WeChat WXSS (\`${origin}/r/tone/native/tone.wxss\`).

${systemSections}
`;
}

export function renderRobotsTxt(origin: string = CANONICAL_PRODUCTION_ORIGIN): string {
  return `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;
}

export function renderSitemapXml(
  generatedAt: string,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): string {
  const lastmod = generatedAt.slice(0, 10);
  const localizedPages: Array<{
    path: string;
    priority: string;
    bucket: StaticSeoRouteBucket;
  }> = [
    { path: "", priority: "1.0", bucket: "home" },
    { path: "/system", priority: "0.95", bucket: "system" },
    ...SYSTEM_TOPIC_SEO.map((topic) => ({
      path: `/system/${topic.slug}`,
      priority: "0.9",
      bucket: "system" as const,
    })),
    { path: "/components", priority: "0.95", bucket: "components" },
    ...COMPONENT_CATALOG_INDEX.map((item) => ({
      path: `/components/${item.slug}`,
      priority: "0.85",
      bucket: "components" as const,
    })),
    { path: "/ai", priority: "0.95", bucket: "ai" },
    { path: "/showcase", priority: "0.9", bucket: "showcase" },
    { path: "/comparisons", priority: "0.85", bucket: "comparisons" },
    { path: "/comparisons/genui", priority: "0.85", bucket: "comparisons" },
    { path: "/about", priority: "0.85", bucket: "about" },
  ];

  const localizedEntries = localizedPages.flatMap(({ path, priority, bucket }) => {
    const alt = buildLocalizedAlternates(origin, path, bucket);
    const alternates = [
      ...alt.alternates.map(
        (item) =>
          `    <xhtml:link rel="alternate" hreflang="${item.hreflang}" href="${item.href}" />`
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${alt.defaultAlternateUrl}" />`,
    ].join("\n");
    return alt.alternates.map(
      (item) => `  <url>
    <loc>${item.href}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${alternates}
  </url>`
    );
  });

  const staticEntries = [
    `  <url>
    <loc>${origin}/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`,
    `  <url>
    <loc>${origin}/r/tone/start.md</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.9</priority>
  </url>`,
    `  <url>
    <loc>${origin}/r/tone/lite.md</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.85</priority>
  </url>`,
    `  <url>
    <loc>${origin}/r/tone/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.85</priority>
  </url>`,
    `  <url>
    <loc>${origin}/r/tone/comparisons.md</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`,
    `  <url>
    <loc>${origin}/r/tone/comparisons-genui.md</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`,
    `  <url>
    <loc>${origin}/skill/review.md</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.9</priority>
  </url>`,
    `  <url>
    <loc>${origin}/r/tone/guides/genui.md</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`,
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...localizedEntries, ...staticEntries].join("\n")}
</urlset>
`;
}

export function renderStaticSystemsCatalogJson(
  manifestIndex: ToneNoteManifestIndex,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): string {
  const payload = {
    generatedAt: manifestIndex.generatedAt,
    contentHash: manifestIndex.contentHash,
    total: manifestIndex.systems.length,
    systems: manifestIndex.systems.map((s) => {
      const systemCluster = getSystemCluster(s);
      return {
        id: s.id,
        slug: s.slug,
        name: s.name,
        tagline: s.tagline,
        kind: s.kind,
        category: s.category,
        ...(systemCluster ? { cluster: systemCluster } : {}),
        defaultMode: s.defaultMode,
        supportsModes: s.supportsModes,
        ...(s.modeProvenance ? { modeProvenance: s.modeProvenance } : {}),
        ...(s.sourceSurface ? { sourceSurface: s.sourceSurface } : {}),
        ...(s.openSource ? { openSource: s.openSource } : {}),
        ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
        swatches: s.swatches,
        signatureTraits: s.signatureTraits,
        scenes: s.scenes,
        pageUrl: `${origin}/en/system`,
        enPageUrl: `${origin}/en/system`,
        zhPageUrl: `${origin}/zh/system`,
        endpoints: {
          packJson: `${origin}/packs/${s.slug}/pack.json`,
          skillMd: `${origin}/packs/${s.slug}/SKILL.md`,
          designMd: `${origin}/packs/${s.slug}/DESIGN.md`,
          tokensCss: `${origin}/packs/${s.slug}/tokens.css`,
          tailwindV4Css: `${origin}/packs/${s.slug}/tailwind-v4.css`,
          shadcnThemeCss: `${origin}/packs/${s.slug}/shadcn-theme.css`,
          shadcnThemeRegistry: `${origin}/r/${s.slug}/theme.json`,
          tokensJson: `${origin}/packs/${s.slug}/tokens.json`,
          figmaVariablesJson: `${origin}/packs/${s.slug}/figma-variables.json`,
          primitivesTsx: `${origin}/packs/${s.slug}/primitives.tsx`,
          bundleZip: `${origin}/packs/${s.slug}/bundle.zip`,
          ogImage: `${origin}/og/${s.slug}.svg`,
          ogImageRegistry: `${origin}/r/${s.slug}/og-image.json`,
          skillWellKnown: `${origin}/.well-known/skills/index.json`,
          skillInstallSh: `${origin}/skill/install.sh`,
          auditRulesJson: `${origin}/r/${s.slug}/audit-rules.json`,
          bridges: {
            vitepress: `${origin}/packs/${s.slug}/bridges/vitepress.css`,
            starlight: `${origin}/packs/${s.slug}/bridges/starlight.css`,
            fumadocs: `${origin}/packs/${s.slug}/bridges/fumadocs.css`,
          },
          native: {
            swiftui: `${origin}/r/${s.slug}/native/ToneTokens.swift`,
            compose: `${origin}/r/${s.slug}/native/ToneTheme.kt`,
            flutter: `${origin}/r/${s.slug}/native/ToneTokens.dart`,
            reactNative: `${origin}/r/${s.slug}/native/ToneTokens.rn.ts`,
            arkui: `${origin}/r/${s.slug}/native/ToneTokens.ets`,
            miniprogram: `${origin}/r/${s.slug}/native/tone.wxss`,
          },
        },
      };
    }),
  };
  return `${JSON.stringify(payload, null, 2)}\n`;
}

function truncateText(text: string, maxChars: number): string {
  const trimmed = text.trim();
  if (trimmed.length <= maxChars) return trimmed;
  return `${trimmed.slice(0, Math.max(1, maxChars - 1)).trimEnd()}…`;
}

function wrapTextLines(text: string, maxLineChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxLineChars || !current) {
      current = next;
    } else {
      lines.push(current);
      if (lines.length >= maxLines) break;
      current = word;
    }
  }
  if (lines.length < maxLines && current) lines.push(current);
  if (lines.length === maxLines) {
    const joined = lines.join(" ");
    if (joined.length < text.trim().length) {
      lines[maxLines - 1] = truncateText(lines[maxLines - 1]!, maxLineChars);
    }
  }
  return lines;
}

function colorSaturationScore(hex: string): number {
  const normalized = normalizeHexOrNull(hex);
  if (!normalized) return 0;
  const r = parseInt(normalized.slice(1, 3), 16);
  const g = parseInt(normalized.slice(3, 5), 16);
  const b = parseInt(normalized.slice(5, 7), 16);
  return Math.max(r, g, b) - Math.min(r, g, b);
}

export function renderSystemOgSvg(
  system: SystemManifestIndexEntry,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): string {
  const domain = origin.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  const isDark = system.defaultMode === "dark";
  const normalizedSwatches = system.swatches
    .map((sw) => ({
      label: sw.label,
      hex: normalizeHexOrNull(sw.hex) ?? (isDark ? "#18181b" : "#f4f4f5"),
    }))
    .slice(0, 5);

  const fallbackBg = isDark ? "#09090b" : "#ffffff";
  let canvasBg = fallbackBg;
  for (const sw of normalizedSwatches) {
    const contrast = isDark
      ? computeWcagContrast("#fafafa", sw.hex).ratio
      : computeWcagContrast("#09090b", sw.hex).ratio;
    if (contrast >= 8.5) {
      canvasBg = sw.hex;
      break;
    }
  }

  const mostVivid =
    [...normalizedSwatches].sort(
      (a, b) => colorSaturationScore(b.hex) - colorSaturationScore(a.hex)
    )[0]?.hex ?? (isDark ? "#4099ff" : "#0b7fff");
  const accentHex =
    colorSaturationScore(mostVivid) >= 24 ? mostVivid : isDark ? "#4099ff" : "#0b7fff";

  const inkHex = pickReadableForeground(canvasBg, "#fafafa", "#09090b");
  const mutedInkHex = blendHexColors(inkHex, canvasBg, 0.36);
  const subtleSurface = blendHexColors(canvasBg, inkHex, isDark ? 0.07 : 0.04);
  const borderColor = blendHexColors(canvasBg, inkHex, isDark ? 0.16 : 0.12);
  const badgeBg = blendHexColors(canvasBg, inkHex, isDark ? 0.11 : 0.06);

  const cluster = getSystemCluster(system);
  const kindLabel = system.kind === "theme" ? "Style Theme" : "Brand Reference";
  const taxonomyLabel = cluster ?? system.category;
  const polarityLabel = isDark ? "Dark-first" : "Light-first";

  const enName = truncateText(system.name.en, 34);
  const zhName =
    system.name.zh.trim() !== system.name.en.trim() ? truncateText(system.name.zh, 30) : "";
  const titleFontSize = enName.length > 24 ? 50 : enName.length > 16 ? 58 : 66;
  const taglineLines = wrapTextLines(system.tagline.en, 62, 2);

  const swatchCount = Math.max(1, normalizedSwatches.length);
  const stripWidth = 1072;
  const gap = 16;
  const cardWidth = Math.floor((stripWidth - gap * (swatchCount - 1)) / swatchCount);
  const swatchCards = normalizedSwatches
    .map((sw, idx) => {
      const x = 64 + idx * (cardWidth + gap);
      const swText = pickReadableForeground(sw.hex, "#fafafa", "#09090b");
      const label = escapeXml(truncateText(sw.label, 18));
      const hexUpper = escapeXml(sw.hex.toUpperCase());
      return `    <g transform="translate(${x}, 418)">
      <rect width="${cardWidth}" height="122" rx="14" fill="${subtleSurface}" stroke="${borderColor}" stroke-width="1.2" />
      <rect x="8" y="8" width="${cardWidth - 16}" height="64" rx="10" fill="${escapeXml(sw.hex)}" stroke="${borderColor}" stroke-opacity="0.45" stroke-width="1" />
      <text x="16" y="46" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="600" fill="${escapeXml(swText)}" opacity="0.92">${hexUpper}</text>
      <text x="14" y="96" font-family="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="${escapeXml(inkHex)}">${label}</text>
      <text x="14" y="112" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${escapeXml(mutedInkHex)}">${hexUpper}</text>
    </g>`;
    })
    .join("\n");

  const taglineSvg = taglineLines
    .map(
      (line, idx) =>
        `  <text x="64" y="${(zhName ? 326 : 292) + idx * 34}" font-family="'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="23" font-weight="400" fill="${escapeXml(mutedInkHex)}">${escapeXml(line)}</text>`
    )
    .join("\n");

  const zhSvg = zhName
    ? `  <text x="64" y="280" font-family="'Noto Sans SC', 'PingFang SC', 'Inter', sans-serif" font-size="28" font-weight="500" fill="${escapeXml(mutedInkHex)}">${escapeXml(zhName)}</text>`
    : "";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${escapeXml(system.name.en)} — Tone UI">
  <defs>
    <radialGradient id="tn-aura" cx="88%" cy="14%" r="58%">
      <stop offset="0%" stop-color="${escapeXml(accentHex)}" stop-opacity="${isDark ? "0.28" : "0.16"}" />
      <stop offset="100%" stop-color="${escapeXml(accentHex)}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="tn-top-line" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${escapeXml(accentHex)}" stop-opacity="0.9" />
      <stop offset="50%" stop-color="${escapeXml(accentHex)}" stop-opacity="0.25" />
      <stop offset="100%" stop-color="${escapeXml(accentHex)}" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="${escapeXml(canvasBg)}" />
  <rect width="1200" height="630" fill="url(#tn-aura)" />
  <rect x="20" y="20" width="1160" height="590" rx="24" fill="none" stroke="${escapeXml(borderColor)}" stroke-width="1.2" />
  <rect x="20" y="20" width="1160" height="4" rx="2" fill="url(#tn-top-line)" />

  <g transform="translate(64, 58)">
    <rect width="140" height="36" rx="18" fill="${escapeXml(badgeBg)}" stroke="${escapeXml(borderColor)}" stroke-width="1" />
    <circle cx="20" cy="18" r="5" fill="${escapeXml(accentHex)}" />
    <text x="35" y="23" font-family="'Instrument Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif" font-size="14" font-weight="600" fill="${escapeXml(inkHex)}">Tone UI</text>
  </g>

  <g transform="translate(620, 58)" text-anchor="end">
    <text x="516" y="23" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" font-weight="600" fill="${escapeXml(mutedInkHex)}">${escapeXml(system.id)}  ·  ${escapeXml(kindLabel)}  ·  ${escapeXml(taxonomyLabel)}  ·  ${escapeXml(polarityLabel)}</text>
  </g>

  <text x="64" y="226" font-family="'Instrument Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${titleFontSize}" font-weight="600" letter-spacing="-0.024em" fill="${escapeXml(inkHex)}">${escapeXml(enName)}</text>
${zhSvg}
${taglineSvg}

${swatchCards}

  <line x1="64" y1="564" x2="1136" y2="564" stroke="${escapeXml(borderColor)}" stroke-width="1" />
  <text x="64" y="592" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" fill="${escapeXml(mutedInkHex)}">${escapeXml(domain)}/en/system</text>
  <text x="1136" y="592" text-anchor="end" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" fill="${escapeXml(mutedInkHex)}">SKILL.md · DESIGN.md · tokens.css · shadcn v3 · SwiftUI / Compose / WXSS</text>
</svg>
`;
}

export function renderStaticRedirects(): string {
  return [
    "# Tone UI Pure-Static Redirects & Compatibility Rewrites",
    "/_r/* /r/:splat 301",
    "/_packs/* /packs/:splat 301",
    "/r/dahuang/native/DahuangTokens.swift /r/tone/native/ToneTokens.swift 301",
    "/r/dahuang/native/DahuangTheme.kt /r/tone/native/ToneTheme.kt 301",
    "/r/dahuang/native/dahuang.wxss /r/tone/native/tone.wxss 301",
    "/packs/tone/native/Tokens.swift /r/tone/native/ToneTokens.swift 301",
    "/packs/tone/native/ToneTokens.swift /r/tone/native/ToneTokens.swift 301",
    "/packs/tone/native/Theme.kt /r/tone/native/ToneTheme.kt 301",
    "/packs/tone/native/ToneTheme.kt /r/tone/native/ToneTheme.kt 301",
    "/packs/tone/native/tokens.wxss /r/tone/native/tone.wxss 301",
    "/packs/tone/native/tone.wxss /r/tone/native/tone.wxss 301",
    "/packs/tone/native/ToneTokens.dart /r/tone/native/ToneTokens.dart 301",
    "/packs/tone/native/ToneTokens.rn.ts /r/tone/native/ToneTokens.rn.ts 301",
    "/packs/tone/native/ToneTokens.ets /r/tone/native/ToneTokens.ets 301",
    "/r/dahuang/* /r/tone/:splat 301",
    "/packs/dahuang/* /packs/tone/:splat 301",
    "/brands /en/system 301",
    "/brands/* /en/system 301",
    ...ACTIVE_SITE_LOCALES.flatMap((code) => [
      `/${code}/brands /${code}/system 301`,
      `/${code}/brands/* /${code}/system 301`,
    ]),
    "/themes /en/system 301",
    "/themes/* /en/system 301",
    ...ACTIVE_SITE_LOCALES.flatMap((code) => [
      `/${code}/themes /${code}/system 301`,
      `/${code}/themes/* /${code}/system 301`,
    ]),
    "/system /en/system 301",
    "/system/* /en/system/:splat 301",
    "/components /en/components 301",
    "/components/* /en/components/:splat 301",
    "/docs /en/components 301",
    "/docs/* /en/components/:splat 301",
    "/ai /en/ai 301",
    "/skill /en/ai 301",
    ...ACTIVE_SITE_LOCALES.map((code) => `/${code}/skill /${code}/ai 301`),
    "/showcase /en/showcase 301",
    "/comparisons /en/comparisons 301",
    "/comparisons/genui /en/comparisons/genui 301",
    "/about /en/about 301",
    "/api/systems /api/systems.json 200",
    "",
  ].join("\n");
}
