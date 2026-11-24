import { Archive, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  HrbAccessionStamp,
  HrbBadge,
  HrbButton,
  HrbFolioFrame,
  HrbIcon,
  HrbInput,
  HrbSpecimenPlate,
  HrbTaxonomyCard,
  type HrbPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface CabinetRecord {
  id: string;
  accession: string;
  family: "Polypodiaceae" | "Rosaceae" | "Ginkgoaceae" | "Fagaceae" | "Brassicaceae";
  status: "mounted" | "conservation" | "type";
  plate: HrbPlateId;
  common: { zh: string; en: string };
  binomial: string;
  collector: string;
  locality: { zh: string; en: string };
  elevation: string;
  date: string;
  cabinet: string;
}

const RECORDS: CabinetRecord[] = [
  {
    id: "r1",
    accession: "ARH-1784-042",
    family: "Polypodiaceae",
    status: "type",
    plate: "fern-frond",
    common: { zh: "欧亚多足蕨", en: "Common Polypody" },
    binomial: "Polypodium vulgare L.",
    collector: "E. Lindqvist",
    locality: { zh: "北威尔士石灰崖", en: "North Wales Cliff" },
    elevation: "380 m",
    date: "14 JUN 1792",
    cabinet: "CAB-02 · D4",
  },
  {
    id: "r2",
    accession: "ARH-1784-108",
    family: "Rosaceae",
    status: "mounted",
    plate: "rosehip-sprig",
    common: { zh: "犬蔷薇干果枝", en: "Dog Rosehip Sprig" },
    binomial: "Rosa canina L.",
    collector: "C. Beaulieu",
    locality: { zh: "萨塞克斯白垩坡", en: "Sussex Chalk Ridge" },
    elevation: "160 m",
    date: "03 OCT 1789",
    cabinet: "CAB-05 · B1",
  },
  {
    id: "r3",
    accession: "ARH-1784-174",
    family: "Ginkgoaceae",
    status: "type",
    plate: "ginkgo-biloba",
    common: { zh: "扇叶银杏短枝", en: "Maidenhair Ginkgo" },
    binomial: "Ginkgo biloba L.",
    collector: "H. Takahashi",
    locality: { zh: "京都古寺东阶", en: "Kyoto Temple Terrace" },
    elevation: "110 m",
    date: "19 NOV 1795",
    cabinet: "CAB-01 · A2",
  },
  {
    id: "r4",
    accession: "ARH-1784-215",
    family: "Fagaceae",
    status: "mounted",
    plate: "oak-acorn",
    common: { zh: "欧洲夏栎橡实", en: "English Pedunculate Oak" },
    binomial: "Quercus robur L.",
    collector: "A. Aldridge",
    locality: { zh: "新森林古橡林地", en: "New Forest Oakwood" },
    elevation: "85 m",
    date: "27 SEP 1791",
    cabinet: "CAB-03 · C6",
  },
  {
    id: "r5",
    accession: "ARH-1784-261",
    family: "Polypodiaceae",
    status: "conservation",
    plate: "maidenhair-fern",
    common: { zh: "铁线蕨阴溪标本", en: "Southern Maidenhair" },
    binomial: "Adiantum capillus-veneris L.",
    collector: "M. Venturi",
    locality: { zh: "托斯卡纳滴水石窟", en: "Tuscan Limestone Grotto" },
    elevation: "420 m",
    date: "08 MAY 1796",
    cabinet: "CAB-02 · D7",
  },
  {
    id: "r6",
    accession: "ARH-1784-309",
    family: "Brassicaceae",
    status: "conservation",
    plate: "botanical-seed-pod",
    common: { zh: "银扇草半透明荚果", en: "Annual Honesty Pod" },
    binomial: "Lunaria annua L.",
    collector: "F. Delacroix",
    locality: { zh: "卢瓦尔河谷药圃", en: "Loire Valley Physic Garden" },
    elevation: "145 m",
    date: "12 AUG 1794",
    cabinet: "CAB-07 · E2",
  },
];

export default function BotanicalHerbariumWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [familyFilter, setFamilyFilter] = React.useState<string>("ALL");
  const [statusFilter, setStatusFilter] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(RECORDS[0].id);

  const filtered = RECORDS.filter((rec) => {
    if (familyFilter !== "ALL" && rec.family !== familyFilter) return false;
    if (statusFilter !== "ALL" && rec.status !== statusFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${rec.accession} ${rec.binomial} ${rec.common.zh} ${rec.common.en} ${rec.collector} ${rec.family}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const active = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? RECORDS[0];

  const statusMeta = (status: CabinetRecord["status"]) => {
    if (status === "type") {
      return { label: isZh ? "模式标本" : "HOLOTYPE", tone: "moss" as const };
    }
    if (status === "conservation") {
      return { label: isZh ? "待加固装裱" : "CONSERVATION", tone: "rosehip" as const };
    }
    return { label: isZh ? "已装裱归档" : "MOUNTED", tone: "woad" as const };
  };

  const resetFilters = () => {
    setFamilyFilter("ALL");
    setStatusFilter("ALL");
    setQuery("");
  };

  return (
    <div className="hrb-root hrb-vellum-grain min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Cabinet Filter Header */}
        <HrbFolioFrame
          accession="HERBARIUM CABINET LEDGER · ARH-1784"
          family="SPECIMEN INDEX"
          title={isZh ? "标本柜分类索引与馆藏登录台账" : "Herbarium Cabinet & Accession Ledger"}
          tone="surface"
          scaleTicks
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <HrbInput
                label={
                  isZh ? "检索拉丁学名、登录号或采集人" : "Search Binomial, Accession, Collector"
                }
                prefix="FIND"
                placeholder={
                  isZh ? "如 Polypodium / ARH-1784-108..." : "e.g. Rosa canina / Lindqvist..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="min-w-0 space-y-1.5 md:col-span-7">
              <div className="text-xs font-semibold text-[var(--hrb-ink)]">
                {isZh ? "按科属与装裱品相筛选" : "Filter by Botanical Family & Conservation State"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  "ALL",
                  "Polypodiaceae",
                  "Rosaceae",
                  "Ginkgoaceae",
                  "Fagaceae",
                  "Brassicaceae",
                ].map((fam) => (
                  <HrbButton
                    key={fam}
                    size="sm"
                    variant={familyFilter === fam ? "moss" : "vellum"}
                    onClick={() => setFamilyFilter(fam)}
                  >
                    {fam === "ALL" ? (isZh ? "全部科属" : "All Families") : fam}
                  </HrbButton>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(
                  [
                    { id: "ALL", zh: "全部品相", en: "All States" },
                    { id: "type", zh: "模式标本", en: "Holotype" },
                    { id: "mounted", zh: "已装裱", en: "Mounted" },
                    { id: "conservation", zh: "待加固", en: "Conservation" },
                  ] as const
                ).map((st) => (
                  <HrbButton
                    key={st.id}
                    size="sm"
                    variant={statusFilter === st.id ? "ink" : "vellum"}
                    onClick={() => setStatusFilter(st.id)}
                  >
                    {isZh ? st.zh : st.en}
                  </HrbButton>
                ))}
              </div>
            </div>
          </div>
        </HrbFolioFrame>

        {/* Ledger Table + Drawer Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <HrbFolioFrame
            accession={`SHOWING ${filtered.length} OF ${RECORDS.length} FOLIOS`}
            family="OVERFLOW-SAFE LEDGER"
            title={isZh ? "压制标本登录总账" : "Mounted Specimen Accession Table"}
            className="lg:col-span-8"
          >
            {filtered.length === 0 ? (
              <div
                style={{ borderColor: "var(--hrb-border-strong)" }}
                className="hrb-recess flex flex-col items-center justify-center rounded-[2px] border border-dashed px-4 py-10 text-center"
              >
                <HrbIcon icon={Search} size="lg" className="text-[var(--hrb-ink-muted)]" />
                <div className="hrb-serif mt-2.5 text-lg font-bold text-[var(--hrb-ink)]">
                  {isZh ? "当前标本抽屉无匹配馆藏" : "No Matching Herbarium Folios"}
                </div>
                <p className="mt-1 max-w-sm text-xs text-[var(--hrb-ink-muted)]">
                  {isZh
                    ? "请清除关键词或重设科属/品相条件，以恢复全部 18 世纪馆藏压制图版。"
                    : "Clear search terms or reset botanical family and conservation filters to restore the cabinet."}
                </p>
                <div className="mt-4">
                  <HrbButton variant="moss" size="sm" onClick={resetFilters}>
                    <HrbIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置标本柜筛选" : "Reset Cabinet Filters"}</span>
                  </HrbButton>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--hrb-bg-surface)",
                        borderBottomColor: "var(--hrb-border-strong)",
                      }}
                      className="hrb-mono border-b text-[10px] font-semibold tracking-[0.08em] text-[var(--hrb-ink-muted)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "登录号" : "Accession"}</th>
                      <th className="px-3 py-2.5">{isZh ? "拉丁双名 / 俗名" : "Taxon"}</th>
                      <th className="px-3 py-2.5">{isZh ? "采集人" : "Collector"}</th>
                      <th className="px-3 py-2.5">{isZh ? "柜位 / 海拔" : "Cabinet"}</th>
                      <th className="px-3 py-2.5">{isZh ? "品相" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--hrb-border)]">
                    {filtered.map((rec) => {
                      const selected = rec.id === active.id;
                      const st = statusMeta(rec.status);
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => setSelectedId(rec.id)}
                          style={{
                            backgroundColor: selected ? "var(--hrb-bg-moss)" : "transparent",
                          }}
                          className="hrb-transition cursor-pointer"
                        >
                          <td className="hrb-mono px-3 py-3 font-semibold text-[var(--hrb-moss-text)]">
                            {rec.accession}
                          </td>
                          <td className="px-3 py-3">
                            <div className="hrb-serif text-sm font-bold text-[var(--hrb-ink)]">
                              {isZh ? rec.common.zh : rec.common.en}
                            </div>
                            <div className="hrb-serif text-xs text-[var(--hrb-rosehip-text)] italic">
                              {rec.binomial}
                            </div>
                          </td>
                          <td className="px-3 py-3 text-[var(--hrb-ink-secondary)]">
                            <div>{rec.collector}</div>
                            <div className="hrb-mono text-[10px] text-[var(--hrb-ink-muted)]">
                              {rec.date}
                            </div>
                          </td>
                          <td className="hrb-mono px-3 py-3 text-[11px] text-[var(--hrb-ink-secondary)]">
                            <div>{rec.cabinet}</div>
                            <div className="text-[10px] text-[var(--hrb-ink-muted)]">
                              {rec.elevation}
                            </div>
                          </td>
                          <td className="px-3 py-3">
                            <HrbBadge tone={st.tone}>{st.label}</HrbBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </HrbFolioFrame>

          {/* Specimen Drawer Inspector */}
          <HrbFolioFrame
            accession={active.cabinet}
            family={active.family.toUpperCase()}
            title={isZh ? "当前检视标本抽屉" : "Active Specimen Drawer"}
            tone="surface"
            className="lg:col-span-4"
          >
            <div className="space-y-4">
              <HrbSpecimenPlate plate={active.plate} className="h-44 w-full" />
              <HrbTaxonomyCard
                accession={active.accession}
                family={active.family.toUpperCase()}
                commonName={isZh ? active.common.zh : active.common.en}
                binomial={active.binomial}
                collector={active.collector}
                locality={isZh ? active.locality.zh : active.locality.en}
                date={active.date}
              />
              <div className="flex items-center justify-between gap-2 pt-1">
                <HrbAccessionStamp
                  code="CABINET"
                  serial={active.cabinet}
                  tone={active.status === "conservation" ? "rosehip" : "moss"}
                />
                <HrbButton variant="moss" size="sm" onClick={resetFilters}>
                  <HrbIcon icon={Archive} size="xs" />
                  <span>{isZh ? "检视全柜" : "All Drawers"}</span>
                </HrbButton>
              </div>
            </div>
          </HrbFolioFrame>
        </div>
      </div>
    </div>
  );
}
