import { BookOpen, Coffee, Flame, Lamp, Thermometer } from "lucide-react";
import * as React from "react";
import {
  HygBadge,
  HygButton,
  HygCandleHearth,
  HygIcon,
  HygKnitCard,
  HygStonewareGauge,
  HygToggle,
  HygToneSwitcher,
  hygToneClass,
  type HygLocale,
  type HygTone,
} from "../primitives";

interface HyggeScenePreset {
  id: string;
  name: { zh: string; en: string };
  tag: string;
  candles: number;
  tempC: number;
  roomC: string;
  note: { zh: string; en: string };
}

const HEARTH_PRESETS: HyggeScenePreset[] = [
  {
    id: "afternoon-rain",
    name: { zh: "阴雨午后茶歇", en: "Rainy Afternoon Steep" },
    tag: "15:40 · 20.5°C",
    candles: 2,
    tempC: 80,
    roomC: "20.5°C",
    note: {
      zh: "窗外细雨敲打双层木框玻璃，两支蜂蜡长烛柔化桌面阴翳，一壶热红茶刚好陪完两章随笔。",
      en: "Rain taps double-paned timber sashes while two beeswax tapers soften tabletop shadows beside hot tea.",
    },
  },
  {
    id: "knit-circle",
    name: { zh: "客厅羊毛围炉夜", en: "Wool Knit Hearth Circle" },
    tag: "18:30 · 21.5°C",
    candles: 4,
    tempC: 86,
    roomC: "21.5°C",
    note: {
      zh: "四支手浸长烛映出桦木与燕麦亚麻的暖润质感，收起屏幕通知，留给手工织针与轻声交谈。",
      en: "Four dipped tapers warm birch grain and oatmeal linen while screens rest away for slow conversation.",
    },
  },
  {
    id: "midnight-read",
    name: { zh: "深夜炉边独读", en: "Late Hearth Solitary Read" },
    tag: "22:15 · 21.0°C",
    candles: 1,
    tempC: 72,
    roomC: "21.0°C",
    note: {
      zh: "仅余一支低焰长烛与温凉洋甘菊茶，松木深色背景安静承托长文段落，零刺眼蓝光干扰。",
      en: "A single quiet taper and lukewarm chamomile hold space for late chapters free of harsh blue glare.",
    },
  },
  {
    id: "winter-solstice",
    name: { zh: "冬至五烛晚宴", en: "Winter Solstice Five-Taper Supper" },
    tag: "19:00 · 22.4°C",
    candles: 5,
    tempC: 92,
    roomC: "22.4°C",
    note: {
      zh: "五支满格蜂蜡长烛与粗陶炖锅齐暖，在北欧最短白昼里以手工器物与丰足热汤款待挚友。",
      en: "Five glowing beeswax candles and ash-glazed stoneware welcome friends across the shortest Nordic day.",
    },
  },
];

export default function ScandinavianHyggeContent({ locale = "zh" }: { locale?: HygLocale }) {
  const isZh = locale === "zh";
  const [tone, setTone] = React.useState<HygTone>("amber");
  const [presetId, setPresetId] = React.useState("knit-circle");
  const [candles, setCandles] = React.useState(4);
  const [tempC, setTempC] = React.useState(86);
  const [flameMotion, setFlameMotion] = React.useState(true);

  const preset = HEARTH_PRESETS.find((p) => p.id === presetId) ?? HEARTH_PRESETS[0];

  const handleSelectPreset = (next: HyggeScenePreset) => {
    setPresetId(next.id);
    setCandles(next.candles);
    setTempC(next.tempC);
  };

  return (
    <div className={`hyg-root ${hygToneClass(tone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <HygKnitCard active stitched>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="hyg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hyg-tone-text)] uppercase">
                CANDLELIT EVENING RITUAL &amp; STEEP STUDIO
              </div>
              <h1 className="hyg-display mt-0.5 text-[22px] font-bold text-[var(--hyg-ink)] sm:text-[26px]">
                {isZh ? "烛光慢夜与热饮浸泡仪式台" : "Candlelit Evening Ritual Studio"}
              </h1>
            </div>
            <HygToneSwitcher tone={tone} onChange={setTone} locale={locale} />
          </div>
        </HygKnitCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Ritual Presets, Sliders & Fireside Reading Excerpt */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <HygKnitCard stitched>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <HygIcon icon={Lamp} size="sm" className="text-[var(--hyg-amber-text)]" />
                    <h2 className="hyg-display text-[17px] font-bold text-[var(--hyg-ink)]">
                      {isZh ? "选择北欧冬日居家情境" : "Select Nordic Hearth Atmosphere"}
                    </h2>
                  </div>
                  <HygBadge tone="amber">{preset.tag}</HygBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {HEARTH_PRESETS.map((p) => (
                    <HygButton
                      key={p.id}
                      variant="outline"
                      size="sm"
                      selected={p.id === preset.id}
                      onClick={() => handleSelectPreset(p)}
                    >
                      <HygIcon icon={Flame} size="xs" />
                      <span>{isZh ? p.name.zh : p.name.en}</span>
                    </HygButton>
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-[var(--hyg-ink-sub)]">
                  {isZh ? preset.note.zh : preset.note.en}
                </p>

                {/* Steep Temperature & Candle Sliders */}
                <div className="hyg-tray space-y-3 p-3.5">
                  <div>
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label
                        htmlFor="hyg-studio-candles"
                        className="inline-flex items-center gap-1.5 font-semibold text-[var(--hyg-ink)]"
                      >
                        <HygIcon icon={Flame} size="xs" className="text-[var(--hyg-amber-text)]" />
                        <span>{isZh ? "蜂蜡长烛燃点支数" : "Lit Beeswax Taper Count"}</span>
                      </label>
                      <span className="hyg-mono font-bold text-[var(--hyg-tone-text)]">
                        {candles} / 5
                      </span>
                    </div>
                    <input
                      id="hyg-studio-candles"
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={candles}
                      onChange={(e) => setCandles(Number(e.target.value))}
                      style={{ accentColor: "var(--hyg-tone-fill)" }}
                      className="mt-1.5 w-full cursor-pointer"
                    />
                  </div>

                  <div className="border-t border-[var(--hyg-border-faint)] pt-3">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label
                        htmlFor="hyg-studio-temp"
                        className="inline-flex items-center gap-1.5 font-semibold text-[var(--hyg-ink)]"
                      >
                        <HygIcon icon={Coffee} size="xs" className="text-[var(--hyg-sage-text)]" />
                        <span>{isZh ? "粗陶茶杯冲泡温度" : "Stoneware Steep Temperature"}</span>
                      </label>
                      <span className="hyg-mono font-bold text-[var(--hyg-sage-text)]">
                        {tempC}°C
                      </span>
                    </div>
                    <input
                      id="hyg-studio-temp"
                      type="range"
                      min={60}
                      max={96}
                      step={1}
                      value={tempC}
                      onChange={(e) => setTempC(Number(e.target.value))}
                      style={{ accentColor: "var(--hyg-sage-fill)" }}
                      className="mt-1.5 w-full cursor-pointer"
                    />
                  </div>
                </div>

                {/* Bilingual Fireside Essay Excerpt */}
                <div className="hyg-alcove space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="hyg-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--hyg-ink-muted)] uppercase">
                      <HygIcon icon={BookOpen} size="xs" className="text-[var(--hyg-sage-text)]" />
                      <span>{isZh ? "奥胡斯冬日炉边随笔" : "AARHUS WINTER FIRESIDE LOG"}</span>
                    </span>
                    <span className="hyg-mono text-[11px] text-[var(--hyg-tone-text)]">
                      ROOM {preset.roomC}
                    </span>
                  </div>
                  <p className="hyg-display text-[14px] leading-[1.78] text-[var(--hyg-ink)]">
                    {isZh
                      ? "「真正的 Hygge 从不依赖昂贵装饰——它诞生于手掌触到温热粗陶杯壁的那一秒，诞生于三支蜂蜡长烛把亚麻褶皱照得柔和绵长的冬日黄昏。」"
                      : '"True hygge never announces itself with ornament—it lives in the warmth of ash-glazed stoneware against cold palms and the amber pool three beeswax tapers cast across unbleached linen."'}
                  </p>
                </div>
              </div>
            </HygKnitCard>
          </div>

          {/* Right: Live Hearth Instruments */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <HygKnitCard active stitched>
              <div className="space-y-3.5">
                <HygCandleHearth
                  candleCount={candles}
                  flameMotion={flameMotion}
                  onChangeCandles={setCandles}
                  locale={locale}
                />
                <HygStonewareGauge
                  tempC={tempC}
                  brewLabel={isZh ? `${preset.name.zh} · 粗陶热茶` : `${preset.name.en} · STEEP`}
                  steamMotion={flameMotion}
                  locale={locale}
                />
                <div className="border-t border-[var(--hyg-border-faint)] pt-3">
                  <HygToggle
                    checked={flameMotion}
                    onChange={setFlameMotion}
                    label={isZh ? "烛火微曳与茶雾轻升" : "Candle Breath & Tea Steam"}
                    description={
                      isZh
                        ? "遵循系统 prefers-reduced-motion，可随时一键静止。"
                        : "Respects prefers-reduced-motion and pauses cleanly on demand."
                    }
                  />
                </div>
                <div className="flex items-center justify-between text-[12px] text-[var(--hyg-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <HygIcon
                      icon={Thermometer}
                      size="xs"
                      className="text-[var(--hyg-amber-text)]"
                    />
                    <span>{isZh ? "建议室温与色温" : "Target Room & Glow"}</span>
                  </span>
                  <span className="hyg-mono font-bold text-[var(--hyg-ink)]">
                    {preset.roomC} · {2150 - (candles - 1) * 65}K
                  </span>
                </div>
              </div>
            </HygKnitCard>
          </div>
        </div>
      </div>
    </div>
  );
}
