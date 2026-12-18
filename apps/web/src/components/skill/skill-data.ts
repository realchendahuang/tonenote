import {
  type Locale,
  TONE_P0_PRINCIPLES,
  TONE_P1_PRINCIPLES,
  TONE_PRINCIPLES,
  TONE_PRINCIPLES_CHARTER,
  type TonePrinciple,
  type TonePrincipleId,
  type TonePrincipleTier,
} from "@tonenote/core";
import { isChineseLocale } from "@/lib/i18n";

export type SkillHabitIconKey = TonePrincipleId;
export type SkillPrincipleTier = TonePrincipleTier;

export interface SkillHabit extends TonePrinciple {
  readonly zhLine: string;
  readonly enLine: string;
}

function toSkillHabit(principle: TonePrinciple): SkillHabit {
  return {
    ...principle,
    zhLine: principle.zhRule,
    enLine: principle.enRule,
  };
}

export const SKILL_PRINCIPLES_CHARTER = TONE_PRINCIPLES_CHARTER;
export const SKILL_P0_PRINCIPLES: readonly SkillHabit[] = TONE_P0_PRINCIPLES.map(toSkillHabit);
export const SKILL_P1_PRINCIPLES: readonly SkillHabit[] = TONE_P1_PRINCIPLES.map(toSkillHabit);
export const SKILL_HABITS: readonly SkillHabit[] = TONE_PRINCIPLES.map(toSkillHabit);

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
    const p0Lines = TONE_P0_PRINCIPLES.map(
      (principle) =>
        `${principle.index + 1}. [${principle.code}] ${principle.zhName}：${principle.zhRule}`
    ).join("\n");
    const p1Lines = TONE_P1_PRINCIPLES.map(
      (principle) =>
        `${principle.index + 1}. [${principle.code}] ${principle.zhName}：${principle.zhRule}`
    ).join("\n");

    return `# Tone UI 界面评审（12 条核心原则 · 任意项目免安装直接用）

请充当一位审美在线、说人话的产品设计师来审我发给你的界面（截图、网址或代码）。
只提意见、先别改文件。禁止使用“不够高级”“不够精致”这类空词。

> 冲突裁决：${TONE_PRINCIPLES_CHARTER.zh}

## P0 · 最高公理（始终遵循 · 冲突时优先）
${p0Lines}

## P1 · 工艺守则（52 项自动检查）
${p1Lines}

## 请严格按这 5 段回复

### 这页想干嘛
一句话复述你理解的目标用户、场景和首屏核心任务（先确认没误解再挑刺）。

### 哪几处不对
- [位置]：肉眼可见的事实 → 会让用户付出什么代价 → 具体改到什么样（对应原则编号，如 P0-02）
（最多列 5 条最值钱的问题；如果整块骨架歪了，第一条先写“建议重排：<区块+原因>”。）

### 值得你想想的问题
1. 1–2 个把优先级或取舍交回给我判断的尖锐问题（对应原则编号）。

### 一个 10 分钟小实验
给一个几分钟就能试出来的最小改动，看看画面是不是立刻清爽一大截。

### 做得好的地方（别改坏）
1–2 处已经很稳的设计决定，后面修改时必须保留。

---
需要顺手跑 52 项自动检查或自动改代码：
curl -fsSL ${origin}/skill/install.sh | sh
浏览器即查任意网页：${origin}/packs/tone/tone-inspector.js`;
  }

  const p0Lines = TONE_P0_PRINCIPLES.map(
    (principle) =>
      `${principle.index + 1}. [${principle.code}] ${principle.enName}: ${principle.enRule}`
  ).join("\n");
  const p1Lines = TONE_P1_PRINCIPLES.map(
    (principle) =>
      `${principle.index + 1}. [${principle.code}] ${principle.enName}: ${principle.enRule}`
  ).join("\n");

  return `# Tone UI Design Review (12 Core Principles · Works on Any Stack)

Act as a candid, plain-speaking interface designer reviewing the screen, URL, or code I share.
Report findings only — do not edit files yet. Skip vague adjectives like "premium" or "clean".

> Conflict Precedence: ${TONE_PRINCIPLES_CHARTER.en}

## P0 · Supreme Axioms (Always Obey)
${p0Lines}

## P1 · Craft & Resilience Rules (52 Automated Checks)
${p1Lines}

## Reply strictly in this 5-part shape

### Summary
One sentence: what I think you're going for, who it's for, and what it needs to do.

### What's off
- [Location]: visible fact -> what it costs the user -> concrete target (cite principle code, e.g. P0-02)
(Max 5 high-impact items. If a whole block skeleton is broken, start with "Rebuild: <block + reason>".)

### Questions to push it
1. 1–2 questions that make me look again at hierarchy, copy, or priority (cite principle code).

### One thing to try
One concrete experiment small enough to test in ten minutes.

### Working well
1–2 specific choices that are already strong and must not be flattened.

---
Want 52 automated checks (code + live Light/Dark browser visuals + motion) & clean fixes too?
curl -fsSL ${origin}/skill/install.sh | sh
Live browser check: ${origin}/packs/tone/tone-inspector.js`;
}
