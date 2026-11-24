import {
  Brush,
  Check,
  Copy,
  Eye,
  Layers,
  Palette,
  ScrollText,
  Sparkles,
  Waves,
} from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwEditionStrip,
  KnwHankoSeal,
  KnwIcon,
  KnwKentoCard,
  KnwLuaWindow,
  KnwWaveMark,
  KnwWoodblockPlate,
  type KnwEdition,
  type KnwLocale,
  type KnwLuaLine,
  type KnwPlateLayers,
} from "../primitives";

const MINERAL_RECIPES = [
  {
    id: "crystal-blue",
    plate: "BLOCK 01",
    kanji: "浪藍",
    hexDark: "#7e9cd8",
    hexLight: "#355387",
    tone: "wave" as const,
    icon: Waves,
    title: { zh: "波蓝 · Crystal Blue", en: "Crystal Blue" },
    origin: { zh: "江户柏林普鲁士蓝", en: "Edo Prussian Wave Blue" },
    desc: {
      zh: "承接葛饰北斋引入的普鲁士深蓝，在 Neovim 中负责函数调用、主焦点边框与波浪主按钮。",
      en: "Channels Hokusai's imported Prussian blue across Lua function calls, focus outlines, and primary controls.",
    },
  },
  {
    id: "carp-yellow",
    plate: "BLOCK 02",
    kanji: "錦金",
    hexDark: "#e6c384",
    hexLight: "#73560d",
    tone: "carp" as const,
    icon: Sparkles,
    title: { zh: "锦鲤金 · Carp Yellow", en: "Carp Yellow" },
    origin: { zh: "雌黄矿物暖金", en: "Orpiment Harvest Gold" },
    desc: {
      zh: "温润不刺眼的矿物暖金，点亮江户月轮、标识符常量与莲纸浅色下的书签批注。",
      en: "Soft mineral ochre illuminating harvest-moon highlights, identifiers, and daylight marginalia.",
    },
  },
  {
    id: "autumn-red",
    plate: "BLOCK 03",
    kanji: "秋朱",
    hexDark: "#c34043",
    hexLight: "#a82d3e",
    tone: "red" as const,
    icon: Brush,
    title: { zh: "秋朱红 · Autumn Red", en: "Autumn Red" },
    origin: { zh: "辰砂印泥朱红", en: "Cinnabar Hanko Vermilion" },
    desc: {
      zh: "克制如画幅角落一寸朱印，专司诊断错误边界、危险操作与落款校版印鉴。",
      en: "Disciplined like a single corner hanko stamp—reserved strictly for errors and proof sign-offs.",
    },
  },
  {
    id: "spring-blue",
    plate: "BLOCK 04",
    kanji: "春青",
    hexDark: "#7fb4ca",
    hexLight: "#275469",
    tone: "spring" as const,
    icon: Layers,
    title: { zh: "春泉青 · Spring Blue", en: "Spring Blue" },
    origin: { zh: "浪花飞沫天青", en: "Sea-Spray Mineral Cyan" },
    desc: {
      zh: "清冽如冲浪飞沫，用于对象属性字段、遥测读数与木刻套色次级层次。",
      en: "Cool cresting spray tint differentiating object fields, telemetry readouts, and secondary tags.",
    },
  },
  {
    id: "spring-green",
    plate: "BLOCK 05",
    kanji: "新緑",
    hexDark: "#98bb6c",
    hexLight: "#456124",
    tone: "green" as const,
    icon: ScrollText,
    title: { zh: "新绿 · Spring Green", en: "Spring Green" },
    origin: { zh: "石绿松叶矿彩", en: "Malachite Pine Green" },
    desc: {
      zh: "低饱和石绿矿物色，负责字符串字面量、Git 新增行与套印校验通过态。",
      en: "Calm malachite green encoding string literals, Git additions, and verified proofing passes.",
    },
  },
  {
    id: "oni-violet",
    plate: "BLOCK 06",
    kanji: "鬼菫",
    hexDark: "#957fb8",
    hexLight: "#5d437d",
    tone: "violet" as const,
    icon: Palette,
    title: { zh: "鬼堇紫 · Oni Violet", en: "Oni Violet" },
    origin: { zh: "江户夜雾堇紫", en: "Twilight Edo Iris Violet" },
    desc: {
      zh: "融合松烟夜气的沉静紫调，标示控制流关键字与高阶语法结构而不夺目。",
      en: "Twilight iris pigment tuned for control-flow keywords and statement delimiters without neon glare.",
    },
  },
];

export default function KanagawaWaveLanding({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [edition, setEdition] = React.useState<KnwEdition>("wave");
  const [plates, setPlates] = React.useState<KnwPlateLayers>({
    sumi: true,
    wave: true,
    carp: true,
    hanko: true,
  });
  const [copied, setCopied] = React.useState(false);

  const activePlateCount = Object.values(plates).filter(Boolean).length;
  const setupCmd = `nvim --cmd "colorscheme kanagawa-${edition}"`;

  const togglePlate = (key: keyof KnwPlateLayers) => {
    setPlates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const HERO_LUA: KnwLuaLine[] = [
    { tokens: [{ text: "-- ~/.config/nvim/lua/plugins/kanagawa.lua", tone: "muted" }] },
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
        { text: "  compile", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "surimi" },
        { text: ", ", tone: "muted" },
        { text: "undercurl", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "surimi" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  theme", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: `"${edition}"`, tone: "carp" },
        { text: ", -- wave | dragon | lotus", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  plates_active", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(activePlateCount), tone: "sakura" },
        { text: ", -- sumi · wave · carp · hanko", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  background", tone: "spring" },
        { text: " = { ", tone: "plain" },
        { text: "dark", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"wave"', tone: "green" },
        { text: ", ", tone: "muted" },
        { text: "light", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"lotus"', tone: "carp" },
        { text: " },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(setupCmd);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-7 px-4 py-6 sm:px-6 sm:py-9">
        {/* 1. Edo Woodblock Printmaking Masthead */}
        <header className="knw-kento-frame flex flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <KnwWaveMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="knw-display truncate text-lg font-semibold text-[var(--knw-ink)]">
                  {isZh ? "富岳浪墨工坊" : "Fugaku Wave Printmaking Studio"}
                </span>
                <KnwHankoSeal label="浪墨" size="sm" />
              </div>
              <div className="knw-mono truncate text-[11px] tracking-[0.08em] text-[var(--knw-ink-muted)]">
                UKIYOE MINERAL STUDIO · FUGAKU ARCHIVE · VIEW NO. 36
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
                variant={edition === opt.id ? "wave" : "outline"}
                aria-pressed={edition === opt.id}
                onClick={() => setEdition(opt.id)}
              >
                {isZh ? opt.zh : opt.en}
              </KnwButton>
            ))}
          </div>
        </header>

        {/* 2. Hero Woodblock Gallery Stage: Editorial Cartouche + Live 4-Plate SVG Print */}
        <section className="knw-kento-frame p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="knw-cartouche knw-mono px-2.5 py-1 text-[10.5px] font-bold tracking-[0.12em] text-[var(--knw-ink)]">
                  {isZh ? "富岳三十六景 · 矿物色谱" : "THIRTY-SIX VIEWS · MINERAL EDITION"}
                </span>
                <KnwBadge tone="red">{isZh ? "四道樱木套版" : "4-BLOCK REGISTRATION"}</KnwBadge>
              </div>

              <h1 className="knw-display text-3xl leading-[1.12] font-semibold text-[var(--knw-ink)] sm:text-[2.6rem]">
                {isZh
                  ? "以松烟深墨、普鲁士浪蓝与莲纸和纸，刻录沉静的数字版画。"
                  : "Sumi ink depths, Prussian wave blues, and warm Lotus washi carved for long craft."}
              </h1>

              <p className="max-w-[58ch] text-sm leading-relaxed text-[var(--knw-ink-sub)]">
                {isZh
                  ? "源自葛饰北斋《神奈川冲浪里》的矿物颜料秩序：松烟墨 #1f1f28 托起富士白正文，莲纸 #f2ecbc 承接日间阅读，朱红印章克制落款。点击下方四块木刻分色版，实时检视每一道套印如何构成整幅画卷。"
                  : "Rooted in Katsushika Hokusai's mineral pigment discipline: Sumi Ink (#1f1f28) grounds Fuji White prose, Lotus Washi (#f2ecbc) restores paper daylight, and cinnabar hanko stamps stay strictly disciplined. Toggle the four woodblock color plates below."}
              </p>

              {/* Interactive 4-Block Ink Separation Controls */}
              <div className="knw-panel-deep space-y-2.5 p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="knw-mono font-semibold text-[var(--knw-carp-text)] uppercase">
                    {isZh ? "实时套色木刻分版开关" : "LIVE WOODBLOCK COLOR-PLATE TOGGLES"}
                  </span>
                  <span className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                    {activePlateCount} / 4 {isZh ? "版已落墨" : "INKED"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { key: "sumi", zh: "01 松烟主线版", en: "01 Sumi Key Block" },
                      { key: "wave", zh: "02 普鲁士浪蓝版", en: "02 Prussian Wave" },
                      { key: "carp", zh: "03 锦鲤月色版", en: "03 Carp Moon Wash" },
                      { key: "hanko", zh: "04 秋朱落款印", en: "04 Autumn Hanko" },
                    ] as const
                  ).map((blk) => (
                    <KnwButton
                      key={blk.key}
                      size="sm"
                      variant={plates[blk.key] ? "surface" : "outline"}
                      aria-pressed={plates[blk.key]}
                      onClick={() => togglePlate(blk.key)}
                      className="justify-between"
                    >
                      <span className="truncate">{isZh ? blk.zh : blk.en}</span>
                      <KnwIcon
                        icon={Eye}
                        size="xs"
                        className={
                          plates[blk.key]
                            ? "text-[var(--knw-wave-text)]"
                            : "text-[var(--knw-ink-muted)] opacity-50"
                        }
                      />
                    </KnwButton>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <KnwButton
                  variant="hanko"
                  onClick={() => setPlates({ sumi: true, wave: true, carp: true, hanko: true })}
                >
                  <KnwIcon icon={Brush} size="xs" />
                  {isZh ? "全四版套印合一" : "Register All 4 Plates"}
                </KnwButton>
                <KnwButton
                  variant="outline"
                  onClick={() =>
                    setEdition((e) => (e === "wave" ? "dragon" : e === "dragon" ? "lotus" : "wave"))
                  }
                >
                  <KnwIcon icon={Layers} size="xs" />
                  {isZh ? "切换纸版画幅" : "Cycle Paper Edition"}
                </KnwButton>
              </div>
            </div>

            {/* Right Interactive Hokusai Woodblock Print Artwork */}
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <KnwWoodblockPlate
                edition={edition}
                plates={plates}
                caption={
                  isZh ? "第三十六景 · 富岳浪墨试印版" : "PLATE XXXVI · FUGAKU MINERAL PROOF"
                }
              />
              <div className="knw-panel-deep flex flex-col gap-2.5 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
                <code className="knw-mono min-w-0 overflow-x-auto text-xs text-[var(--knw-wave-text)]">
                  $ {setupCmd}
                </code>
                <KnwButton size="sm" variant="wave" onClick={handleCopy} className="shrink-0">
                  <KnwIcon icon={copied ? Check : Copy} size="xs" />
                  {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制指令" : "Copy Cmd"}
                </KnwButton>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Authentic Tri-Edition Surface Comparator (Wave / Dragon / Lotus) */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="knw-display text-lg font-semibold text-[var(--knw-ink)]">
                {isZh ? "三套经典画幅纸底 · 实时对比" : "Three Canonical Paper Editions"}
              </h2>
              <p className="text-xs text-[var(--knw-ink-muted)]">
                {isZh
                  ? "点击任意版式即刻联动上方木刻画幅与下方 Neovim 配置窗口。"
                  : "Click any canonical Kanagawa edition to synchronize the woodblock print and Lua buffer."}
              </p>
            </div>
            <span className="knw-mono text-[11px] text-[var(--knw-carp-text)]">
              WAVE #1F1F28 · DRAGON #181616 · LOTUS #F2ECBC
            </span>
          </div>
          <KnwEditionStrip value={edition} onChange={setEdition} locale={locale} />
        </section>

        {/* 4. Six Mineral Pigments + Live Neovim Buffer */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {MINERAL_RECIPES.map((item) => (
              <article
                key={item.id}
                className="knw-card flex min-w-0 flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="knw-cartouche knw-display px-1.5 py-0.5 text-xs font-bold text-[var(--knw-ink)]">
                        {item.kanji}
                      </span>
                      <KnwBadge tone={item.tone}>{item.plate}</KnwBadge>
                    </div>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span
                        style={{ backgroundColor: item.hexDark }}
                        className="h-3.5 w-3.5 rounded-[2px] border border-[var(--knw-rule-strong)]"
                      />
                      <span
                        style={{ backgroundColor: item.hexLight }}
                        className="h-3.5 w-3.5 rounded-[2px] border border-[var(--knw-rule-strong)]"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="knw-display text-sm font-semibold text-[var(--knw-ink)]">
                      {isZh ? item.title.zh : item.title.en}
                    </h3>
                    <div className="knw-mono mt-0.5 text-[10.5px] text-[var(--knw-ink-muted)]">
                      {isZh ? item.origin.zh : item.origin.en} · {item.hexDark}
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--knw-ink-sub)]">
                    {isZh ? item.desc.zh : item.desc.en}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
            <KnwLuaWindow
              filename="kanagawa.lua"
              tag={`EDITION · ${edition.toUpperCase()}`}
              lines={HERO_LUA}
            />

            {/* Printmaker Colophon Seal Card */}
            <KnwKentoCard
              title={isZh ? "江户套印工坊落款" : "Printmaker Colophon"}
              meta="EDO ARCHIVE · NO. 36"
              hanko="定版"
            >
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="knw-panel-deep p-2.5">
                  <div className="knw-mono text-[10px] text-[var(--knw-ink-muted)]">
                    {isZh ? "樱木色版" : "BLOCKS"}
                  </div>
                  <div className="knw-mono mt-1 text-sm font-bold text-[var(--knw-wave-text)]">
                    04
                  </div>
                </div>
                <div className="knw-panel-deep p-2.5">
                  <div className="knw-mono text-[10px] text-[var(--knw-ink-muted)]">
                    {isZh ? "矿物颜料" : "PIGMENTS"}
                  </div>
                  <div className="knw-mono mt-1 text-sm font-bold text-[var(--knw-carp-text)]">
                    12
                  </div>
                </div>
                <div className="knw-panel-deep p-2.5">
                  <div className="knw-mono text-[10px] text-[var(--knw-ink-muted)]">
                    {isZh ? "画幅版式" : "EDITIONS"}
                  </div>
                  <div className="knw-mono mt-1 text-sm font-bold text-[var(--knw-ink)]">03</div>
                </div>
              </div>
            </KnwKentoCard>
          </div>
        </section>
      </div>
    </div>
  );
}
