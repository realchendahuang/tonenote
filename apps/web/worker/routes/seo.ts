import {
  blendHexColors,
  computeWcagContrast,
  normalizeHexOrNull,
  pickReadableForeground,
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
  resolveAllowedOrigin,
  securityHeaders,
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
    zhDescription:
      "Tone UI 建筑克制哲学、90/9/1 色彩配比立场，以及品牌展陈面与产品工作台面的清晰边界。",
    enDescription:
      "Tone UI architectural restraint philosophy, 90/9/1 color discipline, and the boundary between brand showcase and product workspace surfaces.",
  },
  {
    slug: "identity",
    zhTitle: "品牌与标志",
    enTitle: "Brand & App Icons",
    zhDescription:
      "无字母依赖的 Apple G² 建筑印章、0.25× 安全留白、最小尺寸、组合锁定与亮/暗/反白 Brand Kit 资产。",
    enDescription:
      "Letter-agnostic Apple G² architectural emblem, 0.25x clearspace, minimum sizing, lockup geometry, and light/dark/mono Brand Kit assets.",
  },
  {
    slug: "graphics",
    zhTitle: "辅助图形与影像",
    enTitle: "Graphics & Images",
    zhDescription:
      "建筑精密网格、角标准星、1.5px 单色空态图形、截图 --tone-shadow-border 防融白与暗色影像压暗规则。",
    enDescription:
      "Precision optical grids, corner crosshairs, 1.5px monochrome empty illustrations, screenshot shadow-border framing, and dark-mode image dimming.",
  },
  {
    slug: "redlines",
    zhTitle: "正反红线",
    enTitle: "Do & Don't",
    zhDescription:
      "10 组 Tone UI 核心设计红线活体正反对照：色彩、圆角、玻璃、字重、数字、Loading、文案、焦点、动效与暗色层次。",
    enDescription:
      "Ten live Do & Don't redlines covering color restraint, concentric radii, overlay glass, weights, tabular numbers, width-locked loading, copy, focus, motion, and dark elevation.",
  },
  // Group 2 · Foundations (12)
  {
    slug: "tokens",
    zhTitle: "Token 与换肤",
    enTitle: "Tokens & Theming",
    zhDescription:
      "Primitive → Semantic → Component 三层单向引用链、意图命名契约、OKLCH 动态换肤与 shadcn/ui 变量映射。",
    enDescription:
      "Three-tier Primitive → Semantic → Component token architecture, intent naming, dynamic OKLCH brand derivation, and shadcn/ui mapping.",
  },
  {
    slug: "color",
    zhTitle: "色彩",
    enTitle: "Color",
    zhDescription:
      "90% Radix Sand 14 阶暖中性、9% 四级墨迹层级、1% Flexoki 单点强调色与 5 组 WCAG 2.1 AA 语义状态色。",
    enDescription:
      "90% Radix Sand 14-step warm neutrals, 9% monochrome ink hierarchy, 1% Flexoki brand accent, and 5 WCAG 2.1 AA semantic status palettes.",
  },
  {
    slug: "dark-mode",
    zhTitle: "深色模式",
    enTitle: "Dark Mode",
    zhDescription:
      "非简单反色的暖黑分层（#111110 → #151514 → #222220）、暗色亮度抬升、1px 顶部高光与明暗双校准对比度。",
    enDescription:
      "Calibrated warm-obsidian elevation (#111110 → #151514 → #222220), dark-mode luminance lifting, 1px top specular rims, and dual-mode contrast parity.",
  },
  {
    slug: "typography",
    zhTitle: "字体与排印",
    enTitle: "Typography",
    zhDescription:
      "Geist Variable 与 Tone CJK Sans 双语无衬线混排、400/500/600 字重锁定、15px 相对字阶与 tabular-nums 对齐。",
    enDescription:
      "Geist Variable + Tone CJK Sans bilingual sans-serif typography, 400/500/600 weight discipline, 15px relative type ladder, and tabular-nums alignment.",
  },
  {
    slug: "layout",
    zhTitle: "布局与间距",
    enTitle: "Layout & Spacing",
    zhDescription:
      "4px 基准间距阶梯、6 档响应式断点、4/8/12 栏栅格、容器最大宽、65ch 阅读行宽与跨端安全区。",
    enDescription:
      "4px spacing ladder, 6 responsive breakpoints, 4/8/12-column grids, container bounds, 65ch prose measure, and cross-platform safe areas.",
  },
  {
    slug: "density",
    zhTitle: "信息密度",
    enTitle: "Density",
    zhDescription:
      "容器级 data-tone-density 三档信息密度（compact / default / spacious）节律与同页一致原则。",
    enDescription:
      "Container-scoped three-tier information density (compact, default, spacious) controlling height, row rhythm, and card padding consistently.",
  },
  {
    slug: "shape",
    zhTitle: "圆角与边框",
    enTitle: "Shape & Borders",
    zhDescription:
      "Apple G² 连续曲率 superellipse(1.75)、锁定 5 阶圆角、同心圆角定律 R_inner = max(2px, R_outer - pad) 与 4 阶描边。",
    enDescription:
      "Apple G² continuous squircle geometry (superellipse(1.75)), locked 5-step radius ladder, concentric nesting math, and 4 hairline border tiers.",
  },
  {
    slug: "materials",
    zhTitle: "材质与浮层玻璃",
    enTitle: "Materials",
    zhDescription:
      "实色布局面板法则与 4 阶纯 CSS 精工浮层玻璃（Substrate / Vessel / Lens / Floating）及实色自动降级。",
    enDescription:
      "Opaque neutral layout panels paired with 4 pure-CSS refined overlay glass tiers (Substrate, Vessel, Lens, Floating) and automatic solid fallback.",
  },
  {
    slug: "elevation",
    zhTitle: "阴影与海拔",
    enTitle: "Elevation & Shadows",
    zhDescription:
      "5 阶海拔系统、亮色 Shadow-Border 暖灰轮廓影与暗色 1px 顶部漫反射高光的双模式深度表达。",
    enDescription:
      "Five elevation levels pairing warm-ink Shadow-Borders in light mode with subtle 1px top specular catchlights in dark mode.",
  },
  {
    slug: "layering",
    zhTitle: "堆叠层级",
    enTitle: "Layering & Z-Index",
    zhDescription:
      "8 阶语义 Z-Index 体系（0 → 80）与 Scrim 遮罩规则，保证 Popover(60) 高于 Modal(50) 零裁切。",
    enDescription:
      "Eight semantic z-index tiers (0 to 80) and scrim rules ensuring popovers (60) layer cleanly above modals (50) without clipping.",
  },
  {
    slug: "icons",
    zhTitle: "图标与符号",
    enTitle: "Icons & Symbols",
    zhDescription:
      "恒定 1.5px 光学描边、5 档尺寸、3 态视觉权重（outline / duotone / filled）与 32 组 Lucide / SF Symbols / Material 映射。",
    enDescription:
      "Constant 1.5px optical stroke icons across 5 sizes, 3 visual weights (outline, duotone, filled), and 32 Lucide / SF Symbols / Material mappings.",
  },
  {
    slug: "writing",
    zhTitle: "微文案与格式",
    enTitle: "Writing & Format",
    zhDescription:
      "直接、精准、平静的界面声音，具体动词词典、三段式报错，以及真减号 −、缺失值 — 与中英紧凑数字格式化。",
    enDescription:
      "Direct, precise, calm UX writing, concrete verb vocabulary, three-part errors, true minus signs, em-dash fallbacks, and localized compact numbers.",
  },
  // Group 3 · Inputs & Interaction (7)
  {
    slug: "states",
    zhTitle: "交互状态机",
    enTitle: "Interaction States",
    zhDescription:
      "完整 8 态交互谱系（rest / hover / selected / focus-visible / active / error / loading / disabled）、优先级与锁宽防抖 Loading。",
    enDescription:
      "Complete 8-state control matrix, precedence rules, and width-locked loading buttons that prevent layout shift.",
  },
  {
    slug: "focus-pointer",
    zhTitle: "聚焦、选择与指针",
    enTitle: "Focus & Pointer",
    zhDescription:
      "双层 :focus-visible 键盘焦点环、精准指针 Hover 防粘滞、多选高亮与右键上下文菜单语义。",
    enDescription:
      "Double-ring :focus-visible keyboard focus, coarse-pointer hover hygiene, multi-selection highlights, and context menu pointer cues.",
  },
  {
    slug: "keyboards",
    zhTitle: "键盘与快捷键",
    enTitle: "Keyboards",
    zhDescription:
      "全局快捷键惯例（⌘K / / / Esc 逐层关闭 / ↑↓ 游标）、焦点陷阱与中文 IME isComposing 回车护栏。",
    enDescription:
      "Global keyboard conventions (⌘K, /, layered Esc, arrow navigation), focus trapping, and CJK IME isComposing submission guards.",
  },
  {
    slug: "touch-gestures",
    zhTitle: "触控与手势",
    enTitle: "Touch & Gestures",
    zhDescription:
      "移动端 ≥44×44px 透明外扩触控热区（.tone-touch-target）、滑动意图确认与拖拽排序防误触。",
    enDescription:
      "Minimum 44x44px coarse-pointer touch targets (.tone-touch-target), slide-to-confirm intent gates, and reorder gestures.",
  },
  {
    slug: "motion",
    zhTitle: "动态效果",
    enTitle: "Motion",
    zhDescription:
      "速度优先的 7 档时长（常规 ≤250ms、退场快于进场）、4 组阻尼弹簧参数与高频操作禁动矩阵。",
    enDescription:
      "Speed-first 7-step duration scale (<=250ms, faster exits than enters), 4 damped springs, and explicit zero-transition rules for high-frequency navigation.",
  },
  {
    slug: "transitions",
    zhTitle: "页面转场",
    enTitle: "Page Transitions",
    zhDescription:
      "空间导航转场规范：顶栏锚定不重绘、同级 180ms 轻淡入、下钻/返回 14px 方向性微位移、View Transitions API 与跨端映射。",
    enDescription:
      "Spatial navigation transitions: anchored chrome with zero redraw, 180ms sibling cross-fade, 14px hierarchical drill-in/back, View Transitions API, and cross-platform mapping.",
  },
  {
    slug: "sound-haptics",
    zhTitle: "微声与触觉",
    enTitle: "Audio & Haptics",
    zhDescription:
      "默认静音 Opt-in 的 6 种 8–24ms Web Audio 合成微声、25ms 冷却门控与 iOS / Android 原生触觉映射。",
    enDescription:
      "Opt-in zero-asset Web Audio micro-acoustics (6 cues, 8–24ms, 25ms throttle) mapped 1:1 to iOS and Android native haptics.",
  },
  // Group 4 · Patterns (11)
  {
    slug: "charting",
    zhTitle: "数据可视化",
    enTitle: "Charting Data",
    zhDescription:
      "8 阶分类、5 阶顺序与 3 阶发散语义色板、色盲双重编码、去图表垃圾与 tabular-nums 数据对齐。",
    enDescription:
      "Categorical (8), sequential (5), and diverging (3) chart palettes with color-blind dual encoding, clean grids, and tabular numbers.",
  },
  {
    slug: "entering-data",
    zhTitle: "数据输入与表单",
    enTitle: "Entering Data",
    zhDescription:
      "表单字段节奏、Reward Early, Punish Late 失焦报错与修正实时消错机制，以及选填项克制标注。",
    enDescription:
      "Form hierarchy, Reward Early / Punish Late validation timing (onBlur error, live onChange recovery), and minimal optional-field labeling.",
  },
  {
    slug: "feedback",
    zhTitle: "反馈与通知",
    enTitle: "Feedback & Alerts",
    zhDescription:
      "4 级反馈选型决策树：局部 Inline Alert、全局 Banner、瞬态 Toast 与阻断 ConfirmDialog 的明确边界。",
    enDescription:
      "Four-tier feedback escalation tree defining clear boundaries across Inline Alerts, top Banners, transient Toasts, and blocking Dialogs.",
  },
  {
    slug: "loading",
    zhTitle: "加载策略",
    enTitle: "Loading",
    zhDescription:
      "按耗时分 4 档加载策略：<150ms 乐观更新、锁宽提交按钮、防 CLS 同构骨架屏与可量化进度指示。",
    enDescription:
      "Duration-tiered loading patterns: <150ms optimistic updates, width-locked button spinners, layout-matched skeletons, and determinate progress.",
  },
  {
    slug: "modality",
    zhTitle: "模态与呈现",
    enTitle: "Modality",
    zhDescription:
      "按打断强度选型 Popover、Sheet / Drawer、Dialog 与全屏聚焦模式，配完整焦点管理与 Esc 收口。",
    enDescription:
      "Choosing presentation surfaces by interruption level — Popover, Sheet/Drawer, Dialog, and full-screen focus — with clean Esc dismissal.",
  },
  {
    slug: "searching",
    zhTitle: "搜索与命令",
    enTitle: "Searching",
    zhDescription:
      "即时过滤、全局 ⌘K 命令面板、关键词匹配高亮、分组筛选与不留死胡同的零结果兜底设计。",
    enDescription:
      "Instant filtering, global ⌘K command menus, match highlighting, scoped groups, and constructive zero-result recovery states.",
  },
  {
    slug: "settings",
    zhTitle: "设置与偏好",
    enTitle: "Settings",
    zhDescription: "设置项分组架构、开关即改即存与敏感配置显式保存浮条区分，以及账户危险区隔离。",
    enDescription:
      "Structured settings architecture separating instant-save switches from explicit save bars with unsaved-change prompts and isolated danger zones.",
  },
  {
    slug: "undo-destructive",
    zhTitle: "撤销与容错",
    enTitle: "Undo & Destructive",
    zhDescription:
      "三级容错梯度：低风险优先 Toast Undo 撤销、中风险默认聚焦取消的 ConfirmDialog、高风险名称或滑动确认。",
    enDescription:
      "Three-tier destructive safeguards: instant Toast Undo for reversible actions, Cancel-focused ConfirmDialog, and typed/slide confirmation for high-risk deletion.",
  },
  {
    slug: "onboarding",
    zhTitle: "引导与空状态",
    enTitle: "Onboarding & Empty",
    zhDescription:
      "空状态标准公式（1.5px 图形 + 一句事实 + 单一行动按钮）、渐进披露与轻量上下文提示。",
    enDescription:
      "Empty-state formula (1.5px illustration, one factual line, single action), progressive disclosure, and restrained contextual guidance.",
  },
  {
    slug: "collaboration",
    zhTitle: "协作、分享与文件",
    enTitle: "Collaboration",
    zhDescription: "多人头像栈与在线状态、角色权限分享面板、链接复制反馈与文件上传导出状态展示。",
    enDescription:
      "Presence avatar stacks, role-based sharing controls, instant link-copy feedback, and structured file upload/export states.",
  },
  {
    slug: "generative-ai",
    zhTitle: "生成式 AI 体验",
    enTitle: "Generative AI",
    zhDescription:
      "独立 --tone-ai 紫靛语义、流式输出防滚动抢夺、可折叠推理过程、工具调用卡与高风险 Diff 人工审批。",
    enDescription:
      "Dedicated --tone-ai semantic palette, non-hijacking streaming output, collapsible reasoning, inspectable tool calls, and human-in-the-loop Diff approval.",
  },
  // Group 5 · Inclusivity, Privacy & Platforms (5)
  {
    slug: "accessibility",
    zhTitle: "无障碍与系统偏好",
    enTitle: "Accessibility",
    zhDescription:
      "WCAG 2.1 AA/AAA 对比度、ARIA Live Region（polite vs alert）与四重系统偏好（减弱动效/降透明/高对比/强制色）降级。",
    enDescription:
      "WCAG 2.1 contrast, ARIA live regions (polite vs alert), and graceful degradation across reduced-motion, reduced-transparency, contrast:more, and forced-colors.",
  },
  {
    slug: "rtl-i18n",
    zhTitle: "从右到左与国际化",
    enTitle: "RTL & I18n",
    zhDescription:
      "CSS 逻辑属性镜像、方向性图标翻转（对勾与时钟恒定不翻）与超长德/俄语 +35% 文本防爆截断。",
    enDescription:
      "CSS logical property mirroring, selective directional icon flipping (keeping checkmarks and clocks invariant), and +35% expansion truncation guards.",
  },
  {
    slug: "printing",
    zhTitle: "打印与离线韧性",
    enTitle: "Printing & Offline",
    zhDescription:
      "@media print 隐藏悬浮玻璃与阴影切白纸黑字防跨页腰斩，以及离线只读 Banner、待同步队列与重试态。",
    enDescription:
      "@media print white-paper styling (.tone-no-print & break-inside: avoid) paired with offline read-only banners, local edit queues, and retry controls.",
  },
  {
    slug: "privacy",
    zhTitle: "隐私、权限与信任",
    enTitle: "Privacy & Trust",
    zhDescription:
      "API Key 与手机号默认脱敏及自动回遮、按需上下文权限请求（拒绝同等权重）与可逆数据/AI 授权开关。",
    enDescription:
      "Masked-by-default credentials with auto-remask timers, contextual permission prompts with equal-weight Decline, and reversible telemetry/AI switches.",
  },
  {
    slug: "platforms",
    zhTitle: "跨端原生与交付",
    enTitle: "Platforms & Delivery",
    zhDescription:
      "单一真源确定性交付 Web Tailwind/shadcn、iOS 26 SwiftUI、Android Compose、微信小程序 WXSS、W3C DTCG、Figma Variables 与 Remote MCP。",
    enDescription:
      "Single-source delivery across Web Tailwind/shadcn, iOS 26 SwiftUI, Android Jetpack Compose, WeChat Mini Program WXSS, W3C DTCG, Figma Variables, and Remote MCP.",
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
      <text x="16" y="46" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" font-weight="600" fill="${escapeXml(swText)}" opacity="0.92">${hexUpper}</text>
      <text x="14" y="96" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="14" font-weight="600" fill="${escapeXml(inkHex)}">${label}</text>
      <text x="14" y="112" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${escapeXml(mutedInkHex)}">${hexUpper}</text>
    </g>`;
    })
    .join("\n");

  const taglineSvg = taglineLines
    .map(
      (line, idx) =>
        `  <text x="64" y="${(zhName ? 326 : 292) + idx * 34}" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="23" font-weight="400" fill="${escapeXml(mutedInkHex)}">${escapeXml(line)}</text>`
    )
    .join("\n");

  const zhSvg = zhName
    ? `  <text x="64" y="280" font-family="'PingFang SC', 'Noto Sans SC', 'Geist', sans-serif" font-size="28" font-weight="500" fill="${escapeXml(mutedInkHex)}">${escapeXml(zhName)}</text>`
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
    <text x="35" y="23" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif" font-size="14" font-weight="600" fill="${escapeXml(inkHex)}">Tone UI</text>
  </g>

  <g transform="translate(620, 58)" text-anchor="end">
    <text x="516" y="23" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" font-weight="600" fill="${escapeXml(mutedInkHex)}">${escapeXml(system.id)}  ·  ${escapeXml(kindLabel)}  ·  ${escapeXml(taxonomyLabel)}  ·  ${escapeXml(polarityLabel)}</text>
  </g>

  <!-- Hero Title & Tagline -->
  <text x="64" y="226" font-family="'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${titleFontSize}" font-weight="700" letter-spacing="-0.03em" fill="${escapeXml(inkHex)}">${escapeXml(enName)}</text>
${zhSvg}
${taglineSvg}

  <!-- Palette Swatch Strip -->
${swatchCards}

  <!-- Footer -->
  <line x1="64" y1="564" x2="1136" y2="564" stroke="${escapeXml(borderColor)}" stroke-width="1" />
  <text x="64" y="592" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="14" fill="${escapeXml(mutedInkHex)}">tonenote.chendahuang.com/${escapeXml(routeSegment)}/${escapeXml(system.slug)}</text>
  <text x="1136" y="592" text-anchor="end" font-family="'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace" font-size="13" fill="${escapeXml(mutedInkHex)}">SKILL.md · DESIGN.md · tokens.css · shadcn v3 · SwiftUI / Compose / WXSS</text>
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
      description:
        locale === "en" ? "The requested page could not be found." : "您访问的页面不存在。",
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
          ? "Tone UI complete design system across 5 groups and 39 interactive specifications: Brand, Visual Foundations, Inputs, Experience Patterns, Accessibility & Cross-Platform Delivery."
          : "Tone UI 完整设计系统全景规范（5 大分组、39 个交互特性模块）：入门与品牌、视觉基础、输入与交互、体验模式、包容隐私与跨端交付。",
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
          : "Tone UI L1–L4 React 组件系统：基于 @base-ui/react 与 Tailwind CSS v4，轻盈无 WebGL2 包袱，支持按需 shadcn CLI 安装。",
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
          ? "Install the ETag live-synced Tone UI Agent Skill, copy AI prompts, configure Remote MCP, inspect AST endpoints, and audit code against RFC 2119 rules."
          : "一键安装联动官网唯一真源的 Tone UI Live-Sync Agent Skill，获取 AI 提示词、Remote MCP 配置、AST 端点与 RFC 2119 红线自检。",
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
          : "Tone UI 品牌设计系统：OKLCH 自定义主题色、纯 CSS 浮层玻璃、跨端原生 Token 桥接与 Remote MCP。",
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
      title:
        locale === "en" ? "Tone UI — Simple, Not Simplistic" : "Tone UI — 简约不简单，克制不放肆",
      description:
        locale === "en"
          ? "Reusable React design system built on Base UI & Tailwind v4: neutral canvas, pure CSS overlay glass, tactile springs, OKLCH theming & CJK typography."
          : "Tone UI 开源品牌设计系统：简约不简单，克制不放肆。Radix Sand 暖中性画布、纯 CSS 浮层玻璃、精密弹簧触感与 OKLCH 主题色。",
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

function rewriteHtmlFallback(html: string, meta: PageMeta, origin: string): string {
  let out = html;
  const hreflangLinks = `\n    <link rel="alternate" hreflang="en" href="${escapeXml(meta.enAlternateUrl)}" />\n    <link rel="alternate" hreflang="zh-CN" href="${escapeXml(meta.zhAlternateUrl)}" />\n    <link rel="alternate" hreflang="x-default" href="${escapeXml(meta.enAlternateUrl)}" />`;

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

// SPA HTML Catch-All with Legacy 301 Redirects, Edge HTMLRewriter, Real HTTP 404 on invalid routes, and Security Headers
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

  if (!c.env?.ASSETS) {
    return c.text("Static ASSETS binding unavailable", 500, securityHeaders());
  }
  const origin = resolveAllowedOrigin(url);
  const assetRes = await c.env.ASSETS.fetch(new Request(new URL("/", url).toString()));
  if (!assetRes.ok) {
    return assetRes;
  }

  const meta = resolvePageMeta(url);
  const headers = new Headers(assetRes.headers);
  for (const [k, v] of Object.entries(securityHeaders({ isHtml: true, origin }))) {
    headers.set(k, v);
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
      return new Response(rewriteHtmlFallback(html, meta, origin), {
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

  const hreflangLinks = `\n    <link rel="alternate" hreflang="en" href="${escapeXml(meta.enAlternateUrl)}" />\n    <link rel="alternate" hreflang="zh-CN" href="${escapeXml(meta.zhAlternateUrl)}" />\n    <link rel="alternate" hreflang="x-default" href="${escapeXml(meta.enAlternateUrl)}" />`;
  const jsonLdPayload = buildWebSiteJsonLd(meta, origin);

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
    .transform(baseRes);
});
