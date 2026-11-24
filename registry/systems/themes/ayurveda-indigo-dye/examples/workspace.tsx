import { Droplets, RotateCcw, Scissors, Search } from "lucide-react";
import * as React from "react";
import {
  IdgBadge,
  IdgButton,
  IdgDyeSwitcher,
  IdgIcon,
  IdgInput,
  IdgSelvedgeCard,
  IdgTabs,
  idgDyeClass,
  type IdgBadgeTone,
  type IdgDyeTone,
  type IdgLocale,
} from "../primitives";

type VatBathFilter = "all" | "indigo" | "madder" | "herbal";

interface TextileBatch {
  id: string;
  lot: string;
  title: { zh: string; en: string };
  weaver: string;
  bath: "indigo" | "madder" | "herbal";
  yarn: string;
  dips: string;
  badgeTone: IdgBadgeTone;
  status: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const CLOTH_LEDGER: TextileBatch[] = [
  {
    id: "idg-1",
    lot: "IDG-5401",
    title: { zh: "鹿子绞缬六浸卡迪宽幅布", en: "Kanoko Six-Dip Khadi Bolt" },
    weaver: "Ananya Desai",
    bath: "indigo",
    yarn: "60s Hand-Spun",
    dips: "6 Dips · pH 10.6",
    badgeTone: "indigo",
    status: { zh: "氧化定色", en: "OXIDIZED" },
    notes: {
      zh: "经六次木蓝自然发酵缸浸染，手工解结后露出清晰米白棉眼，边缘以茜草红棉线平针锁边。",
      en: "Immersed six times in a living indigo vat and unbound to reveal crisp khadi dot rings with madder selvedge.",
    },
  },
  {
    id: "idg-2",
    lot: "IDG-5407",
    title: { zh: "岚绞斜纹细棉围巾胚布", en: "Arashi Pole-Wrap Khadi Stole" },
    weaver: "Devendra Khatri",
    bath: "indigo",
    yarn: "80s Mulmul Cotton",
    dips: "4 Dips · pH 10.4",
    badgeTone: "indigo",
    status: { zh: "晾晒漂洗", en: "SUN DRYING" },
    notes: {
      zh: "缠绕竹筒推皱扎紧入缸四浸，如骤雨斜织的浅葱与花色条纹在未漂细棉上自然晕散。",
      en: "Pleated diagonally on bamboo poles and dipped four times for storm-rain striations on sheer cotton.",
    },
  },
  {
    id: "idg-3",
    lot: "IDG-5411",
    title: { zh: "茜草根明矾砖红平纹布", en: "Madder-Root & Alum Plain Weave" },
    weaver: "Meera Solanki",
    bath: "madder",
    yarn: "40s Slub Khadi",
    dips: "62°C · 90 min",
    badgeTone: "madder",
    status: { zh: "媒染完成", en: "MORDANTED" },
    notes: {
      zh: "诃子与明矾预媒后低温浸煮茜草根，色泽温厚沉稳如古砖瓦，水洗牢度优异。",
      en: "Myrobalan-alum prepared slub cotton simmered below 65°C in madder root for deep terracotta brick.",
    },
  },
  {
    id: "idg-4",
    lot: "IDG-5418",
    title: { zh: "诃子姜黄与苦楝草本疗愈布", en: "Myrobalan Turmeric & Neem Cloth" },
    weaver: "Ananya Desai",
    bath: "herbal",
    yarn: "60s Organic Khadi",
    dips: "3 Baths · Herbal",
    badgeTone: "turmeric",
    status: { zh: "阿育草本", en: "AYURVASTRA" },
    notes: {
      zh: "遵循传统草木染序，以姜黄根茎、诃子果皮与苦楝叶温和浸染，织物亲肤透气。",
      en: "Infused sequentially in turmeric rhizome, myrobalan husk, and neem leaves following Ayurvastra craft.",
    },
  },
  {
    id: "idg-5",
    lot: "IDG-5424",
    title: { zh: "板缔雪松夹缬午夜靛布", en: "Itajime Cedar-Clamped Midnight Bolt" },
    weaver: "Devendra Khatri",
    bath: "indigo",
    yarn: "50s Heavy Khadi",
    dips: "8 Dips · pH 10.8",
    badgeTone: "neem",
    status: { zh: "成布入库", en: "FINISHED" },
    notes: {
      zh: "八浸极深靛蓝在暗光下微泛红铜金属光泽，适合作为长年养色的手工夹克与书衣面料。",
      en: "Eight-dip midnight indigo bearing subtle copper cast built to patina gracefully over years of wear.",
    },
  },
];

export default function AyurvedaIndigoDyeWorkspace({ locale = "zh" }: { locale?: IdgLocale }) {
  const isZh = locale === "zh";
  const [dyeTone, setDyeTone] = React.useState<IdgDyeTone>("indigo");
  const [bath, setBath] = React.useState<VatBathFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("idg-1");

  const filtered = CLOTH_LEDGER.filter((item) => {
    const matchBath = bath === "all" || item.bath === bath;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.lot.toLowerCase().includes(q) ||
      item.weaver.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q);
    return matchBath && matchQuery;
  });

  const activeBatch = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? CLOTH_LEDGER[0];

  const resetFilters = () => {
    setBath("all");
    setQuery("");
  };

  return (
    <div className={`idg-root ${idgDyeClass(dyeTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        <IdgSelvedgeCard active selvedge>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="idg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--idg-dye-text)] uppercase">
                NEEL &amp; KHADI · HANDLOOM CLOTH &amp; DYE-VAT LEDGER
              </div>
              <h1 className="idg-display text-[22px] font-bold text-[var(--idg-ink)] sm:text-[26px]">
                {isZh ? "手纺卡迪布与草木染缸台账" : "Handloom Cloth & Dye-Vat Ledger"}
              </h1>
            </div>
            <IdgDyeSwitcher tone={dyeTone} onChange={setDyeTone} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <IdgInput
                id="idg-ledger-search"
                label={isZh ? "检索布批号 / 织工 / 纹样" : "Search lot code, weaver, or cloth"}
                placeholder={
                  isZh ? "如 IDG-5401、Desai、绞缬..." : "e.g. IDG-5401, Desai, Kanoko..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <IdgTabs
                ariaLabel={isZh ? "按草木染浴筛选" : "Filter textile batches by dye bath"}
                value={bath}
                onChange={setBath}
                items={[
                  {
                    value: "all",
                    label: isZh ? "全部布批" : "All Bolts",
                    count: CLOTH_LEDGER.length,
                  },
                  {
                    value: "indigo",
                    label: isZh ? "靛蓝染缸" : "Indigo Vat",
                    count: CLOTH_LEDGER.filter((c) => c.bath === "indigo").length,
                  },
                  {
                    value: "madder",
                    label: isZh ? "茜草媒染" : "Madder Root",
                    count: CLOTH_LEDGER.filter((c) => c.bath === "madder").length,
                  },
                  {
                    value: "herbal",
                    label: isZh ? "阿育草本" : "Herbal Bath",
                    count: CLOTH_LEDGER.filter((c) => c.bath === "herbal").length,
                  },
                ]}
              />
            </div>
          </div>
        </IdgSelvedgeCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Handloom Batch Table */}
          <div className="min-w-0 lg:col-span-8">
            <IdgSelvedgeCard>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <IdgIcon icon={Search} size="sm" className="text-[var(--idg-dye-text)]" />
                  <h2 className="idg-display text-[16px] font-bold text-[var(--idg-ink)]">
                    {isZh
                      ? `在库手纺染布批次（${filtered.length}）`
                      : `Cataloged Cloth Bolts (${filtered.length})`}
                  </h2>
                </div>
                {(query || bath !== "all") && (
                  <IdgButton variant="outline" size="sm" onClick={resetFilters}>
                    <IdgIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选" : "Reset"}</span>
                  </IdgButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="idg-vat flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <IdgIcon icon={Droplets} size="lg" className="text-[var(--idg-dye-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--idg-ink)]">
                    {isZh ? "染布架当前未找到匹配布匹" : "No handloom bolts matched this filter"}
                  </div>
                  <p className="max-w-[38ch] text-[12.5px] text-[var(--idg-ink-muted)]">
                    {isZh
                      ? "清空关键词或切回全部布批，即可重新查阅完整卡迪棉与靛蓝染缸记录。"
                      : "Clear your query or switch to All Bolts to inspect every textile batch."}
                  </p>
                  <IdgButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复全部织布台账" : "Restore Full Ledger"}
                  </IdgButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--idg-border)] text-[11px] font-semibold tracking-[0.08em] text-[var(--idg-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "批号" : "Lot"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "布匹与织工" : "Cloth & Weaver"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "支数纱线" : "Yarn"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "染浴参数" : "Vat Spec"}</th>
                        <th className="py-2.5 text-right">{isZh ? "状态" : "State"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = item.id === activeBatch.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`idg-transition cursor-pointer border-b border-[var(--idg-border-faint)] ${
                              isSelected
                                ? "bg-[var(--idg-bg-active)]"
                                : "bg-transparent hover:bg-[var(--idg-bg-surface)]"
                            }`}
                          >
                            <td className="idg-mono py-3 pr-3 font-semibold text-[var(--idg-dye-text)]">
                              {item.lot}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="idg-display font-bold text-[var(--idg-ink)]">
                                {isZh ? item.title.zh : item.title.en}
                              </div>
                              <div className="text-[11.5px] text-[var(--idg-ink-muted)]">
                                {item.weaver}
                              </div>
                            </td>
                            <td className="idg-mono py-3 pr-3 text-[12px] text-[var(--idg-ink-sub)]">
                              {item.yarn}
                            </td>
                            <td className="idg-mono py-3 pr-3 text-[12px] text-[var(--idg-madder-text)]">
                              {item.dips}
                            </td>
                            <td className="py-3 text-right">
                              <IdgBadge tone={item.badgeTone}>
                                {isZh ? item.status.zh : item.status.en}
                              </IdgBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </IdgSelvedgeCard>
          </div>

          {/* Right: Selvedge-Stitched Swatch Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <IdgSelvedgeCard active selvedge>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <IdgBadge tone={activeBatch.badgeTone}>{activeBatch.lot}</IdgBadge>
                  <span className="idg-mono text-[11px] text-[var(--idg-ink-muted)]">
                    {activeBatch.yarn}
                  </span>
                </div>

                <div>
                  <h2 className="idg-display text-[19px] leading-snug font-bold text-[var(--idg-ink)]">
                    {isZh ? activeBatch.title.zh : activeBatch.title.en}
                  </h2>
                  <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[var(--idg-dye-text)]">
                    <IdgIcon icon={Scissors} size="xs" />
                    <span className="idg-mono font-semibold">{activeBatch.weaver}</span>
                  </div>
                </div>

                <div className="idg-vat space-y-2 p-3.5">
                  <div className="idg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--idg-ink-muted)] uppercase">
                    {isZh ? "染坊工艺札记" : "DYEHOUSE CRAFT NOTE"}
                  </div>
                  <p className="text-[13px] leading-relaxed text-[var(--idg-ink-sub)]">
                    {isZh ? activeBatch.notes.zh : activeBatch.notes.en}
                  </p>
                </div>

                <div className="idg-loom grid grid-cols-2 gap-2 p-3 text-[11.5px]">
                  <div>
                    <div className="idg-mono text-[10px] text-[var(--idg-ink-muted)] uppercase">
                      {isZh ? "染浴工序" : "BATH SPEC"}
                    </div>
                    <div className="idg-mono mt-0.5 font-semibold text-[var(--idg-ink)]">
                      {activeBatch.dips}
                    </div>
                  </div>
                  <div>
                    <div className="idg-mono text-[10px] text-[var(--idg-ink-muted)] uppercase">
                      {isZh ? "当前进度" : "STAGE"}
                    </div>
                    <div className="idg-mono mt-0.5 font-semibold text-[var(--idg-neem-text)]">
                      {isZh ? activeBatch.status.zh : activeBatch.status.en}
                    </div>
                  </div>
                </div>
              </div>
            </IdgSelvedgeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
