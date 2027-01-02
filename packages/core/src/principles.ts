/* ==========================================================================
 * Tone UI · 11 Core Design Principles — Single Source of Truth
 *
 * Charter: "Simple, not simplistic; restrained, not loud" (简约不简单，克制不放肆).
 * 7 P0 Supreme Axioms (Mental Model & Visual Order · veto power) +
 * 4 P1 Interaction & Inclusion Rules (backed by 52 automated checks).
 * Consumed by `/system/principles`, registry docs, CLI audits, and AI prompts.
 * ========================================================================== */

export type TonePrincipleTier = "p0" | "p1";

export type TonePrincipleId =
  | "occams-razor"
  | "separation-of-concerns"
  | "progressive-disclosure"
  | "space-and-material"
  | "single-focus-restraint"
  | "intuition-first"
  | "recognition-and-clarity"
  | "consistency-and-conventions"
  | "responsive-feedback"
  | "forgiving-recovery"
  | "accessible-by-default";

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
  zh: "简约不简单，克制不放肆。P0（01–07）管视觉秩序与信息组织；P1（08–11）管交互契约与无障碍。",
  en: "Simple, not simplistic; restrained, not loud. The first seven P0 axioms govern mental models and visual order with veto power; the four P1 rules govern interaction craft and inclusive access.",
} as const;

export const TONE_PRINCIPLES: readonly TonePrinciple[] = [
  {
    id: "occams-razor",
    index: 0,
    code: "P0-01",
    tier: "p0",
    zhName: "奥卡姆剃刀",
    enName: "Occam's Razor",
    zhRule:
      "凡删去后不影响理解与操作的界面元素与概念，一律不留。每个容器、图标、徽章、分隔线、副标题与新概念都必须承担不可替代的职责；画面或流程显得冗杂时，先做减法，不凭空造新实体。",
    enRule:
      "Do not multiply entities beyond necessity. Every container, icon box, badge, divider, subtitle, and new concept must earn its place; if removing it preserves comprehension and action, cut it before adding anything else.",
    zhBad:
      "标题前硬塞方框图标，选项里堆满「核心」「推荐」装饰胶囊，再为同一种事造出多个重复入口与新名词。",
    enBad:
      "Prefixing titles with boxed icons, stuffing rows with filler badges, and inventing redundant modes or duplicate terms for the same thing.",
    zhGood: "只保留承载理解与操作所需的最小元素与概念集合，去掉多余装饰后画面自然清朗。",
    enGood:
      "Keep the smallest set of concepts and elements needed to understand and act, letting clarity emerge by subtraction.",
    zhCheck:
      "逐项做删减检验：移除该元素或概念后任务是否依然清晰？关联规则：TONE-013 / TONE-020 / TONE-024 / TONE-VIS-STATUS-SLOP。",
    enCheck:
      "Run the deletion test on both visuals and concepts: if removing it preserves clarity, cut it. Related rules: TONE-013 / TONE-020 / TONE-024 / TONE-VIS-STATUS-SLOP.",
    rules: ["TONE-013", "TONE-020", "TONE-024", "TONE-VIS-STATUS-SLOP"],
  },
  {
    id: "separation-of-concerns",
    index: 1,
    code: "P0-02",
    tier: "p0",
    zhName: "关注点分离",
    enName: "Separation of Concerns",
    zhRule:
      "不同目的的内容各自独立，同一视图不混排无关任务。产品决定有哪些模块，设计系统规定同一视图或容器内不混杂无关任务与营销横幅，官网展厅与日常工作台同样保持清晰边界。",
    enRule:
      "Give each screen one clear concern and separate unrelated concepts onto their own pages. Never mix core work, billing upsells, member permissions, and marketing banners into one view; keep showcase pages and daily workspaces distinct.",
    zhBad:
      "在正文写作页里同时塞进套餐升级横幅、成员权限列表与系统公告，或者进入工作台先看半屏欢迎宣传。",
    enBad:
      "Packing a billing upsell, member permissions, and welcome marketing banners into the same screen as active writing or daily work.",
    zhGood: "不同概念各自安顿在独立页面或清晰分区里，当前视口只聚焦用户此刻要处理的这一件事。",
    enGood:
      "Route distinct concepts to dedicated pages so the active viewport asks the reader to hold only one mental model at a time.",
    zhCheck:
      "核查单页是否只围绕一个核心对象展开，且展示与工作台分离；关联层叠与首屏可见性规则：TONE-005 / TONE-VIS-STUCK。",
    enCheck:
      "Verify each view centers on a single concern with zero showcase banners pushing daily work below the fold. Related rules: TONE-005 / TONE-VIS-STUCK.",
    rules: ["TONE-005", "TONE-VIS-STUCK"],
  },
  {
    id: "progressive-disclosure",
    index: 2,
    code: "P0-03",
    tier: "p0",
    zhName: "渐进披露",
    enName: "Essential First, Advanced on Demand",
    zhRule:
      "高频操作直达眼前，默认项静默生效，低频高阶按需展开。简约不是简陋：把最常用的核心内容与操作直接摆在首屏最外层；可自动推断的默认项（时区、语言、外观）静默生效并收进设置，绝不在主流程占一行提示；低频、条件化与高阶能力收在折叠区或抽屉里。",
    enRule:
      "Simple, not simplistic. Put the first row of real work and frequent controls directly in front of the user; apply auto-inferred defaults (timezone, locale, theme) silently in Settings without primary-flow banners; reveal conditional and advanced options on demand via collapse or drawers.",
    zhBad:
      "把十几个低频参数、灰掉的禁用框与「已自动匹配东八区」横幅全摊在首屏，或为了显得简单把专业功能直接删掉。",
    enBad:
      "Dumping a dozen low-frequency knobs, disabled conditional fields, and auto-detected timezone banners onto the first screen—or stripping out power features altogether.",
    zhGood:
      "首屏直接呈现真实任务与高频选项，高阶能力优雅收进可展开面板或侧边抽屉，新手不慌、行家够用。",
    enGood:
      "Surface live work and daily controls immediately while folding advanced settings cleanly into ToneCollapse or ToneSheet until requested.",
    zhCheck:
      "核查首屏直达任务、无默认项提示条、条件/高阶字段按需展开；关联规则：TONE-VIS-STUCK / TONE-VIS-DIALOG-ACTIONS。",
    enCheck:
      "Confirm live work appears above the fold, defaults stay silent in Settings, and conditional controls open on demand. Related rules: TONE-VIS-STUCK / TONE-VIS-DIALOG-ACTIONS.",
    rules: ["TONE-VIS-STUCK", "TONE-VIS-DIALOG-ACTIONS"],
  },
  {
    id: "space-and-material",
    index: 3,
    code: "P0-04",
    tier: "p0",
    zhName: "层次分明",
    enName: "Space Over Chrome & Honest Surfaces",
    zhRule:
      '靠留白与对齐分层，不堆框线；静态布局坚持不透明纸面，浮层与导航 chrome 统一采用纯 CSS 液态玻璃引擎。靠亲密性留白、共享对齐线、舒展字阶与同心圆角建立分组，严禁「背景 → 外框 → 内卡 → 图标框」多层套娃；卡片、侧栏、表单与表格保持 0px 模糊实心纸面，顶栏、浮层弹窗、菜单、抽屉与激活胶囊统一通过 .tone-glass-bar / .tone-glass-floating / .tone-glass-pill-active 呈现 4 档通透度液态玻璃与 135° G² 菲涅尔高光边，深色模式遵循单调递升与 brightness: 1 零泛灰眩光，并自动支持 data-tone-surface="solid" 与减弱透明降级。',
    enRule:
      "Organize through proximity, whitespace, shared vertical rails, clear typography, and concentric squircles—never stack nested bordered cards. Keep static layout surfaces (cards, sidebars, forms, tables) crisp opaque paper with 0px blur; unify sticky chrome bars, floating overlays, and active glass pills onto ONE Pure-CSS Liquid Glass engine (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) with 4-stop clarity, 135° G² Fresnel rims, monotonic dark elevation (brightness: 1), and automatic solid degradation.",
    zhBad:
      "在描边大卡里再套描边子卡，给普通布局卡片或输入框滥用 backdrop-blur 造成背景透花，或在深色模式下叠加高亮泛灰眩光、圆角内外挤兑。",
    enBad:
      "Nesting bordered sub-cards inside outer cards, applying backdrop-blur to routine layout cards or inputs, stacking bright dark-mode glare, or pairing mismatched corner radii.",
    zhGood:
      "常规布局与表单用单层不透明纸面配留白、发丝线与同心曲率托出秩序；导航栏、弹窗浮层与玻璃胶囊统一使用克制的浮层液态玻璃并随时可一键退回实底。",
    enGood:
      "Keep static layout surfaces on crisp opaque paper structured by spacing, hairlines, and concentric radii, and reserve the unified Pure-CSS Liquid Glass engine strictly for floating overlays, chrome bars, and glass pills with instant solid fallback.",
    zhCheck:
      "杜绝多层套娃边框与布局层毛玻璃，核验深色明度递升、行内 blur、同心几何与 Apple G² 曲率；通过 TONE-007 / TONE-008 / TONE-018 / TONE-020 / TONE-023 / TONE-VIS-NESTED-CARD / TONE-VIS-DARK-ELEVATION / TONE-VIS-TRACK-PROPORTION / TONE-VIS-G2 校验。",
    enCheck:
      "Ban nested card chrome and layout blur; verify monotonic dark elevation, hairline track proportions, concentric geometry, and Apple G² curvature. Enforced by TONE-007 / TONE-008 / TONE-018 / TONE-020 / TONE-023 / TONE-VIS-NESTED-CARD / TONE-VIS-DARK-ELEVATION / TONE-VIS-TRACK-PROPORTION / TONE-VIS-G2.",
    rules: [
      "TONE-007",
      "TONE-008",
      "TONE-018",
      "TONE-020",
      "TONE-023",
      "TONE-VIS-NESTED-CARD",
      "TONE-VIS-DARK-ELEVATION",
      "TONE-VIS-TRACK-PROPORTION",
      "TONE-VIS-G2",
    ],
  },
  {
    id: "single-focus-restraint",
    index: 4,
    code: "P0-05",
    tier: "p0",
    zhName: "单一焦点",
    enName: "Single Focus & 90/9/1",
    zhRule:
      "同一视口只立一个主视觉焦点，色彩只标示焦点与异常。其余动作安静降阶，恪守 90% 纯净中性底色、9% 单色墨阶、≤ 1% 功能强调色；杜绝粉彩状态框、闪烁状态点与紫色光晕。",
    enRule:
      "Keep one primary CTA per view and demote secondary actions. Hold the 90/9/1 color budget—90% pure neutral ground, 9% monochrome ink, <= 1% functional accent—reserving color for focus and real exceptions rather than pastel status boxes or purple glows.",
    zhBad: "同一工具栏并排三个实心彩色按钮，整屏铺满五颜六色的状态胶囊与渐变光晕。",
    enBad:
      "Placing three solid primary buttons side by side next to pastel status badges and decorative glowing washes.",
    zhGood: "全屏以中性纸面与黑白墨阶承载信息，仅唯一主行动与告警异常点亮语义色。",
    enGood:
      "Anchor the view in neutral grounds and monochrome ink so the single primary action and real exceptions stand out immediately.",
    zhCheck:
      "核验单视图唯一主操作与 90/9/1 语义用色（含极性隔离与字重失衡）；通过 TONE-006 / TONE-011 / TONE-015 / TONE-016 / TONE-023 / TONE-024 / TONE-VIS-STATUS-SLOP / TONE-VIS-WEIGHT-BALANCE 校验。",
    enCheck:
      "Verify one primary CTA per view, semantic tokens only, polarity safety, and zero pastel boxes, glows, or status dots. Enforced by TONE-006 / TONE-011 / TONE-015 / TONE-016 / TONE-023 / TONE-024 / TONE-VIS-STATUS-SLOP / TONE-VIS-WEIGHT-BALANCE.",
    rules: [
      "TONE-006",
      "TONE-011",
      "TONE-015",
      "TONE-016",
      "TONE-023",
      "TONE-024",
      "TONE-VIS-STATUS-SLOP",
      "TONE-VIS-WEIGHT-BALANCE",
    ],
  },
  {
    id: "intuition-first",
    index: 5,
    code: "P0-06",
    tier: "p0",
    zhName: "直觉优先",
    enName: "Intuition First",
    zhRule:
      "能靠设计和图标一眼点到的，就别用文字解释。好设计靠人的直觉，不需要附说明书；文字是最后手段，只有图标容易让人猜错、或涉及不可逆风险时，才用文字说清（读屏语义 aria-label 仍需保留）。",
    enRule:
      "If layout, form, or a universal icon lets people see and act on instinct, do not explain it in words. Text is the last resort—save it for abstract concepts people cannot guess and irreversible risks (keep aria-label for screen readers).",
    zhBad: "在放大镜旁写「搜索」，在折角旁标「点击翻转」，在滑块底下垫一行「拖动以调节音量」。",
    enBad:
      "Writing 'Search' beside a magnifying glass, 'Click to flip' beside a curled corner, or 'Drag to adjust volume' beneath a slider.",
    zhGood:
      "靠形状、位置和大家一看就懂的通用图标直接传达用法，界面干净利落、伸手就点（同时保留无障碍 aria-label）。",
    enGood:
      "Let shape, placement, and familiar 1.5px icons carry the action effortlessly, reserving text strictly for ambiguity or risk while preserving aria-label.",
    zhCheck:
      "检查是否存在用文字复述图标/形状含义的冗余说明；关联规则：TONE-013 / TONE-024 / TONE-VIS-STATUS-SLOP。",
    enCheck:
      "Remove helper sentences that repeat what icons or affordances already show. Related rules: TONE-013 / TONE-024 / TONE-VIS-STATUS-SLOP.",
    rules: ["TONE-013", "TONE-024", "TONE-VIS-STATUS-SLOP"],
  },
  {
    id: "recognition-and-clarity",
    index: 6,
    code: "P0-07",
    tier: "p0",
    zhName: "清晰可辨",
    enName: "Recognition Over Recall & Clear Copy",
    zhRule:
      "控件靠外形就能看出用法，选项摆出来选，文案直说对象与动作。做决定所需的选项直接摆在手边，不考用户记性；标题已足够清楚时不写凑字数副标题与全大写眉标（01 · OVERVIEW），禁用占位假词，按钮直写「动词 + 对象」。",
    enRule:
      "Controls should communicate affordance at a glance, and choices should be visible to recognize rather than memorized. Omit filler subtitles and ALL-CAPS eyebrows when headings are self-explanatory, ban placeholder clichés (Acme / Example), and label actions as concrete <Verb> <Object>.",
    zhBad:
      "让用户凭记忆输入神秘版式代号，在「刊物设置」下垫一句「在这里管理您的设置」，按钮只写含糊的「提交」。",
    enBad:
      "Asking users to memorize opaque codes, padding 'Settings' with 'Manage your settings here', and labeling buttons 'Submit' or 'OK'.",
    zhGood:
      "把可选方案直观摆出来让人一眼选中，文案只说真正影响后果的要点，按钮直写「保存名称」「发布第 14 期」。",
    enGood:
      "Present concrete visible choices, keep copy strictly for real constraints or outcomes, and name actions explicitly ('Save name', 'Publish Issue 14').",
    zhCheck:
      "清扫眉标、冗余副标题、英文串行与假占位词，核验控件辨识度与动宾按钮；通过 TONE-009 / TONE-013 / TONE-VIS-BILINGUAL-LEAK 校验。",
    enCheck:
      "Strip filler copy, eyebrows, untranslated prose leaks, and placeholder clichés; verify clear affordances and <Verb> <Object> CTAs. Enforced by TONE-009 / TONE-013 / TONE-VIS-BILINGUAL-LEAK.",
    rules: ["TONE-009", "TONE-013", "TONE-VIS-BILINGUAL-LEAK"],
  },
  {
    id: "consistency-and-conventions",
    index: 7,
    code: "P1-08",
    tier: "p1",
    zhName: "习惯一致",
    enName: "Conventions & Consistency",
    zhRule:
      "对外顺应通用操作习惯，对内统一组件语言、术语与按钮顺序。尊重用户用熟的通用常识（如 ⌘K 搜索、Esc 关浮层、Logo 回首页），不为了标新立异造反直觉交互；对内保持全站单一组件风格与清晰词典（区分「删除」与「移出」），学会一处即通全站。",
    enRule:
      "Honor established external conventions (⌘K search, Esc to dismiss, logo returns home) rather than inventing quirky gestures; internally enforce one unified component aesthetic, consistent vocabulary ('Delete' irreversible vs. 'Remove' unlink), and predictable button order.",
    zhBad:
      "同一套应用里混用线框标签页、灰底分段器与黑底按钮，A 页确认在右、B 页确认在左，同一操作一会叫移除一会叫删除。",
    enBad:
      "Mixing underline tabs with gray troughs across screens, flipping Cancel/Confirm order between dialogs, and swapping 'Remove' and 'Delete' arbitrarily.",
    zhGood: "全站恪守同一套组件语言、稳定位置与明确词典，让用户在反复使用中自然形成肌肉记忆。",
    enGood:
      "Keep component families, button placement, and action labels uniform across every screen so familiarity compounds.",
    zhCheck:
      "校验九大组件家族单一美学锁、Base UI 契约、原生控件替换与 Token 完整性；通过 TONE-014 / TONE-017 / TONE-019 / TONE-021 / TONE-022 / TONE-VIS-TOKENS / TONE-VIS-RAW-CONTROL 校验。",
    enCheck:
      "Enforce the 9 single-aesthetic component charters, Base UI contract, undefined-token guards, and zero skin drift across pages. Enforced by TONE-014 / TONE-017 / TONE-019 / TONE-021 / TONE-022 / TONE-VIS-TOKENS / TONE-VIS-RAW-CONTROL.",
    rules: [
      "TONE-014",
      "TONE-017",
      "TONE-019",
      "TONE-021",
      "TONE-022",
      "TONE-VIS-TOKENS",
      "TONE-VIS-RAW-CONTROL",
    ],
  },
  {
    id: "responsive-feedback",
    index: 8,
    code: "P1-09",
    tier: "p1",
    zhName: "即时反馈",
    enName: "Instant Feedback & Calm Motion",
    zhRule:
      "每次交互立有回响，过渡轻快可打断，加载、锚点与数字都不跳动。常规动效收在 250ms 以内，退出比进入更利落（--tone-ease-exit），快速连点随时可打断；键盘与筛选切换保持 0ms，按钮加载锁宽不抖动，带 Tab、筛选或折叠区的容器顶对齐（严禁垂直居中导致切换时触发器跑位），悬停内部交互控件时展示壳层保持几何静止，实时数字采用等宽数字（tabular-nums），完整尊重减弱动态效果与极速模式。",
    enRule:
      "Acknowledge every interaction immediately. Keep routine transitions <= 250ms with faster exits (--tone-ease-exit) and instant interruptibility; keep keyboard and filter switches at 0ms, lock button width while loading, anchor tabbed, filtered, or collapsible panels at the top (never vertically center them so triggers never shift on state change), pause decorative tilt while interacting with inner controls, set live metrics in tabular-nums, and fully honor prefers-reduced-motion and instant mode.",
    zhBad:
      "到处写 transition-all duration-500，在带 Tab 的卡片里用垂直居中导致一点切换 Tab 自己往下掉，加载时按钮忽宽忽窄，计时器数字左右跳动。",
    enBad:
      "Spreading transition-all duration-500 across controls, vertically centering tabbed cards with my-auto so tabs jump when content height changes, letting loading buttons jump width, or jittering proportional numerals.",
    zhGood:
      "仅对 transform / opacity / colors 做 120–180ms 显式过渡，切换时 Tab 和触发锚点纹丝不动，数字稳如表盘，连点干脆跟手。",
    enGood:
      "Animate explicit properties within 120–180ms, keep interactive tab and toggle anchors rock-steady at the top, keep live numerals steady with font-sans tone-tabular, and collapse cleanly under reduced motion.",
    zhCheck:
      "禁用 transition-all 与 Tabs/Collapsible 容器垂直居中锚点跳动，验证出入场、可打断、极速模式与零卡顿动效安全；通过 TONE-001 / TONE-020 / TONE-MOT-001–003 / TONE-MOT-005–009 / TONE-MOT-011–012 校验。",
    enCheck:
      "Ban transition-all and vertical-centering anchor jumps on tabbed/collapsible containers, and verify enter/exit, interruptibility, instant mode, and jank-free motion guards via TONE-001 / TONE-020 / TONE-MOT-001–003 / TONE-MOT-005–009 / TONE-MOT-011–012.",
    rules: [
      "TONE-001",
      "TONE-020",
      "TONE-MOT-001",
      "TONE-MOT-002",
      "TONE-MOT-003",
      "TONE-MOT-005",
      "TONE-MOT-006",
      "TONE-MOT-007",
      "TONE-MOT-008",
      "TONE-MOT-009",
      "TONE-MOT-011",
      "TONE-MOT-012",
    ],
  },
  {
    id: "forgiving-recovery",
    index: 9,
    code: "P1-10",
    tier: "p1",
    zhName: "容错可逆",
    enName: "Forgiveness & Safe Recovery",
    zhRule:
      "可逆动作配撤销，不可逆动作先呈后果，空态与报错指明出路。产品决定某业务动作是否可逆，设计系统规定一旦定义完毕，对应的撤销条、确认框、空态与报错态必须遵循统一交互契约：可逆操作直接执行并附「撤销」退路，不可逆动作先呈差异与后果，空态与报错平静说明原因与补救入口。",
    enRule:
      "People misclick. Execute routine reversible actions immediately with a clear Undo path instead of nagging confirmation dialogs; reserve confirmation dialogs or diff previews for truly irreversible or high-impact changes; ensure empty states and errors explain what happened, why, and how to recover.",
    zhBad:
      "归档一条草稿也要弹原生 window.confirm 盘问，出错只甩一句冷冰冰的「操作失败 (500)」，空列表只留一片空白。",
    enBad:
      "Interrupting routine archiving with browser confirm() prompts, showing cryptic 'Error 500' alerts with no fix, or leaving empty lists blank.",
    zhGood:
      "可逆操作用轻提示提供一键撤销，不可逆删除用明确后果说明的对话框守护，空态与错误态均附直接补救动作。",
    enGood:
      "Pair reversible actions with an Undo ToneToast, guard destructive actions with clear consequence dialogs, and give empty/error states one direct recovery action.",
    zhCheck:
      "自动拦截原生 alert/confirm/prompt，核验空态/错态文案、危险确认按钮可见性与快速开关防卡死；通过 TONE-013 / TONE-019 / TONE-VIS-DIALOG-ACTIONS / TONE-MOT-006 校验。",
    enCheck:
      "Block native alert/confirm/prompt calls, verify actionable empty/error copy, unclipped confirmation actions, and rapid-toggle recovery via TONE-013 / TONE-019 / TONE-VIS-DIALOG-ACTIONS / TONE-MOT-006.",
    rules: ["TONE-013", "TONE-019", "TONE-VIS-DIALOG-ACTIONS", "TONE-MOT-006"],
  },
  {
    id: "accessible-by-default",
    index: 10,
    code: "P1-11",
    tier: "p1",
    zhName: "人人可用",
    enName: "Accessible by Default",
    zhRule:
      "在不同视力、设备、输入方式与语言方向下，界面同样清晰可达。明暗双模都以 WCAG AA 对比度为底线，严守 ≥ 12px 最小字号、14–15px 舒展正文与 400/500/600 三阶字重（不叠 opacity-* 发灰）；键盘焦点呈现清晰双环 .tone-focus，触屏留足 ≥ 44px 热区与 ≥ 16px 输入框字号，中文输入法选词严守 isComposing 防误提交。",
    enRule:
      "Meet WCAG AA contrast in both Light and Dark modes, enforce a hard >= 12px floor (14–15px body, 400/500/600 weights, zero opacity-* haze), render visible double-ring .tone-focus, keep >= 44px touch targets and 16px mobile inputs, and guard CJK IME Enter with isComposing.",
    zhBad:
      "写 outline-none 吞掉焦点环，10px 灰字叠加 opacity-60，手机按钮仅 28px 高，拼音按回车选词直接把半截输入发出去。",
    enBad:
      "Hiding focus rings with outline-none, stacking opacity-60 on 10px text, shipping 28px mobile taps, or submitting forms when pressing Enter inside a CJK IME.",
    zhGood: "全站控件兼顾视觉对比、键盘可达、触屏舒适与中文输入法安全，无需用户迁就软件。",
    enGood:
      "Every control delivers calibrated Light/Dark contrast, visible keyboard focus, 44px touch ergonomics, and IME-safe submission out of the box.",
    zhCheck:
      "在明暗 × 桌面移动矩阵验证字体与自托管可靠性、字阶、对比度、焦点环、移动端输入防放大、减弱动态效果与浮层焦点陷阱；通过 TONE-002 / TONE-003 / TONE-004 / TONE-009 / TONE-010 / TONE-012 / TONE-VIS-FONT / TONE-VIS-CONTRAST / TONE-VIS-TYPOGRAPHY / TONE-VIS-OVERFLOW / TONE-VIS-MOBILE-ERGONOMICS / TONE-VIS-TIGHT-LEADING / TONE-MOT-004 / TONE-MOT-010 校验。",
    enCheck:
      "Audit font loading, typography floor, ink contrast, focus visibility, overflow, mobile ergonomics, reduced motion, and overlay focus traps across Light/Dark × Desktop/Mobile. Enforced by TONE-002 / TONE-003 / TONE-004 / TONE-009 / TONE-010 / TONE-012 / TONE-VIS-FONT / TONE-VIS-CONTRAST / TONE-VIS-TYPOGRAPHY / TONE-VIS-OVERFLOW / TONE-VIS-MOBILE-ERGONOMICS / TONE-VIS-TIGHT-LEADING / TONE-MOT-004 / TONE-MOT-010.",
    rules: [
      "TONE-002",
      "TONE-003",
      "TONE-004",
      "TONE-009",
      "TONE-010",
      "TONE-012",
      "TONE-VIS-FONT",
      "TONE-VIS-CONTRAST",
      "TONE-VIS-TYPOGRAPHY",
      "TONE-VIS-OVERFLOW",
      "TONE-VIS-MOBILE-ERGONOMICS",
      "TONE-VIS-TIGHT-LEADING",
      "TONE-MOT-004",
      "TONE-MOT-010",
    ],
  },
] as const;

export const TONE_P0_PRINCIPLES: readonly TonePrinciple[] = TONE_PRINCIPLES.filter(
  (principle) => principle.tier === "p0"
);

export const TONE_P1_PRINCIPLES: readonly TonePrinciple[] = TONE_PRINCIPLES.filter(
  (principle) => principle.tier === "p1"
);
