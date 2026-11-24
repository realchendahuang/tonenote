import { Check, Copy, Gem, Hammer, Mountain, Sun } from "lucide-react";
import * as React from "react";
import {
  AdbBadge,
  AdbButton,
  AdbIcon,
  AdbInlaySwitcher,
  AdbMesaHorizon,
  AdbPlasterCard,
  AdbPuebloMark,
  AdbTurquoiseInlay,
  adbInlayClass,
  type AdbInlayTone,
  type AdbLocale,
} from "../primitives";

interface DesertStudy {
  id: string;
  code: string;
  title: { zh: string; en: string };
  meta: string;
  sunAngle: number;
  tone: AdbInlayTone;
  stone: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const DESERT_STUDIES: DesertStudy[] = [
  {
    id: "adobe-wall",
    code: "ADB-7201",
    title: { zh: "日晒土坯厚墙与麦秸抹灰", en: "Sun-Baked Adobe & Straw Plaster" },
    meta: "30% CLAY · 46cm WALL",
    sunAngle: 52,
    tone: "sienna",
    stone: { zh: "塞里洛斯天然绿松石", en: "Cerrillos Natural Turquoise" },
    summary: {
      zh: "新墨西哥红沙黏土拌入碎麦秸手抹成弧形圆角墙体，白昼蓄热、夜间缓释，自带厚实温暖呼吸感。",
      en: "Iron-rich desert clay blended with golden straw and hand-troweled into softened thermal walls.",
    },
  },
  {
    id: "silver-inlay",
    code: "ADB-7208",
    title: { zh: "绿松石锤纹 925 银镶工艺", en: "Stamped 925 Silver Turquoise Inlay" },
    meta: "925 STERLING · BEZEL",
    sunAngle: 38,
    tone: "turquoise",
    stone: { zh: "金曼铁线蓝绿松石", en: "Kingman Iron-Matrix Turquoise" },
    summary: {
      zh: "以手工铁冲在氧化纯银包边敲出锯齿与日芒刻痕，为暖赭色土坯墙面嵌入一抹清冽铜矿蓝绿。",
      en: "Hand-chiseled oxidized silver bezels frame copper-mineral turquoise beside warm canyon clay.",
    },
  },
  {
    id: "viga-timber",
    code: "ADB-7215",
    title: { zh: "手剥皮松木桁梁（Viga）廊影", en: "Hand-Peeled Piñon Viga Beams" },
    meta: "PIÑON CEDAR · 7,199 FT",
    sunAngle: 24,
    tone: "sienna",
    stone: { zh: "比斯比深蓝脉松石", en: "Bisbee Deep-Matrix Turquoise" },
    summary: {
      zh: "伸出外墙的圆形雪松与矮松木梁在高原斜阳下投射出节奏明朗的建筑短影，定格圣菲庭院骨架。",
      en: "Protruding cedar viga rafters cast rhythmic afternoon shadows across stepped Santa Fe parapets.",
    },
  },
];

export default function DesertAdobeSantaFeLanding({ locale = "zh" }: { locale?: AdbLocale }) {
  const isZh = locale === "zh";
  const [inlay, setInlay] = React.useState<AdbInlayTone>("sienna");
  const [studyId, setStudyId] = React.useState("adobe-wall");
  const [sunAngle, setSunAngle] = React.useState(52);
  const [copied, setCopied] = React.useState(false);

  const activeStudy = DESERT_STUDIES.find((s) => s.id === studyId) ?? DESERT_STUDIES[0];
  const surveySlip = `MESA & VIGA · FIELD CARD :: ${activeStudy.code} | ALT ${sunAngle}° | ${activeStudy.meta}`;

  const handleSelectStudy = (item: DesertStudy) => {
    setStudyId(item.id);
    setSunAngle(item.sunAngle);
    setInlay(item.tone);
  };

  const handleCopySlip = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(surveySlip).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`adb-root ${adbInlayClass(inlay)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Courtyard Studio Header */}
        <header className="adb-plaster adb-viga-rule flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <AdbPuebloMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="adb-display truncate text-[17px] font-bold text-[var(--adb-ink)]">
                {isZh ? "MESA & VIGA · 圣菲土坯工艺坊" : "MESA & VIGA ATELIER · SANTA FE"}
              </div>
              <div className="adb-mono truncate text-[11px] text-[var(--adb-ink-muted)]">
                {isZh
                  ? "日晒土坯泥墙 · 峡谷赭红 · 绿松石 925 银镶高地工坊"
                  : "SUN-BAKED ADOBE · CANYON SIENNA · TURQUOISE SILVER INLAY"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <AdbBadge tone="sage">
              <span className="adb-silver-sheen h-1.5 w-1.5 rounded-full bg-[var(--adb-turquoise)]" />
              <span>{isZh ? "海拔 7,199 FT" : "7,199 FT CLEAR"}</span>
            </AdbBadge>
            <AdbInlaySwitcher tone={inlay} onChange={setInlay} locale={locale} />
          </div>
        </header>

        {/* Hero Stage: Pueblo Manifesto + Interactive Desert Horizon & Turquoise Inlay */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <AdbPlasterCard active vigaTrim className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <AdbBadge tone="inlay">TN-THEME-081 · ADB-72</AdbBadge>
                  <AdbBadge tone="turquoise">
                    {isZh ? "普韦布洛土坯建筑美学" : "PUEBLO REVIVAL CRAFT"}
                  </AdbBadge>
                </div>

                <div className="space-y-2.5">
                  <h1 className="adb-display text-[28px] leading-[1.15] font-bold text-[var(--adb-ink)] sm:text-[36px]">
                    {isZh
                      ? "在圣菲日晒土坯与凿木桁梁间，镶嵌一枚清冽绿松石。"
                      : "Set cool turquoise silver into sun-baked Santa Fe adobe and carved viga beams."}
                  </h1>
                  <p className="max-w-[52ch] text-[14.5px] leading-[1.7] text-[var(--adb-ink-sub)]">
                    {isZh
                      ? "MESA & VIGA 以美国西南高地的日晒黏土厚墙、峡谷氧化铁赭红与氧化纯银绿松石包边为骨架，在明亮土坯昼光与峡谷夜色间建立沉稳有机的空间秩序。"
                      : "MESA & VIGA channels New Mexico's hand-troweled adobe clay, iron-oxide canyon sienna, and stamped turquoise silver into a grounded dual-polarity high-desert interface."}
                  </p>
                </div>

                {/* Craft Study Selector */}
                <div className="space-y-2">
                  <div className="adb-mono text-[11px] font-bold tracking-[0.1em] text-[var(--adb-ink-muted)] uppercase">
                    {isZh ? "选择庭院建筑与矿石工艺专题" : "SELECT SOUTHWESTERN CRAFT STUDY"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DESERT_STUDIES.map((study) => (
                      <AdbButton
                        key={study.id}
                        size="sm"
                        variant="outline"
                        selected={study.id === activeStudy.id}
                        onClick={() => handleSelectStudy(study)}
                      >
                        <AdbIcon icon={study.tone === "turquoise" ? Gem : Mountain} size="xs" />
                        <span>{isZh ? study.title.zh : study.title.en}</span>
                      </AdbButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* Copyable Architectural Field Card */}
              <div className="adb-niche flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="adb-mono block text-[12px] whitespace-nowrap text-[var(--adb-inlay-text)]">
                    {surveySlip}
                  </code>
                </div>
                <AdbButton
                  variant="primary"
                  size="sm"
                  onClick={handleCopySlip}
                  className="shrink-0"
                >
                  <AdbIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已抄录田野卡"
                        : "Slip Copied"
                      : isZh
                        ? "抄录测绘条"
                        : "Copy Survey"}
                  </span>
                </AdbButton>
              </div>
            </div>
          </AdbPlasterCard>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <AdbPlasterCard active vigaTrim>
              <div className="space-y-3.5">
                <AdbMesaHorizon
                  sunAngle={sunAngle}
                  lightLabel={isZh ? "圣菲高地" : "SANTA FE"}
                  onChangeAngle={setSunAngle}
                  locale={locale}
                />
                <AdbTurquoiseInlay
                  stoneName={isZh ? activeStudy.stone.zh : activeStudy.stone.en}
                  mineOrigin={`${activeStudy.code} · NEW MEXICO`}
                  locale={locale}
                />
              </div>
            </AdbPlasterCard>
          </div>
        </section>

        {/* Three High-Desert Craft Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {DESERT_STUDIES.map((study) => {
            const isSelected = study.id === activeStudy.id;
            return (
              <AdbPlasterCard key={study.id} active={isSelected} vigaTrim>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <AdbBadge tone={study.tone === "turquoise" ? "turquoise" : "sienna"}>
                        {study.code}
                      </AdbBadge>
                      <span className="adb-mono text-[11px] text-[var(--adb-ink-muted)]">
                        ALT {study.sunAngle}°
                      </span>
                    </div>
                    <h2 className="adb-display text-[17px] font-bold text-[var(--adb-ink)]">
                      {isZh ? study.title.zh : study.title.en}
                    </h2>
                    <div className="adb-mono flex items-center gap-1.5 text-[11.5px] text-[var(--adb-inlay-text)]">
                      <AdbIcon icon={study.tone === "turquoise" ? Gem : Hammer} size="xs" />
                      <span>{study.meta}</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--adb-ink-sub)]">
                      {isZh ? study.summary.zh : study.summary.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--adb-border-faint)] pt-3">
                    <span className="adb-mono inline-flex items-center gap-1 text-[11.5px] text-[var(--adb-ink-muted)]">
                      <AdbIcon icon={Sun} size="xs" />
                      <span>{study.sunAngle}° SUN</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectStudy(study)}
                      className="adb-transition adb-mono cursor-pointer text-[12px] font-bold text-[var(--adb-inlay-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 当前专题"
                          : "● ACTIVE STUDY"
                        : isZh
                          ? "切换投影 →"
                          : "VIEW STUDY →"}
                    </button>
                  </div>
                </div>
              </AdbPlasterCard>
            );
          })}
        </section>
      </div>
    </div>
  );
}
