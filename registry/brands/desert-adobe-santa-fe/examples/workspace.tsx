import { Hammer, Mountain, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  AdbBadge,
  AdbButton,
  AdbIcon,
  AdbInlaySwitcher,
  AdbInput,
  AdbPlasterCard,
  AdbTabs,
  adbInlayClass,
  type AdbBadgeTone,
  type AdbInlayTone,
  type AdbLocale,
} from "../primitives";

type DisciplineFilter = "all" | "adobe" | "silver" | "timber";

interface AtelierCommission {
  id: string;
  code: string;
  title: { zh: string; en: string };
  artisan: string;
  discipline: "adobe" | "silver" | "timber";
  formula: string;
  site: string;
  badgeTone: AdbBadgeTone;
  stage: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const COMMISSIONS: AtelierCommission[] = [
  {
    id: "adb-1",
    code: "ADB-7201",
    title: { zh: "南庭院日晒土坯弧墙翻抹", en: "South Courtyard Adobe Plaster Coat" },
    artisan: "Mateo Chavez",
    discipline: "adobe",
    formula: "30% Clay / 70% Sand",
    site: "Canyon Rd Parcel 4",
    badgeTone: "sienna",
    stage: { zh: "日晒定型", en: "SUN CURING" },
    notes: {
      zh: "采用当地铁红砂土与碎大麦秸秆两道手抹收光，在 48° 斜阳下呈现柔和哑光砂粒质感。",
      en: "Two-coat hand-troweled iron-rich clay and chopped barley straw curing into matte desert warmth.",
    },
  },
  {
    id: "adb-2",
    code: "ADB-7208",
    title: { zh: "塞里洛斯绿松石 925 银镶门饰", en: "Cerrillos Turquoise Silver Escutcheon" },
    artisan: "Elena Yazzie",
    discipline: "silver",
    formula: "925 Silver · 18ct Cab",
    site: "Bench #2 · Forge",
    badgeTone: "turquoise",
    stage: { zh: "银凿抛光", en: "BEZEL SET" },
    notes: {
      zh: "手工锯切氧化纯银底托并敲击放射状日芒凿印，稳固包镶高海拔蓝绿铁线松石。",
      en: "Hand-stamped oxidized sterling backplate with radial sun-ray tooling cradling veined turquoise.",
    },
  },
  {
    id: "adb-3",
    code: "ADB-7212",
    title: { zh: "手剥皮矮松木桁梁（Viga）穿墙组", en: "Hand-Peeled Piñon Viga Beam Set (14)" },
    artisan: "Tomas Delgado",
    discipline: "timber",
    formula: "Ø 22cm · Linseed Oil",
    site: "Galisteo Timber Yard",
    badgeTone: "ochre",
    stage: { zh: "桐油封护", en: "OILED READY" },
    notes: {
      zh: "保留原木自然年轮与手剥微凹刀痕，经亚麻籽油浸润后防高地干裂。",
      en: "Drawknife-peeled piñon logs sealed in raw linseed oil to weather arid Santa Fe sun.",
    },
  },
  {
    id: "adb-4",
    code: "ADB-7219",
    title: { zh: "基瓦壁炉（Kiva）石灰赭土饰面", en: "Corner Kiva Hearth Lime-Ochre Finish" },
    artisan: "Mateo Chavez",
    discipline: "adobe",
    formula: "Slaked Lime + Ochre",
    site: "West Studio Alcove",
    badgeTone: "sage",
    stage: { zh: "验收完工", en: "CURED" },
    notes: {
      zh: "圆弧转角壁炉以陈化熟石灰拌天然赭黄矿物粉饰面，耐高温且柔和漫反射火光。",
      en: "Rounded corner kiva fireplace finished in aged slaked lime and ochre earth pigment.",
    },
  },
  {
    id: "adb-5",
    code: "ADB-7224",
    title: { zh: "绿松石银镶手工织带扣件", en: "Turquoise & Silver Loom Buckle" },
    artisan: "Elena Yazzie",
    discipline: "silver",
    formula: "925 Silver · Row Inlay",
    site: "Bench #1 · Forge",
    badgeTone: "turquoise",
    stage: { zh: "冷锻成型", en: "FORGING" },
    notes: {
      zh: "五枚梯形蓝绿松石与纯银隔片平齐镶嵌，搭配手工粗纺羊毛挂毯或马鞍皮革。",
      en: "Five flush-cut turquoise bars separated by sterling dividers crafted for woven wool straps.",
    },
  },
];

export default function DesertAdobeSantaFeWorkspace({ locale = "zh" }: { locale?: AdbLocale }) {
  const isZh = locale === "zh";
  const [inlay, setInlay] = React.useState<AdbInlayTone>("sienna");
  const [discipline, setDiscipline] = React.useState<DisciplineFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("adb-1");

  const filtered = COMMISSIONS.filter((item) => {
    const matchDisc = discipline === "all" || item.discipline === discipline;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.code.toLowerCase().includes(q) ||
      item.artisan.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q);
    return matchDisc && matchQuery;
  });

  const activeJob = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? COMMISSIONS[0];

  const resetFilters = () => {
    setDiscipline("all");
    setQuery("");
  };

  return (
    <div className={`adb-root ${adbInlayClass(inlay)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        <AdbPlasterCard active vigaTrim>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="adb-mono text-[11px] font-bold tracking-[0.12em] text-[var(--adb-inlay-text)] uppercase">
                MESA &amp; VIGA · ADOBE PLASTER &amp; SILVERSMITH LEDGER
              </div>
              <h1 className="adb-display text-[22px] font-bold text-[var(--adb-ink)] sm:text-[26px]">
                {isZh ? "土坯泥墙与绿松石银匠台账" : "Adobe Plaster & Silversmith Ledger"}
              </h1>
            </div>
            <AdbInlaySwitcher tone={inlay} onChange={setInlay} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <AdbInput
                id="adb-ledger-search"
                label={isZh ? "检索工单号 / 匠人 / 项目名" : "Search parcel code, artisan, or work"}
                placeholder={
                  isZh ? "如 ADB-7208、Yazzie、土坯..." : "e.g. ADB-7208, Yazzie, Viga..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <AdbTabs
                ariaLabel={isZh ? "按工艺门类筛选" : "Filter commissions by discipline"}
                value={discipline}
                onChange={setDiscipline}
                items={[
                  {
                    value: "all",
                    label: isZh ? "全部工单" : "All Works",
                    count: COMMISSIONS.length,
                  },
                  {
                    value: "adobe",
                    label: isZh ? "土坯泥灰" : "Adobe Clay",
                    count: COMMISSIONS.filter((c) => c.discipline === "adobe").length,
                  },
                  {
                    value: "silver",
                    label: isZh ? "绿松石银镶" : "Silver Inlay",
                    count: COMMISSIONS.filter((c) => c.discipline === "silver").length,
                  },
                  {
                    value: "timber",
                    label: isZh ? "凿木桁梁" : "Viga Timber",
                    count: COMMISSIONS.filter((c) => c.discipline === "timber").length,
                  },
                ]}
              />
            </div>
          </div>
        </AdbPlasterCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Commission Table */}
          <div className="min-w-0 lg:col-span-8">
            <AdbPlasterCard>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <AdbIcon icon={Search} size="sm" className="text-[var(--adb-inlay-text)]" />
                  <h2 className="adb-display text-[16px] font-bold text-[var(--adb-ink)]">
                    {isZh
                      ? `在建工坊委托（${filtered.length}）`
                      : `Active Workshop Commissions (${filtered.length})`}
                  </h2>
                </div>
                {(query || discipline !== "all") && (
                  <AdbButton variant="outline" size="sm" onClick={resetFilters}>
                    <AdbIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置检索" : "Reset"}</span>
                  </AdbButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="adb-niche flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <AdbIcon icon={Mountain} size="lg" className="text-[var(--adb-inlay-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--adb-ink)]">
                    {isZh ? "当前筛选下未找到匹配工单" : "No workshop commissions matched"}
                  </div>
                  <p className="max-w-[38ch] text-[12.5px] text-[var(--adb-ink-muted)]">
                    {isZh
                      ? "清空关键词或切回全部工单，即可重新检阅完整圣菲土坯与银匠目录。"
                      : "Clear your search or return to All Works to view every Santa Fe commission."}
                  </p>
                  <AdbButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复全部工单" : "Restore Full Ledger"}
                  </AdbButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--adb-border)] text-[11px] font-bold tracking-[0.08em] text-[var(--adb-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "编号" : "Code"}</th>
                        <th className="py-2.5 pr-3">
                          {isZh ? "工坊项目与匠人" : "Work & Artisan"}
                        </th>
                        <th className="py-2.5 pr-3">{isZh ? "配比规格" : "Formula"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "工位" : "Site"}</th>
                        <th className="py-2.5 text-right">{isZh ? "进度" : "Stage"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = item.id === activeJob.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`adb-transition cursor-pointer border-b border-[var(--adb-border-faint)] ${
                              isSelected
                                ? "bg-[var(--adb-bg-active)]"
                                : "bg-transparent hover:bg-[var(--adb-bg-surface)]"
                            }`}
                          >
                            <td className="adb-mono py-3 pr-3 font-bold text-[var(--adb-inlay-text)]">
                              {item.code}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="adb-display font-bold text-[var(--adb-ink)]">
                                {isZh ? item.title.zh : item.title.en}
                              </div>
                              <div className="text-[11.5px] text-[var(--adb-ink-muted)]">
                                {item.artisan}
                              </div>
                            </td>
                            <td className="adb-mono py-3 pr-3 text-[12px] text-[var(--adb-ink-sub)]">
                              {item.formula}
                            </td>
                            <td className="adb-mono py-3 pr-3 text-[12px] text-[var(--adb-turquoise-text)]">
                              {item.site}
                            </td>
                            <td className="py-3 text-right">
                              <AdbBadge tone={item.badgeTone}>
                                {isZh ? item.stage.zh : item.stage.en}
                              </AdbBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </AdbPlasterCard>
          </div>

          {/* Right: Viga-Trimmed Commission Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <AdbPlasterCard active vigaTrim>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <AdbBadge tone={activeJob.badgeTone}>{activeJob.code}</AdbBadge>
                  <span className="adb-mono text-[11px] text-[var(--adb-ink-muted)]">
                    {activeJob.site}
                  </span>
                </div>

                <div>
                  <h2 className="adb-display text-[19px] leading-snug font-bold text-[var(--adb-ink)]">
                    {isZh ? activeJob.title.zh : activeJob.title.en}
                  </h2>
                  <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[var(--adb-inlay-text)]">
                    <AdbIcon icon={Hammer} size="xs" />
                    <span className="adb-mono font-bold">{activeJob.artisan}</span>
                  </div>
                </div>

                <div className="adb-niche space-y-2 p-3.5">
                  <div className="adb-mono text-[10.5px] font-bold tracking-[0.1em] text-[var(--adb-ink-muted)] uppercase">
                    {isZh ? "工坊材料记录" : "WORKSHOP FIELD NOTE"}
                  </div>
                  <p className="text-[13px] leading-relaxed text-[var(--adb-ink-sub)]">
                    {isZh ? activeJob.notes.zh : activeJob.notes.en}
                  </p>
                </div>

                <div className="adb-bench grid grid-cols-2 gap-2 p-3 text-[11.5px]">
                  <div>
                    <div className="adb-mono text-[10px] text-[var(--adb-ink-muted)] uppercase">
                      {isZh ? "材料配比" : "FORMULA"}
                    </div>
                    <div className="adb-mono mt-0.5 font-bold text-[var(--adb-ink)]">
                      {activeJob.formula}
                    </div>
                  </div>
                  <div>
                    <div className="adb-mono text-[10px] text-[var(--adb-ink-muted)] uppercase">
                      {isZh ? "工坊状态" : "STAGE"}
                    </div>
                    <div className="adb-mono mt-0.5 font-bold text-[var(--adb-turquoise-text)]">
                      {isZh ? activeJob.stage.zh : activeJob.stage.en}
                    </div>
                  </div>
                </div>
              </div>
            </AdbPlasterCard>
          </div>
        </div>
      </div>
    </div>
  );
}
