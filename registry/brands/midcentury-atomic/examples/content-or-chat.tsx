import { Disc3, Palette, RotateCcw, Sparkles } from "lucide-react";
import * as React from "react";
import {
  McaAtomicMotif,
  McaBadge,
  McaButton,
  McaCutoutCard,
  McaIcon,
  McaInput,
  McaStarburstMark,
  McaSwitch,
  type McaMotifId,
} from "../primitives";

type StudioLocale = "zh" | "en";
type SleeveTheme = "tangerine" | "turquoise" | "avocado" | "mustard";

const SLEEVE_THEMES: {
  id: SleeveTheme;
  zh: string;
  en: string;
  bandBg: string;
  bandFg: string;
  tagTone: SleeveTheme;
}[] = [
  {
    id: "tangerine",
    zh: "焦橘爵士",
    en: "Tangerine Jazz",
    bandBg: "var(--mca-tangerine-fill)",
    bandFg: "var(--mca-on-tangerine)",
    tagTone: "tangerine",
  },
  {
    id: "turquoise",
    zh: "松石泳池",
    en: "Palm Turquoise",
    bandBg: "var(--mca-turquoise-fill)",
    bandFg: "var(--mca-on-turquoise)",
    tagTone: "turquoise",
  },
  {
    id: "avocado",
    zh: "牛油果沙龙",
    en: "Avocado Lounge",
    bandBg: "var(--mca-avocado-fill)",
    bandFg: "var(--mca-on-avocado)",
    tagTone: "avocado",
  },
  {
    id: "mustard",
    zh: "日芒金星",
    en: "Sunburst Gold",
    bandBg: "var(--mca-mustard-fill)",
    bandFg: "var(--mca-on-mustard)",
    tagTone: "mustard",
  },
];

const MOTIFS: { id: McaMotifId; zh: string; en: string }[] = [
  { id: "starburst-clock", zh: "八角星芒", en: "Starburst" },
  { id: "boomerang-lounge", zh: "回旋镖", en: "Boomerang" },
  { id: "breeze-block", zh: "通风花砖", en: "Breeze Block" },
  { id: "atomic-orbit", zh: "原子轨道", en: "Atomic Orbit" },
  { id: "bass-cutout", zh: "剪纸片头", en: "Cut-Paper" },
  { id: "desert-pavilion", zh: "沙漠展亭", en: "Pavilion" },
];

export default function MidcenturyTitleCardStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [titleText, setTitleText] = React.useState(
    isZh ? "棕榈泉午后四重奏" : "PALM SPRINGS QUARTET"
  );
  const [creditLine, setCreditLine] = React.useState(
    isZh ? "1959 立体声高保真典藏版 · 33⅓ RPM" : "1959 HI-FI STEREO PRESSING · 33⅓ RPM"
  );
  const [motif, setMotif] = React.useState<McaMotifId>("starburst-clock");
  const [themeId, setThemeId] = React.useState<SleeveTheme>("tangerine");
  const [breezeBackdrop, setBreezeBackdrop] = React.useState(true);
  const [stereoBadge, setStereoBadge] = React.useState(true);

  const activeTheme = SLEEVE_THEMES.find((t) => t.id === themeId) ?? SLEEVE_THEMES[0];

  const resetStudio = () => {
    setTitleText(isZh ? "棕榈泉午后四重奏" : "PALM SPRINGS QUARTET");
    setCreditLine(
      isZh ? "1959 立体声高保真典藏版 · 33⅓ RPM" : "1959 HI-FI STEREO PRESSING · 33⅓ RPM"
    );
    setMotif("starburst-clock");
    setThemeId("tangerine");
    setBreezeBackdrop(true);
    setStereoBadge(true);
  };

  return (
    <div
      className={`mca-root min-h-full w-full overflow-x-hidden ${breezeBackdrop ? "mca-breeze-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--mca-border)",
            backgroundColor: "var(--mca-bg-elevated)",
            borderRadius: "var(--mca-radius-cut)",
            boxShadow: "var(--mca-shadow-pop)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-2 p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <McaStarburstMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="mca-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--mca-tangerine-text)]">
                {isZh
                  ? "交互式 1959 黑胶封套与片头卡设计台"
                  : "INTERACTIVE 1959 SLEEVE & TITLE-CARD STUDIO"}
              </div>
              <h1 className="mca-display text-2xl font-extrabold sm:text-3xl">
                {isZh ? "原子唱片与片头工坊" : "VINYL & TITLE-CARD COMPOSER"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <McaBadge tone={activeTheme.tagTone}>{isZh ? activeTheme.zh : activeTheme.en}</McaBadge>
            <McaButton variant="surface" size="sm" onClick={resetStudio}>
              <McaIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置封套" : "Reset Sleeve"}</span>
            </McaButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Live LP Sleeve Preview (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <McaCutoutCard
              accent={themeId}
              code="LP-12IN · 1959"
              title={
                isZh ? "12 寸黑胶封套 / 片头卡实时样张" : "LIVE 12-INCH LP SLEEVE & TITLE CARD"
              }
            >
              <div
                style={{
                  borderColor: "var(--mca-border)",
                  backgroundColor: "var(--mca-bg)",
                  borderRadius: "var(--mca-radius-cut)",
                }}
                className={`overflow-hidden border-2 ${breezeBackdrop ? "mca-breeze-grid" : ""}`}
              >
                {/* Top Cutout Title Band */}
                <div
                  style={{
                    backgroundColor: activeTheme.bandBg,
                    color: activeTheme.bandFg,
                    borderBottomColor: "var(--mca-border)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border-b-2 px-5 py-3"
                >
                  <span className="mca-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                    SOLSTICE PALM RECORDS · SP59
                  </span>
                  {stereoBadge && (
                    <span className="mca-mono rounded-full border border-current px-2.5 py-0.5 text-[10px] font-semibold uppercase">
                      HI-FI STEREO
                    </span>
                  )}
                </div>

                {/* Artwork Stage */}
                <div className="p-5 sm:p-6">
                  <McaAtomicMotif motif={motif} className="h-52 w-full" />

                  <div
                    style={{
                      backgroundColor: "var(--mca-bg-elevated)",
                      borderColor: "var(--mca-border)",
                      borderRadius: "var(--mca-radius-cut)",
                      boxShadow: "var(--mca-shadow-pop)",
                    }}
                    className="mt-5 border-2 p-4"
                  >
                    <div className="mca-display break-words text-2xl leading-[1.06] font-extrabold sm:text-3xl">
                      {titleText || (isZh ? "棕榈泉四重奏" : "PALM SPRINGS QUARTET")}
                    </div>
                    <div className="mca-mono mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[var(--mca-ink-muted)]">
                      <span>{creditLine}</span>
                      <span className="inline-flex items-center gap-1 text-[var(--mca-turquoise-text)]">
                        <McaIcon icon={Disc3} size="xs" />
                        <span>SIDE A</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </McaCutoutCard>
          </div>

          {/* Studio Controls (5 cols) */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <McaCutoutCard
              accent="walnut"
              code="CONTROLS"
              title={isZh ? "排版文案、剪纸母题与色盘" : "TYPOGRAPHY, MOTIF & PALETTE"}
              shadow={false}
            >
              <div className="space-y-4">
                <McaInput
                  label={isZh ? "专辑 / 片头主标题" : "ALBUM / FILM TITLE"}
                  value={titleText}
                  onChange={(e) => setTitleText(e.target.value)}
                />
                <McaInput
                  label={isZh ? "压制说明副行" : "LINER CREDIT LINE"}
                  value={creditLine}
                  onChange={(e) => setCreditLine(e.target.value)}
                />

                <div>
                  <div className="mca-mono mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                    <McaIcon icon={Palette} size="xs" />
                    <span>{isZh ? "封套主色调" : "SLEEVE ACCENT THEME"}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SLEEVE_THEMES.map((t) => (
                      <McaButton
                        key={t.id}
                        size="sm"
                        pill
                        variant={themeId === t.id ? t.id : "surface"}
                        onClick={() => setThemeId(t.id)}
                      >
                        {isZh ? t.zh : t.en}
                      </McaButton>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mca-mono mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                    <McaIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "原子图形母题" : "ATOMIC GRAPHIC MOTIF"}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {MOTIFS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMotif(m.id)}
                        style={{
                          borderColor: "var(--mca-border)",
                          backgroundColor:
                            motif === m.id ? "var(--mca-walnut-fill)" : "var(--mca-bg-surface)",
                          color: motif === m.id ? "var(--mca-on-walnut)" : "var(--mca-ink)",
                          borderRadius: "var(--mca-radius-cut)",
                        }}
                        className="mca-mono mca-transition cursor-pointer border-2 px-2.5 py-2 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mca-turquoise)]"
                      >
                        {isZh ? m.zh : m.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    borderColor: "var(--mca-border-subtle)",
                    backgroundColor: "var(--mca-bg-surface)",
                    borderRadius: "var(--mca-radius-cut)",
                  }}
                  className="space-y-3 border-2 p-3.5"
                >
                  <McaSwitch
                    checked={breezeBackdrop}
                    onChange={setBreezeBackdrop}
                    label={isZh ? "通风花砖菱格底纹" : "Breeze-Block Diamond Pattern"}
                    description={
                      isZh ? "32px 沙漠建筑镂空背景网" : "32px architectural diamond screen"
                    }
                  />
                  <McaSwitch
                    checked={stereoBadge}
                    onChange={setStereoBadge}
                    label={isZh ? "显示 HI-FI STEREO 胶囊印章" : "Show HI-FI STEREO Pill Seal"}
                    description={isZh ? "1959 立体声发烧友标贴" : "Classic 1959 audiophile seal"}
                  />
                </div>
              </div>
            </McaCutoutCard>
          </div>
        </div>
      </div>
    </div>
  );
}
