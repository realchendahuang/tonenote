/* ==========================================================================
 * Tone UI · 12 Core Design Principles — Single Source of Truth
 *
 * 6 P0 Supreme Axioms (always obey · veto power) +
 * 6 P1 Craft & Resilience Rules (backed by 52 automated checks).
 * Consumed by `/system/principles`, registry docs, CLI audits, and AI prompts.
 * ========================================================================== */

export type TonePrincipleTier = "p0" | "p1";

export type TonePrincipleId =
  | "subtract-first"
  | "zero-filler-copy"
  | "task-content-first"
  | "space-over-chrome"
  | "silent-defaults"
  | "single-focus-restraint"
  | "surface-honesty"
  | "type-hierarchy"
  | "shape-precision"
  | "calm-motion"
  | "accessibility"
  | "real-craft-sovereignty";

export interface TonePrinciple {
  readonly id: TonePrincipleId;
  readonly index: number;
  readonly code: string;
  readonly tier: TonePrincipleTier;
  readonly zhName: string;
  readonly enName: string;
  readonly zhRule: string;
  readonly enRule: string;
  readonly zhBad: string;
  readonly enBad: string;
  readonly zhGood: string;
  readonly enGood: string;
  readonly zhCheck: string;
  readonly enCheck: string;
  readonly rules: readonly string[];
}

export const TONE_PRINCIPLES_CHARTER: { readonly zh: string; readonly en: string } = {
  zh: "P0 至高公理拥有最高裁决权，优先于任何装饰、解释性废话或局部偏好；凡布局、文案或组件选型与 P0 冲突，一律以 P0 为准。",
  en: "P0 Supreme Axioms hold veto power over decoration, explanatory filler, and local preference; whenever any layout, copy, or component choice conflicts with P0, P0 wins.",
} as const;

export const TONE_PRINCIPLES: readonly TonePrinciple[] = [
  {
    id: "subtract-first",
    index: 0,
    code: "P0-01",
    tier: "p0",
    zhName: "减法优先",
    enName: "Subtract First",
    zhRule:
      "每个容器、标题、图标、徽章、分隔线与控件都必须承担不可替代的信息或操作职责；拿掉它不影响理解与操作时，一律删除。画面不对劲时先做减法，而非继续叠框或加装饰。",
    enRule:
      "Every container, heading, icon, badge, divider, and control must earn its place; if removing it does not hurt comprehension or action, delete it. When a screen feels off, remove something first instead of adding boxes or chrome.",
    zhBad: "在标题前硬塞方框图标，选项里堆砌凑字数的装饰胶囊，区域之间再加双层分隔线。",
    enBad:
      "Prefixing headings with decorative icon boxes, stuffing options with filler pills, and stacking dividers between every block.",
    zhGood: "只保留承载决策与操作的最小元素集，让版式、留白与信息本身建立秩序。",
    enGood:
      "Keep only the minimal elements required for comprehension and action, letting spacing and alignment carry structure.",
    zhCheck: "逐项做删减检验：移除任一元素后任务是否依然清晰？通过 TONE-009 / TONE-024 校验。",
    enCheck:
      "Run the deletion test: if removing an element preserves clarity and action, cut it. Enforced by TONE-009 / TONE-024.",
    rules: ["TONE-009", "TONE-024"],
  },
  {
    id: "zero-filler-copy",
    index: 1,
    code: "P0-02",
    tier: "p0",
    zhName: "零冗余文案",
    enName: "Zero Filler Copy",
    zhRule:
      "标题或控件已足够清晰时，不写副标题、引导废话、同义重复与全大写编号眉标（如 01 · OVERVIEW）。只保留真实约束、风险提示或不可逆副作用；按钮文案直指「动词 + 对象」。",
    enRule:
      "When a title or control is self-explanatory, omit subtitles, explanatory fluff, synonymous repetition, and ALL-CAPS eyebrows (e.g. 01 · OVERVIEW). Keep only real constraints, risks, or irreversible effects; label buttons as <Verb> <Object>.",
    zhBad: "「工作区设置」下再写「在这里管理您的团队偏好设置与权限」，按钮只写「提交」。",
    enBad:
      "Pairing 'Workspace Settings' with 'Manage your workspace preferences and permissions here' and a generic 'Submit' button.",
    zhGood:
      "直接呈现「工作区设置」与具体操作按钮「保存修改」「删除工作区」，仅在危险操作旁标注不可撤销后果。",
    enGood:
      "Show 'Workspace Settings' with direct actions like 'Save changes' or 'Delete workspace', adding copy only for irreversible effects.",
    zhCheck: "清扫副标题、眉标与模板话术，核对按钮动宾明确；通过 TONE-009 / TONE-013 校验。",
    enCheck:
      "Strip filler subtitles, numbered eyebrows, and vague CTA labels; verify <Verb> <Object>. Enforced by TONE-009 / TONE-013.",
    rules: ["TONE-009", "TONE-013"],
  },
  {
    id: "task-content-first",
    index: 2,
    code: "P0-03",
    tier: "p0",
    zhName: "首屏直达任务",
    enName: "Task & Content First",
    zhRule:
      "工作台首屏必须以紧凑顶栏直接呈现第一行真实内容或数据，绝不用欢迎横幅、宣传大头图或操作手册吃掉首屏高度。品牌展示页与日常工作台严格分离；同一指标只展示一次。",
    enRule:
      "Workspaces put the first row of real content or data above the fold beneath a compact header; never burn first-screen height on welcome banners or manuals. Keep marketing showcases and daily workspaces strictly separate; show each metric once.",
    zhBad: "进入工作台先占半屏的欢迎横幅与三张重复汇总卡，真实列表被挤到首屏之外。",
    enBad:
      "Opening a workspace with a half-viewport welcome hero and duplicate KPI cards that push the real table below the fold.",
    zhGood: "单行紧凑页头紧接筛选栏与第一屏真实数据行，每个关键指标只在主视口出现一次。",
    enGood:
      "A single compact header leads straight into controls and the first rows of live data, with each metric rendered once.",
    zhCheck:
      "桌面与移动端首屏均须可见真实任务内容，零卡屏大横幅；通过 TONE-VIS-STUCK-HERO / TONE-009 校验。",
    enCheck:
      "Confirm live task content is visible above the fold on desktop and mobile with zero stuck heroes. Enforced by TONE-VIS-STUCK-HERO / TONE-009.",
    rules: ["TONE-VIS-STUCK-HERO", "TONE-009"],
  },
  {
    id: "space-over-chrome",
    index: 3,
    code: "P0-04",
    tier: "p0",
    zhName: "留白分层，拒绝套娃",
    enName: "Space Over Chrome",
    zhRule:
      "优先用留白、对齐与克制的色阶衬底建立分组。严禁「背景 → 外层大卡 → 内部子卡 → 图标框 + 胶囊」的多层套框；单页坚持同一密度层级。",
    enRule:
      "Group with space, alignment, and soft tonal fills. Never stack background -> outer card -> inner card -> icon box + pill nested chrome; keep one consistent density tier per page.",
    zhBad: "在描边大卡内再套描边子卡，每条子项各自带底色块、边框、图标底框与状态胶囊。",
    enBad:
      "Nesting bordered sub-cards inside a bordered outer card, with each row carrying its own tinted frame, icon box, and pill.",
    zhGood: "内容直接平铺在主画布或单层容器内，用统一节奏的留白与单像素发丝线区分区块。",
    enGood:
      "Lay content flat on the main canvas or a single surface layer, separating groups with consistent spacing and hairline rules.",
    zhCheck: "核查 DOM 容器嵌套层数与单页密度一致性；通过 TONE-018 / TONE-VIS-NESTED-CARD 校验。",
    enCheck:
      "Audit card nesting depth and single-page density consistency. Enforced by TONE-018 / TONE-VIS-NESTED-CARD.",
    rules: ["TONE-018", "TONE-VIS-NESTED-CARD"],
  },
  {
    id: "silent-defaults",
    index: 4,
    code: "P0-05",
    tier: "p0",
    zhName: "默认静默，按需渐进",
    enName: "Silent Defaults",
    zhRule:
      "可自动推断且首屏极少修改的默认项（时区、币种、常规偏好）静默生效并收纳进设置，绝不在主流程首屏占一行做提示条或折叠卡。条件字段与次级详情严格按需显现。",
    enRule:
      "Auto-inferred defaults that rarely need first-screen edits (timezone, currency, routine preferences) apply silently and live in Settings — never take a banner or collapsed card row in the primary flow. Conditional fields and secondary details appear strictly on demand.",
    zhBad:
      "初始化首屏堆满「已自动为您选择 Asia/Shanghai」「默认币种 CNY」提示条以及不适用当前模式的禁用输入框。",
    enBad:
      "Cluttering onboarding with 'Timezone auto-set to UTC' banners, collapsed default cards, and disabled inputs irrelevant to the chosen mode.",
    zhGood:
      "主流程只露当前步骤必需的决策项；推断项后台生效、设置页可改，条件字段在选中对应模式后才显现。",
    enGood:
      "Surface only the decisions required right now; apply inferred defaults silently in Settings and reveal conditional fields only when triggered.",
    zhCheck: "检查主流程是否存在低频默认项占位或未隐藏的条件输入；通过 TONE-009 / TONE-018 校验。",
    enCheck:
      "Verify zero low-frequency default rows or irrelevant conditional fields occupy the primary flow. Enforced by TONE-009 / TONE-018.",
    rules: ["TONE-009", "TONE-018"],
  },
  {
    id: "single-focus-restraint",
    index: 5,
    code: "P0-06",
    tier: "p0",
    zhName: "单一焦点，克制用色",
    enName: "Single Focus & 90/9/1",
    zhRule:
      "每个视图只保留一个主操作 CTA，其余降阶。恪守 90% 纯净中性底色、9% 单色墨水、≤ 1% 功能强调色；色彩只服务焦点与异常状态，杜绝粉彩状态框与紫色光晕。",
    enRule:
      "Keep one primary CTA per view and demote the rest. Maintain 90% pure neutral ground, 9% monochrome ink, and <= 1% functional accent; reserve color for focus and exceptions, never pastel status boxes or purple glows.",
    zhBad: "同一工具栏并排三个实心彩色按钮，整屏铺满彩色马卡龙状态卡与紫色渐变光晕。",
    enBad:
      "Placing three solid colored CTAs side by side alongside pastel status cards and decorative purple gradient glows.",
    zhGood: "全屏以中性 Sand 表面与黑白墨水承载信息，仅唯一主操作与告警异常点亮语义强调色。",
    enGood:
      "Anchor the screen in neutral Sand grounds and monochrome ink, reserving semantic color strictly for the single primary CTA and real exceptions.",
    zhCheck: "统计主按钮数量与彩色面积占比，仅消费语义 Token；通过 TONE-006 / TONE-024 校验。",
    enCheck:
      "Verify one primary CTA per view, <= 1% chromatic area, and semantic tokens only. Enforced by TONE-006 / TONE-024.",
    rules: ["TONE-006", "TONE-024"],
  },
  {
    id: "surface-honesty",
    index: 6,
    code: "P1-07",
    tier: "p1",
    zhName: "材质诚实",
    enName: "Surface Honesty",
    zhRule:
      "卡片、侧栏、表单与表格使用实心不透明表面；三原语 CSS 玻璃材质仅用于临时浮层与激活态切换胶囊，深色模式遵循单调递升阶梯、零发灰眩光。",
    enRule:
      "Use solid opaque panels for cards, sidebars, forms, and tables; restrict 3-primitive CSS glass strictly to temporary floating overlays and active switcher pills, keeping dark elevation strictly monotonic with zero glare.",
    zhBad: "给普通布局卡片、统计面板与侧边栏整片套 backdrop-blur，深色下出现泛白雾面。",
    enBad:
      "Applying backdrop-blur to routine layout cards, stat panels, and sidebars, producing milky glare in dark mode.",
    zhGood:
      "主布局使用 --tone-bg-surface / --tone-bg-elevated 实心层级，仅浮层菜单与悬浮栏启用 .tone-glass-*。",
    enGood:
      "Render layout containers with opaque --tone-bg-surface / --tone-bg-elevated tiers and apply .tone-glass-* only to floating overlays.",
    zhCheck: "杜绝布局层模糊并核验深色明度单调递升；通过 TONE-007 / TONE-VIS-DARK-ELEVATION 校验。",
    enCheck:
      "Ban layout backdrop-blur and verify monotonic dark elevation steps. Enforced by TONE-007 / TONE-VIS-DARK-ELEVATION.",
    rules: ["TONE-007", "TONE-VIS-DARK-ELEVATION"],
  },
  {
    id: "type-hierarchy",
    index: 7,
    code: "P1-08",
    tier: "p1",
    zhName: "字阶与排版",
    enName: "Type & Hierarchy",
    zhRule:
      "严守 ≥ 12px 最小字号底线，仅用 400 / 500 / 600 三阶字重与四阶校准墨水（严禁在次级墨水上叠加 opacity-* 发灰）；界面数字使用 font-sans tone-tabular，中文断行避免孤字。",
    enRule:
      "Enforce a hard >= 12px floor, 400 / 500 / 600 weights, and 4-tier calibrated ink (never stack opacity-* haze); set UI numbers in font-sans tone-tabular and prevent widow-prone CJK line breaks.",
    zhBad:
      "用 10px 灰色小字、font-bold 粗体、opacity-60 二次降透明，数据列用非等宽数字导致刷新跳动。",
    enBad:
      "Using 10px micro-labels, font-bold headings, opacity-60 double-dimmed text, and proportional numerals that jitter on update.",
    zhGood:
      "正文 14–15px、辅助 ≥ 12px，用 --tone-ink / --tone-ink-secondary / --tone-ink-muted 分级，数字统一 tone-tabular。",
    enGood:
      "Set body at 14–15px and captions >= 12px using calibrated --tone-ink* tiers with font-sans tone-tabular numerals.",
    zhCheck:
      "验证字号底线、字重白名单、语义墨水与极性隔离；通过 TONE-010 / TONE-011 / TONE-016 校验。",
    enCheck:
      "Audit font floor, weight charter, semantic ink tiers, and polarity isolation. Enforced by TONE-010 / TONE-011 / TONE-016.",
    rules: ["TONE-010", "TONE-011", "TONE-016"],
  },
  {
    id: "shape-precision",
    index: 8,
    code: "P1-09",
    tier: "p1",
    zhName: "几何与精度",
    enName: "Shape & Precision",
    zhRule:
      "使用同心 Apple G² 超椭圆圆角（卡片 16px、浮层 22px），全页收敛至 2–3 条共享垂直对齐线，图标统一 1.5px 描边，并以真实渲染尺寸做视觉对齐校验。",
    enRule:
      "Use concentric Apple G² squircle radii (16px cards vs 22px overlays), lock layouts to 2–3 shared vertical alignment rails, unify icons at 1.5px stroke, and verify optically at real rendered size.",
    zhBad:
      "外框与内控件圆角不共心导致边角挤兑，图标混用 1px / 2px / 实心，相邻区块左边缘错开 4px。",
    enBad:
      "Mismatched outer/inner corner radii that pinch corners, mixed 1px/2px/filled icons, and misaligned edges drifting by 4px.",
    zhGood: "严格遵循外圆角 = 内圆角 + 间距的同心比例，跨行文本与控件沿固定垂直基准线对齐。",
    enGood:
      "Maintain outer radius = inner radius + inset for concentric nesting, aligning labels and controls along shared vertical rails.",
    zhCheck: "核查同心圆角、对齐偏差 ≤ 2px 与描边一致性；通过 TONE-021 / TONE-022 校验。",
    enCheck:
      "Verify concentric radii, <= 2px rail alignment, and unified 1.5px icon strokes. Enforced by TONE-021 / TONE-022.",
    rules: ["TONE-021", "TONE-022"],
  },
  {
    id: "calm-motion",
    index: 9,
    code: "P1-10",
    tier: "p1",
    zhName: "克制动效",
    enName: "Calm Motion",
    zhRule:
      "常规交互动效 ≤ 250ms，退出快于进入（--tone-ease-exit），快速连点可随时打断；键盘切项与筛选切换保持 0ms 即时响应，完整遵守 prefers-reduced-motion 与 instant 模式。",
    enRule:
      "Keep conventional UI motion <= 250ms with faster exits (--tone-ease-exit) and full interruptibility on rapid clicks; keep keyboard and filter switches at 0ms, and truly honor prefers-reduced-motion and instant mode.",
    zhBad: "到处写 transition-all duration-500，切换路由整屏左右滑 400ms，快速点击时动画排队卡死。",
    enBad:
      "Using transition-all duration-500, sliding full desktop viewports over 400ms, or queueing animations during rapid clicks.",
    zhGood:
      "仅对明确属性（transform / opacity / colors）设 120–180ms 过渡，降低动态偏好下归零并保持焦点稳定。",
    enGood:
      "Animate explicit properties (transform, opacity, colors) within 120–180ms and collapse cleanly to instant under reduced motion.",
    zhCheck:
      "禁用 transition-all 并在 normal / reduced / instant 三态验证动效安全；通过 TONE-001 / TONE-MOT-001 校验。",
    enCheck:
      "Ban transition-all and verify motion safety across normal, reduced, and instant modes. Enforced by TONE-001 / TONE-MOT-001.",
    rules: ["TONE-001", "TONE-MOT-001"],
  },
  {
    id: "accessibility",
    index: 10,
    code: "P1-11",
    tier: "p1",
    zhName: "全境可达",
    enName: "Accessibility",
    zhRule:
      "明暗双模均以 WCAG AA 为底线；键盘焦点必须呈现清晰双环 .tone-focus，中文输入法严守 isComposing 安全，移动端满足 ≥ 44px 触控热区与 ≥ 16px 输入框字号防缩放。",
    enRule:
      "Meet WCAG AA in both Light and Dark modes as the baseline; render a visible double-ring .tone-focus, guard CJK IME isComposing on Enter, keep >= 44px touch targets, and enforce a 16px mobile input floor.",
    zhBad:
      "写死 outline-none 吞掉焦点环，中文拼音按回车选词直接提交表单，移动端按钮仅 28px 高且 13px 输入框触发自动放大。",
    enBad:
      "Removing focus rings with unguarded outline-none, submitting forms on CJK IME Enter confirmation, or shipping 28px touch targets and 13px mobile inputs.",
    zhGood:
      "全站交互控件具备双环焦点与可访问名称，输入提交校验 nativeEvent.isComposing，触屏热区与字号一次达标。",
    enGood:
      "Every control exposes a visible .tone-focus ring and accessible name, checks isComposing before submit, and meets mobile touch/input floors.",
    zhCheck:
      "在明暗 × 桌面移动矩阵验证对比度、焦点环、IME 与触控尺寸；通过 TONE-VIS-CONTRAST / TONE-VIS-MOBILE 校验。",
    enCheck:
      "Verify Light/Dark contrast, focus visibility, IME safety, and mobile ergonomics. Enforced by TONE-VIS-CONTRAST / TONE-VIS-MOBILE.",
    rules: ["TONE-VIS-CONTRAST", "TONE-VIS-MOBILE"],
  },
  {
    id: "real-craft-sovereignty",
    index: 11,
    code: "P1-12",
    tier: "p1",
    zhName: "真实与主权",
    enName: "Real Craft & Sovereignty",
    zhRule:
      "禁止占位假名（Acme / 示例）、凑整假数据与假保存；完整覆盖空态、加载态与带具体恢复路径的错误态；AI 只呈现事实与候选方案，最终决策权始终归属用户。",
    enRule:
      "Ban dummy names (Acme / Example), round fake numbers, and fake saves; cover empty, loading, and error states with concrete recovery paths; AI surfaces facts and options while the human keeps the final call.",
    zhBad:
      "演示与界面充斥 Acme Corp、100% / 1,000 假数，点击保存只弹 Toast 不落盘，AI 擅自静默修改用户数据。",
    enBad:
      "Filling screens with Acme Corp and 1,000 placeholders, showing fake save toasts without persistence, or letting AI silently overwrite user state.",
    zhGood:
      "使用贴近业务的真实样本与可验证状态，错误提示给出明确修复动作，AI 建议先展示差异并由用户一键确认。",
    enGood:
      "Use realistic domain data, verified persistence, actionable error recovery, and explicit human confirmation before AI applies changes.",
    zhCheck: "排查占位文案、假交互与弹窗确认路径；通过 TONE-013 / TONE-VIS-DIALOG 校验。",
    enCheck:
      "Audit for placeholder copy, missing recovery states, and confirmation dialogs. Enforced by TONE-013 / TONE-VIS-DIALOG.",
    rules: ["TONE-013", "TONE-VIS-DIALOG"],
  },
] as const;

export const TONE_P0_PRINCIPLES: readonly TonePrinciple[] = TONE_PRINCIPLES.filter(
  (principle) => principle.tier === "p0"
);

export const TONE_P1_PRINCIPLES: readonly TonePrinciple[] = TONE_PRINCIPLES.filter(
  (principle) => principle.tier === "p1"
);
