/* ==========================================================================
 * Tone UI · Single-Source Static Site Metadata, Route Enumeration & Assets
 *
 * Pure build-time metadata module consumed by `scripts/build-registry.ts` and
 * `scripts/prerender-static.ts`. Zero runtime server / Cloudflare Worker deps.
 * ========================================================================== */

import {
  COMPONENT_ONLY_INDEX,
  PATTERN_CATALOG_INDEX,
  findComponentIndexEntry,
  getCatalogKind,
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
  TONE_UI_DISPLAY_VERSION,
  type Locale,
  type SystemManifestIndexEntry,
  type ThemeClusterId,
  type ToneLocaleDirection,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";
import {
  buildAiPageSeo,
  buildComponentDetailSeo,
  buildPatternDetailSeo,
  COMPARISONS_GENUI_PAGE_SEO,
  COMPARISONS_PAGE_SEO,
  type FullLocaleTextMap,
  getAiHowToMeta,
  getPageFaqEntries,
  HOME_PAGE_SEO,
  PATTERNS_PAGE_SEO,
  resolveSystemTopicSeo,
  SHOWCASE_PAGE_SEO,
  TONE_UI_ENTITY_DEFINITION_EN,
} from "./site-meta-i18n.ts";

export const CANONICAL_PRODUCTION_ORIGIN = "https://tonenote.chendahuang.com";
export const SITE_META_DATE_MODIFIED = "2026-12-20";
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
  // Group 1 · Getting Started & Brand (3)
  {
    slug: "getting-started",
    zhTitle: "快速开始与导览",
    enTitle: "Getting Started",
    zhDescription:
      "Tone UI 四栏全站分工（/system 规范、/components 原子组件、/patterns 可复制组合场景、/ai 端点与 Skill）、CLI 快速接入与六大规范分组阅读导览。",
    enDescription:
      "Tone UI four-pillar architecture (/system specs, /components primitives, /patterns recipes, /ai endpoints & Skill), quick-start install commands, and 6-group guide.",
  },
  {
    slug: "principles",
    zhTitle: "设计原则与品质基准",
    enTitle: "Principles & Craft",
    zhDescription:
      "Tone UI 十一条核心设计原则（7 条 P0 公理与 4 条 P1 底线）与 10 项精选品质基准：90/9/1 色彩分配、同心圆角、实底优先与媒体磨砂边界、三档字重、等宽数字、锁宽加载、动词文案、双环焦点、≤250ms 动效与深色顶高光。",
    enDescription:
      "11 Tone UI principles (7 P0 axioms, 4 P1 rules) and 10 craft benchmarks: 90/9/1 color, concentric radii, solid-first media glass, tabular figures, focus rings, and <=250ms motion.",
  },
  {
    slug: "identity",
    zhTitle: "品牌标志与图形",
    enTitle: "Brand & Graphics",
    zhDescription:
      "不依赖字母的 Apple G² 徽标、0.25× 安全留白、最小尺寸、浅深/单色 Brand Kit 素材，以及 40px 光学网格、四角定位线、1.5px 单色插画、浅底截图描边与深色压暗配图。",
    enDescription:
      "Apple G² emblem, 0.25x clearspace, light/dark/mono Brand Kit, 40px optical grids, 1.5px empty illustrations, screenshot framing, and dark dimming.",
  },
  // Group 2 · Foundations (6)
  {
    slug: "color",
    zhTitle: "色彩与深色模式",
    enTitle: "Color & Dark Mode",
    zhDescription:
      "90/9/1 色彩纪律、14 阶纯净中性灰（可选暖沙/石板/纸面）、5 组 WCAG 2.1 AA 状态色，以及非反色的深色明度递升（#0a0a0b → #121213 → #171719 → #1d1d20 → #222225）与 1px 顶部高光。",
    enDescription:
      "90/9/1 color discipline, 14-step neutral ladder, 5 WCAG 2.1 AA status palettes, and #0a0a0b → #222225 dark elevation with 1px top specular rims.",
  },
  {
    slug: "typography",
    zhTitle: "字体与排版",
    enTitle: "Typography",
    zhDescription:
      "精选大厂可变双语字体方案：默认小米 MiSans VF，支持一键切换华为鸿蒙 HarmonyOS Sans / OPPO Sans 4.0 / 系统原生苹方，搭配 Instrument Sans、Inter v4.1 opsz 与 IBM Plex Mono。",
    enDescription:
      "Variable bilingual font presets: MiSans VF default plus HarmonyOS Sans, OPPO Sans 4.0, and OS native, paired with Instrument Sans, Inter v4.1, and IBM Plex Mono.",
  },
  {
    slug: "layout",
    zhTitle: "布局与密度",
    enTitle: "Layout & Density",
    zhDescription:
      "4px 基准间距、6 档响应式断点、4/8/12 栏栅格、65ch 阅读行宽、多端安全区，以及通过 data-tone-density 切换的三档容器信息密度（紧凑 30px / 默认 36px / 宽松 44px）。",
    enDescription:
      "4px spacing ladder, 6 breakpoints, 4/8/12 grids, 65ch measure, safe areas, and 3 container densities (30/36/44px) via data-tone-density.",
  },
  {
    slug: "shape",
    zhTitle: "几何、阴影与层级",
    enTitle: "Shape, Elevation & Layering",
    zhDescription:
      "Apple G² 连续曲率 superellipse(1.75)、同心圆角公式与 4 档描边，5 档浅色暖灰描边阴影 / 深色 1px 顶高光层级，以及 0 → 80 八档语义 Z-Index 堆叠栈与遮罩规则。",
    enDescription:
      "Apple G² superellipse(1.75) corners, concentric nesting, 5 Shadow-Border / dark top-rim steps, and an 8-tier semantic z-index ladder (0–80).",
  },
  {
    slug: "materials",
    zhTitle: "材质与玻璃",
    enTitle: "Materials",
    zhDescription:
      "默认 UI（顶栏、弹窗、菜单、切换胶囊与卡片）全部保持干净实底纸面，仅在压于照片、地图或视频之上的小浮层按需使用 .tone-glass-media 低透明磨砂，并在低透明或高对比环境下自动退回实色。",
    enDescription:
      "Solid-first neutral surfaces on bars, popovers, and cards; opt-in .tone-glass-media applies only to small controls over photos, maps, or video.",
  },
  {
    slug: "icons",
    zhTitle: "图标与符号",
    enTitle: "Icons & Symbols",
    zhDescription:
      "任意尺寸保持 1.5px 描边、5 档大小、3 种填充形态（线框 / 双色 / 实心）与 54 组 Lucide / SF Symbols / Material 对应表。",
    enDescription:
      "Constant 1.5px optical stroke icons across 5 sizes, 3 visual weights (outline, duotone, filled), and 54 Lucide / SF Symbols / Material mappings.",
  },
  // Group 3 · Interaction & Motion (5)
  {
    slug: "states",
    zhTitle: "交互与加载状态",
    enTitle: "States & Loading",
    zhDescription:
      "完整 8 态交互矩阵与优先级顺序，结合按耗时分档的加载策略：<150ms 乐观更新、锁宽防抖动按钮、200ms 等尺寸骨架屏与确定进度指示。",
    enDescription:
      "8-state control matrix with duration-tiered loading rules: <150ms optimistic updates, width-locked spinners, 200ms skeletons, and determinate progress.",
  },
  {
    slug: "keyboards",
    zhTitle: "键盘、焦点与指针",
    enTitle: "Keyboard & Focus",
    zhDescription:
      "通用快捷键（⌘K / / / Esc 逐层关闭 / ↑↓ 切换）、CJK IME 拼字防误提交、双环 :focus-visible 键盘焦点、避免触屏 hover 卡住、多选高亮与右键菜单提示。",
    enDescription:
      "Global shortcuts (⌘K, /, layered Esc, arrows), CJK IME isComposing guards, double-ring :focus-visible focus, touch hover hygiene, and context menus.",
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
    zhTitle: "动效与页面转场",
    enTitle: "Motion & Transitions",
    zhDescription:
      "单源物理弹簧与加速退场曲线（≤250ms、退出提速 35%）、12 条运行时动效安检，以及空间页面转场：顶栏与侧栏保持不动、同级 180ms 淡入（0px）、下钻与返回轻移 14px，支持 View Transitions API。",
    enDescription:
      "Springs and accelerating exits (<=250ms, 35% faster), 12 motion checks, and View Transitions spatial navigation (0px sibling, 14px drill-in/back).",
  },
  {
    slug: "sound-haptics",
    zhTitle: "微声与触感反馈",
    enTitle: "Sound & Haptics",
    zhDescription:
      "默认静音、可手动开启的 6 组 8–24ms Web Audio 微声提示（25ms 防连发门控）、系统减弱动效自动静音与 iOS / Android 原生触感映射。",
    enDescription:
      "6 silent-default Web Audio cues (8–24ms, 25ms cooldown gate), automatic reduced-motion muting, and iOS/Android native haptic mapping.",
  },
  // Group 4 · Guidelines (9)
  {
    slug: "writing",
    zhTitle: "文案与格式",
    enTitle: "Writing & Format",
    zhDescription:
      "直接、准确、不吵闹的界面文案、动词对照表、三段式报错，以及标准减号 −、空值 — 和中英文数字缩写。",
    enDescription:
      "Direct, precise, calm UX writing, concrete verb vocabulary, three-part errors, true minus signs, em-dash fallbacks, and localized compact numbers.",
  },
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
    zhDescription:
      "表单分组排版、失焦报错且修改时立即消错的校验时机（Reward Early / Punish Late），以及克制的选填项标注。",
    enDescription:
      "Form hierarchy, Reward Early / Punish Late validation timing (onBlur error, live onChange recovery), and minimal optional-field labeling.",
  },
  {
    slug: "feedback",
    zhTitle: "反馈与通知",
    enTitle: "Feedback & Notifications",
    zhDescription:
      "4 级反馈选型（Inline Alert / Banner / Toast / ConfirmDialog，杜绝粉彩框）与消息通知中心归档策略。",
    enDescription:
      "4-tier feedback escalation (Inline, Banner, Toast, ConfirmDialog; zero pastel boxes) and notification center inbox patterns.",
  },
  {
    slug: "modality",
    zhTitle: "弹窗、确认与容错",
    enTitle: "Modality & Recovery",
    zhDescription:
      "按打断程度选择 Popover / Drawer / Dialog / 全屏模式（完整 Esc 关闭），配合三级防错保护：可逆操作即时 Toast 撤销、常规删除默认聚焦取消、高危操作输入名称或滑动确认。",
    enDescription:
      "Popover, Drawer, Dialog, and full-screen focus surfaces with Esc dismissal and 3 recovery tiers: Toast Undo, Cancel-focused confirm, and typed/slide gates.",
  },
  {
    slug: "searching",
    zhTitle: "搜索与命令",
    enTitle: "Searching",
    zhDescription:
      "即时过滤、全局 ⌘K 命令面板、关键词高亮、多条件分组筛选，以及在零结果状态下给出清晰可执行的下一步恢复建议。",
    enDescription:
      "Instant filtering, global ⌘K command menus, match highlighting, scoped groups, and constructive zero-result recovery states.",
  },
  {
    slug: "settings",
    zhTitle: "设置与偏好",
    enTitle: "Settings & Preferences",
    zhDescription:
      "默认静默生效、即时保存开关、显式未保存底栏与独立危险操作区，保持设置界面清晰克制。",
    enDescription:
      "Silent defaults, instant-save switches, explicit unsaved action bars, and isolated danger zones for clean preference surfaces.",
  },
  {
    slug: "onboarding",
    zhTitle: "引导与空状态",
    enTitle: "Onboarding & Empty",
    zhDescription:
      "空状态结构（1.5px 单色图形 + 一句事实说明 + 一个主按钮）、功能按需渐进展开与克制不打扰的情境引导提示。",
    enDescription:
      "Empty-state formula (1.5px illustration, one factual line, single action), progressive disclosure, and restrained contextual guidance.",
  },
  {
    slug: "collaboration",
    zhTitle: "协作、分享与文件",
    enTitle: "Collaboration",
    zhDescription:
      "多人头像堆叠与在线状态展示、按角色精细控权的分享面板、复制链接即时反馈，以及结构化的文件上传与导出进度状态。",
    enDescription:
      "Presence avatar stacks, role-based sharing controls, instant link-copy feedback, and structured file upload/export states.",
  },
  // Group 5 · Inclusivity, Privacy & Offline (4)
  {
    slug: "accessibility",
    zhTitle: "无障碍",
    enTitle: "Accessibility",
    zhDescription: "WCAG 2.1 AA/AAA 对比度、ARIA 实时播报、键盘聚焦秩序与 5 层系统偏好降级策略。",
    enDescription:
      "WCAG 2.1 AA/AAA contrast, ARIA live regions, focus choreography, and 5 OS-level preference fallbacks.",
  },
  {
    slug: "i18n-rtl",
    zhTitle: "国际化与 RTL",
    enTitle: "I18n & RTL",
    zhDescription:
      "CSS 逻辑属性自动 RTL 镜像、方向性图标选择性翻转、10 语种本地化数字格式与 +35% 文本拉长防护。",
    enDescription:
      "CSS logical-property RTL mirroring, selective icon flips, 10-locale formatting, and +35% text expansion guards.",
  },
  {
    slug: "privacy",
    zhTitle: "隐私、脱敏与权限",
    enTitle: "Privacy & Trust",
    zhDescription:
      "API Key 与敏感字段默认打码自动重遮、拒绝与允许等权的权限弹窗、防误触隐私键盘与可撤回的遥测 / AI 授权开关。",
    enDescription:
      "Masked credentials with auto-relock, equal-weight Decline/Allow prompts, privacy keypad patterns, and revocable telemetry/AI consent.",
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
  // Group 6 · Architecture & Delivery (4)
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
    slug: "component-architecture",
    zhTitle: "组件架构",
    enTitle: "Component Architecture",
    zhDescription:
      "吸收并本地化 components.build 工程规范：组合优先、data-slot 与 data-state 契约、Base UI render 多态渲染、受控与非受控双模式、toneCn 样式优先级、类型透传与源码归属。",
    enDescription:
      "Component engineering spec from components.build: compound composition, data-slot/data-state contracts, Base UI render polymorphism, and toneCn precedence.",
  },
  {
    slug: "platforms",
    zhTitle: "多端适配与交付",
    enTitle: "Platforms & Delivery",
    zhDescription:
      "多端真实覆盖矩阵（React 116 / Vue 38 / CSS 11 / SwiftUI·Compose·小程序 59 GenUI / Flutter·RN·ArkUI 令牌）、W3C DTCG 与 Figma Variables 交付。",
    enDescription:
      "Honest platform coverage matrix (React 116, Vue 38, CSS 11, SwiftUI/Compose/WeChat 59 GenUI, Flutter/RN/ArkUI tokens), W3C DTCG, and Figma Variables.",
  },
  {
    slug: "generative-ai",
    zhTitle: "生成式 AI 与协议",
    enTitle: "Generative AI",
    zhDescription:
      "独立 --tone-ai 紫靛语义、流式思考与工具调用卡片、高风险 Diff 人工确认，以及 GenUI 2.0 受约束界面规范（dirtyPaths、W3C WebMCP、OpenUI/AG-UI/A2UI 与 IM/Email 渠道）。",
    enDescription:
      "Dedicated --tone-ai palette, streaming reasoning and tool cards, HITL Diff approvals, and GenUI 2.0 (dirtyPaths, WebMCP, OpenUI/AG-UI/A2UI, IM/Email).",
  },
] as const;

export const SYSTEM_TOPIC_SEO_MAP = new Map<string, SystemTopicSeoEntry>(
  SYSTEM_TOPIC_SEO.map((entry) => [entry.slug, entry])
);

export type StaticSeoRouteBucket =
  | "home"
  | "system"
  | "components"
  | "patterns"
  | "ai"
  | "showcase"
  | "comparisons"
  | "about";

/**
 * Determines whether a `(locale, bucket)` pair ships full native copy and
 * should be indexed independently (`index,follow`, self-canonical, emitted in
 * `sitemap.xml` and `hreflang`).
 *
 * - All core routes and `/comparisons` editions ship authentic 10-locale native
 *   copy via the static content engine and are indexed independently
 *   (`index,follow`, self-canonical, emitted in `sitemap.xml` and `hreflang`).
 */
export function hasIndexablePageLocalization(
  _locale: Locale,
  _bucket: StaticSeoRouteBucket
): boolean {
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
  | "patterns-index"
  | "pattern-detail"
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
    routes.push({
      routePath: `/${locale}/patterns`,
      outputRelPath: `${locale}/patterns/index.html`,
    });
    for (const comp of COMPONENT_ONLY_INDEX) {
      routes.push({
        routePath: `/${locale}/components/${comp.slug}`,
        outputRelPath: `${locale}/components/${comp.slug}/index.html`,
      });
    }
    for (const pat of PATTERN_CATALOG_INDEX) {
      routes.push({
        routePath: `/${locale}/patterns/${pat.slug}`,
        outputRelPath: `${locale}/patterns/${pat.slug}/index.html`,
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
  const detailMatch = normalizedSection.match(/^\/(?:components|patterns)\/([a-z0-9-]+)$/i);
  if (detailMatch) {
    const entry = findComponentIndexEntry(detailMatch[1]!.toLowerCase());
    if (entry) return `${origin}/r/tone/api/${entry.slug}.md`;
  }
  if (normalizedSection === "/components" || normalizedSection === "/patterns") {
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
  "system" | "components" | "patterns" | "ai" | "showcase" | "comparisons" | "genui" | "about",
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
  patterns: {
    en: "Patterns",
    zh: "场景",
    ja: "パターン",
    "zh-tw": "場景",
    ko: "패턴",
    fr: "Modèles",
    de: "Muster",
    es: "Patrones",
    pt: "Padrões",
    ar: "الأنماط",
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
        en: `Tone UI design system across 6 groups and ${topicCount} interactive specs: Brand, Foundations, Interaction & Motion, Guidelines, Inclusivity & Privacy, Architecture & Delivery.`,
        zh: `Tone UI 设计系统（6 大分组、${topicCount} 项交互规范）：入门与品牌、视觉基础、交互与动效、界面规范、无障碍/隐私与离线、架构与工程交付。`,
        ja: `Tone UI デザインシステム（6 グループ・${topicCount} の仕様）：入門とブランド、ビジュアル基盤、インタラクションとモーション、UI ガイドライン、インクルージョン・プライバシー、アーキテクチャと配信。`,
        "zh-tw": `Tone UI 設計系統（6 大分組、${topicCount} 項互動規範）：入門與品牌、視覺基礎、互動與動效、介面規範、無障礙/隱私與離線、架構與工程交付。`,
        ko: `Tone UI 디자인 시스템 (6개 그룹, ${topicCount}개 규격): 시작 및 브랜드, 비주얼 기반, 인터랙션 및 모션, 가이드라인, 포용성·프라이버시, 아키텍처 및 배포.`,
        fr: `Design system Tone UI en 6 groupes et ${topicCount} spécifications : marque, fondations, interaction, directives UI, inclusivité et confidentialité, architecture et livraison.`,
        de: `Tone UI Designsystem in 6 Gruppen und ${topicCount} Spezifikationen: Marke, Grundlagen, Interaktion & Motion, Richtlinien, Barrierefreiheit & Datenschutz, Architektur.`,
        es: `Sistema de diseño Tone UI en 6 grupos y ${topicCount} especificaciones: marca, fundamentos, interacción, directrices UI, inclusión y privacidad, arquitectura y entrega.`,
        pt: `Design system Tone UI em 6 grupos e ${topicCount} especificações: marca, fundamentos, interação, diretrizes UI, inclusão e privacidade, arquitetura e entrega.`,
        ar: `نظام تصميم Tone UI عبر 6 مجموعات و${topicCount} مواصفة: الهوية، الأسس البصرية، التفاعل والحركة، إرشادات الواجهة، الشمولية والخصوصية، والمعمارية والتسليم.`,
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
    if (comp && getCatalogKind(comp) === "component") {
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
    const aiSeo = buildAiPageSeo();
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

  if (normalizedSection === "/patterns") {
    const alt = buildLocalizedAlternates(origin, "/patterns", "patterns");
    return {
      status: 200,
      robots: alt.robotsFor(locale),
      locale,
      pageKind: "patterns-index",
      htmlLang,
      dir,
      ogLocale,
      title: pickSeoText(locale, PATTERNS_PAGE_SEO.title),
      description: pickSeoText(locale, PATTERNS_PAGE_SEO.description),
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
          name: pickSeoText(locale, BREADCRUMB_LABELS.patterns),
          url: `${origin}/${locale}/patterns`,
        },
      ],
    };
  }

  const patternDetailMatch = normalizedSection.match(/^\/patterns\/([a-z0-9-]+)$/i);
  if (patternDetailMatch) {
    const rawSlug = patternDetailMatch[1]!.toLowerCase();
    const pat = findComponentIndexEntry(rawSlug);
    if (pat && getCatalogKind(pat) === "pattern") {
      const alt = buildLocalizedAlternates(origin, `/patterns/${pat.slug}`, "patterns");
      const patSeo = buildPatternDetailSeo(pat);
      const patCrumbName =
        locale === "zh" && pat.nameZh !== pat.name ? `${pat.nameZh} (${pat.name})` : pat.name;
      return {
        status: 200,
        robots: alt.robotsFor(locale),
        locale,
        pageKind: "pattern-detail",
        htmlLang,
        dir,
        ogLocale,
        title: pickSeoText(locale, patSeo.title),
        description: pickSeoText(locale, patSeo.description),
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
            name: pickSeoText(locale, BREADCRUMB_LABELS.patterns),
            url: `${origin}/${locale}/patterns`,
          },
          { name: patCrumbName, url: `${origin}/${locale}/patterns/${pat.slug}` },
        ],
        componentMeta: {
          slug: pat.slug,
          name: pat.name,
          exportName: pat.exportName,
          registryItem: pat.registryItem,
          category: pat.category,
        },
      };
    }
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
        en: "Tone UI design system with OKLCH theming, solid-first surfaces, @tone-ui/sdk, @tone-ui/json-render, and iOS/Android/MiniProgram token bridges.",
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
      title: pickSeoText(locale, HOME_PAGE_SEO.title),
      description: pickSeoText(locale, HOME_PAGE_SEO.description),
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
    canonicalUrl: "",
    zhAlternateUrl: alt.zhAlternateUrl,
    enAlternateUrl: alt.enAlternateUrl,
    defaultAlternateUrl: alt.defaultAlternateUrl,
    alternates: [],
    ogImageUrl: defaultOgImageUrl,
    markdownAlternateUrl,
    breadcrumbs: [],
  };
}

export function buildWebSiteJsonLd(
  meta: PageMeta,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): string {
  if (meta.status === 404) {
    return "";
  }
  const isIndexable = meta.status === 200 && meta.robots === "index,follow";
  const orgId = `${origin}/#org`;
  const websiteId = `${origin}/#website`;
  const softwareId = `${origin}/#software`;
  const pageUrl = meta.canonicalUrl || `${origin}/`;
  const webpageId = `${pageUrl}#webpage`;

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: "Tone UI",
      url: `${origin}/`,
      logo: `${origin}/icon-512.png`,
      sameAs: [TONE_UI_GITHUB_REPO, "https://chendahuang.com"],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: "Tone UI",
      url: `${origin}/`,
      description: TONE_UI_ENTITY_DEFINITION_EN,
      publisher: { "@id": orgId },
      license: TONE_UI_MIT_LICENSE_URL,
    },
    {
      "@type": "WebPage",
      "@id": webpageId,
      url: pageUrl,
      name: meta.title,
      description: meta.description,
      inLanguage: meta.htmlLang,
      dateModified: SITE_META_DATE_MODIFIED,
      isPartOf: { "@id": websiteId },
    },
  ];

  if (isIndexable && meta.breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: meta.breadcrumbs.map((crumb, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  const emitSoftwareApp =
    isIndexable &&
    (meta.pageKind === "home" ||
      meta.pageKind === "ai" ||
      ((meta.pageKind === "component-detail" || meta.pageKind === "pattern-detail") &&
        Boolean(meta.componentMeta)));

  if (emitSoftwareApp) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": softwareId,
      name: "Tone UI",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web, iOS, Android, HarmonyOS, WeChat Mini Program",
      softwareVersion: TONE_UI_DISPLAY_VERSION,
      url: `${origin}/`,
      description: TONE_UI_ENTITY_DEFINITION_EN,
      author: { "@id": orgId },
      publisher: { "@id": orgId },
      license: TONE_UI_MIT_LICENSE_URL,
      codeRepository: TONE_UI_GITHUB_REPO,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    });
  }

  if (
    isIndexable &&
    (meta.pageKind === "component-detail" || meta.pageKind === "pattern-detail") &&
    meta.componentMeta
  ) {
    const comp = meta.componentMeta;
    graph.push({
      "@type": "SoftwareSourceCode",
      "@id": `${pageUrl}#source`,
      name: `Tone UI ${comp.name} (${comp.exportName})`,
      description: meta.description,
      url: pageUrl,
      inLanguage: meta.htmlLang,
      author: { "@id": orgId },
      isPartOf: { "@id": websiteId },
      programmingLanguage: ["TypeScript", "TSX", "CSS"],
      runtimePlatform: "React 19, @base-ui/react, Tailwind CSS v4",
      license: TONE_UI_MIT_LICENSE_URL,
      codeRepository: TONE_UI_GITHUB_REPO,
      targetProduct: { "@id": softwareId },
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
      "@id": `${pageUrl}#article`,
      headline: article.headline,
      description: meta.description,
      url: pageUrl,
      inLanguage: meta.htmlLang,
      dateModified: article.dateModified,
      author: { "@id": orgId },
      publisher: { "@id": orgId },
      mainEntityOfPage: { "@id": webpageId },
      isPartOf: { "@id": websiteId },
      about: article.about,
      license: TONE_UI_MIT_LICENSE_URL,
    });
  }

  if (isIndexable && (meta.pageKind === "home" || meta.pageKind === "ai")) {
    const faqs = getPageFaqEntries(meta.pageKind, meta.locale);
    graph.push({
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      inLanguage: meta.htmlLang,
      isPartOf: { "@id": webpageId },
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

  if (isIndexable && meta.pageKind === "ai") {
    const howTo = getAiHowToMeta(meta.locale, origin);
    graph.push({
      "@type": "HowTo",
      "@id": `${pageUrl}#howto`,
      name: howTo.name,
      description: howTo.description,
      inLanguage: meta.htmlLang,
      isPartOf: { "@id": webpageId },
      step: howTo.steps.map((step, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: step.name,
        text: step.text,
        ...(step.url ? { url: step.url } : {}),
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
  const motionRuleCount = TONE_MOTION_AUDIT_RULES_CATALOG.length;
  const lastRuleId = TONE_AUDIT_RULES_CATALOG[ruleCount - 1]?.id ?? "TONE-024";
  const lastMotionRuleNum = String(motionRuleCount).padStart(3, "0");
  return `# Tone UI

> ${TONE_UI_ENTITY_DEFINITION_EN} Brand House identifier: \`TN-BRAND-111\` (${TONE_UI_DISPLAY_VERSION}). Governed by **11 Design Principles** (7 P0 Supreme Axioms with Veto Power + 4 P1 Interaction & Inclusion Rules), canonical Apple G² continuous corners (\`superellipse(1.75)\` rects, \`--tone-radius-pill\` \`superellipse(1.06)\` capsules, \`round\` strictly for 1:1 circles), solid-first surfaces with opt-in \`.tone-glass-media\` over photos/maps/video, tactile spring micro-physics, OKLCH custom brand theming (\`@tonenote/core\`), \`@tone-ui/sdk\`, \`@tone-ui/json-render\`, and built-in CJK typography. Full-tier React 19 + Tailwind CSS v4 + \`@base-ui/react\` + \`motion/react\` (zero Radix UI, zero WebGL2), Core-tier Vue 3 (38 SFCs + \`@tone-ui/sdk\` Vue adapter), Core-tier Vanilla CSS/JS runtime, and Svelte 5 CSS & DOM Contract v1 blueprint.

## 4-Layer Progressive Disclosure (L0 → L3 · Start Here to Minimize Context Cost)
- **L0 Agent Entrypoint (<= 2 KB — Mandatory First Read)**: ${origin}/r/tone/start.md
- **L0 Machine-Readable Retrieval Routing Map (JSON · incl. \`planCommand\` & \`scaffoldCommand\`)**: ${origin}/r/tone/retrieval-map.json
- **L0 Compact Constitution & Redlines (<= 4 KB)**: ${origin}/r/tone/lite.md
- **L0 Slim Agent Skill Charter (<= 4 KB)**: ${origin}/packs/tone/SKILL.md
- **L1 11 Design Principles Charter & Rule Map (JSON)**: ${origin}/r/tone/principles.json
- **L1 Modular Semantic Token Slices (6 slices · 2.7–10 KB each, -94% to -98.5% vs 175 KB \`tokens.css\`)**: ${origin}/packs/tone/tokens/index.json (\`{colors,geometry,typography,elevation,glass,motion}.{css,json}\`)
- **L1 Modular Layered CSS Slices (10 slices · \`00-layers\` to \`07-a11y-print\`)**: ${origin}/packs/tone/styles/index.json
- **L1 Golden Page Recipes Index (8 archetypes incl. AI Chat & Pricing)**: ${origin}/r/tone/recipes/index.md · ${origin}/r/tone/recipes/ai-chat.md · ${origin}/r/tone/recipes/pricing.md
- **L1 Intent & Category Indexes**: ${origin}/r/tone/index/{intents,layout,forms,data,feedback,navigation,ai,blocks}.md
- **L1 Token & Rule Reference Cards**: ${origin}/r/tone/tokens/{core,typography,elevation,motion}.md · ${origin}/r/tone/rules/{color,typography,layout,copy,motion,a11y}.md
- **L1 Compact Component Slug Index (~25 KB)**: ${origin}/r/tone/slug-index.json
- **L1/L2 Task, Blind-Review & Multi-Agent Guides**: ${origin}/r/tone/guides/align.md · ${origin}/r/tone/guides/review-dispatch.md · ${origin}/r/tone/guides/critic.md · ${origin}/r/tone/guides/ux-walkthrough.md · ${origin}/r/tone/guides/multi-agent.md · ${origin}/r/tone/guides/workdir.md · ${origin}/r/tone/guides/genui.md
- **L2 Per-Component Compact API Card (<= 3.5 KB each)**: ${origin}/r/tone/api/<slug>.md
- **L2 Stack Guides (React / Vue / Svelte / HTML / Docs & Solid / Desktop / Native)**: ${origin}/r/tone/stacks/{react,vue,svelte,html,docs,desktop,native}.md
- **L2 Objective Comparisons (Design Systems & GenUI Protocols)**: ${origin}/en/comparisons · ${origin}/en/comparisons/genui · ${origin}/r/tone/comparisons.md · ${origin}/r/tone/comparisons-genui.md
- **L3 Compact Component & Architecture Directory**: ${origin}/r/tone/llms.txt

## Primary Static Endpoints & Registries
- **For AI & Copy-Paste / Multi-Agent Design Review**: ${origin}/en/ai · ${origin}/skill/review.md
- **Live-Sync Agent Skill Discovery**: ${origin}/.well-known/skills/index.json
- **Cross-Platform Global Skill & Offline CLI (\`tone.mjs plan\`, \`tone.mjs scaffold\`, \`tone.mjs tokens --slice\`, \`tone.mjs css --slice\`, \`tone.mjs audit --fix\`, \`tone.mjs handoff\`, Gate, Theme, Spring, CDP Verify/Compare)**: Copy prompts from ${origin}/en/ai (loads \`SKILL.md\` + \`start.md\` progressively), or install locally via \`curl -fsSL ${origin}/skill/install.sh | sh\`
- **Three-Layer Audit Catalog (Static \`TONE-001\`–\`${lastRuleId}\` + Visual \`TONE-VIS-*\` + Motion \`TONE-MOT-001\`–\`${lastMotionRuleNum}\`)**: ${origin}/r/tone/audit-rules.json
- **shadcn/ui v3 React Registry (Full Tier + Next.js Satori OG)**: ${origin}/r/tone/registry.json · ${origin}/r/tone/og-image.json
- **shadcn-vue Registry (Core Tier + SDK + GenUI + Takumi OG)**: ${origin}/r/tone-vue/registry.json · ${origin}/r/tone-vue/base.json · ${origin}/r/tone-vue/sdk.json · ${origin}/r/tone-vue/genui.json · ${origin}/r/tone-vue/og-image.json
- **Unified DOM Contracts v1 (Vanilla / Svelte / Multi-Framework)**: ${origin}/r/tone/contracts.json
- **Framework-Agnostic CSS & Browser Bundles (incl. Hypermedia autoInit)**: ${origin}/packs/tone/tone.css · ${origin}/packs/tone/tone.min.css · ${origin}/packs/tone/tone-vanilla.js · ${origin}/packs/tone/tone-inspector.js
- **Docs-Site Pure CSS Theme Bridges (VitePress / Starlight / Fumadocs)**: ${origin}/packs/tone/bridges/{vitepress,starlight,fumadocs}.css
- **Headless Runtime SDK (React / Vue / SolidJS / Vanilla · Zero-Build ESM & Registry)**: ${origin}/packs/tone/tone-sdk.js · ${origin}/r/tone/sdk.json
- **Constrained Generative UI (Modular Registries & Catalogs)**: ${origin}/r/tone/json-render.json · ${origin}/r/tone/json-render-core.json · ${origin}/r/tone/json-render-openui.json · ${origin}/r/tone/json-render-protocols.json · ${origin}/r/tone/json-render-channels.json · ${origin}/r/tone/json-render-devtools.json · ${origin}/r/tone/catalog.json · ${origin}/r/tone/a2ui-catalog.json · ${origin}/r/tone/openui-library.json
- **Static Preset Theme Overrides**: ${origin}/r/tone/theme.json · ${origin}/r/tone/themes/{obsidian,terracotta,cobalt,forest,indigo,crimson}.json
- **Static Curated Font Presets**: ${origin}/r/tone/fonts.json · ${origin}/r/tone/fonts-{misans,harmony,oppo,system}.json
- **Full AST Component Manifest (L3 Reference)**: ${origin}/r/tone/manifest.json
- **Indexed Design Bible (L3 Deep Reference · ~30 KB)**: ${origin}/packs/tone/DESIGN.md
- **Sharded Sitemap Index (< 4 KB · 10 Locale Shards + AI Docs Shard)**: ${origin}/sitemap.xml (\`/sitemaps/sitemap-{en,zh,ja,zh-tw,ko,fr,de,es,pt,ar,ai}.xml\`)
- **Atom Changelog Feed**: ${origin}/feed.xml
- **Native Token Bridges (6 Platforms)**:
  - SwiftUI (iOS 26): ${origin}/r/tone/native/ToneTokens.swift
  - Jetpack Compose (Android): ${origin}/r/tone/native/ToneTheme.kt
  - Flutter (Material 3 / Dart): ${origin}/r/tone/native/ToneTokens.dart
  - React Native / Expo (+ NativeWind): ${origin}/r/tone/native/ToneTokens.rn.ts
  - HarmonyOS ArkUI (ArkTS): ${origin}/r/tone/native/ToneTokens.ets
  - WeChat / UniApp / Taro (WXSS): ${origin}/r/tone/native/tone.wxss
- **Design System Specifications (${SYSTEM_TOPIC_SEO.length} Topics · 6 Groups)**: ${SYSTEM_TOPIC_SEO.map((t) => `[${t.enTitle}](${origin}/en/system/${t.slug})`).join(" · ")}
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

- L0 Agent Entrypoint (<= 2 KB): ${origin}/r/${slug}/start.md
- L0 Retrieval Routing Map (JSON): ${origin}/r/${slug}/retrieval-map.json
- L0 Compact Constitution (<= 4 KB): ${origin}/r/${slug}/lite.md
- L0 Entry Skill Charter (<= 4 KB): ${origin}/packs/${slug}/SKILL.md
- L1 11 Design Principles (JSON): ${origin}/r/${slug}/principles.json
- L1 Modular Token Slices (6 slices · 2.7–10 KB): ${origin}/packs/${slug}/tokens/index.json
- L1 Modular CSS Slices (10 slices): ${origin}/packs/${slug}/styles/index.json
- L1 Compact Slug Index (~25 KB): ${origin}/r/${slug}/slug-index.json
- L1 Golden Recipes (8 archetypes): ${origin}/r/${slug}/recipes/index.md | ${origin}/r/${slug}/recipes/ai-chat.md | ${origin}/r/${slug}/recipes/pricing.md
- L1 Multi-Agent & Blind-Review Guides: ${origin}/r/${slug}/guides/multi-agent.md | ${origin}/r/${slug}/guides/review-dispatch.md | ${origin}/r/${slug}/guides/critic.md
- L2 Compact Component API Card (<= 3.5 KB): ${origin}/r/${slug}/api/<slug>.md
- Manifest Metadata: ${origin}/packs/${slug}/pack.json
- L3 Indexed Design Bible (~30 KB): ${origin}/packs/${slug}/DESIGN.md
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

> ${TONE_UI_ENTITY_DEFINITION_EN} Brand House identifier: \`TN-BRAND-111\` (${TONE_UI_DISPLAY_VERSION}). Governed by **11 Design Principles** (7 P0 Supreme Axioms + 4 P1 Interaction & Inclusion Rules), Pure Architectural Neutral 90/9/1 surfaces, canonical Apple G² continuous corners (\`superellipse(1.75)\` / \`superellipse(1.06)\` / \`round\`), solid-first surfaces with opt-in \`.tone-glass-media\`, tactile spring physics, OKLCH custom brand theming (\`@tonenote/core\`), \`@tone-ui/sdk\`, \`@tone-ui/json-render\`, and built-in CJK typography.
> Start Here (L0 <= 2 KB): ${origin}/r/tone/start.md · Routing Map: ${origin}/r/tone/retrieval-map.json · Sharded Sitemap: ${origin}/sitemap.xml · Atom Feed: ${origin}/feed.xml
> Compact Index: ${origin}/llms.txt · Tone Component Directory: ${origin}/r/tone/llms.txt
> Offline Skill CLI (\`tone.mjs plan\`, \`tone.mjs scaffold\`, \`tone.mjs tokens --slice\`, \`tone.mjs css --slice\`, \`tone.mjs audit --fix\`, \`tone.mjs handoff\`, Three-Layer Audit: Static \`TONE-001\`–\`${lastRuleId}\` + Visual + Motion + Align + Theme + Verify + Offline L0/L1 Fallback): ${origin}/.well-known/skills/tone-ui/scripts/tone.mjs

## 11 Design Principles & Non-Negotiable Architecture Redlines
- **P0 Supreme Axioms (7 Rules · Veto Power)**: \`P0-01\` Occam's Razor · \`P0-02\` Separation of Concerns · \`P0-03\` Essential First, Advanced on Demand · \`P0-04\` Space Over Chrome & Honest Surfaces · \`P0-05\` Single Focus & 90/9/1 · \`P0-06\` Intuition First · \`P0-07\` Recognition Over Recall & Clear Copy.
- **P1 Interaction & Inclusion Rules (4 Rules)**: \`P1-08\` Keyboard & Mental Models (\`⌘K\`/\`Esc\`/\`Delete\`≠\`Remove\`) · \`P1-09\` Honest Motion & Tabular Rhythm (\`<=250ms\`, \`tabular-nums\`) · \`P1-10\` Reversible Recovery (no native \`alert\`/\`confirm\`, Undo) · \`P1-11\` Accessible & Global by Default (WCAG AA, \`.tone-focus\`, \`>=44px\` touch targets, CJK IME \`isComposing\` guards, RTL logical properties). Full machine-readable catalog: ${origin}/r/tone/principles.json.
1. **90/9/1 Architectural Neutral Color Discipline**: Consume semantic \`--tone-*\` tokens only (zero hardcoded hex/rgb, zero gray/slate/zinc utility classes). Light base \`#ffffff\` (subtle \`#fafafa\`), dark obsidian \`#0a0a0b\`, pure ink primary CTA (\`--tone-primary\`), curated OKLCH accent strictly <= 1% of viewport.
2. **Polarity Discipline**: Pair inverting \`--tone-primary\` with \`--tone-ink-on-primary\` / \`--tone-bevel-primary\`; pair non-inverting colored surfaces (\`--tone-accent*\`, \`--tone-danger*\`, \`--tone-success*\`, \`--tone-warning*\`, \`--tone-info*\`, \`--tone-ai*\`) exclusively with \`--tone-ink-on-accent\` / \`--tone-bevel-solid\`.
3. **Canonical Apple G² Continuous Corners & Solid-First Surfaces with Media-Only Glass**: Apply \`superellipse(1.75)\` (\`--tone-radius-sm|md|lg|xl|concentric\`) on rects/cards/buttons/inputs, \`superellipse(1.06)\` (\`--tone-radius-pill\`) on horizontal capsules/pills/badges/tabs (never \`rounded-full\` on non-circles), and \`round\` (\`rounded-full\`) strictly on 1:1 circles. Keep bars, popovers, dialogs, menus, switchers, cards, sidebars, forms, and tables crisp opaque neutral; reserve translucent \`.tone-glass-media\` strictly for small controls over photography, maps, or video with automatic solid fallback.
4. **Zero Radix UI, Zero \`transition-all\`, Zero Hand-Coded Micro-Controls**: React primitives build exclusively on \`@base-ui/react\` + \`motion/react\` + \`lucide-react\` (1.5px stroke). Animate transform/opacity/color explicitly within <= 250ms and honor \`prefers-reduced-motion: reduce\`.
5. **No Font Hotlinking & Calm Visual Rhythm**: Install self-hosted fonts via \`/r/tone/fonts*.json\` (never hotlink \`${origin}/fonts/*\`). Enforce \`font-variant-numeric: tabular-nums\`, avoid stacked eyebrow/badge/subcopy clutter, and never place decorative status dots next to text.

## 4-Layer Progressive Retrieval (L0 → L3)
| Layer | Endpoint | Budget / Typical Size | Purpose |
| --- | --- | --- | --- |
| L0 | \`${origin}/r/tone/start.md\` | <= 2 KB | Mandatory first read: 11 principles, task triage, CLI & routing pointers |
| L0 | \`${origin}/r/tone/retrieval-map.json\` | ~25 KB | Machine-readable L0–L3 index & hard byte budgets for automated agents |
| L0 | \`${origin}/r/tone/lite.md\` | <= 4 KB | Compact design constitution, token cheat sheet, G² & polarity rules |
| L1 | \`${origin}/r/tone/principles.json\` | ~21 KB | Bidirectional Design Principles <-> automated audit rules catalog |
| L1 | \`${origin}/packs/tone/tokens/index.json\` | 2.7–10 KB / slice | 6 modular semantic token slices (\`colors\`, \`geometry\`, \`typography\`, \`elevation\`, \`glass\`, \`motion\` in \`.css\` & \`.json\`) |
| L1 | \`${origin}/packs/tone/styles/index.json\` | 10 slices | Modular layered CSS slices (\`00-layers\` through \`07-a11y-print\`) for targeted \`tone.mjs css --slice\` reads |
| L1 | \`${origin}/r/tone/recipes/index.md\` | ~2 KB | 8 golden page recipes (\`settings\`, \`dashboard\`, \`list-detail\`, \`auth\`, \`modal-form\`, \`landing\`, \`ai-chat\`, \`pricing\`) |
| L1 | \`${origin}/r/tone/index/<cat>.md\` | <= 4 KB | Intent & category component routers (\`intents\`, \`layout\`, \`forms\`, \`data\`, \`feedback\`, \`navigation\`, \`ai\`, \`blocks\`) |
| L1 | \`${origin}/r/tone/tokens/<group>.md\` & \`rules/<group>.md\` | <= 3.5 KB | Scoped token (\`core\`, \`typography\`, \`elevation\`, \`motion\`) & rule cards (\`color\`, \`typography\`, \`layout\`, \`copy\`, \`motion\`, \`a11y\`) |
| L1 | \`${origin}/r/tone/slug-index.json\` | ~25 KB | Lightweight component slug, export, and import-path directory |
| L1/L2 | \`${origin}/r/tone/guides/<guide>.md\` | <= 3.5 KB | Execution guides for \`align\`, \`review-dispatch\`, \`critic\`, \`ux-walkthrough\`, \`multi-agent\` (\`tone.mjs handoff\`), \`workdir\`, and \`genui\` |
| L2 | \`${origin}/r/tone/api/<slug>.md\` | <= 3.5 KB | Self-contained Props table, canonical import path, minimal JSX, guardrails |
| L2 | \`${origin}/r/tone/stacks/<stack>.md\` | <= 3.5 KB | Stack recipes for \`react\`, \`vue\`, \`svelte\`, \`html\`, \`docs\`, \`desktop\`, and \`native\` |
| L2 | \`${origin}/r/tone/comparisons.md\` | ~18 KB | Objective React 19 design system comparison (${origin}/en/comparisons: Tone UI vs. Base UI, Radix UI, shadcn/ui, Oil UI, Impeccable) |
| L2 | \`${origin}/r/tone/comparisons-genui.md\` | ~22 KB | Objective 5-way Generative UI protocol comparison (${origin}/en/comparisons/genui: Tone UI vs. OpenUI, Vercel json-render, Google A2UI, AG-UI) |
| L3 | \`${origin}/packs/tone/DESIGN.md\` | ~30 KB | Indexed complete reference bible (load only when deep specification details are needed) |
| SEO | \`${origin}/sitemap.xml\` | < 4 KB index | Sharded sitemap index pointing to 10 locale shards (\`/sitemaps/sitemap-{locale}.xml\`) + AI docs shard (\`/sitemaps/sitemap-ai.xml\`) |

## Multi-Framework Delivery Tiers
- **React 19 (Full Tier)**: Atomic L1 UI primitives + L2/L3/L4 modules, Next.js \`next/og\` Satori OG card (\`${origin}/r/tone/og-image.json\`), \`@tone-ui/sdk\` React adapter, \`@tone-ui/json-render\` generative UI engine with WebMCP, offline DevTools, A2UI/AG-UI/OpenUI adapters & IM/Email channel compilers (\`${origin}/r/tone/registry.json\`).
- **Vue 3 / Nuxt (Core Tier)**: Vue UI SFC adapters implementing Tone DOM Contract v1 + reactive composables with OKLCH \`applyTheme\` + \`@tone-ui/sdk\` Vue adapter + Vue GenUI + Nuxt Takumi OG card (\`${origin}/r/tone-vue/registry.json\`, \`${origin}/r/tone-vue/sdk.json\`, \`${origin}/r/tone-vue/og-image.json\`).
- **Vanilla HTML / HTMX / Turbo / Astro / SolidJS (Core Runtime)**: Layered \`tone.css\` / \`tone.min.css\`, \`tone-vanilla.js\` with hypermedia \`autoInit()\`, \`tone-sdk.js\` (incl. zero-dep SolidJS adapter), docs-site pure CSS bridges (\`${origin}/packs/tone/bridges/{vitepress,starlight,fumadocs}.css\`), and \`tone-inspector.js\` (\`${origin}/r/tone/contracts.json\`).
- **Svelte 5 (CSS & Contract Blueprint)**: Consumes \`tone.css\` + \`tone-sdk.js\` + Tone DOM Contract v1 (\`${origin}/r/tone/stacks/svelte.md\`; no official \`.svelte\` component package yet).
- **Desktop & Browser Extensions**: Offline strict-CSP guide for Electron, Tauri, and Chrome MV3 Extensions (\`${origin}/r/tone/stacks/desktop.md\`).
- **Native Bridges (6 Platforms)**: SwiftUI (\`${origin}/r/tone/native/ToneTokens.swift\`), Jetpack Compose (\`${origin}/r/tone/native/ToneTheme.kt\`), Flutter (\`${origin}/r/tone/native/ToneTokens.dart\`), React Native / Expo (\`${origin}/r/tone/native/ToneTokens.rn.ts\`), HarmonyOS ArkUI (\`${origin}/r/tone/native/ToneTokens.ets\`), WeChat WXSS (\`${origin}/r/tone/native/tone.wxss\`).

${systemSections}
`;
}

const AI_CRAWLER_USER_AGENTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "DeepSeekBot",
  "Bytespider",
  "Amazonbot",
  "Meta-ExternalAgent",
  "CCBot",
] as const;

export function renderRobotsTxt(origin: string = CANONICAL_PRODUCTION_ORIGIN): string {
  const aiStanzas = AI_CRAWLER_USER_AGENTS.map((ua) => `User-agent: ${ua}\nAllow: /`);
  return [...aiStanzas, "User-agent: *\nAllow: /", "", `Sitemap: ${origin}/sitemap.xml`, ""].join(
    "\n\n"
  );
}

export interface SitemapShard {
  readonly id: string;
  readonly relPath: string;
  readonly urlPath: string;
  readonly xml: string;
}

export interface SitemapBundle {
  readonly indexXml: string;
  readonly shards: readonly SitemapShard[];
}

export function listSitemapShardRelPaths(): readonly string[] {
  return [
    ...ACTIVE_SITE_LOCALES.map((locale) => `sitemaps/sitemap-${locale}.xml`),
    "sitemaps/sitemap-ai.xml",
  ];
}

export function renderSitemapBundle(
  generatedAt: string,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): SitemapBundle {
  const lastmod = generatedAt.slice(0, 10);
  const localizedPages: Array<{
    path: string;
    bucket: StaticSeoRouteBucket;
  }> = [
    { path: "", bucket: "home" },
    { path: "/system", bucket: "system" },
    ...SYSTEM_TOPIC_SEO.map((topic) => ({
      path: `/system/${topic.slug}`,
      bucket: "system" as const,
    })),
    { path: "/components", bucket: "components" },
    { path: "/patterns", bucket: "patterns" },
    ...COMPONENT_ONLY_INDEX.map((item) => ({
      path: `/components/${item.slug}`,
      bucket: "components" as const,
    })),
    ...PATTERN_CATALOG_INDEX.map((item) => ({
      path: `/patterns/${item.slug}`,
      bucket: "patterns" as const,
    })),
    { path: "/ai", bucket: "ai" },
    { path: "/showcase", bucket: "showcase" },
    { path: "/comparisons", bucket: "comparisons" },
    { path: "/comparisons/genui", bucket: "comparisons" },
    { path: "/about", bucket: "about" },
  ];

  // Bucket compact single-line <url> records by locale so every shard stays < 350 KB
  // while preserving 100% valid XML and complete bidirectional xhtml:link hreflang alternates.
  const entriesByLocale = new Map<Locale, string[]>(ACTIVE_SITE_LOCALES.map((loc) => [loc, []]));
  for (const { path, bucket } of localizedPages) {
    const alt = buildLocalizedAlternates(origin, path, bucket);
    const alternates =
      alt.alternates
        .map(
          (item) => `<xhtml:link rel="alternate" hreflang="${item.hreflang}" href="${item.href}"/>`
        )
        .join("") +
      `<xhtml:link rel="alternate" hreflang="x-default" href="${alt.defaultAlternateUrl}"/>`;
    for (const item of alt.alternates) {
      entriesByLocale
        .get(item.locale)
        ?.push(`<url><loc>${item.href}</loc><lastmod>${lastmod}</lastmod>${alternates}</url>`);
    }
  }

  const shards: SitemapShard[] = [];
  for (const locale of ACTIVE_SITE_LOCALES) {
    const urls = entriesByLocale.get(locale) ?? [];
    const relPath = `sitemaps/sitemap-${locale}.xml`;
    shards.push({
      id: locale,
      relPath,
      urlPath: `/${relPath}`,
      xml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    });
  }

  const staticPaths = [
    "/llms.txt",
    "/llms-full.txt",
    "/packs/tone/SKILL.md",
    "/packs/tone/DESIGN.md",
    "/r/tone/start.md",
    "/r/tone/lite.md",
    "/r/tone/llms.txt",
    "/r/tone/comparisons.md",
    "/r/tone/comparisons-genui.md",
    "/skill/review.md",
    "/r/tone/guides/align.md",
    "/r/tone/guides/review-dispatch.md",
    "/r/tone/guides/critic.md",
    "/r/tone/guides/ux-walkthrough.md",
    "/r/tone/guides/multi-agent.md",
    "/r/tone/guides/workdir.md",
    "/r/tone/guides/genui.md",
    "/r/tone/stacks/react.md",
    "/r/tone/stacks/vue.md",
    "/r/tone/stacks/svelte.md",
    "/r/tone/stacks/html.md",
    "/r/tone/stacks/docs.md",
    "/r/tone/stacks/desktop.md",
    "/r/tone/stacks/native.md",
    "/feed.xml",
  ];
  const staticEntries = staticPaths.map(
    (rel) => `<url><loc>${origin}${rel}</loc><lastmod>${lastmod}</lastmod></url>`
  );
  shards.push({
    id: "ai",
    relPath: "sitemaps/sitemap-ai.xml",
    urlPath: "/sitemaps/sitemap-ai.xml",
    xml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${staticEntries.join("\n")}\n</urlset>\n`,
  });

  const indexEntries = shards.map(
    (shard) =>
      `<sitemap><loc>${origin}${shard.urlPath}</loc><lastmod>${lastmod}</lastmod></sitemap>`
  );
  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexEntries.join("\n")}\n</sitemapindex>\n`;

  return { indexXml, shards };
}

export function renderSitemapXml(
  generatedAt: string,
  origin: string = CANONICAL_PRODUCTION_ORIGIN
): string {
  return renderSitemapBundle(generatedAt, origin).indexXml;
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
  const rules = [
    "/install.sh /skill/install.sh 301",
    "/packs/tone/native/ToneTokens.swift /r/tone/native/ToneTokens.swift 301",
    "/packs/tone/native/ToneTheme.kt /r/tone/native/ToneTheme.kt 301",
    "/packs/tone/native/tone.wxss /r/tone/native/tone.wxss 301",
    "/packs/tone/native/ToneTokens.dart /r/tone/native/ToneTokens.dart 301",
    "/packs/tone/native/ToneTokens.rn.ts /r/tone/native/ToneTokens.rn.ts 301",
    "/packs/tone/native/ToneTokens.ets /r/tone/native/ToneTokens.ets 301",
    "/system /en/system 301",
    "/system/ /en/system 301",
    "/components /en/components 301",
    "/components/ /en/components 301",
    "/patterns /en/patterns 301",
    "/patterns/ /en/patterns 301",
    "/ai /en/ai 301",
    "/ai/ /en/ai 301",
    "/showcase /en/showcase 301",
    "/showcase/ /en/showcase 301",
    "/comparisons /en/comparisons 301",
    "/comparisons/ /en/comparisons 301",
    "/comparisons/genui /en/comparisons/genui 301",
    "/comparisons/genui/ /en/comparisons/genui 301",
    "/about /en/about 301",
    "/about/ /en/about 301",
    "/api/systems /api/systems.json 200",
  ];
  return ["# Tone UI Pure-Static Redirects", ...rules, ""].join("\n");
}
