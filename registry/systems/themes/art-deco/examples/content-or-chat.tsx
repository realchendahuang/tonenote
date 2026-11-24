import { Bookmark, Check, Clock, Sparkles, Wine } from "lucide-react";
import * as React from "react";
import {
  DcoBadge,
  DcoButton,
  DcoDivider,
  DcoEmblem,
  DcoFrame,
  DcoIcon,
  type DcoLocale,
} from "../primitives";

type CourseId = "aperitif" | "tasting" | "digestif";

interface MenuItem {
  id: string;
  course: CourseId;
  code: string;
  name: { zh: string; en: string };
  vintage: string;
  price: number;
  notes: { zh: string; en: string };
}

const MENU_ITEMS: MenuItem[] = [
  {
    id: "m-1",
    course: "aperitif",
    code: "NO. 01",
    name: { zh: "克莱斯勒日出 · 香槟金酒", en: "Chrysler Sunburst Fizz" },
    vintage: "1928 RECIPE · 18% ABV",
    price: 34,
    notes: {
      zh: "年份白中白香槟、佛手柑利口酒、低温萃取苦橙皮与金箔糖晶。",
      en: "Vintage Blanc de Blancs, bergamot cordial, cold-pressed bitter orange, gilded crystal.",
    },
  },
  {
    id: "m-2",
    course: "aperitif",
    code: "NO. 02",
    name: { zh: "祖母绿苦艾马天尼", en: "Emerald Velvet Martini" },
    vintage: "SALON ARCHIVE · 24% ABV",
    price: 38,
    notes: {
      zh: "小批次干金酒、法国草本绿查特酒洗杯、干型味美思与腌制青榄。",
      en: "Small-batch dry gin, herbal Chartreuse rinse, dry vermouth, castelvetrano olive.",
    },
  },
  {
    id: "m-3",
    course: "tasting",
    code: "NO. 03",
    name: { zh: "布列塔尼蓝龙虾冻配鱼子酱", en: "Brittany Blue Lobster Aspic & Caviar" },
    vintage: "CHEF SIGNATURE · COLD COURSE",
    price: 78,
    notes: {
      zh: "冷萃龙虾清汤冻、15g 奥斯特拉鱼子酱、香槟酸奶油与微型莳萝。",
      en: "Clarified shellfish consommé, 15g Oscietra caviar, champagne crème fraîche, dill crown.",
    },
  },
  {
    id: "m-4",
    course: "tasting",
    code: "NO. 04",
    name: { zh: "黑松露烤鸽胸配佩里戈尔酱汁", en: "Périgord Truffle Roasted Squab" },
    vintage: "WARM COURSE · PAIR WITH BORDEAUX",
    price: 92,
    notes: {
      zh: "低温熟成乳鸽、冬季黑松露片、马德拉酒浓缩原汁与焦糖洋葱挞。",
      en: "Dry-aged squab breast, shaved winter truffle, Madeira reduction, caramelized onion tartlet.",
    },
  },
  {
    id: "m-5",
    course: "digestif",
    code: "NO. 05",
    name: { zh: "1974 年份大香槟区干邑", en: "1974 Grande Champagne Cognac" },
    vintage: "CELLAR VAULT · 43% ABV",
    price: 64,
    notes: {
      zh: "手吹水晶郁金香杯侍酒，呈现无花果干、雪松木与烘焙可可尾韵。",
      en: "Served in hand-blown crystal tulip glass; notes of dried fig, cedarwood, and roasted cacao.",
    },
  },
  {
    id: "m-6",
    course: "digestif",
    code: "NO. 06",
    name: { zh: "午夜黑曜石烟熏古典", en: "Midnight Onyx Smoked Old Fashioned" },
    vintage: "BARREL AGED · 32% ABV",
    price: 42,
    notes: {
      zh: "单桶黑麦威士忌、黑胡桃苦精、德梅拉拉焦糖与胡桃木轻烟。",
      en: "Single-barrel rye whiskey, black walnut bitters, demerara crystal, gentle hickory smoke.",
    },
  },
];

export default function ArtDecoContentExample({ locale = "zh" }: { locale?: DcoLocale }) {
  const isZh = locale === "zh";

  const [course, setCourse] = React.useState<CourseId>("aperitif");
  const [dossierIds, setDossierIds] = React.useState<string[]>(["m-1", "m-3"]);

  const toggleDossier = (id: string) => {
    setDossierIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const courseItems = MENU_ITEMS.filter((item) => item.course === course);
  const selectedItems = MENU_ITEMS.filter((item) => dossierIds.includes(item.id));
  const pairingTotal = selectedItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="dco-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-9">
        {/* PART 1: HERITAGE MONOGRAPH ARTICLE */}
        <DcoFrame
          variant="stepped"
          sunburst
          eyebrow={isZh ? "奥瑞利亚典藏志 · 第四章" : "MAISON AURELIA MONOGRAPH · CHAPTER IV"}
        >
          <article className="mx-auto max-w-3xl space-y-6 py-2">
            <header className="space-y-3 text-center">
              <div className="flex justify-center">
                <DcoEmblem kind="tourbillon" className="h-12 w-12" />
              </div>
              <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                PARIS 1925 — GENEVA 1928 · ARCHIVE ESSAY
              </div>
              <h1
                style={{ fontFamily: "var(--dco-font-display)" }}
                className="text-2xl leading-tight font-semibold tracking-[0.06em] sm:text-4xl"
              >
                {isZh ? "黄铜、几何与时间的秩序" : "BRASS, GEOMETRY & THE ORDER OF TIME"}
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--dco-ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <DcoIcon icon={Clock} size="xs" className="text-[var(--dco-gold-ink)]" />
                  {isZh ? "阅读约 4 分钟" : "4 MIN READ"}
                </span>
                <span aria-hidden="true">◆</span>
                <span>{isZh ? "策展手记 · É. Delacroix" : "CURATORIAL NOTE · É. DELACROIX"}</span>
              </div>
            </header>

            <DcoDivider label={isZh ? "工艺源流" : "PROVENANCE"} />

            <div className="space-y-4 text-sm leading-[1.82] text-[var(--dco-ink-secondary)] sm:text-[15px]">
              <p>
                {isZh
                  ? "一九二五年巴黎国际现代装饰与工业艺术博览会上，繁复柔靡的曲线正式退场，取而代之的是阶梯状的建筑折角、精确切割的八边形镜框与从太阳中心喷薄而出的放射金属线条。装饰艺术（Art Deco）从未将「装饰」视为多余的缀饰，而是让结构本身成为光影与黄金比例的舞台。"
                  : "At the 1925 Paris Exposition Internationale des Arts Décoratifs, languid floral scrollwork gave way to stepped ziggurat silhouettes, 45° beveled brass mirrors, and radiating sunburst rays. Art Deco never treated ornament as superficial—it transformed structural geometry itself into a theater of light."}
              </p>
              <p>
                {isZh
                  ? "在奥瑞利亚制表工坊中，这一精神被浓缩于直径仅三十九毫米的表盘之内：表匠以古老的玫瑰车床在纯金胚盘上雕出十二道日光放射纹，再以深邃克莱斯勒祖母绿大明火珐琅填平边缘，令指针每次扫过都宛如剧场幕布缓缓开启。"
                  : "Inside the Maison Aurelia atelier, that architectural ambition is distilled onto a 39mm dial: artisans engrave twelve sunburst rays across solid gold on a rose-engine lathe before framing the chapter ring in deep Chrysler Emerald grand feu enamel."}
              </p>
            </div>

            {/* Symmetrical Stepped Pull Quote */}
            <blockquote className="border-y border-[var(--dco-border)] bg-[var(--dco-surface-alt)] px-5 py-4 text-center">
              <p
                style={{ fontFamily: "var(--dco-font-display)" }}
                className="text-base font-semibold tracking-wide text-[var(--dco-ink)] sm:text-lg"
              >
                {isZh
                  ? "「真正的奢华从不喧哗——它藏在双线黄铜的 45° 倒角与毫不仓促的留白之中。」"
                  : "“True luxury never raises its voice—it dwells in 45° beveled brass and unhurried symmetry.”"}
              </p>
              <footer className="dco-meta mt-2 text-[10px] text-[var(--dco-gold-ink)]">
                ◆ MAISON AURELIA ARCHIVES · 1928 ◆
              </footer>
            </blockquote>
          </article>
        </DcoFrame>

        {/* PART 2: SALON VINTAGE COCKTAIL & TASTING MENU */}
        <DcoFrame
          variant="arch"
          eyebrow={
            isZh ? "午夜香槟酒廊 · 珍藏品鉴单" : "SALON D'OR · VINTAGE COCKTAIL & TASTING MENU"
          }
          className="space-y-6"
        >
          <div className="space-y-3 text-center">
            <h2
              style={{ fontFamily: "var(--dco-font-display)" }}
              className="text-2xl font-semibold tracking-[0.08em] sm:text-3xl"
            >
              {isZh ? "今夜侍酒与品鉴单" : "EVENING TASTING & ARCHIVE POURINGS"}
            </h2>
            <p className="mx-auto max-w-xl text-xs text-[var(--dco-ink-muted)] sm:text-sm">
              {isZh
                ? "切换餐前开胃酒、主厨冷热品鉴与年份餐后烈酒，点击加入你的今夜席间侍酒清单。"
                : "Browse apéritifs, chef tastings, and vault digestifs—select entries to compose your evening table dossier."}
            </p>

            {/* Course Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {(
                [
                  { id: "aperitif", zh: "I · 开胃香槟调酒", en: "I · APÉRITIF" },
                  { id: "tasting", zh: "II · 晚宴珍馐小品", en: "II · HORS D'ŒUVRE" },
                  { id: "digestif", zh: "III · 年份餐后烈酒", en: "III · DIGESTIF" },
                ] as const
              ).map((tab) => (
                <DcoButton
                  key={tab.id}
                  size="sm"
                  variant={course === tab.id ? "foil" : "outline"}
                  active={course === tab.id}
                  onClick={() => setCourse(tab.id)}
                >
                  {isZh ? tab.zh : tab.en}
                </DcoButton>
              ))}
            </div>
          </div>

          <DcoDivider />

          {/* Menu Entries */}
          <div key={course} className="dco-curtain-enter grid gap-4 md:grid-cols-2">
            {courseItems.map((item) => {
              const added = dossierIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className="flex min-w-0 flex-col justify-between gap-4 border border-[var(--dco-border)] bg-[var(--dco-surface-alt)] p-5"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                        ◆ {item.code} · {item.vintage}
                      </span>
                      <span
                        style={{ fontFamily: "var(--dco-font-mono)" }}
                        className="text-base font-semibold tabular-nums text-[var(--dco-ink)]"
                      >
                        ${item.price}
                      </span>
                    </div>
                    <h3
                      style={{ fontFamily: "var(--dco-font-display)" }}
                      className="text-lg font-semibold tracking-wide"
                    >
                      {item.name[locale]}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--dco-ink-secondary)]">
                      {item.notes[locale]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--dco-border-subtle)] pt-3">
                    <span className="dco-meta inline-flex items-center gap-1 text-[9px] text-[var(--dco-ink-muted)]">
                      <DcoIcon icon={Wine} size="xs" />
                      SALON D&apos;OR
                    </span>
                    <DcoButton
                      size="sm"
                      variant={added ? "emerald" : "outline"}
                      onClick={() => toggleDossier(item.id)}
                    >
                      <DcoIcon icon={added ? Check : Bookmark} size="xs" />
                      {added
                        ? isZh
                          ? "已入席单"
                          : "IN DOSSIER"
                        : isZh
                          ? "加入品鉴单"
                          : "ADD TO TABLE"}
                    </DcoButton>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Table Pairing Dossier Footer */}
          <div className="dco-emerald-panel flex flex-wrap items-center justify-between gap-4 border border-[var(--dco-on-emerald-gold)] px-5 py-4">
            <div className="min-w-0 space-y-1">
              <div className="dco-meta flex items-center gap-1.5 text-[10px] text-[var(--dco-on-emerald-gold-ink)]">
                <DcoIcon icon={Sparkles} size="xs" />
                {isZh ? "已选席间品鉴组合" : "SELECTED TABLE PAIRING DOSSIER"}
              </div>
              <div className="truncate text-xs text-[var(--dco-on-emerald-muted)]">
                {selectedItems.length > 0
                  ? selectedItems.map((i) => i.name[locale]).join("  ◆  ")
                  : isZh
                    ? "尚未挑选酒品或珍馐"
                    : "No selections added yet"}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span
                style={{ fontFamily: "var(--dco-font-mono)" }}
                className="text-lg font-semibold tabular-nums text-[var(--dco-on-emerald-gold-hi)]"
              >
                ${pairingTotal}
              </span>
              <DcoBadge tone="foil">
                {selectedItems.length} {isZh ? "项" : "ITEMS"}
              </DcoBadge>
            </div>
          </div>
        </DcoFrame>
      </div>
    </div>
  );
}
