import { BookOpen, Compass, Gem, Mountain, Sun } from "lucide-react";
import * as React from "react";
import {
  AdbBadge,
  AdbButton,
  AdbIcon,
  AdbInlaySwitcher,
  AdbMesaHorizon,
  AdbPlasterCard,
  AdbToggle,
  AdbTurquoiseInlay,
  adbInlayClass,
  type AdbInlayTone,
  type AdbLocale,
} from "../primitives";

interface DesertLightPreset {
  id: string;
  name: { zh: string; en: string };
  clock: string;
  sunAngle: number;
  kelvin: string;
  pigment: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const LIGHT_PRESETS: DesertLightPreset[] = [
  {
    id: "dawn-alpenglow",
    name: { zh: "桑格雷山晨曦", en: "Sangre Dawn Alpenglow" },
    clock: "06:45 · 20° ALT",
    sunAngle: 20,
    kelvin: "3400K ROSE CLAY",
    pigment: { zh: "天然氧化铁淡赭粉", en: "Pale Iron-Oxide Sienna Wash" },
    notes: {
      zh: "初升斜阳掠过桑格雷山脊，手抹土坯墙泛起浅玫瑰砂陶暖色，木梁阴影舒展修长。",
      en: "Low morning rays brush adobe parapets in pale rose-sand while viga rafters stretch long shadows.",
    },
  },
  {
    id: "high-noon",
    name: { zh: "正午七千尺晴空", en: "7,000-Foot High Noon" },
    clock: "12:30 · 70° ALT",
    sunAngle: 70,
    kelvin: "5600K CLEAR SKY",
    pigment: { zh: "塞里洛斯绿松石蓝", en: "Cerrillos Mineral Turquoise" },
    notes: {
      zh: "高原正午日照纯净通透，深檐廊下形成干爽阴凉，绿松石银镶门框成为视觉定海针。",
      en: "Crisp high-altitude noon sharpens shadowed portals while turquoise silver inlay cools the palette.",
    },
  },
  {
    id: "golden-mesa",
    name: { zh: "峡谷熔金斜阳", en: "Canyon Golden Hour" },
    clock: "16:40 · 38° ALT",
    sunAngle: 38,
    kelvin: "3900K BURNT SIENNA",
    pigment: { zh: "熟赭红峡谷黏土", en: "Burnt Canyon Sienna Clay" },
    notes: {
      zh: "下午四点的圣菲经典侧光将手工抹泥肌理与阶梯女儿墙雕塑感推至极致。",
      en: "Classic four-o'clock Santa Fe raking light sculpts hand-troweled clay texture across every terrace.",
    },
  },
  {
    id: "desert-dusk",
    name: { zh: "沙漠暮蓝与松香", en: "Desert Twilight & Piñon Smoke" },
    clock: "19:50 · 16° ALT",
    sunAngle: 16,
    kelvin: "2600K HEARTH DUSK",
    pigment: { zh: "焦矮松炭褐与松石", en: "Charred Piñon Dusk & Silver" },
    notes: {
      zh: "暮色降临，庭院切入暗土坯深色模式，矮松柴火微香与氧化银松石的清辉静静浮现。",
      en: "Dusk ushers in canyon dark mode where warm ember sienna meets cool sterling turquoise glint.",
    },
  },
];

export default function DesertAdobeSantaFeContent({ locale = "zh" }: { locale?: AdbLocale }) {
  const isZh = locale === "zh";
  const [inlay, setInlay] = React.useState<AdbInlayTone>("sienna");
  const [presetId, setPresetId] = React.useState("golden-mesa");
  const [sunAngle, setSunAngle] = React.useState(38);
  const [shimmer, setShimmer] = React.useState(true);

  const preset = LIGHT_PRESETS.find((p) => p.id === presetId) ?? LIGHT_PRESETS[0];

  const handlePickPreset = (next: DesertLightPreset) => {
    setPresetId(next.id);
    setSunAngle(next.sunAngle);
    setInlay(next.id === "high-noon" ? "turquoise" : "sienna");
  };

  return (
    <div className={`adb-root ${adbInlayClass(inlay)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <AdbPlasterCard active vigaTrim>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="adb-mono text-[11px] font-bold tracking-[0.12em] text-[var(--adb-inlay-text)] uppercase">
                HIGH-DESERT SUNLIGHT &amp; EARTH PIGMENT STUDIO
              </div>
              <h1 className="adb-display mt-0.5 text-[22px] font-bold text-[var(--adb-ink)] sm:text-[26px]">
                {isZh ? "高地沙漠日照与矿物土色工坊" : "High-Desert Sunlight & Pigment Studio"}
              </h1>
            </div>
            <AdbInlaySwitcher tone={inlay} onChange={setInlay} locale={locale} />
          </div>
        </AdbPlasterCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Desert Light Presets, Solar Elevation Slider & Field Notes */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <AdbPlasterCard vigaTrim>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <AdbIcon icon={Sun} size="sm" className="text-[var(--adb-sienna-text)]" />
                    <h2 className="adb-display text-[17px] font-bold text-[var(--adb-ink)]">
                      {isZh ? "选择圣菲高地时辰光影" : "Select High-Desert Light Hour"}
                    </h2>
                  </div>
                  <AdbBadge tone="sienna">{preset.clock}</AdbBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {LIGHT_PRESETS.map((p) => (
                    <AdbButton
                      key={p.id}
                      variant="outline"
                      size="sm"
                      selected={p.id === preset.id}
                      onClick={() => handlePickPreset(p)}
                    >
                      <AdbIcon icon={Mountain} size="xs" />
                      <span>{isZh ? p.name.zh : p.name.en}</span>
                    </AdbButton>
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-[var(--adb-ink-sub)]">
                  {isZh ? preset.notes.zh : preset.notes.en}
                </p>

                {/* Solar Altitude Scrubber */}
                <div className="adb-bench space-y-2.5 p-3.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label
                      htmlFor="adb-studio-sun"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--adb-ink)]"
                    >
                      <AdbIcon icon={Compass} size="xs" className="text-[var(--adb-inlay-text)]" />
                      <span>
                        {isZh ? "太阳高度角（驱动土坯墙影）" : "Solar Elevation (Adobe Shadows)"}
                      </span>
                    </label>
                    <span className="adb-mono font-bold text-[var(--adb-inlay-text)]">
                      {sunAngle}° ALT
                    </span>
                  </div>
                  <input
                    id="adb-studio-sun"
                    type="range"
                    min={15}
                    max={75}
                    step={1}
                    value={sunAngle}
                    onChange={(e) => setSunAngle(Number(e.target.value))}
                    style={{ accentColor: "var(--adb-inlay-fill)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="adb-mono flex justify-between text-[10.5px] text-[var(--adb-ink-muted)]">
                    <span>15° (LONG SHADOW)</span>
                    <span>45° (GOLDEN MESA)</span>
                    <span>75° (HIGH NOON)</span>
                  </div>
                </div>

                {/* Bilingual Earthen Architecture Journal */}
                <div className="adb-niche space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="adb-mono inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--adb-ink-muted)] uppercase">
                      <AdbIcon
                        icon={BookOpen}
                        size="xs"
                        className="text-[var(--adb-turquoise-text)]"
                      />
                      <span>{isZh ? "圣菲高地营造田野录" : "SANTA FE EARTHEN FIELD LOG"}</span>
                    </span>
                    <span className="adb-mono text-[11px] text-[var(--adb-inlay-text)]">
                      {preset.kelvin}
                    </span>
                  </div>
                  <p className="adb-display text-[14px] leading-[1.76] text-[var(--adb-ink)]">
                    {isZh
                      ? "「厚土坯墙从不与烈日对抗——它借圆润抹角收容七千英尺高原的清冽光照，让松木桁梁的短影与一枚绿松石银镶自然平衡冷暖。」"
                      : '"Thick adobe walls never fight the high-desert sun—they soften seven-thousand-foot brilliance into warm rounded corners balanced by viga rafters and a single turquoise silver bezel."'}
                  </p>
                </div>
              </div>
            </AdbPlasterCard>
          </div>

          {/* Right: Live Solar Horizon & Silver Cabochon */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <AdbPlasterCard active vigaTrim>
              <div className="space-y-3.5">
                <AdbMesaHorizon
                  sunAngle={sunAngle}
                  lightLabel={isZh ? preset.name.zh : preset.name.en}
                  onChangeAngle={setSunAngle}
                  locale={locale}
                />
                <AdbTurquoiseInlay
                  stoneName={isZh ? preset.pigment.zh : preset.pigment.en}
                  mineOrigin={`35.687°N · ${preset.kelvin}`}
                  shimmer={shimmer}
                  locale={locale}
                />
                <div className="border-t border-[var(--adb-border-faint)] pt-3">
                  <AdbToggle
                    checked={shimmer}
                    onChange={setShimmer}
                    label={isZh ? "氧化银镶微辉动效" : "Oxidized Silver Bezel Sheen"}
                    description={
                      isZh
                        ? "在系统开启减弱动效时自动保持沉静哑光。"
                        : "Rests matte automatically when prefers-reduced-motion is enabled."
                    }
                  />
                </div>
                <div className="flex items-center justify-between text-[12px] text-[var(--adb-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <AdbIcon icon={Gem} size="xs" className="text-[var(--adb-turquoise-text)]" />
                    <span>{isZh ? "对应矿物色温" : "Mineral Kelvin Profile"}</span>
                  </span>
                  <span className="adb-mono font-bold text-[var(--adb-ink)]">{preset.kelvin}</span>
                </div>
              </div>
            </AdbPlasterCard>
          </div>
        </div>
      </div>
    </div>
  );
}
