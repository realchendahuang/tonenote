import type { Locale } from "@tonenote/core";
import { isChineseLocale } from "@/lib/i18n";

export type SkillHabitIconKey =
  | "restraint"
  | "order"
  | "hierarchy"
  | "typography"
  | "words"
  | "surface"
  | "shape"
  | "precision"
  | "motion"
  | "a11y"
  | "efficiency"
  | "responsibility";

export interface SkillHabit {
  readonly id: SkillHabitIconKey;
  readonly index: number;
  readonly zhName: string;
  readonly enName: string;
  readonly zhLine: string;
  readonly enLine: string;
  readonly zhBad: string;
  readonly zhGood: string;
  readonly enBad: string;
  readonly enGood: string;
  readonly zhCheck: string;
  readonly enCheck: string;
}

export const SKILL_HABITS: readonly SkillHabit[] = [
  {
    id: "restraint",
    index: 0,
    zhName: "克制",
    enName: "Restraint",
    zhLine:
      "界面觉得别扭时，先删掉一个东西，别急着再加框或加颜色。留出 90% 安静底色，重点自己会跳出来。",
    enLine:
      "When a screen feels off, take something away first. Keep 90% calm neutral space and let one clear accent do real work.",
    zhBad: "满屏彩色标签、紫色光晕和装饰小点",
    zhGood: "克制暖灰底面，仅在关键动作或异常处用色",
    enBad: "Pastel status boxes, purple glows, decorative dots",
    enGood: "Calm neutral canvas with color saved for one clear job",
    zhCheck: "自动查色值写死、杂色泛滥与装饰圆点（TONE-006 / 024）",
    enCheck: "Auto-checks hardcoded hex, palette drift & dot clutter (TONE-006 / 024)",
  },
  {
    id: "order",
    index: 1,
    zhName: "秩序",
    enName: "Order",
    zhLine:
      "用留白和对齐把相关内容放一起，不要大卡片里套小卡片、边框里再套边框；同一页只用一种疏密节奏。",
    enLine:
      "Group related items with space and alignment instead of boxes inside boxes. Stick to one density rhythm per page.",
    zhBad: "三层边框层层套娃，卡片墙塞满屏幕",
    zhGood: "用留白与一条细线分组，信息主次一眼扫清",
    enBad: "Cards nested inside bordered cards everywhere",
    enGood: "Clean spacing and quiet hairlines with clear grouping",
    zhCheck: "自动查嵌套描边卡片与多套密度混用（TONE-018 / VIS-NESTED-CARD）",
    enCheck: "Auto-checks nested card borders & mixed density (TONE-018 / VIS-NESTED-CARD)",
  },
  {
    id: "hierarchy",
    index: 2,
    zhName: "层次",
    enName: "Hierarchy",
    zhLine:
      "三种字重（常规、中等、半粗）和四档墨色深浅就够拉开层次，别靠乱加字号或叠半透明把文字搞糊。",
    enLine:
      "Three weights and clear ink steps can carry a whole screen. Lean on weight, contrast, and space before adding another size.",
    zhBad: "标题用 800 超粗黑，副文叠 opacity-50 看不清",
    zhGood: "400 / 500 / 600 三档克制字重，深浅字色都有清晰底线",
    enBad: "Extra-bold headings next to washed-out opacity-50 text",
    enGood: "400 / 500 / 600 weights paired with calibrated ink tiers",
    zhCheck: "自动查超范围字重、叠透明发灰与对比度（TONE-011 / 016）",
    enCheck: "Auto-checks stray weights, opacity dimming & contrast (TONE-011 / 016)",
  },
  {
    id: "typography",
    index: 3,
    zhName: "排版",
    enName: "Typography",
    zhLine:
      "真实可读的字绝不小于 12px；表格和指标数字用等宽对齐，别让中文标题最后一两个字孤零零掉到下一行。",
    enLine:
      "Never shrink readable UI copy below 12px. Keep metrics tabular-aligned and prevent awkward single-word orphan wraps.",
    zhBad: "10px 蚂蚁字、数字跳动不对齐、中文标题掉孤字",
    zhGood: "14–15px 舒服正文、等宽数字对齐、断句干脆利落",
    enBad: "10px micro-text, jittering digits, awkward orphan wraps",
    enGood: "14–15px readable copy, tabular numbers, clean line breaks",
    zhCheck: "自动查小于 12px 字号、行高过紧与字体回退（TONE-010 / VIS-TYPE）",
    enCheck: "Auto-checks sub-12px text, tight leading & font loading (TONE-010 / VIS-TYPE)",
  },
  {
    id: "words",
    index: 4,
    zhName: "言辞",
    enName: "Clear Words",
    zhLine:
      "删掉全大写装饰小眉标、凑字数的废话副标题和假数据。按钮直接说清要干嘛，别让用户猜“确定”会触发什么。",
    enLine:
      "Cut ALL-CAPS eyebrows, filler subtitles ('Manage settings here'), and fake dummies. Buttons name the exact action.",
    zhBad: "“01 · 概览 / 在这里管理你的设置 / 确定 / 示例数据 1,000”",
    zhGood: "直白标题 + 具体动词（保存变更 / 删除节点）+ 真实量级数据",
    enBad: "'01 · OVERVIEW / Manage your settings here / Submit / 1,000'",
    enGood: "Plain headings + concrete verbs (Save changes) + realistic figures",
    zhCheck: "自动查废话副标题、全大写眉标与残留假词（TONE-009 / 013）",
    enCheck: "Auto-checks filler subcopy, caps eyebrows & dummy text (TONE-009 / 013)",
  },
  {
    id: "surface",
    index: 5,
    zhName: "材质",
    enName: "Surface Honesty",
    zhLine:
      "普通卡片、侧栏、表格和输入框老老实实用实底；磨砂玻璃只留给临时浮出来的菜单、弹窗和切换胶囊。",
    enLine:
      "Keep layout cards, sidebars, forms, and tables crisp and solid. Save glass strictly for temporary floating overlays.",
    zhBad: "所有卡片都糊一层毛玻璃，文字底子乱成一锅粥",
    zhGood: "内容面板实色清晰，浮层与切换胶囊才用轻透玻璃",
    enBad: "Backdrop blur smeared across every card and sidebar",
    enGood: "Solid calm layout panels with glass strictly on floating layers",
    zhCheck: "自动查卡片滥用毛玻璃与深色刺眼白底（TONE-007 / VIS-DARK-ELEVATION）",
    enCheck: "Auto-checks layout glass abuse & dark-mode glare (TONE-007 / VIS-DARK-ELEVATION)",
  },
  {
    id: "shape",
    index: 6,
    zhName: "几何",
    enName: "Shape",
    zhLine:
      "内框圆角要顺着外框边距自然收小，看起来才像一整块做出来的；弹窗圆角比普通卡片更圆润，层级一眼分清。",
    enLine:
      "Match inner corner radii to outer padding so nested frames belong together. Keep overlay radii clearly distinct from cards.",
    zhBad: "外框 12px 内框也 12px，四角厚薄不一像拼贴",
    zhGood: "16px 卡片 vs 22px 浮层，同心圆角自然贴合",
    enBad: "Same radius inside and out, leaving awkward corner gaps",
    enGood: "16px cards vs. 22px overlays with concentric inner radii",
    zhCheck: "自动查乱写圆角与跨家族混用样式（TONE-021 / 022）",
    enCheck: "Auto-checks inconsistent radii & rogue skin overrides (TONE-021 / 022)",
  },
  {
    id: "precision",
    index: 7,
    zhName: "精度",
    enName: "Precision",
    zhLine:
      "先按规矩对齐 2–3 条垂直基准线、图标统一 1.5px 细线，最后一定要按真实字号和真实屏幕用肉眼微调。",
    enLine:
      "Set up alignment on 2–3 shared vertical lines with consistent 1.5px strokes, then finish by eye at the real size people see.",
    zhBad: "图标粗细混杂、按钮和输入框高度差 2 像素、文字偏心",
    zhGood: "统一控件高度与 1.5px 线框，中英基线齐平",
    enBad: "Mixed icon weights, 2px-off heights, optically misaligned text",
    enGood: "Unified control heights, 1.5px strokes, balanced visual baselines",
    zhCheck: "自动查手写原生杂控件、轨道比例与溢出裁切（VIS-RAW-CONTROL / OVERFLOW）",
    enCheck: "Auto-checks raw unstyled controls, proportions & overflow (VIS-RAW-CONTROL)",
  },
  {
    id: "motion",
    index: 8,
    zhName: "动效",
    enName: "Calm Motion",
    zhLine:
      "动画是用来交代去向的，不是拖慢操作的。常规反馈压在 250ms 以内，关闭比打开更快，并且随时能关闭动效。",
    enLine:
      "Motion should explain a change in under 250ms. Exits run faster than entrances, rapid clicks never jam, and reduced motion works.",
    zhBad: "所有属性一锅端开动画、弹窗慢吞吞飘半秒、连点卡死",
    zhGood: "精准属性过渡、点击即反馈、支持减少动态效果",
    enBad: "Blanket animations, sluggish 500ms fades, stuck rapid toggles",
    enGood: "Explicit fast transitions, crisp exits, true reduced-motion support",
    zhCheck: "自动跑 12 项真实浏览器动效体检（TONE-001 / TONE-MOT-001–012）",
    enCheck: "Runs 12 live browser motion checks (TONE-001 / TONE-MOT-001–012)",
  },
  {
    id: "a11y",
    index: 9,
    zhName: "可达",
    enName: "Accessibility",
    zhLine:
      "对比度达标只是底线。浅色深色都得清楚，键盘焦点能看见，中文输入法敲回车别误提交，手机按钮手指好点到。",
    enLine:
      "Contrast scores are the floor. Light and dark must both stay legible, focus rings clear, IME safe, and tap targets comfortable.",
    zhBad: "深色模式看不清字、输入框手机自动放大、点不到小图标",
    zhGood: "浅深双模过 AA、44px 触控区、键盘与中文输入法不误触",
    enBad: "Illegible dark mode, zoomed mobile inputs, tiny tap targets",
    enGood: "Light/Dark AA contrast, 44px touch targets, keyboard & IME safe",
    zhCheck: "自动查真实渲染对比度、焦点环与手机触控区（VIS-CONTRAST / MOBILE）",
    enCheck: "Auto-checks rendered contrast, focus rings & mobile ergonomics",
  },
  {
    id: "efficiency",
    index: 10,
    zhName: "节律",
    enName: "Right-Sized Polish",
    zhLine:
      "工作台页面打开第一眼就该看到真正干活的数据，别用大横幅标语占满首屏。小改直接改，大改再走全流程。",
    enLine:
      "Put the first row of real work above the fold — never burn first-screen height on slogans. Match polish depth to the task.",
    zhBad: "后台首页顶部放个巨大欢迎横幅，真正的数据被挤到折页下",
    zhGood: "顶部精简工具栏，打开首屏直接干活；小改不折腾大流程",
    enBad: "Giant hero banner pushing the actual workspace below the fold",
    enGood: "Compact header with real data above the fold; fast path for micro-edits",
    zhCheck: "自动按任务轻重分流（小改直出 vs 新页/全站迁移），不空耗 token",
    enCheck: "Routes micro-edits vs. full builds cleanly without wasting context",
  },
  {
    id: "responsibility",
    index: 11,
    zhName: "主权",
    enName: "Responsibility",
    zhLine:
      "空状态、加载中、报错都得给人一条出路，不能只画理想假图。AI 负责查事实、讲代价、给方案，最终拍板权归你。",
    enLine:
      "Design for empty, loading, and failure states — not just happy-path demos. AI surfaces facts and options; you make the final call.",
    zhBad: "报错只写“请求失败”、删数据没确认、AI 擅自重写业务",
    zhGood: "报错说清原因与解法，高危动作人工确认，保留好设计不乱改",
    enBad: "Vague 'Error occurred', silent destructive actions, uninvited rewrites",
    enGood: "Clear recovery copy, human confirmation, preserving strong choices",
    zhCheck: "交互 4 项现实验收（刷新持久化、弹窗不挡按钮、报错可重试）",
    enCheck: "4-item reality check (reload persistence, toast clearance, retry safety)",
  },
];

export interface SkillForItem {
  readonly id: string;
  readonly zh: string;
  readonly en: string;
  readonly recommend: "review" | "cli" | "build";
}

export const SKILL_FOR_ITEMS: readonly SkillForItem[] = [
  {
    id: "generic-ai",
    zh: "AI 写出来的界面一眼“模板味”，紫色渐变、大框套小框，不知道怎么让它改。",
    en: "AI drafts your UI and it all feels generic — purple glows, nested boxes, and filler subcopy.",
    recommend: "review",
  },
  {
    id: "cant-say-why",
    zh: "隐约觉得这页哪里别扭，但说不出具体问题，也给不出精准修改指令。",
    en: "You can tell something is off on screen, but can't quite put it into words for your agent.",
    recommend: "review",
  },
  {
    id: "dark-breaks",
    zh: "好不容易调顺眼了首页，一切深色模式或点进子页面就全散架了。",
    en: "The home page looks decent, then dark mode or the inner settings pages fall apart.",
    recommend: "cli",
  },
  {
    id: "dev-designing",
    zh: "你本来是写代码的，但总得兼职把产品界面做得像个成熟作品。",
    en: "You're a developer who ends up designing and wants high craft without starting from scratch.",
    recommend: "build",
  },
  {
    id: "context-bloat",
    zh: "之前把几万字设计规范全塞给 AI，结果又费钱又忘东忘西。",
    en: "You dumped a giant design doc into your prompt and the agent still ignored half of it.",
    recommend: "cli",
  },
];

export const SKILL_NOT_FOR_ITEMS = {
  zh: [
    "你想让 AI 闷头把整个产品重写一遍，不想看它解释为什么。",
    "你想要满屏炫技 3D、霓虹发光或重度动效的营销特效站。",
    "你不想听真话，只希望 AI 顺着夸“已经很高级了”。",
    "你的老项目死绑 Ant Design / MUI 且完全不能动视觉风格（不过光拿第一层帮界面挑毛病，依然完全好用）。",
  ],
  en: [
    "You want your agent to blindly redesign everything without explaining why.",
    "You want neon gradients, heavy 3D spectacle, or loud marketing animations.",
    "You'd rather not hear what's off and why it costs the user.",
    "Your legacy app is hard-locked to MUI or Ant Design (though you can still use our standalone review prompt on any stack).",
  ],
} as const;

export interface SkillFaqItem {
  readonly id: string;
  readonly zhQ: string;
  readonly enQ: string;
  readonly zhA: string;
  readonly enA: string;
  readonly link?: { readonly href: string; readonly zhLabel: string; readonly enLabel: string };
}

export const SKILL_FAQ_ITEMS: readonly SkillFaqItem[] = [
  {
    id: "free",
    zhQ: "真的完全免费开源吗？不用留邮箱？",
    enQ: "Is it really free and open source — no email wall?",
    zhA: "真的，MIT 开源，不收邮箱、不搞登录墙。所有评审提示词、12 条常识和 52 项自动检查脚本全部公开，你可以直接打开源码看个明白。",
    enA: "Yes. MIT-licensed, zero signup, zero email gate. The review file, 12 habits, and all 52 automated checks are open source and inspectable.",
    link: {
      href: "https://github.com/realchendahuang/tonenote",
      zhLabel: "去 GitHub 看源码",
      enLabel: "View on GitHub",
    },
  },
  {
    id: "agents",
    zhQ: "支持哪些 AI 工具？",
    enQ: "Which AI agents does it work with?",
    zhA: "一行命令装完自动适配 Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code 和 OpenCode。如果你平时只在网页聊天框里用 Claude 或 ChatGPT，直接复制单文件粘进去也能立刻审图。",
    enA: "Works out of the box with Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo Code, and OpenCode — or paste the single Markdown review file straight into any chat.",
  },
  {
    id: "no-lockin",
    zhQ: "我项目没用 Tone UI 组件库，也能拿它审界面吗？",
    enQ: "Can I use it to review an app that doesn't use Tone UI components?",
    zhA: "完全可以。单文件评审模式不绑任何框架或组件库，不管你写的是 Tailwind、shadcn/ui、Vue 还是原生 HTML，甚至直接丢一张设计稿截图，都能得到干净靠谱的设计评审。",
    enA: "Yes. The standalone review file works on any stack — Tailwind, shadcn/ui, Vue, plain HTML, or raw Figma screenshots — with zero component migration required.",
  },
  {
    id: "context",
    zhQ: "规则这么多，会不会把对话窗口塞爆？",
    enQ: "Won't 52 checks and a whole design system bloat my context window?",
    zhA: "不会。我们把文档拆成了按需读取的小卡片：AI 开工时先读一份不到 2KB 的总目录，用到弹窗才去拉弹窗那一页，不会把整套样式表和几万字手册倒进对话里。",
    enA: "No. Everything is split into tiny cards: your agent starts with a sub-2 KB router and only pulls the single 1.8 KB card for the component or check it actually needs.",
  },
  {
    id: "difference",
    zhQ: "和那些只做纯文字评审的 Skill 有什么区别？",
    enQ: "How is this different from critique-only design skills?",
    zhA: "审界面时我们同样讲究先理解意图、讲清用户代价、给一个 10 分钟小实验；不同的是挑完毛病不用你一个人苦苦返工——它可以真运行检查查出 52 种常见翻车、打开浏览器截浅深双图验收，还能顺手把代码改干净。",
    enA: "You get the same plain-language design critique (intent, user cost, questions, one 10-minute test) — plus real teeth afterward: 52 automated checks, live Light/Dark browser verification, and clean code fixes when you want them.",
    link: {
      href: "/ai",
      zhLabel: "看全部开发者接口",
      enLabel: "Developer endpoints",
    },
  },
];

export function getStandaloneReviewPrompt(locale: Locale, origin: string): string {
  if (isChineseLocale(locale)) {
    return `# Tone UI 界面评审（12 条常识 · 任意项目免安装直接用）

请充当一位审美在线、说人话的产品设计师来审我发给你的界面（截图、网址或代码）。
只提意见、先别改文件。禁止使用“不够高级”“不够精致”这类空词。

## 12 条界面常识
1. 克制：90% 安静底色，重点用色只干一件事；觉得别扭先删元素，别急着加框。
2. 秩序：用留白和对齐分组，拒绝大框套小框；整页保持同一种疏密节奏。
3. 层次：常规/中等/半粗三档字重 + 清晰墨色深浅，不叠半透明把字搞糊。
4. 排版：可读文字绝不低于 12px；数字等宽对齐，避免中文标题掉 1–2 个孤字。
5. 言辞：删掉全大写小眉标、凑字数副标题和假数据；按钮说清具体动作。
6. 材质：普通卡片、表单、表格用实底；磨砂玻璃只留给临时浮层和切换胶囊。
7. 几何：内圆角顺着外边距收小；普通卡片和弹窗圆角有明确层级区分。
8. 精度：对齐 2–3 条基准线，图标统一 1.5px 线框，最后按真实大小肉眼校准。
9. 动效：常规反馈 ≤ 250ms，退出比进入快，不卡连点，尊重减少动效设置。
10. 可达：浅深双模对比度过 AA，焦点可见，手机按钮好点，不干扰中文输入法。
11. 节律：工作台首屏直接给真数据，不用大标语横幅占高度；打磨深度匹配阶段。
12. 主权：空态/加载/报错都要给明确出路；AI 报事实和实验，最终拍板权归人。

## 请严格按这 5 段回复

### 这页想干嘛
一句话复述你理解的目标用户、场景和首屏核心任务（先确认没误解再挑刺）。

### 哪几处不对
- [位置]：肉眼可见的事实 → 会让用户付出什么代价 → 具体改到什么样（对应常识）
（最多列 5 条最值钱的问题；如果整块骨架歪了，第一条先写“建议重排：<区块+原因>”。）

### 值得你想想的问题
1. 1–2 个把优先级或取舍交回给我判断的尖锐问题（对应常识）。

### 一个 10 分钟小实验
给一个几分钟就能试出来的最小改动，看看画面是不是立刻清爽一大截。

### 做得好的地方（别改坏）
1–2 处已经很稳的设计决定，后面修改时必须保留。

---
需要顺手跑 52 项自动检查或自动改代码：
curl -fsSL ${origin}/skill/install.sh | sh
浏览器即查任意网页：${origin}/packs/tone/tone-inspector.js`;
  }

  return `# Tone UI Design Review (12 Craft Habits · Works on Any Stack)

Act as a candid, plain-speaking interface designer reviewing the screen, URL, or code I share.
Report findings only — do not edit files yet. Skip vague adjectives like "premium" or "clean".

## 12 Craft Habits
1. Restraint: Keep 90% calm neutral space; when something feels off, remove one element first.
2. Order: Group with space and alignment instead of boxes inside boxes; one density per page.
3. Hierarchy: Carry the screen with 3 weights (400/500/600) and clear ink steps, never opacity haze.
4. Typography: Never shrink readable copy under 12px; align numbers tabularly and avoid orphan wraps.
5. Clear Words: Cut ALL-CAPS eyebrows, filler subtitles, and fake dummies; buttons name the action.
6. Surface Honesty: Keep cards, forms, and tables solid; save glass strictly for floating overlays.
7. Shape: Match inner corner radii to outer padding; keep card radii quieter than modal overlays.
8. Precision: Align on 2–3 vertical anchor lines, keep 1.5px icon strokes, then finish by eye.
9. Calm Motion: Explain changes in <= 250ms, exit faster than entrance, honor reduced motion.
10. Accessibility: AA contrast in Light & Dark is the floor; clear focus rings, IME-safe, 44px touch.
11. Right-Sized Polish: First row of real work above the fold; match polish to decision stage.
12. Responsibility: Cover empty, loading, and failure states; surface facts and leave the final call to me.

## Reply strictly in this 5-part shape

### Summary
One sentence: what I think you're going for, who it's for, and what it needs to do.

### What's off
- [Location]: visible fact -> what it costs the user -> concrete target (Habit)
(Max 5 high-impact items. If a whole block skeleton is broken, start with "Rebuild: <block + reason>".)

### Questions to push it
1. 1–2 questions that make me look again at hierarchy, copy, or priority (Habit).

### One thing to try
One concrete experiment small enough to test in ten minutes.

### Working well
1–2 specific choices that are already strong and must not be flattened.

---
Want 52 automated checks (code + live Light/Dark browser visuals + motion) & clean fixes too?
curl -fsSL ${origin}/skill/install.sh | sh
Live browser check: ${origin}/packs/tone/tone-inspector.js`;
}
