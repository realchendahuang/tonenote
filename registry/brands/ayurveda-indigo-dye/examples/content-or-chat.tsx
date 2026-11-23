import { BookOpen, Droplets, FlaskConical, Grid2x2, Leaf } from "lucide-react";
import * as React from "react";
import {
  IdgBadge,
  IdgButton,
  IdgDyeSwitcher,
  IdgDyeVatSwatch,
  IdgIcon,
  IdgSelvedgeCard,
  IdgShiboriSwatch,
  IdgToggle,
  idgDyeClass,
  type IdgDyeTone,
  type IdgLocale,
  type IdgShiboriPattern,
} from "../primitives";

interface ShiboriTechnique {
  id: IdgShiboriPattern;
  name: { zh: string; en: string };
  ratio: string;
  defaultDips: number;
  ph: string;
  desc: { zh: string; en: string };
}

const SHIBORI_TECHNIQUES: ShiboriTechnique[] = [
  {
    id: "kanoko",
    name: { zh: "鹿子绞（Kanoko）", en: "Kanoko Bound Dots" },
    ratio: "60s Khadi · Wax Thread",
    defaultDips: 6,
    ph: "pH 10.6",
    desc: {
      zh: "以涂蜡亚麻线逐粒掐扎棉布，松开后如梅花鹿背般散布灵动米白星点，最见手工耐心。",
      en: "Pinched cotton knots bound tightly with waxed linen thread yield organic fawn-spot rings.",
    },
  },
  {
    id: "arashi",
    name: { zh: "岚绞（Arashi）", en: "Arashi Pole-Wrap" },
    ratio: "80s Mulmul · Bamboo Pole",
    defaultDips: 4,
    ph: "pH 10.4",
    desc: {
      zh: "斜向缠绕竹筒并紧密推褶，浸染出如山岚骤雨般倾斜流淌的细腻靛蓝条纹。",
      en: "Cloth wound diagonally around a bamboo pole and scrunched produces rain-swept striations.",
    },
  },
  {
    id: "itajime",
    name: { zh: "板缔（Itajime）", en: "Itajime Wood Clamp" },
    ratio: "50s Heavy Khadi · Cedar",
    defaultDips: 8,
    ph: "pH 10.8",
    desc: {
      zh: "将卡迪原棉手风琴式折叠并夹入两块雪松木方，形成建筑般明快的菱形防染格律。",
      en: "Accordion-folded cotton clamped between twin cedar blocks creates crisp architectural diamonds.",
    },
  },
  {
    id: "kumo",
    name: { zh: "蜘蛛绞（Kumo）", en: "Kumo Pleated Web" },
    ratio: "60s Slub Khadi · Fine Bind",
    defaultDips: 5,
    ph: "pH 10.5",
    desc: {
      zh: "精准细折并环绕缠线，浸染氧化后展开呈同心蛛网波纹，柔美且富有手纺肌理。",
      en: "Finely pleated conical wraps unfurl into concentric spiderweb halos across slubbed cotton.",
    },
  },
];

export default function AyurvedaIndigoDyeContent({ locale = "zh" }: { locale?: IdgLocale }) {
  const isZh = locale === "zh";
  const [dyeTone, setDyeTone] = React.useState<IdgDyeTone>("indigo");
  const [pattern, setPattern] = React.useState<IdgShiboriPattern>("kanoko");
  const [dips, setDips] = React.useState(6);
  const [ripple, setRipple] = React.useState(true);
  const [alumMordant, setAlumMordant] = React.useState(true);

  const technique = SHIBORI_TECHNIQUES.find((t) => t.id === pattern) ?? SHIBORI_TECHNIQUES[0];

  const handleSelectTechnique = (next: ShiboriTechnique) => {
    setPattern(next.id);
    setDips(next.defaultDips);
  };

  return (
    <div className={`idg-root ${idgDyeClass(dyeTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <IdgSelvedgeCard active selvedge>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="idg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--idg-dye-text)] uppercase">
                SHIBORI RESIST &amp; VAT OXIDATION STUDIO
              </div>
              <h1 className="idg-display mt-0.5 text-[22px] font-bold text-[var(--idg-ink)] sm:text-[26px]">
                {isZh ? "绞缬防染纹样与染缸浸染工坊" : "Shibori Resist & Vat Immersion Studio"}
              </h1>
            </div>
            <IdgDyeSwitcher tone={dyeTone} onChange={setDyeTone} locale={locale} />
          </div>
        </IdgSelvedgeCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Shibori Pattern Selector, Dip Scrubber & Mordant Journal */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <IdgSelvedgeCard selvedge>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <IdgIcon icon={Grid2x2} size="sm" className="text-[var(--idg-indigo-text)]" />
                    <h2 className="idg-display text-[17px] font-bold text-[var(--idg-ink)]">
                      {isZh ? "选择传统绞缬防染技法" : "Select Shibori Resist Pattern"}
                    </h2>
                  </div>
                  <IdgBadge tone="indigo">{technique.ratio}</IdgBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {SHIBORI_TECHNIQUES.map((t) => (
                    <IdgButton
                      key={t.id}
                      variant="outline"
                      size="sm"
                      selected={t.id === technique.id}
                      onClick={() => handleSelectTechnique(t)}
                    >
                      <IdgIcon icon={Leaf} size="xs" />
                      <span>{isZh ? t.name.zh : t.name.en}</span>
                    </IdgButton>
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-[var(--idg-ink-sub)]">
                  {isZh ? technique.desc.zh : technique.desc.en}
                </p>

                {/* Indigo Vat Immersion Slider */}
                <div className="idg-loom space-y-2.5 p-3.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label
                      htmlFor="idg-studio-dips"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--idg-ink)]"
                    >
                      <IdgIcon icon={Droplets} size="xs" className="text-[var(--idg-dye-text)]" />
                      <span>
                        {isZh ? "草木靛缸浸染次数（1–8 次）" : "Indigo Vat Immersion Dips (1–8)"}
                      </span>
                    </label>
                    <span className="idg-mono font-bold text-[var(--idg-dye-text)]">
                      {dips} DIPS
                    </span>
                  </div>
                  <input
                    id="idg-studio-dips"
                    type="range"
                    min={1}
                    max={8}
                    step={1}
                    value={dips}
                    onChange={(e) => setDips(Number(e.target.value))}
                    style={{ accentColor: "var(--idg-dye-fill)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="idg-mono flex justify-between text-[10.5px] text-[var(--idg-ink-muted)]">
                    <span>1 DIP (SKY)</span>
                    <span>4 DIPS (ASAGI)</span>
                    <span>8 DIPS (MIDNIGHT)</span>
                  </div>
                </div>

                {/* Live Shibori Swatch Preview */}
                <IdgShiboriSwatch
                  pattern={pattern}
                  dips={dips}
                  clothLabel={
                    isZh ? `${technique.name.zh} · 实染布样` : `${technique.name.en} · Live Cloth`
                  }
                  locale={locale}
                />

                {/* Bilingual Botanical Mordant Notes */}
                <div className="idg-vat space-y-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="idg-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--idg-ink-muted)] uppercase">
                      <IdgIcon
                        icon={BookOpen}
                        size="xs"
                        className="text-[var(--idg-madder-text)]"
                      />
                      <span>{isZh ? "草木染缸与阿育媒染手记" : "AYURVASTRA MORDANT JOURNAL"}</span>
                    </span>
                    <span className="idg-mono text-[11px] text-[var(--idg-turmeric-text)]">
                      {alumMordant ? "MYROBALAN + ALUM" : "RAW COTTON"}
                    </span>
                  </div>
                  <p className="idg-display text-[14px] leading-[1.76] text-[var(--idg-ink)]">
                    {isZh
                      ? "「木蓝染液入水时原呈淡黄绿，唯有耐心提布静候清风氧化十五分钟，深靛才真正落入卡迪棉纤维深处——急不得，也假不得。」"
                      : '"A living indigo vat leaves wet khadi pale chartreuse; only fifteen unhurried minutes in morning breeze oxidizes true deep botanical blue into the hand-spun fibers."'}
                  </p>
                </div>
              </div>
            </IdgSelvedgeCard>
          </div>

          {/* Right: Multi-Dip Vat Ramp & Mordant Controls */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <IdgSelvedgeCard active selvedge>
              <div className="space-y-3.5">
                <IdgDyeVatSwatch
                  dips={dips}
                  onChangeDips={setDips}
                  ripple={ripple}
                  locale={locale}
                />
                <div className="divide-y divide-[var(--idg-border-faint)] border-t border-[var(--idg-border-faint)] pt-2">
                  <IdgToggle
                    checked={alumMordant}
                    onChange={setAlumMordant}
                    label={isZh ? "诃子单宁 + 天然明矾预媒" : "Myrobalan & Alum Pre-Mordant"}
                    description={
                      isZh
                        ? "增强茜草根与草木色素牢度，令织边缝线历久弥新。"
                        : "Locks botanical madder and turmeric hues cleanly into raw cotton fibers."
                    }
                  />
                  <IdgToggle
                    checked={ripple}
                    onChange={setRipple}
                    label={isZh ? "活性发酵缸柔波提示" : "Living Vat Surface Breath"}
                    description={
                      isZh
                        ? "在减弱动效模式下自动静止。"
                        : "Automatically pauses under prefers-reduced-motion."
                    }
                  />
                </div>
                <div className="flex items-center justify-between text-[12px] text-[var(--idg-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <IdgIcon
                      icon={FlaskConical}
                      size="xs"
                      className="text-[var(--idg-neem-text)]"
                    />
                    <span>{isZh ? "推荐染缸碱度" : "Target Vat Alkalinity"}</span>
                  </span>
                  <span className="idg-mono font-bold text-[var(--idg-ink)]">{technique.ph}</span>
                </div>
              </div>
            </IdgSelvedgeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
