import { BookOpen, Check, Coffee, Copy, Flame, Moon } from "lucide-react";
import * as React from "react";
import {
  HygBadge,
  HygButton,
  HygCandleHearth,
  HygHearthMark,
  HygIcon,
  HygKnitCard,
  HygStonewareGauge,
  HygToneSwitcher,
  hygToneClass,
  type HygLocale,
  type HygTone,
} from "../primitives";

interface EveningRitual {
  id: string;
  code: string;
  title: { zh: string; en: string };
  timeSlot: string;
  candles: number;
  tempC: number;
  tone: HygTone;
  brew: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const WINTER_RITUALS: EveningRitual[] = [
  {
    id: "wool-knit",
    code: "HYG-1901",
    title: { zh: "粗针羊毛围炉编织夜", en: "Fisherman-Rib Wool Knit Evening" },
    timeSlot: "17:30 · 21.5°C",
    candles: 3,
    tempC: 84,
    tone: "amber",
    brew: { zh: "小豆蔻燕麦热红茶", en: "Cardamom Oat Black Tea" },
    summary: {
      zh: "点亮三支手浸蜂蜡长烛，在燕麦色粗针初剪羊毛毯与温润松木桌面间安享两小时慢手艺时光。",
      en: "Light three hand-dipped beeswax tapers and settle under virgin-wool fisherman ribs beside oiled pinewood.",
    },
  },
  {
    id: "sage-steep",
    code: "HYG-1908",
    title: { zh: "鼠尾草粗陶茶歇阅读", en: "Sage Stoneware Steep & Reading" },
    timeSlot: "19:45 · 20.8°C",
    candles: 2,
    tempC: 78,
    tone: "sage",
    brew: { zh: "接骨木花洋甘菊花茶", en: "Elderflower & Chamomile Steep" },
    summary: {
      zh: "以 1220°C 高温灰釉粗陶杯温手，留两支静谧烛火照亮纸页边缘，让冬夜呼吸自然放缓。",
      en: "Warm bare hands around a 1220°C ash-glazed stoneware mug as two quiet tapers illuminate an open paperback.",
    },
  },
  {
    id: "pine-hearth",
    code: "HYG-1914",
    title: { zh: "雪夜松木壁炉守静", en: "Snowfall Pinewood Hearth Stillness" },
    timeSlot: "21:30 · 22.0°C",
    candles: 5,
    tempC: 90,
    tone: "amber",
    brew: { zh: "海盐黑巧热可可", en: "Sea-Salt Dark Spiced Cocoa" },
    summary: {
      zh: "五支长烛织成 1890K 琥珀暖光帷幕，搭配慢煮海盐可可，收束忙碌白昼的一切浮躁。",
      en: "Five beeswax tapers weave an 1890K amber curtain around spiced cocoa, closing the winter day in calm.",
    },
  },
];

export default function ScandinavianHyggeLanding({ locale = "zh" }: { locale?: HygLocale }) {
  const isZh = locale === "zh";
  const [tone, setTone] = React.useState<HygTone>("amber");
  const [ritualId, setRitualId] = React.useState("wool-knit");
  const [candles, setCandles] = React.useState(3);
  const [copied, setCopied] = React.useState(false);

  const activeRitual = WINTER_RITUALS.find((r) => r.id === ritualId) ?? WINTER_RITUALS[0];
  const hearthSlip = `LYNG & ARNE · HEARTH NOTE :: ${activeRitual.code} | ${candles} TAPERS | ${activeRitual.tempC}°C ${activeRitual.brew.en}`;

  const handlePickRitual = (item: EveningRitual) => {
    setRitualId(item.id);
    setCandles(item.candles);
    setTone(item.tone);
  };

  const handleCopySlip = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(hearthSlip).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`hyg-root ${hygToneClass(tone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Atelier Header */}
        <header className="hyg-card flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <HygHearthMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="hyg-display truncate text-[17px] font-bold text-[var(--hyg-ink)]">
                {isZh ? "LYNG & ARNE · 丹麦炉火工坊" : "LYNG & ARNE · AARHUS HEARTH"}
              </div>
              <div className="hyg-mono truncate text-[11px] text-[var(--hyg-ink-muted)]">
                {isZh
                  ? "燕麦亚麻 · 蜂蜡烛火 · 鼠尾草粗陶冬日沙龙"
                  : "OATMEAL LINEN · BEESWAX CANDLES · SAGE STONEWARE"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <HygBadge tone="sage">
              <span className="hyg-candle-sway h-1.5 w-1.5 rounded-full bg-[var(--hyg-amber)]" />
              <span>{isZh ? "炉火已温热" : "HEARTH LIT"}</span>
            </HygBadge>
            <HygToneSwitcher tone={tone} onChange={setTone} locale={locale} />
          </div>
        </header>

        {/* Hero Stage: Domestic Warmth Manifesto + Live Candle & Stoneware Shelf */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <HygKnitCard active stitched className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <HygBadge tone="tone">TN-BRAND-179 · HYG-19</HygBadge>
                  <HygBadge tone="sage">
                    {isZh ? "丹麦冬日慢生活美学" : "DANISH HYGGE CRAFT"}
                  </HygBadge>
                </div>

                <div className="space-y-2.5">
                  <h1 className="hyg-display text-[28px] leading-[1.16] font-bold text-[var(--hyg-ink)] sm:text-[36px]">
                    {isZh
                      ? "在燕麦亚麻与蜂蜡烛光里，留一盏不催促的冬日炉火。"
                      : "Keep an unhurried winter hearth of oatmeal linen, wool knit, and beeswax glow."}
                  </h1>
                  <p className="max-w-[52ch] text-[14.5px] leading-[1.7] text-[var(--hyg-ink-sub)]">
                    {isZh
                      ? "LYNG & ARNE 将丹麦粗针初剪羊毛的针脚触感、燕麦亚麻昼光与松木壁炉夜色融为一体，以温暖琥珀烛光与鼠尾草粗陶釉色构筑可长久停留的静谧界面。"
                      : "LYNG & ARNE weaves Danish fisherman-rib wool seams, oatmeal linen daylight, and pinewood hearth dusk into a calm domestic interface lit by candlelit amber and sage stoneware glaze."}
                  </p>
                </div>

                {/* Winter Evening Ritual Selector */}
                <div className="space-y-2">
                  <div className="hyg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hyg-ink-muted)] uppercase">
                    {isZh ? "切换今夜炉边慢生活仪式" : "CHOOSE TONIGHT'S HEARTH RITUAL"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {WINTER_RITUALS.map((ritual) => (
                      <HygButton
                        key={ritual.id}
                        size="sm"
                        variant="outline"
                        selected={ritual.id === activeRitual.id}
                        onClick={() => handlePickRitual(ritual)}
                      >
                        <HygIcon icon={ritual.tone === "sage" ? Coffee : Flame} size="xs" />
                        <span>{isZh ? ritual.title.zh : ritual.title.en}</span>
                      </HygButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* Copyable Evening Hearth Card Slip */}
              <div className="hyg-alcove flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="hyg-mono block text-[12px] whitespace-nowrap text-[var(--hyg-tone-text)]">
                    {hearthSlip}
                  </code>
                </div>
                <HygButton
                  variant="primary"
                  size="sm"
                  onClick={handleCopySlip}
                  className="shrink-0"
                >
                  <HygIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已抄录手卡"
                        : "Note Copied"
                      : isZh
                        ? "抄录炉火单"
                        : "Copy Ritual"}
                  </span>
                </HygButton>
              </div>
            </div>
          </HygKnitCard>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <HygKnitCard active stitched>
              <div className="space-y-3.5">
                <HygCandleHearth
                  candleCount={candles}
                  onChangeCandles={setCandles}
                  locale={locale}
                />
                <HygStonewareGauge
                  tempC={activeRitual.tempC}
                  brewLabel={isZh ? activeRitual.brew.zh : activeRitual.brew.en}
                  locale={locale}
                />
              </div>
            </HygKnitCard>
          </div>
        </section>

        {/* Three Seasonal Domestic Ritual Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {WINTER_RITUALS.map((ritual) => {
            const isSelected = ritual.id === activeRitual.id;
            return (
              <HygKnitCard key={ritual.id} active={isSelected} stitched>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <HygBadge tone={ritual.tone === "sage" ? "sage" : "amber"}>
                        {ritual.code}
                      </HygBadge>
                      <span className="hyg-mono text-[11px] text-[var(--hyg-ink-muted)]">
                        {ritual.timeSlot}
                      </span>
                    </div>
                    <h2 className="hyg-display text-[17px] font-bold text-[var(--hyg-ink)]">
                      {isZh ? ritual.title.zh : ritual.title.en}
                    </h2>
                    <div className="hyg-mono flex items-center gap-1.5 text-[11.5px] text-[var(--hyg-tone-text)]">
                      <HygIcon icon={ritual.tone === "sage" ? BookOpen : Moon} size="xs" />
                      <span>{isZh ? ritual.brew.zh : ritual.brew.en}</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--hyg-ink-sub)]">
                      {isZh ? ritual.summary.zh : ritual.summary.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--hyg-border-faint)] pt-3">
                    <span className="hyg-mono text-[11.5px] text-[var(--hyg-ink-muted)]">
                      {ritual.candles} {isZh ? "支蜂蜡烛" : "TAPERS"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePickRitual(ritual)}
                      className="hyg-transition hyg-mono cursor-pointer text-[12px] font-semibold text-[var(--hyg-tone-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 正在点亮"
                          : "● ACTIVE HEARTH"
                        : isZh
                          ? "切换此仪式 →"
                          : "SET RITUAL →"}
                    </button>
                  </div>
                </div>
              </HygKnitCard>
            );
          })}
        </section>
      </div>
    </div>
  );
}
