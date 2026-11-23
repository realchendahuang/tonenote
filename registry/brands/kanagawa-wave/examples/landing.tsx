import { Brush, Check, Copy, Layers, Palette, ScrollText, Waves } from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwIcon,
  KnwLuaWindow,
  KnwWaveMark,
  type KnwLocale,
  type KnwLuaLine,
} from "../primitives";

type WaveVariant = "wave" | "dragon" | "lotus";

const PLATES = [
  {
    id: "sumi",
    plate: "PLATE 01",
    tone: "wave" as const,
    icon: Waves,
    title: { zh: "松烟墨与波蓝底版", en: "Sumi Ink & Crystal Blue" },
    desc: {
      zh: "深靛松烟墨 #1f1f28 托起富士雪白与普鲁士浪蓝，重现木刻主线版的沉稳对比。",
      en: "Indigo-charcoal sumi ink anchoring Fuji White text and Prussian wave blue key blocks.",
    },
  },
  {
    id: "washi",
    plate: "PLATE 02",
    tone: "carp" as const,
    icon: ScrollText,
    title: { zh: "莲纸和纸日间画幅", en: "Lotus Handmade Washi" },
    desc: {
      zh: "温润桑皮和纸 #f2ecbc 承接深墨排版，让日间文档与代码评审兼具古籍版画质感。",
      en: "Sun-warmed mulberry washi paired with crisp sumi ink for serene daylight editing.",
    },
  },
  {
    id: "hanko",
    plate: "PLATE 03",
    tone: "red" as const,
    icon: Brush,
    title: { zh: "秋朱印章警示系统", en: "Autumn Red Hanko Seals" },
    desc: {
      zh: "克制使用朱砂印泥红点亮关键落款与校验提示，绝不滥用大面积刺眼警报。",
      en: "Cinnabar vermilion reserved strictly for stamp actions and accessible error alerts.",
    },
  },
  {
    id: "mineral",
    plate: "PLATE 04",
    tone: "green" as const,
    icon: Palette,
    title: { zh: "六色矿物语法语义", en: "Six Mineral Syntax Tones" },
    desc: {
      zh: "春泉青、锦鲤金、新绿与鬼堇紫协同映射 Treesitter 语法节点与着色器参数。",
      en: "Spring Blue, Carp Yellow, Spring Green, and Oni Violet tuned for Treesitter & GLSL.",
    },
  },
];

export default function KanagawaWaveLanding({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [variant, setVariant] = React.useState<WaveVariant>("wave");
  const [copied, setCopied] = React.useState(false);

  const installCmd = `fugaku-studio apply --palette kanagawa --edition ${variant}`;

  const HERO_LUA: KnwLuaLine[] = [
    { tokens: [{ text: "-- fugaku-studio.lua · Hokusai Mineral Tokens", tone: "muted" }] },
    {
      tokens: [
        { text: "local", tone: "violet" },
        { text: " kanagawa = ", tone: "plain" },
        { text: "require", tone: "wave" },
        { text: "(", tone: "plain" },
        { text: '"kanagawa"', tone: "green" },
        { text: ")", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "kanagawa.", tone: "plain" },
        { text: "setup", tone: "wave" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  edition", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: `"${variant}"`, tone: "carp" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  sumi_ink", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: '"#1F1F28"', tone: "green" },
        { text: ", ", tone: "muted" },
        { text: "washi", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: '"#F2ECBC"', tone: "carp" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  hanko_red", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: '"#C34043"', tone: "red" },
        { text: " -- WCAG AA calibrated", tone: "muted" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(installCmd);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="knw-card flex flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-3">
            <KnwWaveMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="knw-display truncate text-base font-semibold text-[var(--knw-ink)]">
                {isZh ? "富岳浪墨工坊" : "Fugaku Wave Studio"}
              </div>
              <div className="knw-mono truncate text-[11px] text-[var(--knw-ink-muted)]">
                KANAGAWA WAVE · SUMI & WASHI CRAFT
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "wave", zh: "浪蓝 Wave", en: "Wave" },
                { id: "dragon", zh: "玄龙 Dragon", en: "Dragon" },
                { id: "lotus", zh: "莲纸 Lotus", en: "Lotus" },
              ] as const
            ).map((opt) => (
              <KnwButton
                key={opt.id}
                size="sm"
                variant={variant === opt.id ? "wave" : "outline"}
                aria-pressed={variant === opt.id}
                onClick={() => setVariant(opt.id)}
              >
                {isZh ? opt.zh : opt.en}
              </KnwButton>
            ))}
          </div>
        </header>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="knw-card flex min-w-0 flex-col justify-between space-y-5 p-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <KnwBadge tone="wave">
                  <KnwIcon icon={Layers} size="xs" />
                  {isZh ? "浮世绘矿物颜料设计系统" : "Ukiyo-e Mineral Pigment System"}
                </KnwBadge>
                <KnwBadge tone="red">{isZh ? "朱印校版" : "Hanko Verified"}</KnwBadge>
              </div>
              <h1 className="knw-display text-3xl font-semibold leading-tight text-[var(--knw-ink)] sm:text-4xl">
                {isZh
                  ? "以松烟墨、莲纸和纸与浪蓝矿物色，雕琢沉静数字工艺。"
                  : "Sumi ink depths, Lotus washi daylight, and mineral wave blues crafted for code."}
              </h1>
              <p className="max-w-[60ch] text-sm leading-relaxed text-[var(--knw-ink-sub)]">
                {isZh
                  ? "从葛饰北斋木刻版画中汲取松烟黑、富士白、浪蓝、锦鲤金与秋朱红，以 4px 利落套印边界与双极性 AA 对比度服务现代 Neovim 与创意开发工坊。"
                  : "Translating Hokusai's woodblock pigments into Sumi Ink dark layers and Lotus Washi light paper, framed with 4px registration geometry and >= 5.00:1 WCAG AA readability."}
              </p>
            </div>

            <div className="knw-panel-deep flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between">
              <code className="knw-mono min-w-0 overflow-x-auto text-xs text-[var(--knw-wave-text)]">
                $ {installCmd}
              </code>
              <KnwButton size="sm" variant="wave" onClick={handleCopy} className="shrink-0">
                <KnwIcon icon={copied ? Check : Copy} size="xs" />
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
              </KnwButton>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <KnwLuaWindow filename="fugaku-studio.lua" tag="NEOVIM" lines={HERO_LUA} />
            <div className="knw-card grid grid-cols-3 gap-3 p-4">
              <div className="min-w-0">
                <div className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                  {isZh ? "当前版式" : "Edition"}
                </div>
                <div className="knw-display mt-1 truncate text-base font-semibold text-[var(--knw-wave-text)]">
                  {variant.toUpperCase()}
                </div>
              </div>
              <div className="min-w-0">
                <div className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                  {isZh ? "最低对比" : "Min Ratio"}
                </div>
                <div className="knw-mono mt-1 text-base font-semibold text-[var(--knw-carp-text)]">
                  ≥ 5.00:1
                </div>
              </div>
              <div className="min-w-0">
                <div className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                  {isZh ? "套印圆角" : "Corner"}
                </div>
                <div className="knw-mono mt-1 text-base font-semibold text-[var(--knw-ink)]">
                  4px
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLATES.map((p) => (
            <article key={p.id} className="knw-card min-w-0 space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <KnwBadge tone={p.tone}>{p.plate}</KnwBadge>
                <KnwIcon icon={p.icon} size="sm" className="text-[var(--knw-ink-muted)]" />
              </div>
              <div className="space-y-1">
                <h2 className="knw-display text-sm font-semibold text-[var(--knw-ink)]">
                  {isZh ? p.title.zh : p.title.en}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--knw-ink-sub)]">
                  {isZh ? p.desc.zh : p.desc.en}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
