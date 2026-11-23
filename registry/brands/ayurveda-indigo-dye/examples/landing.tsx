import { Check, Copy, Droplets, FlaskConical, Grid2x2, Leaf } from "lucide-react";
import * as React from "react";
import {
  IdgBadge,
  IdgButton,
  IdgDyeSwitcher,
  IdgDyeVatSwatch,
  IdgIcon,
  IdgLoomMark,
  IdgSelvedgeCard,
  IdgShiboriSwatch,
  idgDyeClass,
  type IdgDyeTone,
  type IdgLocale,
  type IdgShiboriPattern,
} from "../primitives";

interface DyeRecipe {
  id: string;
  code: string;
  title: { zh: string; en: string };
  botanical: string;
  dips: number;
  pattern: IdgShiboriPattern;
  tone: IdgDyeTone;
  mordant: string;
  summary: { zh: string; en: string };
}

const BOTANICAL_RECIPES: DyeRecipe[] = [
  {
    id: "vat-indigo",
    code: "IDG-5401",
    title: { zh: "天然发酵木蓝六浸靛", en: "Fermented Indigofera Six-Dip Vat" },
    botanical: "Indigofera tinctoria · pH 10.6",
    dips: 6,
    pattern: "kanoko",
    tone: "indigo",
    mordant: "Lime + Jaggery Reduction",
    summary: {
      zh: "以棕榈糖与熟石灰维持活性草木发酵缸，六次慢浸氧化得沉静深靛，配鹿子绞缬留白圆点。",
      en: "Natural jaggery-and-lime vat dipped six times in open air for rich botanical indigo over kanoko resist dots.",
    },
  },
  {
    id: "madder-brick",
    code: "IDG-5409",
    title: { zh: "茜草根明矾砖红织边", en: "Madder-Root & Alum Brick Bath" },
    botanical: "Rubia cordifolia · 62°C",
    dips: 4,
    pattern: "arashi",
    tone: "madder",
    mordant: "Myrobalan + Alum",
    summary: {
      zh: "先以诃子单宁与天然明矾预媒，再入低温茜草根浴缓煮，织成温润砖红并作卡迪棉织边缝线。",
      en: "Pre-mordanted in myrobalan tannin and alum before gentle madder simmering for warm brick selvedge threads.",
    },
  },
  {
    id: "itajime-midnight",
    code: "IDG-5416",
    title: { zh: "板缔夹缬午夜八浸布", en: "Itajime Clamped Midnight Khadi" },
    botanical: "60s Hand-Spun Cotton · 8 Dips",
    dips: 8,
    pattern: "itajime",
    tone: "indigo",
    mordant: "Cedar Clamp Resist",
    summary: {
      zh: "将未漂卡迪原棉折成几何三角夹入雪松木板，八次浸染氧化呈现锐利留白与午夜靛青对话。",
      en: "Unbleached khadi folded between carved cedar blocks and immersed eight times for crisp geometric resist.",
    },
  },
];

export default function AyurvedaIndigoDyeLanding({ locale = "zh" }: { locale?: IdgLocale }) {
  const isZh = locale === "zh";
  const [dyeTone, setDyeTone] = React.useState<IdgDyeTone>("indigo");
  const [recipeId, setRecipeId] = React.useState("vat-indigo");
  const [dips, setDips] = React.useState(6);
  const [copied, setCopied] = React.useState(false);

  const activeRecipe = BOTANICAL_RECIPES.find((r) => r.id === recipeId) ?? BOTANICAL_RECIPES[0];
  const bathSlip = `NEEL & KHADI · VAT RECIPE :: ${activeRecipe.code} | ${dips} DIPS | ${activeRecipe.pattern.toUpperCase()} | ${activeRecipe.mordant}`;

  const handleSelectRecipe = (item: DyeRecipe) => {
    setRecipeId(item.id);
    setDips(item.dips);
    setDyeTone(item.tone);
  };

  const handleCopySlip = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(bathSlip).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`idg-root ${idgDyeClass(dyeTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Dyehouse Header */}
        <header className="idg-cloth idg-selvedge-rule flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <IdgLoomMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="idg-display truncate text-[17px] font-bold text-[var(--idg-ink)]">
                {isZh ? "NEEL & KHADI · 靛蓝草木染织坊" : "NEEL & KHADI · BOTANICAL DYEHOUSE"}
              </div>
              <div className="idg-mono truncate text-[11px] text-[var(--idg-ink-muted)]">
                {isZh
                  ? "未漂手纺卡迪棉 · 发酵草木靛蓝 · 绞缬防染与茜红织边"
                  : "UNBLEACHED KHADI COTTON · FERMENTED INDIGO · SHIBORI & SELVEDGE"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <IdgBadge tone="neem">
              <span className="idg-vat-ripple h-1.5 w-1.5 rounded-full bg-[var(--idg-neem)]" />
              <span>{isZh ? "靛缸活性稳态" : "VAT ACTIVE"}</span>
            </IdgBadge>
            <IdgDyeSwitcher tone={dyeTone} onChange={setDyeTone} locale={locale} />
          </div>
        </header>

        {/* Hero Stage: Botanical Dyehouse Manifesto + Live Dip Ramp & Shibori Cloth */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <IdgSelvedgeCard active selvedge className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <IdgBadge tone="dye">TN-BRAND-182 · IDG-54</IdgBadge>
                  <IdgBadge tone="madder">
                    {isZh ? "草木绞缬与手纺卡迪美学" : "AYURVASTRA & SHIBORI CRAFT"}
                  </IdgBadge>
                </div>

                <div className="space-y-2.5">
                  <h1 className="idg-display text-[28px] leading-[1.16] font-bold text-[var(--idg-ink)] sm:text-[36px]">
                    {isZh
                      ? "在未漂卡迪原棉上，以八次草木浸染氧化一片午夜深靛。"
                      : "Deepen raw khadi cotton through eight patient botanical indigo immersions."}
                  </h1>
                  <p className="max-w-[52ch] text-[14.5px] leading-[1.7] text-[var(--idg-ink-sub)]">
                    {isZh
                      ? "NEEL & KHADI 将阿育吠陀草木染织、手工绞缬防染几何与茜草根平针赤红织边融为双极界面，在棉布昼光与深靛染缸之间呈现温润克制的织物呼吸。"
                      : "NEEL & KHADI blends Ayurvedic herbal dyeing, hand-bound shibori resist patterns, and stitched madder-root selvedges across sunlit khadi cotton and midnight indigo vats."}
                  </p>
                </div>

                {/* Botanical Recipe Selector */}
                <div className="space-y-2">
                  <div className="idg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--idg-ink-muted)] uppercase">
                    {isZh ? "切换今晨染坊草木配方" : "SELECT TODAY'S BOTANICAL DYE RECIPE"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {BOTANICAL_RECIPES.map((recipe) => (
                      <IdgButton
                        key={recipe.id}
                        size="sm"
                        variant="outline"
                        selected={recipe.id === activeRecipe.id}
                        onClick={() => handleSelectRecipe(recipe)}
                      >
                        <IdgIcon
                          icon={recipe.tone === "madder" ? FlaskConical : Droplets}
                          size="xs"
                        />
                        <span>{isZh ? recipe.title.zh : recipe.title.en}</span>
                      </IdgButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* Copyable Vat Recipe Card */}
              <div className="idg-vat flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="idg-mono block text-[12px] whitespace-nowrap text-[var(--idg-dye-text)]">
                    {bathSlip}
                  </code>
                </div>
                <IdgButton
                  variant="primary"
                  size="sm"
                  onClick={handleCopySlip}
                  className="shrink-0"
                >
                  <IdgIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已抄录染方"
                        : "Recipe Copied"
                      : isZh
                        ? "抄录染缸单"
                        : "Copy Recipe"}
                  </span>
                </IdgButton>
              </div>
            </div>
          </IdgSelvedgeCard>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <IdgSelvedgeCard active selvedge>
              <div className="space-y-3.5">
                <IdgDyeVatSwatch dips={dips} onChangeDips={setDips} locale={locale} />
                <IdgShiboriSwatch
                  pattern={activeRecipe.pattern}
                  dips={dips}
                  clothLabel={isZh ? activeRecipe.title.zh : activeRecipe.title.en}
                  locale={locale}
                />
              </div>
            </IdgSelvedgeCard>
          </div>
        </section>

        {/* Three Botanical Dye Recipe Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BOTANICAL_RECIPES.map((recipe) => {
            const isSelected = recipe.id === activeRecipe.id;
            return (
              <IdgSelvedgeCard key={recipe.id} active={isSelected} selvedge>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <IdgBadge tone={recipe.tone === "madder" ? "madder" : "indigo"}>
                        {recipe.code}
                      </IdgBadge>
                      <span className="idg-mono text-[11px] text-[var(--idg-ink-muted)]">
                        {recipe.dips} DIPS
                      </span>
                    </div>
                    <h2 className="idg-display text-[17px] font-bold text-[var(--idg-ink)]">
                      {isZh ? recipe.title.zh : recipe.title.en}
                    </h2>
                    <div className="idg-mono flex items-center gap-1.5 text-[11.5px] text-[var(--idg-dye-text)]">
                      <IdgIcon icon={recipe.tone === "madder" ? Leaf : Grid2x2} size="xs" />
                      <span>{recipe.botanical}</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-[var(--idg-ink-sub)]">
                      {isZh ? recipe.summary.zh : recipe.summary.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--idg-border-faint)] pt-3">
                    <span className="idg-mono text-[11.5px] text-[var(--idg-ink-muted)]">
                      {recipe.mordant}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectRecipe(recipe)}
                      className="idg-transition idg-mono cursor-pointer text-[12px] font-semibold text-[var(--idg-dye-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 当前染缸"
                          : "● ACTIVE VAT"
                        : isZh
                          ? "试染此方 →"
                          : "LOAD VAT →"}
                    </button>
                  </div>
                </div>
              </IdgSelvedgeCard>
            );
          })}
        </section>
      </div>
    </div>
  );
}
