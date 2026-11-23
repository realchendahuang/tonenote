import { Check, Copy, Leaf, Sparkles, Wind } from "lucide-react";
import * as React from "react";
import {
  MtcAlcoveCard,
  MtcBadge,
  MtcBrewGauge,
  MtcButton,
  MtcChawanBowl,
  MtcIcon,
  MtcTeaSealMark,
  MtcTeaSwitcher,
  mtcTeaClass,
  type MtcLocale,
  type MtcPrepStyle,
  type MtcTeaTone,
} from "../primitives";

interface UjiCultivar {
  id: string;
  code: string;
  scrollZh: string;
  scrollEn: string;
  title: { zh: string; en: string };
  garden: string;
  harvest: string;
  prep: MtcPrepStyle;
  tempC: number;
  tone: MtcTeaTone;
  note: { zh: string; en: string };
}

const UJI_CULTIVARS: UjiCultivar[] = [
  {
    id: "samidori",
    code: "MTC-0801",
    scrollZh: "和敬清寂 · 一番茶",
    scrollEn: "WA KEI SEI JAKU",
    title: { zh: "宇治五月绿 · 单株浓茶", en: "Uji Samidori · Ceremonial Koicha" },
    garden: "Shirakawa Terrace, Uji",
    harvest: "28-Day Reed Shade",
    prep: "koicha",
    tempC: 76,
    tone: "matcha",
    note: {
      zh: "苇帘覆盖二十八日手摘一番茶，花岗岩石臼每小时缓碾三十克，入口甘润厚滑如翡翠玉露。",
      en: "Reed-shaded 28 days and slow-milled at 30g/hour on granite for velvety emerald umami with zero bitterness.",
    },
  },
  {
    id: "okumidori",
    code: "MTC-0809",
    scrollZh: "一期一会 · 宇治翠",
    scrollEn: "ICHIGO ICHIE · UJI",
    title: { zh: "奥绿初夏 · 百本立薄茶", en: "Okumidori · Aerated Usucha" },
    garden: "Wazuka Mist Slope",
    harvest: "21-Day Shade · May",
    prep: "usucha",
    tempC: 79,
    tone: "matcha",
    note: {
      zh: "以百本立竹茶筅快拂起绵密如霜的碧绿微沫，自带微甜山林青竹气息，适合晨间障子日光。",
      en: "Whisked with a 100-tine bamboo chasen into luminous jade microfoam carrying crisp bamboo sweetness.",
    },
  },
  {
    id: "karigane-hoji",
    code: "MTC-0814",
    scrollZh: "炉火焙香 · 秋茶席",
    scrollEn: "ROASTED STEM · AUTUMN",
    title: { zh: "雁音炭焙茎茶 · 晚茶", en: "Karigane Charcoal-Roasted Hojicha" },
    garden: "Ujitawara Roastery",
    harvest: "Autumn First-Stem Roast",
    prep: "usucha",
    tempC: 84,
    tone: "hojicha",
    note: {
      zh: "精选一番茶嫩茎经备长炭浅焙，茶汤透亮如桧木琥珀，低咖啡因适合暮色黑乐茶室静坐。",
      en: "First-flush tea stems gently roasted over binchotan charcoal into warm hinoki-amber clarity for dusk.",
    },
  },
];

export default function KyotoMatchaTeaLanding({ locale = "zh" }: { locale?: MtcLocale }) {
  const isZh = locale === "zh";
  const [teaTone, setTeaTone] = React.useState<MtcTeaTone>("matcha");
  const [cultivarId, setCultivarId] = React.useState("samidori");
  const [prepStyle, setPrepStyle] = React.useState<MtcPrepStyle>("koicha");
  const [whisking, setWhisking] = React.useState(true);
  const [copied, setCopied] = React.useState(false);

  const activeCultivar = UJI_CULTIVARS.find((c) => c.id === cultivarId) ?? UJI_CULTIVARS[0];
  const teaSlip = `CHASHITSU UJISUI · TEA CARD :: ${activeCultivar.code} (${activeCultivar.garden}) @ ${activeCultivar.tempC}°C ${prepStyle.toUpperCase()}`;

  const handleSelectCultivar = (item: UjiCultivar) => {
    setCultivarId(item.id);
    setPrepStyle(item.prep);
    setTeaTone(item.tone);
    setWhisking(true);
  };

  const handleCopySlip = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(teaSlip).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`mtc-root ${mtcTeaClass(teaTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Chashitsu Pavilion Header */}
        <header className="mtc-alcove mtc-tatami-edge flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <MtcTeaSealMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="mtc-display truncate text-[17px] font-bold text-[var(--mtc-ink)]">
                {isZh ? "茶室 宇治翠 · CHASHITSU UJISUI" : "CHASHITSU UJISUI · KYOTO UJI"}
              </div>
              <div className="mtc-mono truncate text-[11px] text-[var(--mtc-ink-muted)]">
                {isZh
                  ? "宇治石臼抹茶 · 蔺草榻榻米 · 黑乐窑四叠半茶亭"
                  : "UJI STONE-MILLED MATCHA · WOVEN TATAMI · BLACK-RAKU PAVILION"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <MtcBadge tone="matcha">
              <span className="mtc-kettle-mist h-1.5 w-1.5 rounded-full bg-[var(--mtc-tea)]" />
              <span>{isZh ? "铁釜汤温已备" : "KETTLE READY"}</span>
            </MtcBadge>
            <MtcTeaSwitcher tone={teaTone} onChange={setTeaTone} locale={locale} />
          </div>
        </header>

        {/* Hero Stage: Asymmetric Tokonoma Scroll Manifesto + Black-Raku Chawan */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <MtcAlcoveCard
            active
            tatamiEdge
            scrollPhrase={isZh ? activeCultivar.scrollZh : activeCultivar.scrollEn}
            scrollCode={activeCultivar.code}
            scrollTone={activeCultivar.tone}
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <MtcBadge tone="tea">TN-BRAND-180 · MTC-08</MtcBadge>
                  <MtcBadge tone="hojicha">
                    {isZh ? "京都四叠半茶室美学" : "CHASHITSU TEA ARCHITECTURE"}
                  </MtcBadge>
                </div>

                <div className="space-y-2.5">
                  <h1 className="mtc-display text-[28px] leading-[1.18] font-bold text-[var(--mtc-ink)] sm:text-[36px]">
                    {isZh
                      ? "在蔺草榻榻米与黑乐茶碗之间，静候一盏 78°C 石臼宇治翠。"
                      : "Pause between woven tatami and black-raku glaze for one stone-milled Uji bowl."}
                  </h1>
                  <p className="max-w-[52ch] text-[14.5px] leading-[1.7] text-[var(--mtc-ink-sub)]">
                    {isZh
                      ? "茶室 宇治翠以京都非对称床之间留白、蔺草叠席缘边与黑乐窑铁釉深色重构数字阅读秩序，让石臼抹茶与炭焙焙茶的沉静呼吸贯穿昼夜。"
                      : "CHASHITSU UJISUI translates Kyoto's asymmetric tokonoma restraint, woven tatami hems, and hand-pinched black-raku darkness into a calm dual-polarity reading space."}
                  </p>
                </div>

                {/* Cultivar Picker */}
                <div className="space-y-2">
                  <div className="mtc-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--mtc-ink-muted)] uppercase">
                    {isZh ? "今朝茶席单株茶铭" : "TODAY'S UJI HARVEST SELECTION"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {UJI_CULTIVARS.map((item) => (
                      <MtcButton
                        key={item.id}
                        size="sm"
                        variant="outline"
                        selected={item.id === activeCultivar.id}
                        onClick={() => handleSelectCultivar(item)}
                      >
                        <MtcIcon icon={Leaf} size="xs" />
                        <span>{isZh ? item.title.zh : item.title.en}</span>
                      </MtcButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tea-Gathering Card Slip */}
              <div className="mtc-hearth flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="mtc-mono block text-[12px] whitespace-nowrap text-[var(--mtc-tea-text)]">
                    {teaSlip}
                  </code>
                </div>
                <MtcButton
                  variant="primary"
                  size="sm"
                  onClick={handleCopySlip}
                  className="shrink-0"
                >
                  <MtcIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已录茶铭卡"
                        : "Card Copied"
                      : isZh
                        ? "抄录茶席单"
                        : "Copy Card"}
                  </span>
                </MtcButton>
              </div>
            </div>
          </MtcAlcoveCard>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <MtcAlcoveCard active tatamiEdge>
              <div className="space-y-3.5">
                <MtcChawanBowl
                  prepStyle={prepStyle}
                  whisking={whisking}
                  cultivarTitle={isZh ? activeCultivar.title.zh : activeCultivar.title.en}
                  harvestCode={`${activeCultivar.code} · ${activeCultivar.harvest}`}
                  onToggleWhisk={() => setWhisking((v) => !v)}
                  onChangePrep={setPrepStyle}
                  locale={locale}
                />
                <MtcBrewGauge
                  waterTempC={activeCultivar.tempC}
                  tineCount={prepStyle === "koicha" ? "80-TINE" : "100-TINE"}
                  mistMotion={whisking}
                  locale={locale}
                />
              </div>
            </MtcAlcoveCard>
          </div>
        </section>

        {/* Three Seasonal Uji Cultivar Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {UJI_CULTIVARS.map((item) => {
            const isSelected = item.id === activeCultivar.id;
            return (
              <MtcAlcoveCard key={item.id} active={isSelected} tatamiEdge>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <MtcBadge tone={item.tone === "hojicha" ? "hojicha" : "matcha"}>
                        {item.code}
                      </MtcBadge>
                      <span className="mtc-mono text-[11px] text-[var(--mtc-ink-muted)]">
                        {item.tempC}°C
                      </span>
                    </div>
                    <h2 className="mtc-display text-[17px] font-bold text-[var(--mtc-ink)]">
                      {isZh ? item.title.zh : item.title.en}
                    </h2>
                    <div className="mtc-mono flex items-center gap-1.5 text-[11.5px] text-[var(--mtc-tea-text)]">
                      <MtcIcon icon={item.prep === "koicha" ? Sparkles : Wind} size="xs" />
                      <span>{item.garden}</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--mtc-ink-sub)]">
                      {isZh ? item.note.zh : item.note.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--mtc-border-faint)] pt-3">
                    <span className="mtc-mono text-[11.5px] text-[var(--mtc-ink-muted)]">
                      {item.harvest}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectCultivar(item)}
                      className="mtc-transition mtc-mono cursor-pointer text-[12px] font-semibold text-[var(--mtc-tea-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 正在茶碗"
                          : "● IN CHAWAN"
                        : isZh
                          ? "点此茶铭 →"
                          : "PREPARE →"}
                    </button>
                  </div>
                </div>
              </MtcAlcoveCard>
            );
          })}
        </section>
      </div>
    </div>
  );
}
