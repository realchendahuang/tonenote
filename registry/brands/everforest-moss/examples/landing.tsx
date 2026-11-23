import { Check, CloudRain, Copy, Droplets, Leaf, Sprout, Trees } from "lucide-react";
import * as React from "react";
import {
  EvfBadge,
  EvfButton,
  EvfHerbariumMark,
  EvfIcon,
  EvfYamlWindow,
  type EvfLocale,
  type EvfYamlLine,
} from "../primitives";

type CanopyDensity = "soft" | "medium" | "hard";

const SPECIMEN_CARDS = [
  {
    id: "sphagnum",
    code: "BRY-104",
    humidity: "92% RH",
    tone: "sage" as const,
    icon: Sprout,
    title: { zh: "泥炭藓属 · 雾林地被", en: "Sphagnum Cloud-Forest Carpet" },
    desc: {
      zh: "高保水细胞结构锁住清晨薄雾，呈现 Everforest 最标志性的鼠尾草灰绿。",
      en: "Hyaline water-holding cells capture morning mist in Everforest's signature soft sage.",
    },
  },
  {
    id: "leucobryum",
    code: "BRY-118",
    humidity: "86% RH",
    tone: "aqua" as const,
    icon: Droplets,
    title: { zh: "白发藓 · 溪岸青苔枕", en: "Leucobryum Creek Cushion" },
    desc: {
      zh: "散射林荫下泛起柔和青碧光泽，如同长时间编码时毫不刺眼的林泉青语义色。",
      en: "Diffused creek-side aqua tones engineered for glare-free syntax keys and badges.",
    },
  },
  {
    id: "polytrichum",
    code: "BRY-127",
    humidity: "74% RH",
    tone: "yellow" as const,
    icon: Leaf,
    title: { zh: "金发藓 · 枯叶暖金层", en: "Polytrichum Amber Canopy" },
    desc: {
      zh: "孢蒴成熟时透出温暖琥珀金，点亮长文批注与羊皮纸浅色画布。",
      en: "Warm ochre spore capsules illuminating margin notes across soft parchment light mode.",
    },
  },
  {
    id: "marchantia",
    code: "BRY-142",
    humidity: "88% RH",
    tone: "red" as const,
    icon: CloudRain,
    title: { zh: "地钱 · 赤陶岩缝样本", en: "Marchantia Terracotta Cliff" },
    desc: {
      zh: "湿润红砂岩畔的赤陶边缘为错误边界提供温和而清晰的视觉锚点。",
      en: "Damp sandstone terracotta provides calm, unmistakable validation alert contrast.",
    },
  },
];

export default function EverforestMossLanding({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [density, setDensity] = React.useState<CanopyDensity>("medium");
  const [copied, setCopied] = React.useState(false);

  const cliCmd = `bryophyte-vault init --theme everforest-moss --contrast ${density}`;

  const HERO_YAML: EvfYamlLine[] = [
    { tokens: [{ text: "# bryophyte-vault.yaml · Eye-Comfort Moss", tone: "muted" }] },
    {
      tokens: [
        { text: "herbarium", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: '"Bryophyte Field Notes"', tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "background_profile", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${density}"`, tone: "yellow" },
      ],
    },
    {
      tokens: [
        { text: "dark_canvas", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: '"#2D353B"', tone: "orange" },
        { text: "  # warm pine charcoal", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "light_canvas", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: '"#FDF6E3"', tone: "yellow" },
        { text: "  # soft parchment", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "wcag_verified", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: "true", tone: "purple" },
      ],
    },
  ];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(cliCmd);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="evf-card flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <EvfHerbariumMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="evf-display truncate text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "苔原标本志 · 护眼知识库" : "Bryophyte Field Herbarium"}
              </div>
              <div className="evf-mono truncate text-[11px] text-[var(--evf-ink-muted)]">
                EVERFOREST MOSS · EYE-COMFORT ARCHIVE
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "soft", zh: "柔雾 Soft", en: "Soft" },
                { id: "medium", zh: "林荫 Medium", en: "Medium" },
                { id: "hard", zh: "深松 Hard", en: "Hard" },
              ] as const
            ).map((opt) => (
              <EvfButton
                key={opt.id}
                size="sm"
                variant={density === opt.id ? "sage" : "outline"}
                aria-pressed={density === opt.id}
                onClick={() => setDensity(opt.id)}
              >
                {isZh ? opt.zh : opt.en}
              </EvfButton>
            ))}
          </div>
        </header>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="evf-card flex min-w-0 flex-col justify-between space-y-5 p-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <EvfBadge tone="sage">
                  <EvfIcon icon={Trees} size="xs" />
                  {isZh ? "久看不倦的林地苔藓美学" : "Glare-Free Forest Floor System"}
                </EvfBadge>
                <EvfBadge tone="aqua">{isZh ? "全态 AA >= 4.57:1" : "WCAG AA >= 4.57:1"}</EvfBadge>
              </div>
              <h1 className="evf-display text-3xl font-semibold leading-tight text-[var(--evf-ink)] sm:text-4xl">
                {isZh
                  ? "把炭松绿意与羊皮纸温润带回屏幕，让长时阅读如漫步林荫。"
                  : "Warm charcoal-pine nights and parchment days crafted for gentle, lasting focus."}
              </h1>
              <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--evf-ink-sub)]">
                {isZh
                  ? "Everforest Moss 舍弃刺眼蓝光与高饱和霓虹，以鼠尾草绿、林泉青、枯叶黄与赤陶红构建舒缓稳定的层次，在深夜与日间都保持平顺柔和的视觉呼吸。"
                  : "Replacing cold black screens and clinical white pages, Everforest Moss pairs muted sage, aqua, amber leaf, and terracotta across dark charcoal-pine and warm field parchment."}
              </p>
            </div>

            <div className="evf-panel-deep flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <code className="evf-mono min-w-0 overflow-x-auto text-xs text-[var(--evf-sage-text)]">
                $ {cliCmd}
              </code>
              <EvfButton size="sm" variant="sage" onClick={handleCopy} className="shrink-0">
                <EvfIcon icon={copied ? Check : Copy} size="xs" />
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
              </EvfButton>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <EvfYamlWindow filename="bryophyte-vault.yaml" tag="BASE16" lines={HERO_YAML} />
            <div className="evf-card grid grid-cols-3 gap-3 p-4">
              <div className="min-w-0">
                <div className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                  {isZh ? "对比档位" : "Profile"}
                </div>
                <div className="evf-display mt-1 truncate text-base font-semibold text-[var(--evf-sage-text)]">
                  {density.toUpperCase()}
                </div>
              </div>
              <div className="min-w-0">
                <div className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                  {isZh ? "林地湿度" : "Canopy RH"}
                </div>
                <div className="evf-mono mt-1 text-base font-semibold text-[var(--evf-aqua-text)]">
                  88%
                </div>
              </div>
              <div className="min-w-0">
                <div className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                  {isZh ? "馆藏标本" : "Specimens"}
                </div>
                <div className="evf-mono mt-1 text-base font-semibold text-[var(--evf-ink)]">
                  148
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIMEN_CARDS.map((card) => (
            <article key={card.id} className="evf-card min-w-0 space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <EvfBadge tone={card.tone}>{card.code}</EvfBadge>
                <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                  {card.humidity}
                </span>
              </div>
              <div className="space-y-1">
                <h2 className="evf-display text-sm font-semibold text-[var(--evf-ink)]">
                  {isZh ? card.title.zh : card.title.en}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                  {isZh ? card.desc.zh : card.desc.en}
                </p>
              </div>
              <div className="flex items-center gap-1.5 border-t border-[var(--evf-rule-faint)] pt-2.5 text-[11px] text-[var(--evf-ink-muted)]">
                <EvfIcon icon={card.icon} size="xs" className="text-[var(--evf-sage-text)]" />
                <span>{isZh ? "已压制归档" : "Pressed & Cataloged"}</span>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
