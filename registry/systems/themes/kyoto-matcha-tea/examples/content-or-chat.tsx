import { BookOpen, Droplets, Flame, Leaf, Wind } from "lucide-react";
import * as React from "react";
import {
  MtcAlcoveCard,
  MtcBadge,
  MtcBrewGauge,
  MtcButton,
  MtcChawanBowl,
  MtcIcon,
  MtcTeaSwitcher,
  MtcToggle,
  mtcTeaClass,
  type MtcLocale,
  type MtcPrepStyle,
  type MtcTeaTone,
} from "../primitives";

interface WhiskMethod {
  id: string;
  name: { zh: string; en: string };
  ratio: string;
  prep: MtcPrepStyle;
  tempC: number;
  tines: string;
  character: { zh: string; en: string };
}

const WHISK_METHODS: WhiskMethod[] = [
  {
    id: "koicha-knead",
    name: { zh: "浓茶慢揉（練り）", en: "Koicha Slow Knead" },
    ratio: "4.0g / 40mL",
    prep: "koicha",
    tempC: 75,
    tines: "80-TINE",
    character: {
      zh: "以八十本立硬穂茶筅贴底缓揉，不起粗泡而得如釉漆般浓亮翡翠茶膏，最显单株甘鲜。",
      en: "Kneaded slowly with a sturdy 80-tine chasen into glossy jade nectar without frothy air bubbles.",
    },
  },
  {
    id: "usucha-foam",
    name: { zh: "薄茶细沫（点前）", en: "Usucha Velvet Microfoam" },
    ratio: "2.0g / 70mL",
    prep: "usucha",
    tempC: 79,
    tines: "100-TINE",
    character: {
      zh: "手腕悬空作 M 字轻快拂动十五秒，表面泛起细密均匀的嫩绿茶霜，入口轻盈圆润。",
      en: "Brisk W-stroke wrist cadence for fifteen seconds raises silky jade microfoam with gentle aroma.",
    },
  },
  {
    id: "mizudashi-ice",
    name: { zh: "山泉冷点（水出し）", en: "Spring-Water Cold Whisk" },
    ratio: "2.2g / 80mL",
    prep: "usucha",
    tempC: 68,
    tines: "100-TINE",
    character: {
      zh: "低温慢溶几乎零儿茶素苦涩，将初夏宇治嫩叶的青瓜与鲜甘清透呈现。",
      en: "Low-temperature infusion suppresses catechin bitterness, spotlighting crisp spring-leaf sweetness.",
    },
  },
  {
    id: "hojicha-dusk",
    name: { zh: "炭焙晚茶（焙じ）", en: "Charcoal Hojicha Dusk" },
    ratio: "3.0g / 90mL",
    prep: "usucha",
    tempC: 85,
    tines: "64-TINE",
    character: {
      zh: "较高汤温唤醒备长炭浅焙茎香，在夜色黑乐窑暗底中散发安定沉静的焦木暖韵。",
      en: "Higher kettle temperature blooms binchotan roasted-stem warmth suited to dark raku dusk rooms.",
    },
  },
];

export default function KyotoMatchaTeaContent({ locale = "zh" }: { locale?: MtcLocale }) {
  const isZh = locale === "zh";
  const [teaTone, setTeaTone] = React.useState<MtcTeaTone>("matcha");
  const [methodId, setMethodId] = React.useState("usucha-foam");
  const [tempC, setTempC] = React.useState(79);
  const [prepStyle, setPrepStyle] = React.useState<MtcPrepStyle>("usucha");
  const [whisking, setWhisking] = React.useState(true);
  const [softWater, setSoftWater] = React.useState(true);

  const method = WHISK_METHODS.find((m) => m.id === methodId) ?? WHISK_METHODS[0];

  const handleSelectMethod = (next: WhiskMethod) => {
    setMethodId(next.id);
    setTempC(next.tempC);
    setPrepStyle(next.prep);
    setTeaTone(next.id === "hojicha-dusk" ? "hojicha" : "matcha");
  };

  return (
    <div className={`mtc-root ${mtcTeaClass(teaTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <MtcAlcoveCard
          active
          tatamiEdge
          scrollPhrase={isZh ? "点茶調温 · 茶筅" : "CHASEN · KETTLE"}
          scrollCode={method.tines}
          scrollTone={teaTone === "matcha" ? "hojicha" : "matcha"}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="mtc-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--mtc-tea-text)] uppercase">
                CHASEN WHISKING &amp; IRON-KETTLE STUDIO
              </div>
              <h1 className="mtc-display mt-0.5 text-[22px] font-bold text-[var(--mtc-ink)] sm:text-[26px]">
                {isZh ? "茶筅点茶与汤温调和工坊" : "Chasen Whisk & Kettle Studio"}
              </h1>
            </div>
            <MtcTeaSwitcher tone={teaTone} onChange={setTeaTone} locale={locale} />
          </div>
        </MtcAlcoveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Preparation Modes, Kettle Temp Slider & Chashitsu Scroll Reflections */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <MtcAlcoveCard tatamiEdge>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MtcIcon icon={Leaf} size="sm" className="text-[var(--mtc-matcha-text)]" />
                    <h2 className="mtc-display text-[17px] font-bold text-[var(--mtc-ink)]">
                      {isZh ? "选择茶席点茶制式" : "Select Chanoyu Preparation"}
                    </h2>
                  </div>
                  <MtcBadge tone="matcha">{method.ratio}</MtcBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {WHISK_METHODS.map((m) => (
                    <MtcButton
                      key={m.id}
                      variant="outline"
                      size="sm"
                      selected={m.id === method.id}
                      onClick={() => handleSelectMethod(m)}
                    >
                      <MtcIcon icon={Wind} size="xs" />
                      <span>{isZh ? m.name.zh : m.name.en}</span>
                    </MtcButton>
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-[var(--mtc-ink-sub)]">
                  {isZh ? method.character.zh : method.character.en}
                </p>

                {/* Iron Kettle Temperature Scrubber */}
                <div className="mtc-tray space-y-2.5 p-3.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label
                      htmlFor="mtc-studio-temp"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--mtc-ink)]"
                    >
                      <MtcIcon icon={Flame} size="xs" className="text-[var(--mtc-hojicha-text)]" />
                      <span>
                        {isZh ? "铁釜注水汤温（68°C–90°C）" : "Cast-Iron Kettle Temperature"}
                      </span>
                    </label>
                    <span className="mtc-mono font-bold text-[var(--mtc-tea-text)]">{tempC}°C</span>
                  </div>
                  <input
                    id="mtc-studio-temp"
                    type="range"
                    min={68}
                    max={90}
                    step={1}
                    value={tempC}
                    onChange={(e) => setTempC(Number(e.target.value))}
                    style={{ accentColor: "var(--mtc-tea-fill)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="mtc-mono flex justify-between text-[10.5px] text-[var(--mtc-ink-muted)]">
                    <span>68°C (SOFT SWEET)</span>
                    <span>78°C (UMAMI SWEET SPOT)</span>
                    <span>90°C (SCALD)</span>
                  </div>
                </div>

                <MtcBrewGauge
                  waterTempC={tempC}
                  tineCount={method.tines}
                  mistMotion={whisking}
                  locale={locale}
                />

                {/* Bilingual Chashitsu Scroll Reflection */}
                <div className="mtc-hearth space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mtc-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--mtc-ink-muted)] uppercase">
                      <MtcIcon
                        icon={BookOpen}
                        size="xs"
                        className="text-[var(--mtc-celadon-text)]"
                      />
                      <span>{isZh ? "宇治茶席手记" : "UJI CHASHITSU FIELD NOTES"}</span>
                    </span>
                    <span className="mtc-mono text-[11px] text-[var(--mtc-tea-text)]">
                      {softWater ? "KYOTO SOFT 32mg/L" : "MINERAL 68mg/L"}
                    </span>
                  </div>
                  <p className="mtc-display text-[14px] leading-[1.78] text-[var(--mtc-ink)]">
                    {isZh
                      ? "「铁釜松风微响时切莫急于沸水直冲——让汤温在陶冷碗中稍息至 78°C，石臼碾就的宇治翠方能在黑乐釉壁上浮出静谧甜香。」"
                      : '"When the cast-iron kettle whispers like wind in pines, never rush boiling water onto tencha—cool gently to 78°C in a yuzamashi pitcher so emerald umami blooms against black raku glaze."'}
                  </p>
                </div>
              </div>
            </MtcAlcoveCard>
          </div>

          {/* Right: Live Raku Chawan Bowl & Water Mineral Toggle */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <MtcAlcoveCard active tatamiEdge>
              <MtcChawanBowl
                prepStyle={prepStyle}
                whisking={whisking}
                cultivarTitle={isZh ? `${method.name.zh} · 实演` : `${method.name.en} · Live Bowl`}
                harvestCode={`MTC-08 · ${method.ratio}`}
                onToggleWhisk={() => setWhisking((v) => !v)}
                onChangePrep={setPrepStyle}
                locale={locale}
              />
              <div className="mt-4 border-t border-[var(--mtc-border-faint)] pt-3">
                <MtcToggle
                  checked={softWater}
                  onChange={setSoftWater}
                  label={isZh ? "京都伏见软水模式（32 mg/L）" : "Kyoto Soft Spring Water (32 mg/L)"}
                  description={
                    isZh
                      ? "低矿物质软水可减少儿茶素涩感，衬托抹茶回甘。"
                      : "Low-mineral water preserves delicate L-theanine sweetness in Uji tencha."
                  }
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-[var(--mtc-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <MtcIcon icon={Droplets} size="xs" className="text-[var(--mtc-celadon-text)]" />
                  <span>{isZh ? "推荐茶筅穗数" : "Recommended Chasen"}</span>
                </span>
                <span className="mtc-mono font-bold text-[var(--mtc-ink)]">{method.tines}</span>
              </div>
            </MtcAlcoveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
