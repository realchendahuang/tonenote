import { BookOpen, Flame, Gem, Play, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import {
  StgBadge,
  StgButton,
  StgIcon,
  StgJewelFilterBar,
  StgLeadedPane,
  StgRosetteDivider,
  StgToggle,
  stgJewelClass,
  type StgJewelId,
  type StgLocale,
} from "../primitives";

interface OxideRecipe {
  id: StgJewelId;
  formula: string;
  kilnTempC: number;
  kelvinShift: string;
  title: { zh: string; en: string };
  glazierNote: { zh: string; en: string };
}

const OXIDE_RECIPES: OxideRecipe[] = [
  {
    id: "sapphire",
    formula: "CoO · Cobalt Oxide (0.42%)",
    kilnTempC: 1180,
    kelvinShift: "6,800 K",
    title: { zh: "沙特尔钴蓝配方", en: "Chartres Cobalt Sapphire" },
    glazierNote: {
      zh: "中世纪工匠在木灰钾玻璃熔体中掺入极微量氧化钴，即使暮色低垂仍能在深铅嵌骨内透出清澈深蓝，避免黑沉失焦。",
      en: "Medieval glaziers fused trace cobalt oxide into potash glass so clerestory lancets hold resonant sapphire luminance well into dusk.",
    },
  },
  {
    id: "emerald",
    formula: "FeO + CuO · Iron-Copper (1.10%)",
    kilnTempC: 1140,
    kelvinShift: "5,200 K",
    title: { zh: "蒂芙尼乳浊祖母绿", en: "Tiffany Favrile Emerald" },
    glazierNote: {
      zh: "双价铁与铜氧化物在半还原窑气中形成层次丰富的翡翠玻璃，搭配铜箔或 H 型铅条勾勒出柔润的植物拱廊光影。",
      en: "Ferrous and cupric oxides fired in a lightly reduced kiln yield layered favrile emerald ideal for cloister botanical arches.",
    },
  },
  {
    id: "amber",
    formula: "AgNO₃ · Silver Stain (0.28%)",
    kilnTempC: 540,
    kelvinShift: "3,150 K",
    title: { zh: "银染蜂蜜琥珀金", en: "Silver-Stain Honey Amber" },
    glazierNote: {
      zh: "十四世纪起普及的硝酸银表面窑烧技艺，使透明玻璃呈现温润的蜂蜜琥珀色调；以暗铅字墨书写可实现超高对比度。",
      en: "Fourteenth-century silver-nitrate staining infuses luminous honey amber directly into glass skin, pairing effortlessly with deep lead ink.",
    },
  },
  {
    id: "ruby",
    formula: "AuCl₃ + Cu₂O · Gold-Copper Ruby",
    kilnTempC: 1210,
    kelvinShift: "2,650 K",
    title: { zh: "教堂套色金红宝石", en: "Flashed Gold-Ruby Glass" },
    glazierNote: {
      zh: "因高浓度铜红玻璃过厚会阻光，工坊采用吹制套色工艺将薄层金红熔合于无色基底，确保阳光穿透时呈现华丽且通透的红宝石色。",
      en: "Because thick ruby blocks daylight, master blowers flash a thin colloidal gold-copper film over clear base glass for glowing translucency.",
    },
  },
];

export default function StainedGlassTiffanyContent({ locale = "zh" }: { locale?: StgLocale }) {
  const isZh = locale === "zh";
  const [jewel, setJewel] = React.useState<StgJewelId>("amber");
  const [solarAngle, setSolarAngle] = React.useState(48);
  const [ambientBreath, setAmbientBreath] = React.useState(true);
  const [readingCount, setReadingCount] = React.useState(4);

  const recipe = OXIDE_RECIPES.find((r) => r.id === jewel) ?? OXIDE_RECIPES[2];
  const simulatedLux = Math.round(320 + solarAngle * 14.5);
  const cameShadowMm = (8.4 - solarAngle * 0.08).toFixed(1);

  const photometryLines = [
    `[READ #${String(readingCount).padStart(3, "0")}] ELEVATION=${solarAngle}° LUX=${simulatedLux}lx CAME_SHADOW=${cameShadowMm}mm`,
    `[OXIDE] PIGMENT=${recipe.id.toUpperCase()} FORMULA="${recipe.formula}" KILN=${recipe.kilnTempC}°C`,
    `[COLOR] TRANSMITTED_CCT=${recipe.kelvinShift} ISOLATION=isolate BACKLIGHT_Z=-1`,
    `[WCAG]  CONTRAST_GUARD=AA_5.1+ LEAD_MULLION=#16161A STATUS=NOMINAL`,
  ];

  const timePeriodLabel =
    solarAngle < 30
      ? isZh
        ? "晨祷斜照 · 低仰角长影"
        : "Matins Low Slant"
      : solarAngle < 58
        ? isZh
          ? "高窗晴光 · 宝石饱和峰值"
          : "Clerestory Peak Saturation"
        : isZh
          ? "正午天光 · 透明高透射"
          : "Zenith High Transmittance";

  return (
    <div className={`stg-root ${stgJewelClass(jewel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Atelier Header */}
        <StgLeadedPane active>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="stg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--stg-jewel-text)] uppercase">
                CLERESTORY PHOTOMETRY & GLAZIER ATELIER
              </div>
              <h1 className="stg-display mt-0.5 text-[22px] font-bold text-[var(--stg-ink)] sm:text-[27px]">
                {isZh ? "玫瑰花窗采光与金属氧化物工坊" : "Rose Window Light & Oxide Atelier"}
              </h1>
            </div>
            <StgJewelFilterBar value={jewel} onChange={setJewel} locale={locale} />
          </div>
        </StgLeadedPane>

        <StgRosetteDivider
          label={isZh ? "光学配方与太阳仰角模拟" : "OXIDE FORMULAS & SOLAR ELEVATION"}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Oxide Recipes, Solar Elevation Scrubber & Glazier Notes */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <StgLeadedPane>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <StgIcon icon={BookOpen} size="sm" className="text-[var(--stg-jewel-text)]" />
                    <h2 className="stg-display text-[17px] font-bold text-[var(--stg-ink)]">
                      {isZh ? "金属氧化物着色工艺手记" : "Historic Metallic-Oxide Glazier Notes"}
                    </h2>
                  </div>
                  <StgBadge tone={recipe.id} filled>
                    {recipe.kilnTempC} °C
                  </StgBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {OXIDE_RECIPES.map((item) => (
                    <StgButton
                      key={item.id}
                      variant="outline"
                      size="sm"
                      selected={item.id === recipe.id}
                      onClick={() => setJewel(item.id)}
                    >
                      <StgIcon icon={item.id === "ruby" ? Flame : Gem} size="xs" />
                      <span>{isZh ? item.title.zh : item.title.en}</span>
                    </StgButton>
                  ))}
                </div>

                <div className="stg-tray space-y-2 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="stg-display text-[15.5px] font-bold text-[var(--stg-ink)]">
                      {isZh ? recipe.title.zh : recipe.title.en}
                    </span>
                    <span className="stg-mono text-[11.5px] font-semibold text-[var(--stg-jewel-text)]">
                      {recipe.formula}
                    </span>
                  </div>
                  <p className="text-[13.5px] leading-[1.7] text-[var(--stg-ink-sub)]">
                    {isZh ? recipe.glazierNote.zh : recipe.glazierNote.en}
                  </p>
                </div>

                {/* Solar Clerestory Elevation Scrubber */}
                <div className="stg-tray space-y-2.5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                    <label
                      htmlFor="stg-solar-angle"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--stg-ink)]"
                    >
                      <StgIcon icon={Sun} size="xs" className="text-[var(--stg-amber-text)]" />
                      <span>{isZh ? "高窗太阳入射仰角" : "Clerestory Solar Elevation"}</span>
                    </label>
                    <span className="stg-mono font-bold text-[var(--stg-jewel-text)]">
                      {solarAngle}° · {simulatedLux} lx
                    </span>
                  </div>
                  <input
                    id="stg-solar-angle"
                    type="range"
                    min={15}
                    max={75}
                    step={3}
                    value={solarAngle}
                    onChange={(e) => setSolarAngle(Number(e.target.value))}
                    style={{ accentColor: "var(--stg-jewel-fill)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="stg-mono flex justify-between text-[10.5px] text-[var(--stg-ink-muted)]">
                    <span>15° (DAWN)</span>
                    <span>45° (CLERESTORY)</span>
                    <span>75° (ZENITH)</span>
                  </div>
                </div>

                {/* Photometry Console */}
                <div className="stg-well space-y-2 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="stg-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--stg-ink-muted)] uppercase">
                      <StgIcon icon={Sparkles} size="xs" className="text-[var(--stg-jewel-text)]" />
                      <span>{isZh ? "光学背透采样记录" : "LIVE PHOTOMETRY STREAM"}</span>
                    </span>
                    <StgButton
                      variant="primary"
                      size="sm"
                      onClick={() => setReadingCount((c) => c + 1)}
                    >
                      <StgIcon icon={Play} size="xs" />
                      <span>{isZh ? "记录光度采样" : "Log Photometry"}</span>
                    </StgButton>
                  </div>
                  <div className="overflow-x-auto">
                    <pre className="stg-mono text-[11.5px] leading-[1.7] text-[var(--stg-ink-sub)]">
                      {photometryLines.join("\n")}
                    </pre>
                  </div>
                </div>
              </div>
            </StgLeadedPane>
          </div>

          {/* Right: Live Backlit Rose Window Light Study */}
          <div className="min-w-0 lg:col-span-5">
            <StgLeadedPane active>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="stg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--stg-ink-muted)] uppercase">
                    {isZh ? "实时花窗背光模拟器" : "LIVE ROSE WINDOW STUDY"}
                  </span>
                  <StgBadge tone={jewel}>{recipe.kelvinShift}</StgBadge>
                </div>

                <div className="stg-well flex flex-col items-center justify-center p-4">
                  <svg
                    viewBox="0 0 220 220"
                    fill="none"
                    className="h-[208px] w-[208px]"
                    role="img"
                    aria-label={timePeriodLabel}
                  >
                    {/* Solar Incident Guide Arc */}
                    <circle
                      cx="110"
                      cy="110"
                      r="100"
                      stroke="var(--stg-rosette-line)"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    <g transform={`rotate(${solarAngle - 45} 110 110)`}>
                      <line
                        x1="110"
                        y1="6"
                        x2="110"
                        y2="24"
                        stroke="var(--stg-amber)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="110"
                        cy="10"
                        r="4"
                        fill="var(--stg-amber-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="1.4"
                      />
                    </g>

                    {/* Outer Architectural Lead Came Wheel */}
                    <g transform="translate(110 110)">
                      <circle
                        r="86"
                        fill="var(--stg-bg-card)"
                        stroke="var(--stg-came)"
                        strokeWidth="4"
                      />

                      {/* Outer Ring 8 Petals */}
                      <path
                        d="M0 0 L-29 -78 A84 84 0 0 1 29 -78 Z"
                        fill="var(--stg-sapphire-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L29 -78 A84 84 0 0 1 78 -29 Z"
                        fill="var(--stg-amber-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L78 -29 A84 84 0 0 1 78 29 Z"
                        fill="var(--stg-ruby-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L78 29 A84 84 0 0 1 29 78 Z"
                        fill="var(--stg-emerald-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L29 78 A84 84 0 0 1 -29 78 Z"
                        fill="var(--stg-sapphire-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-29 78 A84 84 0 0 1 -78 29 Z"
                        fill="var(--stg-amber-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-78 29 A84 84 0 0 1 -78 -29 Z"
                        fill="var(--stg-ruby-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />
                      <path
                        d="M0 0 L-78 -29 A84 84 0 0 1 -29 -78 Z"
                        fill="var(--stg-emerald-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="2.5"
                      />

                      {/* Inner Lead Quatrefoil Ring */}
                      <circle r="50" stroke="var(--stg-came)" strokeWidth="3" />
                      <circle
                        r="30"
                        fill="var(--stg-jewel-fill)"
                        stroke="var(--stg-came)"
                        strokeWidth="3.2"
                        className={ambientBreath ? "stg-backlight-breath" : ""}
                      />
                      <polygon
                        points="0,-16 12,0 0,16 -12,0"
                        fill="var(--stg-bg-card)"
                        stroke="var(--stg-came)"
                        strokeWidth="2"
                      />
                      <circle r="4.5" fill="var(--stg-jewel)" />
                    </g>
                  </svg>

                  <div className="mt-2 flex w-full items-center justify-between border-t border-[var(--stg-border-faint)] pt-2.5 text-[12px]">
                    <span className="font-semibold text-[var(--stg-ink-sub)]">
                      {timePeriodLabel}
                    </span>
                    <span className="stg-mono font-bold text-[var(--stg-jewel-text)]">
                      #{readingCount}
                    </span>
                  </div>
                </div>

                <div className="border-t border-[var(--stg-border-faint)] pt-2">
                  <StgToggle
                    checked={ambientBreath}
                    onChange={setAmbientBreath}
                    label={isZh ? "花窗背光缓息律动" : "Rosette Backlight Breath"}
                    description={
                      isZh
                        ? "模拟云层掠过高窗时的 4.6 秒柔和光强变化（遵循减弱动效偏好）。"
                        : "Simulates gentle 4.6s passing clerestory daylight while honoring prefers-reduced-motion."
                    }
                  />
                </div>
              </div>
            </StgLeadedPane>
          </div>
        </div>
      </div>
    </div>
  );
}
