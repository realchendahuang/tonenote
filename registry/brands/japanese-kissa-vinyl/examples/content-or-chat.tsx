import { BookOpen, Flame, Gauge, Sliders, Volume2 } from "lucide-react";
import * as React from "react";
import {
  KsaBadge,
  KsaButton,
  KsaIcon,
  KsaObiSwitcher,
  KsaSleeveCard,
  KsaToggle,
  KsaTurntableDeck,
  KsaVuMeter,
  ksaObiClass,
  type KsaLocale,
  type KsaObiTone,
  type KsaRpm,
} from "../primitives";

interface TubeVoicing {
  id: string;
  name: { zh: string; en: string };
  tube: string;
  gainDb: number;
  biasMa: string;
  character: { zh: string; en: string };
}

const TUBE_VOICINGS: TubeVoicing[] = [
  {
    id: "triode-300b",
    name: { zh: "300B 直热三极管", en: "300B Direct Triode" },
    tube: "WE-300B · 8W",
    gainDb: -3.0,
    biasMa: "42 mA",
    character: {
      zh: "中频醇厚饱满，人声与次中音萨克斯自带松香木箱光泽，适合深夜近场聆听。",
      en: "Liquid midrange warmth with natural cedar resonance, ideal for intimate late-night tenor jazz.",
    },
  },
  {
    id: "pentode-kt88",
    name: { zh: "KT88 推挽甲类", en: "KT88 Class-A Push-Pull" },
    tube: "KT88 · 32W",
    gainDb: -1.5,
    biasMa: "58 mA",
    character: {
      zh: "低音提琴弹性强劲、铜管群齐奏从容不迫，撑起大号角箱厅堂声场。",
      en: "Effortless low-end grip for double bass and brass sections through large cedar horn cabinets.",
    },
  },
  {
    id: "el34-mullard",
    name: { zh: "EL34 古典温润", en: "EL34 Vintage Warmth" },
    tube: "EL34 · 22W",
    gainDb: -4.5,
    biasMa: "48 mA",
    character: {
      zh: "细腻丝滑的高频空气感，将 1960 年代单声道敲击铜钹刻画得柔润耐听。",
      en: "Silky upper-harmonic air that softens vintage mono ride cymbals across long album sides.",
    },
  },
  {
    id: "mc-mono",
    name: { zh: "单声道 MC 唱放", en: "Mono MC Phono Stage" },
    tube: "ECC83 · RIAA",
    gainDb: 0.5,
    biasMa: "36 mA",
    character: {
      zh: "专为 1958–1974 单声道厚盘调校的 RIAA 曲线，中轴凝聚力极强。",
      en: "Dedicated mono RIAA equalization locking center-image horn presence on deep-groove pressings.",
    },
  },
];

export default function JapaneseKissaVinylContent({ locale = "zh" }: { locale?: KsaLocale }) {
  const isZh = locale === "zh";
  const [obiTone, setObiTone] = React.useState<KsaObiTone>("amber");
  const [voicingId, setVoicingId] = React.useState("triode-300b");
  const [gainDb, setGainDb] = React.useState(-3.0);
  const [rpm, setRpm] = React.useState<KsaRpm>(33);
  const [spinning, setSpinning] = React.useState(true);
  const [monoBridge, setMonoBridge] = React.useState(false);

  const voicing = TUBE_VOICINGS.find((v) => v.id === voicingId) ?? TUBE_VOICINGS[0];
  const rightLevel = monoBridge ? gainDb : Math.max(-20, gainDb - 1.1);

  const handleSelectVoicing = (next: TubeVoicing) => {
    setVoicingId(next.id);
    setGainDb(next.gainDb);
    setMonoBridge(next.id === "mc-mono");
  };

  return (
    <div className={`ksa-root ${ksaObiClass(obiTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <KsaSleeveCard
          active
          obiLabel={isZh ? "音響室 · 真空管調音" : "ACOUSTIC BOOTH · TUBE VU"}
          obiCode={voicing.biasMa}
          obiTone={obiTone === "amber" ? "indigo" : "amber"}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="ksa-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ksa-obi-text)] uppercase">
                ANALOG VU & TUBE ACOUSTICS STUDIO
              </div>
              <h1 className="ksa-display mt-0.5 text-[22px] font-bold text-[var(--ksa-ink)] sm:text-[26px]">
                {isZh ? "模拟唱盘与真空管声学调音台" : "Turntable, VU Meter & Tube Booth"}
              </h1>
            </div>
            <KsaObiSwitcher tone={obiTone} onChange={setObiTone} locale={locale} />
          </div>
        </KsaSleeveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Tube Amplifier Voicing, Gain Scrub & Liner Notes */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <KsaSleeveCard>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <KsaIcon icon={Flame} size="sm" className="text-[var(--ksa-amber-text)]" />
                    <h2 className="ksa-display text-[17px] font-bold text-[var(--ksa-ink)]">
                      {isZh ? "切换真空管功放音色" : "Select Vacuum-Tube Voicing"}
                    </h2>
                  </div>
                  <KsaBadge tone="amber">{voicing.tube}</KsaBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TUBE_VOICINGS.map((v) => (
                    <KsaButton
                      key={v.id}
                      variant="outline"
                      size="sm"
                      selected={v.id === voicing.id}
                      onClick={() => handleSelectVoicing(v)}
                    >
                      <KsaIcon icon={Sliders} size="xs" />
                      <span>{isZh ? v.name.zh : v.name.en}</span>
                    </KsaButton>
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-[var(--ksa-ink-sub)]">
                  {isZh ? voicing.character.zh : voicing.character.en}
                </p>

                {/* Analog Gain Scrubber Driving Both VU Needles */}
                <div className="ksa-plinth space-y-2.5 p-3.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label
                      htmlFor="ksa-booth-gain"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--ksa-ink)]"
                    >
                      <KsaIcon icon={Volume2} size="xs" className="text-[var(--ksa-obi-text)]" />
                      <span>
                        {isZh ? "功放输入电平（驱动 VU 表针）" : "Preamp Drive Level (VU Needles)"}
                      </span>
                    </label>
                    <span className="ksa-mono font-bold text-[var(--ksa-obi-text)]">
                      {gainDb > 0 ? `+${gainDb.toFixed(1)}` : gainDb.toFixed(1)} dB
                    </span>
                  </div>
                  <input
                    id="ksa-booth-gain"
                    type="range"
                    min={-20}
                    max={3}
                    step={0.5}
                    value={gainDb}
                    onChange={(e) => setGainDb(Number(e.target.value))}
                    style={{ accentColor: "var(--ksa-obi-fill)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="ksa-mono flex justify-between text-[10.5px] text-[var(--ksa-ink-muted)]">
                    <span>-20 dB (WHISPER)</span>
                    <span>-3 dB (SWEET SPOT)</span>
                    <span>+3 dB (PEAK)</span>
                  </div>
                </div>

                {/* Twin Analog VU Meters */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <KsaVuMeter
                    levelDb={spinning ? gainDb : -20}
                    channelLabel={monoBridge ? "MONO-L" : "CH-L · HORN"}
                    locale={locale}
                  />
                  <KsaVuMeter
                    levelDb={spinning ? rightLevel : -20}
                    channelLabel={monoBridge ? "MONO-R" : "CH-R · HORN"}
                    locale={locale}
                  />
                </div>

                {/* Bilingual Liner Note Sheet */}
                <div className="ksa-recess space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="ksa-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ksa-ink-muted)] uppercase">
                      <KsaIcon
                        icon={BookOpen}
                        size="xs"
                        className="text-[var(--ksa-indigo-text)]"
                      />
                      <span>{isZh ? "昭和四九年 · 聆听手记" : "SHOWA 49 · LINER NOTES"}</span>
                    </span>
                    <span className="ksa-mono text-[11px] text-[var(--ksa-obi-text)]">
                      BIAS {voicing.biasMa}
                    </span>
                  </div>
                  <p className="ksa-display text-[14px] leading-[1.75] text-[var(--ksa-ink)]">
                    {isZh
                      ? "「当唱针轻轻落入初回单声道厚盘的第一道纹路，轻微的底噪仿佛老木门外飘落的细雨。不要急着切歌——让 300B 的琥珀灯丝替萨克斯风保留完整的呼吸余韵。」"
                      : '"As the diamond stylus settles into the first deep groove of a mono pressing, subtle surface warmth hushes the counter. Never skip mid-side—let the glowing 300B filaments carry every breath of the horn."'}
                  </p>
                </div>
              </div>
            </KsaSleeveCard>
          </div>

          {/* Right: Rotary Turntable Deck & Mono Bridge Control */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <KsaSleeveCard active>
              <KsaTurntableDeck
                rpm={rpm}
                spinning={spinning}
                title={
                  isZh ? `${voicing.name.zh} · 试听母盘` : `${voicing.name.en} · Reference Disc`
                }
                catalogCode={`KSA-74 · ${voicing.tube}`}
                onToggleSpin={() => setSpinning((v) => !v)}
                onChangeRpm={setRpm}
                locale={locale}
              />
              <div className="mt-4 border-t border-[var(--ksa-border-faint)] pt-3">
                <KsaToggle
                  checked={monoBridge}
                  onChange={setMonoBridge}
                  label={isZh ? "单声道双表同步桥接" : "Mono Cartridge Bridge"}
                  description={
                    isZh
                      ? "锁定左右表针同步摆动，忠实还原 1960 年代单声道黑胶相位。"
                      : "Locks left and right VU ballistics together for vintage mono LP playback."
                  }
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-[var(--ksa-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <KsaIcon icon={Gauge} size="xs" className="text-[var(--ksa-amber-text)]" />
                  <span>{isZh ? "阴极偏压电流" : "Cathode Plate Bias"}</span>
                </span>
                <span className="ksa-mono font-bold text-[var(--ksa-ink)]">{voicing.biasMa}</span>
              </div>
            </KsaSleeveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
