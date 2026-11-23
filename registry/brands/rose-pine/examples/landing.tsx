import { BookOpen, Check, Copy, Feather, Moon, Sparkles, Trees } from "lucide-react";
import * as React from "react";
import {
  RpnAtelierMark,
  RpnBadge,
  RpnButton,
  RpnCssWindow,
  RpnIcon,
  RpnMoodPicker,
  rpnMoodClass,
  type RpnCssLine,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

const EDITIONS = [
  {
    id: "main-css",
    code: "VOL. 01",
    tone: "love" as const,
    icon: Moon,
    title: { zh: "Main 暮紫代码诗集", en: "Main Twilight Stylesheet" },
    desc: {
      zh: "深紫黑画布托起玫瑰红与暖金语法高亮，深夜写作数小时依然柔润无刺眼。",
      en: "Plum-charcoal velvet canvas with muted Love and Gold syntax highlights built for late-night writing.",
    },
  },
  {
    id: "dawn-paper",
    code: "VOL. 02",
    tone: "gold" as const,
    icon: BookOpen,
    title: { zh: "Dawn 晨纸慢读版式", en: "Dawn Parchment Reader" },
    desc: {
      zh: "温润未漂白羊皮纸底色配鸢尾深灰墨字，让日间代码评审如同翻阅独立纸刊。",
      en: "Unbleached cream parchment inked in deep iris-slate so daylight reviews read like indie print.",
    },
  },
  {
    id: "pine-tokens",
    code: "VOL. 03",
    tone: "pine" as const,
    icon: Trees,
    title: { zh: "天然松青变量系统", en: "Natural Pine CSS Tokens" },
    desc: {
      zh: "零依赖纯 CSS 自定义属性，自动在深浅极性间映射 AA 级可读前景与实心按钮。",
      en: "Zero-dependency CSS custom properties mapping AA-verified text and fills across light and dark.",
    },
  },
  {
    id: "soho-prose",
    code: "VOL. 04",
    tone: "iris" as const,
    icon: Feather,
    title: { zh: "苏荷混排字韵方案", en: "Soho Serif × Mono Rhythm" },
    desc: {
      zh: "Fraunces 光学衬线刊头、DM Sans 双语正文与 JetBrains Mono 精确互补。",
      en: "Fraunces optical headings balanced with airy DM Sans prose and tabular JetBrains Mono buffers.",
    },
  },
];

export default function RosePineLanding({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("love");
  const [copied, setCopied] = React.useState(false);

  const installCmd = `npx soho-pine-press init --variant main-dawn --mood ${mood}`;

  const HERO_CSS: RpnCssLine[] = [
    { tokens: [{ text: "/* soho-pine.css · low-saturation poetic tokens */", tone: "muted" }] },
    {
      tokens: [
        { text: ":root", tone: "iris" },
        { text: " { ", tone: "plain" },
        { text: "--dawn-base", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: "#faf4ed", tone: "gold" },
        { text: "; }", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: ".dark", tone: "iris" },
        { text: " { ", tone: "plain" },
        { text: "--main-base", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: "#191724", tone: "rose" },
        { text: "; }", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: ".atelier-active", tone: "pine" },
        { text: " {", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  --mood", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: `"${mood}"`, tone: "accent" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --contrast-floor", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: '"WCAG 2.1 AA (>= 5.08:1)"', tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(installCmd);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="rpn-card flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <RpnAtelierMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="rpn-display truncate text-base font-semibold text-[var(--rpn-ink)]">
                {isZh ? "松风诗社工作台" : "Soho Pine Atelier"}
              </div>
              <div className="rpn-mono truncate text-[11px] text-[var(--rpn-ink-muted)]">
                ALL NATURAL PINE · ROSÉ PINE
              </div>
            </div>
          </div>
          <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
        </header>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rpn-card flex min-w-0 flex-col justify-between space-y-5 p-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <RpnBadge tone="accent">
                  <RpnIcon icon={Sparkles} size="xs" />
                  {isZh ? "诗意低饱和文人开发美学" : "Poetic Low-Saturation Dev Craft"}
                </RpnBadge>
                <RpnBadge tone="foam">Main · Dawn</RpnBadge>
              </div>
              <h1 className="rpn-display text-3xl font-semibold leading-tight text-[var(--rpn-ink)] sm:text-4xl">
                {isZh
                  ? "天然松韵、丝绒暮紫与晨纸温柔，让写代码回归书房心境。"
                  : "All natural pine, velvet twilight, and warm dawn parchment for unhurried craft."}
              </h1>
              <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--rpn-ink-sub)]">
                {isZh
                  ? "以 Rosé Pine Main 深邃暗紫与 Dawn 暖羊皮纸为双极底座，配合玫瑰红、松青、浪沫、暖金与鸢尾五色低饱和语义色板，让长篇文稿与样式表同样沉静耐看。"
                  : "Anchored in Rosé Pine Main dark surfaces and Dawn parchment light mode, five muted poetic pigments carry focus rings, code syntax, and editorial accents without visual noise."}
              </p>
            </div>

            <div className="rpn-panel-deep flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <code className="rpn-mono min-w-0 overflow-x-auto text-xs text-[var(--rpn-accent-text)]">
                $ {installCmd}
              </code>
              <RpnButton size="sm" variant="accent" onClick={handleCopy} className="shrink-0">
                <RpnIcon icon={copied ? Check : Copy} size="xs" />
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
              </RpnButton>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <RpnCssWindow filename="soho-pine.css" tag="LIVE MOOD" lines={HERO_CSS} />
            <div className="rpn-card grid grid-cols-3 gap-3 p-4">
              <div className="min-w-0">
                <div className="rpn-mono text-[11px] text-[var(--rpn-ink-muted)]">
                  {isZh ? "当前主调" : "Mood"}
                </div>
                <div className="rpn-display mt-1 truncate text-base font-semibold text-[var(--rpn-accent-text)]">
                  {mood.toUpperCase()}
                </div>
              </div>
              <div className="min-w-0">
                <div className="rpn-mono text-[11px] text-[var(--rpn-ink-muted)]">
                  {isZh ? "极性对比" : "Contrast"}
                </div>
                <div className="rpn-mono mt-1 text-base font-semibold text-[var(--rpn-ink)]">
                  ≥ 5.08:1
                </div>
              </div>
              <div className="min-w-0">
                <div className="rpn-mono text-[11px] text-[var(--rpn-ink-muted)]">
                  {isZh ? "圆角规格" : "Radius"}
                </div>
                <div className="rpn-mono mt-1 text-base font-semibold text-[var(--rpn-foam-text)]">
                  12px
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {EDITIONS.map((ed) => (
            <article key={ed.id} className="rpn-card min-w-0 space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <RpnBadge tone={ed.tone}>{ed.code}</RpnBadge>
                <RpnIcon icon={ed.icon} size="sm" className="text-[var(--rpn-ink-muted)]" />
              </div>
              <div className="space-y-1">
                <h2 className="rpn-display text-sm font-semibold text-[var(--rpn-ink)]">
                  {isZh ? ed.title.zh : ed.title.en}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--rpn-ink-sub)]">
                  {isZh ? ed.desc.zh : ed.desc.en}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
