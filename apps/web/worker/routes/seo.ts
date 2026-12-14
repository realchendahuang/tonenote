import {
  blendHexColors,
  computeWcagContrast,
  normalizeHexOrNull,
  pickReadableForeground,
  renderDesignMd,
  renderSkillMd,
  type SystemManifestIndexEntry,
} from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono } from "hono";
import {
  COMPONENT_CATALOG_INDEX,
  findComponentIndexEntry,
} from "../../src/components/docs/catalog-index.ts";
import {
  baseHeaders,
  buildEtag,
  checkNotModified,
  findSystem,
  getSystemCluster,
  META_CACHE_CONTROL,
  OG_CACHE_CONTROL,
  readPackAssetText,
  readRegistryAssetText,
  resolveAllowedOrigin,
  securityHeaders,
  type AppContext,
  type Bindings,
} from "../lib/shared.ts";

interface SystemTopicSeoEntry {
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
    zhDescription: "Tone UI 的克制思路、90/9/1 色彩分配，以及品牌展示页与产品工作台之间的边界。",
    enDescription:
      "Tone UI architectural restraint philosophy, 90/9/1 color discipline, and the boundary between brand showcase and product workspace surfaces.",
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
      "90% Radix Sand 14 档暖中性灰、9% 四级文字深浅、1% Flexoki 品牌强调色与 5 组 WCAG 2.1 AA 状态色。",
    enDescription:
      "90% Radix Sand 14-step warm neutrals, 9% monochrome ink hierarchy, 1% Flexoki brand accent, and 5 WCAG 2.1 AA semantic status palettes.",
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
      "常规布局保持实色中性面板，浮层使用 4 档纯 CSS 磨砂玻璃，并在低透明或高对比环境下自动退回实色。",
    enDescription:
      "Opaque neutral layout panels paired with 4 pure-CSS refined overlay glass tiers (Substrate, Vessel, Lens, Floating) and automatic solid fallback.",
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
      "7 档动效时长（常规 ≤250ms、退场快于进场）、4 组阻尼弹簧参数，以及高频列表操作不做多余动画。",
    enDescription:
      "Speed-first 7-step duration scale (<=250ms, faster exits than enters), 4 damped springs, and explicit zero-transition rules for high-frequency navigation.",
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
      "独立 --tone-ai 紫色标识、流式输出不抢用户滚动、可折叠思考过程、工具调用卡片与高风险改动人工确认。",
    enDescription:
      "Dedicated --tone-ai semantic palette, non-hijacking streaming output, collapsible reasoning, inspectable tool calls, and human-in-the-loop Diff approval.",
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
      "一份源配置同步输出 Web Tailwind/shadcn、iOS 26 SwiftUI、Android Compose、微信小程序 WXSS、W3C DTCG、Figma Variables 与 Remote MCP。",
    enDescription:
      "Single-source delivery across Web Tailwind/shadcn, iOS 26 SwiftUI, Android Jetpack Compose, WeChat Mini Program WXSS, W3C DTCG, Figma Variables, and Remote MCP.",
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

const SYSTEM_TOPIC_SEO_MAP = new Map<string, SystemTopicSeoEntry>(
  SYSTEM_TOPIC_SEO.map((entry) => [entry.slug, entry])
);

export interface PageMeta {
  status: 200 | 404;
  robots: string;
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  canonicalUrl: string;
  zhAlternateUrl: string;
  enAlternateUrl: string;
  ogImageUrl: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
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
  if (lines.length < maxLines && current) {
    lines.push(current);
  }
  if (lines.length === maxLines) {
    const joined = lines.join(" ");
    if (joined.length < text.trim().length) {
      lines[maxLines - 1] = truncateText(lines[maxLines - 1], maxLineChars);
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

function renderSystemOgSvg(system: SystemManifestIndexEntry): string {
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

  const routeSegment = system.kind === "theme" ? "themes" : "brands";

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

  <!-- Top Brand & Metadata Bar -->
  <g transform="translate(64, 58)">
    <rect width="140" height="36" rx="18" fill="${escapeXml(badgeBg)}" stroke="${escapeXml(borderColor)}" stroke-width="1" />
    <circle cx="20" cy="18" r="5" fill="${escapeXml(accentHex)}" />
    <text x="35" y="23" font-family="'Instrument Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif" font-size="14" font-weight="600" fill="${escapeXml(inkHex)}">Tone UI</text>
  </g>

  <g transform="translate(620, 58)" text-anchor="end">
    <text x="516" y="23" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" font-weight="600" fill="${escapeXml(mutedInkHex)}">${escapeXml(system.id)}  ·  ${escapeXml(kindLabel)}  ·  ${escapeXml(taxonomyLabel)}  ·  ${escapeXml(polarityLabel)}</text>
  </g>

  <!-- Hero Title & Tagline -->
  <text x="64" y="226" font-family="'Instrument Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${titleFontSize}" font-weight="600" letter-spacing="-0.024em" fill="${escapeXml(inkHex)}">${escapeXml(enName)}</text>
${zhSvg}
${taglineSvg}

  <!-- Palette Swatch Strip -->
${swatchCards}

  <!-- Footer -->
  <line x1="64" y1="564" x2="1136" y2="564" stroke="${escapeXml(borderColor)}" stroke-width="1" />
  <text x="64" y="592" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" fill="${escapeXml(mutedInkHex)}">tonenote.chendahuang.com/${escapeXml(routeSegment)}/${escapeXml(system.slug)}</text>
  <text x="1136" y="592" text-anchor="end" font-family="'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" fill="${escapeXml(mutedInkHex)}">SKILL.md · DESIGN.md · tokens.css · shadcn v3 · SwiftUI / Compose / WXSS</text>
</svg>
`;
}

export function resolvePageMeta(url: URL): PageMeta {
  const seoOrigin = resolveAllowedOrigin(url);
  const defaultOgImageUrl = `${seoOrigin}/og-image.png`;
  const queryLang = url.searchParams.get("lang");
  const prefixMatch = url.pathname.match(/^\/(zh|en)(?=\/|$)/);
  const locale: "zh" | "en" =
    queryLang === "en" || queryLang === "zh" ? queryLang : prefixMatch?.[1] === "zh" ? "zh" : "en";
  const htmlLang = locale === "en" ? "en" : "zh-CN";
  const ogLocale = locale === "en" ? "en_US" : "zh_CN";
  const strippedRaw = url.pathname.replace(/^\/(zh|en)(?=\/|$)/, "") || "/";
  const normalizedSection = strippedRaw.replace(/\/+$/, "") || "/";

  const detailMatch = normalizedSection.match(
    /^\/(brands|themes)\/([^/]+)(?:\/preview\/([^/]+))?$/
  );
  if (detailMatch) {
    const routeSegment = detailMatch[1] as "brands" | "themes";
    const expectedKind = routeSegment === "themes" ? "theme" : "brand";
    const slug = detailMatch[2];
    const previewScene = detailMatch[3];
    const system = findSystem(slug);
    const validPreviewScene =
      !previewScene || Boolean(system?.scenes.some((scene) => scene.id === previewScene));
    if (system && system.kind === expectedKind && validPreviewScene) {
      const zhAlternateUrl = `${seoOrigin}/zh/${routeSegment}/${system.slug}`;
      const enAlternateUrl = `${seoOrigin}/en/${routeSegment}/${system.slug}`;
      return {
        status: 200,
        robots: "index,follow",
        htmlLang,
        ogLocale,
        title: locale === "en" ? `${system.name.en} — Tone UI` : `${system.name.zh} ｜ Tone UI`,
        description:
          locale === "en" ? system.tagline.en : `${system.tagline.zh} — ${system.tagline.en}`,
        canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
        zhAlternateUrl,
        enAlternateUrl,
        ogImageUrl: `${seoOrigin}/og/${system.slug}.svg`,
      };
    }

    const zhAlternateUrl = `${seoOrigin}/zh`;
    const enAlternateUrl = `${seoOrigin}/en`;
    return {
      status: 404,
      robots: "noindex,nofollow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "404 — Tone UI" : "404 ｜ Tone UI",
      description: locale === "en" ? "The requested page could not be found." : "页面不存在。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/system") {
    const zhAlternateUrl = `${seoOrigin}/zh/system`;
    const enAlternateUrl = `${seoOrigin}/en/system`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "System — Tone UI" : "系统 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI complete design system across 5 groups and 40 interactive specifications: Brand, Visual Foundations, Inputs, Experience Patterns, Accessibility & Cross-Platform Delivery."
          : "Tone UI 设计系统（5 大分组、40 项交互规范）：入门与品牌、视觉基础、输入与交互、体验模式、无障碍隐私与多端。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  const systemTopicMatch = normalizedSection.match(/^\/system\/([a-z0-9-]+)$/i);
  if (systemTopicMatch) {
    const topicSlug = systemTopicMatch[1].toLowerCase();
    const topic = SYSTEM_TOPIC_SEO_MAP.get(topicSlug);
    if (topic) {
      const zhAlternateUrl = `${seoOrigin}/zh/system/${topic.slug}`;
      const enAlternateUrl = `${seoOrigin}/en/system/${topic.slug}`;
      return {
        status: 200,
        robots: "index,follow",
        htmlLang,
        ogLocale,
        title:
          locale === "en"
            ? `${topic.enTitle} — System | Tone UI`
            : `${topic.zhTitle} — 系统 ｜ Tone UI`,
        description: locale === "en" ? topic.enDescription : topic.zhDescription,
        canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
        zhAlternateUrl,
        enAlternateUrl,
        ogImageUrl: defaultOgImageUrl,
      };
    }
  }

  if (normalizedSection === "/components") {
    const zhAlternateUrl = `${seoOrigin}/zh/components`;
    const enAlternateUrl = `${seoOrigin}/en/components`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Components — Tone UI" : "组件 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI L1–L4 React component system built on @base-ui/react & Tailwind CSS v4 with tactile springs, pure CSS refined glass, and shadcn CLI install."
          : "Tone UI React 组件库：基于 @base-ui/react 与 Tailwind CSS v4，支持用 shadcn CLI 按需安装。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  const componentDetailMatch = normalizedSection.match(/^\/components\/([a-z0-9-]+)$/i);
  if (componentDetailMatch) {
    const rawSlug = componentDetailMatch[1].toLowerCase();
    const comp = findComponentIndexEntry(rawSlug);
    if (comp) {
      const zhAlternateUrl = `${seoOrigin}/zh/components/${comp.slug}`;
      const enAlternateUrl = `${seoOrigin}/en/components/${comp.slug}`;
      const zhDisplay = comp.nameZh === comp.name ? comp.name : `${comp.nameZh} (${comp.name})`;
      return {
        status: 200,
        robots: "index,follow",
        htmlLang,
        ogLocale,
        title:
          locale === "en"
            ? `${comp.name} — Components | Tone UI`
            : `${zhDisplay} — 组件 ｜ Tone UI`,
        description:
          locale === "en"
            ? `Live preview, installation command, and Props API for Tone UI ${comp.name} (${comp.exportName}).`
            : `Tone UI ${comp.nameZh}（${comp.name} / ${comp.exportName}）实时预览、安装命令与 Props API。`,
        canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
        zhAlternateUrl,
        enAlternateUrl,
        ogImageUrl: defaultOgImageUrl,
      };
    }
  }

  if (normalizedSection === "/brands") {
    const zhAlternateUrl = `${seoOrigin}/zh/brands`;
    const enAlternateUrl = `${seoOrigin}/en/brands`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Brand References — Tone UI" : "品牌参考 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI component library and design system references."
          : "Tone UI 组件库与设计系统参考。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/themes") {
    const zhAlternateUrl = `${seoOrigin}/zh/themes`;
    const enAlternateUrl = `${seoOrigin}/en/themes`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Style Themes — Tone UI" : "风格主题 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI style themes and design token packs."
          : "Tone UI 风格主题与设计 Token 包。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/ai") {
    const zhAlternateUrl = `${seoOrigin}/zh/ai`;
    const enAlternateUrl = `${seoOrigin}/en/ai`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "For AI — Tone UI" : "给 AI 用 ｜ Tone UI",
      description:
        locale === "en"
          ? "Install the Tone UI Agent Skill, configure Remote MCP, or copy a prompt so your AI writes interfaces directly with Tone UI."
          : "安装 Tone UI Agent Skill、配置 Remote MCP 或复制提示词，让 AI 直接按规范写界面。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/about") {
    const zhAlternateUrl = `${seoOrigin}/zh/about`;
    const enAlternateUrl = `${seoOrigin}/en/about`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "About — Tone UI" : "关于 ｜ Tone UI",
      description:
        locale === "en"
          ? "Tone UI architectural house design system with OKLCH custom theming, pure CSS refined glass, native iOS/Android/MiniProgram token bridges & Remote MCP."
          : "Tone UI 开源设计系统：OKLCH 自定义主题色、纯 CSS 浮层玻璃、多端原生变量导出与 Remote MCP。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  if (normalizedSection === "/") {
    const zhAlternateUrl = `${seoOrigin}/zh`;
    const enAlternateUrl = `${seoOrigin}/en`;
    return {
      status: 200,
      robots: "index,follow",
      htmlLang,
      ogLocale,
      title: locale === "en" ? "Tone UI — Simple, Not Simplistic" : "Tone UI — 简约不简单",
      description:
        locale === "en"
          ? "Reusable React design system built on Base UI & Tailwind v4: neutral canvas, pure CSS overlay glass, tactile springs, OKLCH theming & CJK typography."
          : "Tone UI 开源设计系统：暖中性画布、纯 CSS 浮层玻璃、自然弹簧动效与 OKLCH 自定义主题色。",
      canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
      zhAlternateUrl,
      enAlternateUrl,
      ogImageUrl: defaultOgImageUrl,
    };
  }

  // Any other unmatched path (e.g. /foobar, /zh/unknown) is a true HTTP 404 (no Soft 404)
  const zhAlternateUrl = `${seoOrigin}/zh`;
  const enAlternateUrl = `${seoOrigin}/en`;
  return {
    status: 404,
    robots: "noindex,nofollow",
    htmlLang,
    ogLocale,
    title: locale === "en" ? "404 — Tone UI" : "404 ｜ Tone UI",
    description:
      locale === "en" ? "The requested page could not be found." : "您访问的页面不存在。",
    canonicalUrl: locale === "en" ? enAlternateUrl : zhAlternateUrl,
    zhAlternateUrl,
    enAlternateUrl,
    ogImageUrl: defaultOgImageUrl,
  };
}

function resolveLegacyRedirect(url: URL): string | null {
  const queryLang = url.searchParams.get("lang");
  const prefixMatch = url.pathname.match(/^\/(zh|en)(?=\/|$)/);
  const locale: "zh" | "en" =
    queryLang === "en" || queryLang === "zh" ? queryLang : prefixMatch?.[1] === "zh" ? "zh" : "en";
  const strippedRaw = url.pathname.replace(/^\/(zh|en)(?=\/|$)/, "") || "/";
  const normalized = strippedRaw.replace(/\/+$/, "") || "/";
  if (
    normalized === "/brands" ||
    normalized.startsWith("/brands/") ||
    normalized === "/themes" ||
    normalized.startsWith("/themes/")
  ) {
    return `/${locale}/system`;
  }
  return null;
}

function buildWebSiteJsonLd(meta: PageMeta, origin: string): string {
  const payload = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Tone UI",
    url: meta.canonicalUrl || `${origin}/`,
    inLanguage: meta.htmlLang,
    description: meta.description,
    license: "https://opensource.org/licenses/MIT",
  };
  return JSON.stringify(payload).replace(/</g, "\\u003c");
}

const SEARCH_OR_SOCIAL_BOT_UA_RE =
  /\b(?:Googlebot|Bingbot|Baiduspider|YandexBot|DuckDuckBot|Slurp|Applebot|Twitterbot|facebookexternalhit|Slackbot|Discordbot|LinkedInBot|MicroMessenger|WhatsApp)\b/i;

const AI_OR_CLI_FETCHER_UA_RE =
  /\b(?:Claude-User|ClaudeBot|ChatGPT-User|GPTBot|OAI-SearchBot|PerplexityBot|Perplexity-User|Anthropic-AI|OpenAI|Cursor|Codex|Antigravity|Windsurf|Cline|Aider|curl|Wget|HTTPie)\b/i;

function parseRouteContext(url: URL): {
  locale: "zh" | "en";
  normalizedSection: string;
} {
  const queryLang = url.searchParams.get("lang");
  const prefixMatch = url.pathname.match(/^\/(zh|en)(?=\/|$)/);
  const locale: "zh" | "en" =
    queryLang === "en" || queryLang === "zh" ? queryLang : prefixMatch?.[1] === "zh" ? "zh" : "en";
  const strippedRaw = url.pathname.replace(/^\/(zh|en)(?=\/|$)/, "") || "/";
  const normalizedSection = strippedRaw.replace(/\/+$/, "") || "/";
  return { locale, normalizedSection };
}

export function shouldServeMarkdownForRequest(req: Request, url: URL): boolean {
  const formatParam = (url.searchParams.get("format") ?? "").trim().toLowerCase();
  if (formatParam === "html") return false;
  if (formatParam === "md" || formatParam === "markdown") return true;

  const accept = (req.headers.get("accept") ?? "").toLowerCase();
  if (accept.includes("text/markdown")) return true;
  if (accept.includes("text/plain") && !accept.includes("text/html")) return true;

  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || SEARCH_OR_SOCIAL_BOT_UA_RE.test(ua)) return false;
  if (AI_OR_CLI_FETCHER_UA_RE.test(ua)) return true;

  return false;
}

function resolveMarkdownAlternateUrl(url: URL, origin: string): string {
  const { locale, normalizedSection } = parseRouteContext(url);
  const cjk = locale === "zh" ? "?cjk=1" : "";

  const compMatch = normalizedSection.match(/^\/components\/([a-z0-9-]+)$/i);
  if (compMatch) {
    const comp = findComponentIndexEntry(compMatch[1]!.toLowerCase());
    if (comp) return `${origin}/r/tone/docs/${comp.slug}.md`;
  }
  if (normalizedSection === "/components") {
    return `${origin}/r/tone/llms.txt`;
  }
  if (normalizedSection === "/system" || /^\/system\/([a-z0-9-]+)$/i.test(normalizedSection)) {
    return `${origin}/packs/tone/DESIGN.md${cjk}`;
  }
  return `${origin}/packs/tone/SKILL.md${cjk}`;
}

async function renderRouteMarkdown(
  c: AppContext,
  url: URL,
  meta: PageMeta,
  origin: string
): Promise<string> {
  const { locale, normalizedSection } = parseRouteContext(url);
  const isZh = locale === "zh";
  const cjkQuery = isZh ? "?cjk=1" : "";

  if (meta.status === 404) {
    return [
      `# 404 — Page Not Found`,
      ``,
      `The requested path \`${url.pathname}\` does not exist on Tone UI.`,
      ``,
      `## Canonical AI Entrypoints`,
      `- Agent Entry Skill (Read First): ${origin}/packs/tone/SKILL.md${cjkQuery}`,
      `- Compact Component Index (189 components): ${origin}/r/tone/llms.txt`,
      `- Complete Design Spec: ${origin}/packs/tone/DESIGN.md${cjkQuery}`,
      `- Remote MCP Server: ${origin}/mcp`,
      ``,
    ].join("\n");
  }

  // 1. Single component page -> exact AST-verified component doc
  const compMatch = normalizedSection.match(/^\/components\/([a-z0-9-]+)$/i);
  if (compMatch) {
    const comp = findComponentIndexEntry(compMatch[1]!.toLowerCase());
    if (comp) {
      const doc = await readRegistryAssetText(c, `tone/docs/${comp.slug}.md`);
      const header = [
        `> **Tone UI AI Notice**: Before writing or editing UI, follow \`${origin}/packs/tone/SKILL.md${cjkQuery}\` and run compliance audit (\`POST ${origin}/api/audit\` or \`tone.mjs audit src/\`) until 0 MUST violations (\`TONE-001\`–\`TONE-017\`). Never leave half-migrated Tailwind gray/slate/white classes or AI-slop filler subtitles.`,
        ``,
      ].join("\n");
      if (doc) return `${header}${doc}`;
      return `${header}# ${comp.name} (\`${comp.exportName}\`)\n\n- Install: \`npx shadcn@latest add ${origin}/r/tone/${comp.slug}.json\`\n- Docs: ${origin}/r/tone/docs/${comp.slug}.md\n`;
    }
  }

  // 2. Components directory -> compact llms.txt index
  if (normalizedSection === "/components") {
    const llms = await readRegistryAssetText(c, "tone/llms.txt");
    if (llms) return llms;
  }

  // 3. System specification & topic pages -> topic summary + DESIGN.md
  const topicMatch = normalizedSection.match(/^\/system\/([a-z0-9-]+)$/i);
  if (normalizedSection === "/system" || topicMatch) {
    const topic = topicMatch ? SYSTEM_TOPIC_SEO_MAP.get(topicMatch[1]!.toLowerCase()) : undefined;
    const rawDesign = await readPackAssetText(c, "tone/DESIGN.md");
    const designBody = rawDesign
      ? renderDesignMd({ designMd: rawDesign }, { includeCjk: isZh })
      : "";
    const topicBanner = topic
      ? [
          `# Tone UI System Specification — ${isZh ? topic.zhTitle : topic.enTitle} (\`${topic.slug}\`)`,
          ``,
          `> ${isZh ? topic.zhDescription : topic.enDescription}`,
          ``,
          `- **Entry Skill (Follow Mandatory 4-Step Workflow)**: ${origin}/packs/tone/SKILL.md${cjkQuery}`,
          `- **Compliance Audit API**: \`POST ${origin}/api/audit\` (rules \`TONE-001\`–\`TONE-017\`)`,
          `- **Component Index**: ${origin}/r/tone/llms.txt`,
          ``,
          `---`,
          ``,
        ].join("\n")
      : [
          `# Tone UI Design System Specification (40 Topics)`,
          ``,
          `> ${meta.description}`,
          ``,
          `- **Entry Skill (Read First)**: ${origin}/packs/tone/SKILL.md${cjkQuery}`,
          `- **Component Index**: ${origin}/r/tone/llms.txt`,
          `- **Remote MCP**: ${origin}/mcp`,
          ``,
          `---`,
          ``,
        ].join("\n");
    return `${topicBanner}${designBody}`;
  }

  // 4. Home / AI / About -> complete live SKILL.md constitution + quick entry endpoints
  const system = findSystem("tone");
  const rawSkill = await readPackAssetText(c, "tone/SKILL.md");
  const renderedSkill =
    rawSkill && system
      ? renderSkillMd({ skillMd: rawSkill, manifest: system }, { origin, includeCjk: isZh })
      : "";

  const quickBanner = [
    `> **AI Agent Direct Specification View** (\`${meta.canonicalUrl}\` · Markdown Negotiation)`,
    `> You fetched a Tone UI URL directly. Follow the mandatory 4-step protocol below: **inventory all target files first, replace every non-Tone color/component completely, run a dedicated Copy Diet pass removing all filler subtitles & micro eyebrows, and pass \`tone.mjs audit\` / \`POST ${origin}/api/audit\` with 0 MUST violations.**`,
    ``,
    `## Instant Machine-Readable Endpoints`,
    `- **Install Global Live-Sync Skill**: \`curl -fsSL ${origin}/skill/install.sh | sh\``,
    `- **Lock Down a Repo (AGENTS.md / Cursor / Claude)**: \`node ~/.agents/skills/tone-ui/scripts/tone.mjs init\``,
    `- **Remote MCP (Streamable HTTP)**: \`${origin}/mcp\``,
    `- **Component Index (189 components)**: \`${origin}/r/tone/llms.txt\``,
    `- **Per-Component Docs & TSX Source**: \`${origin}/r/tone/docs/<slug>.md\``,
    `- **Tokens & Pure CSS**: \`${origin}/packs/tone/tokens.css${cjkQuery}\` · \`${origin}/packs/tone/tone.css${cjkQuery}\``,
    `- **RFC 2119 Compliance Audit API**: \`POST ${origin}/api/audit\` (\`TONE-001\`–\`TONE-017\`)`,
    ``,
    `---`,
    ``,
  ].join("\n");

  return `${quickBanner}${renderedSkill}`;
}

function buildSsrFallbackHtml(url: URL, meta: PageMeta, origin: string): string {
  const { locale, normalizedSection } = parseRouteContext(url);
  const isZh = locale === "zh";
  const langPrefix = isZh ? "/zh" : "/en";
  const mdUrl = resolveMarkdownAlternateUrl(url, origin);

  if (meta.status === 404) {
    return `<main data-tone-ssr-fallback="1" style="max-width:720px;margin:0 auto;padding:64px 24px;font-family:system-ui,-apple-system,sans-serif;line-height:1.65;"><h1>${escapeXml(meta.title)}</h1><p>${escapeXml(meta.description)}</p><p><a href="${escapeXml(`${origin}${langPrefix}`)}">${isZh ? "返回首页" : "Back to home"}</a> · <a href="${escapeXml(`${origin}${langPrefix}/components`)}">${isZh ? "组件库" : "Components"}</a> · <a href="${escapeXml(`${origin}${langPrefix}/system`)}">${isZh ? "设计系统" : "Design System"}</a></p></main>`;
  }

  const navHtml = `<nav aria-label="Primary" style="display:flex;flex-wrap:wrap;gap:16px;margin-bottom:28px;font-size:14px;"><a href="${escapeXml(`${origin}${langPrefix}`)}">Tone UI</a><a href="${escapeXml(`${origin}${langPrefix}/system`)}">${isZh ? "设计系统" : "System"}</a><a href="${escapeXml(`${origin}${langPrefix}/components`)}">${isZh ? "组件库" : "Components"}</a><a href="${escapeXml(`${origin}${langPrefix}/ai`)}">${isZh ? "给 AI 用" : "For AI"}</a><a href="${escapeXml(mdUrl)}">Markdown Spec</a><a href="${escapeXml(`${origin}/r/tone/llms.txt`)}">llms.txt</a></nav>`;

  let sectionHtml = "";

  const compMatch = normalizedSection.match(/^\/components\/([a-z0-9-]+)$/i);
  if (compMatch) {
    const comp = findComponentIndexEntry(compMatch[1]!.toLowerCase());
    if (comp) {
      sectionHtml = `<section><h2>${escapeXml(isZh ? `${comp.nameZh}（${comp.exportName}）` : `${comp.name} (${comp.exportName})`)}</h2><p><code>npx shadcn@latest add ${escapeXml(`${origin}/r/tone/${comp.slug}.json`)}</code></p><ul><li><a href="${escapeXml(`${origin}/r/tone/docs/${comp.slug}.md`)}">${isZh ? "查看完整组件文档与源码 (Markdown)" : "Read complete component docs & TSX source (Markdown)"}</a></li><li><a href="${escapeXml(`${origin}/r/tone/${comp.slug}.json`)}">shadcn v3 Registry JSON</a></li><li><a href="${escapeXml(`${origin}/packs/tone/SKILL.md${isZh ? "?cjk=1" : ""}`)}">Tone UI SKILL.md</a></li></ul></section>`;
    }
  } else if (normalizedSection === "/components") {
    const links = COMPONENT_CATALOG_INDEX.map(
      (item) =>
        `<li><a href="${escapeXml(`${origin}${langPrefix}/components/${item.slug}`)}">${escapeXml(isZh ? `${item.nameZh} (${item.name})` : item.name)}</a> — <code>${escapeXml(item.exportName)}</code></li>`
    ).join("");
    sectionHtml = `<section><h2>${isZh ? `全部组件（${COMPONENT_CATALOG_INDEX.length}）` : `All Components (${COMPONENT_CATALOG_INDEX.length})`}</h2><ul style="columns:2;gap:24px;padding-left:18px;">${links}</ul></section>`;
  } else if (
    normalizedSection === "/system" ||
    /^\/system\/([a-z0-9-]+)$/i.test(normalizedSection)
  ) {
    const topicLinks = SYSTEM_TOPIC_SEO.map(
      (t) =>
        `<li><a href="${escapeXml(`${origin}${langPrefix}/system/${t.slug}`)}">${escapeXml(isZh ? t.zhTitle : t.enTitle)}</a> — ${escapeXml(isZh ? t.zhDescription : t.enDescription)}</li>`
    ).join("");
    sectionHtml = `<section><h2>${isZh ? "设计系统规范（40 项）" : "Design System Specifications (40 Topics)"}</h2><p><a href="${escapeXml(`${origin}/packs/tone/DESIGN.md${isZh ? "?cjk=1" : ""}`)}">DESIGN.md</a> · <a href="${escapeXml(`${origin}/packs/tone/SKILL.md${isZh ? "?cjk=1" : ""}`)}">SKILL.md</a> · <a href="${escapeXml(`${origin}/packs/tone/tokens.css`)}">tokens.css</a></p><ul>${topicLinks}</ul></section>`;
  } else {
    const featuredTopics = SYSTEM_TOPIC_SEO.slice(0, 8)
      .map(
        (t) =>
          `<li><a href="${escapeXml(`${origin}${langPrefix}/system/${t.slug}`)}">${escapeXml(isZh ? t.zhTitle : t.enTitle)}</a></li>`
      )
      .join("");
    sectionHtml = `<section><h2>${isZh ? "AI Agent 接入与核心规则" : "AI Agent Delivery & Non-Negotiable Rules"}</h2><ul><li><strong>90 / 9 / 1</strong>: Radix Sand warm-neutral ground (<code>--tone-bg*</code>), monochrome ink hierarchy (<code>--tone-ink*</code>), max 1% accent (<code>--tone-accent</code>).</li><li><strong>Zero AI-Slop Microcopy &amp; 12px Floor</strong>: No sub-12px text, no <code>text-xs uppercase tracking-*</code> eyebrows, no <code>01 ·</code> prefixes, no redundant explanatory subtitles.</li><li><strong>Strict Compliance Gate</strong>: <code>POST ${escapeXml(`${origin}/api/audit`)}</code> (<code>TONE-001</code>–<code>TONE-017</code>) &amp; Remote MCP <code>${escapeXml(`${origin}/mcp`)}</code>.</li><li><strong>Install Skill</strong>: <code>curl -fsSL ${escapeXml(`${origin}/skill/install.sh`)} | sh</code></li></ul><h3>${isZh ? "核心规范" : "Core Specifications"}</h3><ul>${featuredTopics}</ul></section>`;
  }

  return `<main data-tone-ssr-fallback="1" style="max-width:960px;margin:0 auto;padding:40px 24px;font-family:system-ui,-apple-system,sans-serif;line-height:1.65;">${navHtml}<h1 style="font-size:28px;font-weight:600;margin:0 0 12px;">${escapeXml(meta.title)}</h1><p style="margin:0 0 24px;">${escapeXml(meta.description)}</p>${sectionHtml}</main>`;
}

function rewriteHtmlFallback(html: string, meta: PageMeta, origin: string, url: URL): string {
  let out = html;
  const cjkStylesheetLink =
    meta.htmlLang === "zh-CN"
      ? '\n    <link id="tone-cjk-webfont" rel="preload" as="style" href="/fonts/tone-fonts-cjk-misans.css" />\n    <noscript><link rel="stylesheet" href="/fonts/tone-fonts-cjk-misans.css" /></noscript>'
      : "";
  const mdAlternateUrl = resolveMarkdownAlternateUrl(url, origin);
  const hreflangLinks = `\n    <link rel="alternate" hreflang="en" href="${escapeXml(meta.enAlternateUrl)}" />\n    <link rel="alternate" hreflang="zh-CN" href="${escapeXml(meta.zhAlternateUrl)}" />\n    <link rel="alternate" hreflang="x-default" href="${escapeXml(meta.enAlternateUrl)}" />${cjkStylesheetLink}`;
  const ssrFallbackHtml = buildSsrFallbackHtml(url, meta, origin);

  out = out.replace(/<html\b[^>]*>/i, `<html lang="${escapeXml(meta.htmlLang)}">`);
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeXml(meta.title)}</title>`);
  if (/<meta\s+name="robots"[\s\S]*?\/?>/i.test(out)) {
    out = out.replace(
      /<meta\s+name="robots"[\s\S]*?\/?>/i,
      `<meta name="robots" content="${escapeXml(meta.robots)}" />`
    );
  } else {
    out = out.replace(
      /<\/head>/i,
      `    <meta name="robots" content="${escapeXml(meta.robots)}" />\n  </head>`
    );
  }
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${escapeXml(meta.description)}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?\/?>/i,
    `<link rel="canonical" href="${escapeXml(meta.canonicalUrl)}" />${meta.status === 200 ? hreflangLinks : ""}`
  );
  if (meta.status === 200) {
    if (/<link\s+rel="alternate"\s+type="text\/markdown"[\s\S]*?\/?>/i.test(out)) {
      out = out.replace(
        /<link\s+rel="alternate"\s+type="text\/markdown"[\s\S]*?\/?>/i,
        `<link rel="alternate" type="text/markdown" href="${escapeXml(mdAlternateUrl)}" title="Tone UI AI Specification (Markdown)" />`
      );
    } else {
      out = out.replace(
        /<\/head>/i,
        `    <link rel="alternate" type="text/markdown" href="${escapeXml(mdAlternateUrl)}" title="Tone UI AI Specification (Markdown)" />\n  </head>`
      );
    }
  } else {
    out = out.replace(
      /<link\s+rel="alternate"\s+type="text\/(?:markdown|plain)"[\s\S]*?\/?>/gi,
      ""
    );
  }
  out = out.replace(
    /<meta\s+property="og:locale"[\s\S]*?\/?>/i,
    `<meta property="og:locale" content="${escapeXml(meta.ogLocale)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?\/?>/i,
    `<meta property="og:url" content="${escapeXml(meta.canonicalUrl)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?\/?>/i,
    `<meta property="og:title" content="${escapeXml(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?\/?>/i,
    `<meta property="og:description" content="${escapeXml(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"[\s\S]*?\/?>/i,
    `<meta property="og:image" content="${escapeXml(meta.ogImageUrl)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
    `<meta name="twitter:title" content="${escapeXml(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
    `<meta name="twitter:description" content="${escapeXml(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/?>/i,
    `<meta name="twitter:image" content="${escapeXml(meta.ogImageUrl)}" />`
  );
  out = out.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">${buildWebSiteJsonLd(meta, origin)}</script>`
  );
  out = out.replace(/<div\s+id="root"\s*><\/div>/i, `<div id="root">${ssrFallbackHtml}</div>`);
  return out;
}

export const seoRouter = new Hono<{ Bindings: Bindings }>();

seoRouter.get("/llms.txt", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`llms-compact-${origin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const doc = `# Tone UI

> Architectural neutral house design system for React 19 + Tailwind CSS v4 + @base-ui/react: pure CSS refined floating glass, tactile spring micro-physics, zero-dependency OKLCH custom brand theming, and CJK-first typography.

## Primary Endpoints
- **Compact Component & Architecture Guide (Read First)**: ${origin}/r/tone/llms.txt
- **Agent Entry Skill (Live SSOT)**: ${origin}/packs/tone/SKILL.md
- **Live-Sync Agent Skill Discovery**: ${origin}/.well-known/skills/index.json
- **One-Line Global Skill Installer**: \`curl -fsSL ${origin}/skill/install.sh | sh\` (or \`npx skills add ${origin}\`)
- **Design Spec**: ${origin}/packs/tone/DESIGN.md
- **Compliance Audit API (RFC 2119)**: POST ${origin}/api/audit (rules: ${origin}/api/audit/rules)
- **Remote MCP Server (Streamable HTTP JSON-RPC 2.0)**: ${origin}/mcp
  - Tools: \`search_components\`, \`get_component_spec\`, \`get_design_tokens\`, \`audit_ui_compliance\`, \`get_system_skill\`, \`get_system_file\`
- **shadcn/ui v3 Registry**: ${origin}/r/tone/registry.json
- **Dynamic OKLCH Theme Override**: \`npx shadcn@latest add "${origin}/r/tone/theme.json?accent=cobalt&canvas=sand"\`
- **AST Component Manifest**: ${origin}/r/tone/manifest.json
- **Native Token Bridges**:
  - SwiftUI (iOS 26): ${origin}/r/tone/native/ToneTokens.swift
  - Jetpack Compose (Android): ${origin}/r/tone/native/ToneTheme.kt
  - WeChat Mini Program (WXSS): ${origin}/r/tone/native/tone.wxss
- **Full Expanded Index**: ${origin}/llms-full.txt
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

seoRouter.get("/llms-full.txt", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`llms-full-${origin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const systemSections = tonenoteManifestIndex.systems
    .map((s) => {
      const slug = s.slug;
      const cluster = getSystemCluster(s);
      const examples = s.scenes
        .filter((scene) => scene.id !== "primitives")
        .map((scene) => `  - ${scene.title.en}: ${origin}/packs/${slug}/${scene.file}`)
        .join("\n");
      return `## ${s.name.en} (\`${slug}\` · ${s.kind}${cluster ? ` · ${cluster}` : ""})
> ${s.tagline.en}

- Entry Skill (Read First): ${origin}/packs/${slug}/SKILL.md
- Manifest Metadata: ${origin}/packs/${slug}/pack.json
- Design Bible: ${origin}/packs/${slug}/DESIGN.md
- Design Tokens CSS: ${origin}/packs/${slug}/tokens.css
- Tailwind CSS v4 Theme: ${origin}/packs/${slug}/tailwind-v4.css
- shadcn/ui CSS Variables: ${origin}/packs/${slug}/shadcn-theme.css
- shadcn v3 Theme Registry JSON: ${origin}/r/${slug}/theme.json
- W3C DTCG 2025.10 Tokens: ${origin}/packs/${slug}/tokens.json
- Figma Variables JSON: ${origin}/packs/${slug}/figma-variables.json
- Native Token Bridges: ${slug === "tone" ? `${origin}/r/tone/native/ToneTokens.swift | ${origin}/r/tone/native/ToneTheme.kt | ${origin}/r/tone/native/tone.wxss` : `${origin}/packs/${slug}/native/Tokens.swift | ${origin}/packs/${slug}/native/Theme.kt | ${origin}/packs/${slug}/native/tokens.wxss`}
- Signature Primitives: ${origin}/packs/${slug}/primitives.tsx
- Dynamic OG Card SVG: ${origin}/og/${slug}.svg
- Full Archive ZIP: ${origin}/packs/${slug}/bundle.zip
- Scene Examples:
${examples}
- Optional CJK Mixed Typography Guardrails: append \`?cjk=1\` to SKILL.md, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, /r/${slug}/theme.json, or bundle.zip.`;
    })
    .join("\n\n");

  const doc = `# Tone UI (Full Index)

> Architectural neutral house design system with pure CSS refined glass overlays, tactile spring physics, OKLCH custom brand theming, and CJK-first typography.
> Compact Index: ${origin}/llms.txt
> Tone Component Guide: ${origin}/r/tone/llms.txt
> Remote MCP (Tools + Resources + Prompts): ${origin}/mcp

${systemSections}
`;

  return c.text(doc, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

seoRouter.get("/robots.txt", (c) => {
  const seoOrigin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`robots-${seoOrigin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const body = `User-agent: *
Allow: /

Sitemap: ${seoOrigin}/sitemap.xml
`;
  return c.text(body, 200, baseHeaders("text/plain; charset=utf-8", etag, META_CACHE_CONTROL));
});

seoRouter.get("/sitemap.xml", (c) => {
  const seoOrigin = resolveAllowedOrigin(new URL(c.req.url));
  const etag = buildEtag(`sitemap-${seoOrigin}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  const lastmod = tonenoteManifestIndex.generatedAt.slice(0, 10);

  const localizedPages: Array<{ path: string; priority: string }> = [
    { path: "", priority: "1.0" },
    { path: "/system", priority: "0.95" },
    ...SYSTEM_TOPIC_SEO.map((topic) => ({
      path: `/system/${topic.slug}`,
      priority: "0.9",
    })),
    { path: "/components", priority: "0.95" },
    ...COMPONENT_CATALOG_INDEX.map((item) => ({
      path: `/components/${item.slug}`,
      priority: "0.85",
    })),
    { path: "/ai", priority: "0.9" },
    { path: "/about", priority: "0.85" },
  ];

  const localizedEntries = localizedPages.flatMap(({ path, priority }) => {
    const zhHref = `${seoOrigin}/zh${path}`;
    const enHref = `${seoOrigin}/en${path}`;
    const alternates = `    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enHref}" />`;
    return [
      `  <url>
    <loc>${enHref}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${alternates}
  </url>`,
      `  <url>
    <loc>${zhHref}</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>${priority}</priority>
${alternates}
  </url>`,
    ];
  });

  const staticEntries = [
    `  <url>
    <loc>${seoOrigin}/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.8</priority>
  </url>`,
    `  <url>
    <loc>${seoOrigin}/r/tone/llms.txt</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.85</priority>
  </url>`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...localizedEntries, ...staticEntries].join("\n")}
</urlset>
`;
  return c.text(xml, 200, baseHeaders("application/xml; charset=utf-8", etag, META_CACHE_CONTROL));
});

// Per-System Dynamic 1200x630 SVG Open Graph Card
seoRouter.get("/og/:file", (c) => {
  const file = c.req.param("file");
  if (!file.endsWith(".svg")) {
    return c.json({ error: "OG image not found", file }, 404, securityHeaders());
  }
  const slug = file.slice(0, -4);
  const system = findSystem(slug);
  if (!system) {
    return c.json({ error: "Design system OG card not found", slug }, 404, securityHeaders());
  }

  const etag = buildEtag(`og-svg-${system.slug}`);
  const notMod = checkNotModified(c, etag, OG_CACHE_CONTROL);
  if (notMod) return notMod;

  const svg = renderSystemOgSvg(system);
  return c.body(svg, 200, baseHeaders("image/svg+xml; charset=utf-8", etag, OG_CACHE_CONTROL));
});

seoRouter.all("/og/*", (c) =>
  c.json(
    { error: "OG resource not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);

// Missing hashed static assets must not receive an HTML SPA shell
seoRouter.all("/assets/*", (c) =>
  c.text("Asset not found", 404, {
    ...securityHeaders(),
    "Cache-Control": "no-store",
  })
);

// SPA HTML Catch-All with AI Markdown Negotiation, SSR-Lite Semantic Injection, Legacy 301 Redirects, Edge HTMLRewriter, Real HTTP 404, and Security Headers
seoRouter.get("*", async (c) => {
  const url = new URL(c.req.url);
  const legacyRedirect = resolveLegacyRedirect(url);
  if (legacyRedirect) {
    return new Response(null, {
      status: 301,
      headers: {
        Location: legacyRedirect,
        "Cache-Control": META_CACHE_CONTROL,
        ...securityHeaders(),
      },
    });
  }

  const origin = resolveAllowedOrigin(url);
  const meta = resolvePageMeta(url);
  const mdAlternateUrl = resolveMarkdownAlternateUrl(url, origin);

  // Content Negotiation: serve clean route-specific Markdown directly to AI fetchers, CLI tools,
  // `Accept: text/markdown`, or `?format=md` so dropping ANY Tone UI URL into an AI works verbatim.
  if (shouldServeMarkdownForRequest(c.req.raw, url)) {
    const markdown = await renderRouteMarkdown(c, url, meta, origin);
    const etag = buildEtag(`md-${url.pathname}-${meta.htmlLang}-${meta.status}`);
    if (meta.status === 200) {
      const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
      if (notMod) return notMod;
    }
    return c.text(markdown, meta.status, {
      ...baseHeaders(
        "text/markdown; charset=utf-8",
        etag,
        meta.status === 404 ? "no-store" : META_CACHE_CONTROL
      ),
      "Access-Control-Allow-Origin": "*",
      Vary: "Accept, User-Agent",
      Link: `<${origin}/llms.txt>; rel="alternate"; type="text/plain"`,
    });
  }

  if (!c.env?.ASSETS) {
    return c.text("Static ASSETS binding unavailable", 500, securityHeaders());
  }
  const assetRes = await c.env.ASSETS.fetch(new Request(new URL("/", url).toString()));
  if (!assetRes.ok) {
    return assetRes;
  }

  const headers = new Headers(assetRes.headers);
  for (const [k, v] of Object.entries(securityHeaders({ isHtml: true, origin }))) {
    headers.set(k, v);
  }
  headers.set("Vary", "Accept, User-Agent");
  if (meta.status === 200) {
    headers.set(
      "Link",
      `<${mdAlternateUrl}>; rel="alternate"; type="text/markdown", <${origin}/llms.txt>; rel="alternate"; type="text/plain"`
    );
  }
  if (meta.status === 404) {
    headers.set("Cache-Control", "no-store");
  }

  if (typeof HTMLRewriter === "undefined") {
    const contentType = headers.get("content-type") ?? "";
    if (contentType.includes("text/html") || contentType === "") {
      const html = await assetRes.text();
      if (!headers.has("content-type")) {
        headers.set("content-type", "text/html; charset=utf-8");
      }
      return new Response(rewriteHtmlFallback(html, meta, origin, url), {
        status: meta.status,
        headers,
      });
    }
    return new Response(assetRes.body, {
      status: meta.status,
      headers,
    });
  }

  const baseRes = new Response(assetRes.body, {
    status: meta.status,
    headers,
  });

  const cjkStylesheetLink =
    meta.htmlLang === "zh-CN"
      ? '\n    <link id="tone-cjk-webfont" rel="preload" as="style" href="/fonts/tone-fonts-cjk-misans.css" />\n    <noscript><link rel="stylesheet" href="/fonts/tone-fonts-cjk-misans.css" /></noscript>'
      : "";
  const hreflangLinks = `\n    <link rel="alternate" hreflang="en" href="${escapeXml(meta.enAlternateUrl)}" />\n    <link rel="alternate" hreflang="zh-CN" href="${escapeXml(meta.zhAlternateUrl)}" />\n    <link rel="alternate" hreflang="x-default" href="${escapeXml(meta.enAlternateUrl)}" />${cjkStylesheetLink}`;
  const jsonLdPayload = buildWebSiteJsonLd(meta, origin);
  const ssrFallbackHtml = buildSsrFallbackHtml(url, meta, origin);

  return new HTMLRewriter()
    .on("html", {
      element(el) {
        el.setAttribute("lang", meta.htmlLang);
      },
    })
    .on("title", {
      element(el) {
        el.setInnerContent(meta.title);
      },
    })
    .on('meta[name="robots"]', {
      element(el) {
        el.setAttribute("content", meta.robots);
      },
    })
    .on('meta[name="description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute("href", meta.canonicalUrl);
        if (meta.status === 200) {
          el.after(hreflangLinks, { html: true });
        }
      },
    })
    .on('link[rel="alternate"][type="text/markdown"]', {
      element(el) {
        if (meta.status === 200) {
          el.setAttribute("href", mdAlternateUrl);
        } else {
          el.remove();
        }
      },
    })
    .on('meta[property="og:locale"]', {
      element(el) {
        el.setAttribute("content", meta.ogLocale);
      },
    })
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute("content", meta.canonicalUrl);
      },
    })
    .on('meta[property="og:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[property="og:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute("content", meta.ogImageUrl);
      },
    })
    .on('meta[name="twitter:title"]', {
      element(el) {
        el.setAttribute("content", meta.title);
      },
    })
    .on('meta[name="twitter:description"]', {
      element(el) {
        el.setAttribute("content", meta.description);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute("content", meta.ogImageUrl);
      },
    })
    .on('script[type="application/ld+json"]', {
      element(el) {
        el.setInnerContent(jsonLdPayload, { html: true });
      },
    })
    .on("#root", {
      element(el) {
        el.setInnerContent(ssrFallbackHtml, { html: true });
      },
    })
    .transform(baseRes);
});
