import { Archive, Check, Flame, Layers, RotateCcw, Search, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  PrcBadge,
  PrcButton,
  PrcIcon,
  PrcInput,
  PrcTabs,
  PrcVitrineCard,
  type PrcLocale,
} from "../primitives";

type KilnLineage = "all" | "ru" | "longquan" | "jingdezhen";

interface ArchiveSpecimen {
  id: string;
  code: string;
  name: { zh: string; en: string };
  lineage: Exclude<KilnLineage, "all">;
  lineageLabel: { zh: string; en: string };
  firingTemp: string;
  craquelure: { zh: string; en: string };
  humidity: string;
  status: "exhibited" | "conservation" | "vault";
  notes: { zh: string; en: string };
}

const ARCHIVE_SPECIMENS: ArchiveSpecimen[] = [
  {
    id: "ryv-101",
    code: "RYV-101",
    name: { zh: "天青冰裂葵口洗", en: "Sky-Blue Craquelure Mallow Washer" },
    lineage: "ru",
    lineageLabel: { zh: "汝窑天青", en: "Ru-Yao Sky" },
    firingTemp: "1,245 °C",
    craquelure: { zh: "细密鱼鳞冰裂", en: "Fine Fish-Scale Ice" },
    humidity: "48% RH",
    status: "exhibited",
    notes: {
      zh: "支钉痕极细如芝麻，天青釉层厚约 0.42 mm，展柜照度严格控制在 100 lux 以内。",
      en: "Sesame-fine spur marks beneath a 0.42 mm sky-blue glaze kept strictly under 100 lux illumination.",
    },
  },
  {
    id: "ryv-104",
    code: "RYV-104",
    name: { zh: "梅子青双鱼耳瓶", en: "Plum-Celadon Twin-Fish Vase" },
    lineage: "longquan",
    lineageLabel: { zh: "龙泉青瓷", en: "Longquan Jade" },
    firingTemp: "1,270 °C",
    craquelure: { zh: "微金丝开片", en: "Subtle Jin-Si Gold" },
    humidity: "49% RH",
    status: "exhibited",
    notes: {
      zh: "多层厚釉呈现深翠玉质感，颈部双鱼耳塑形挺拔，釉面玻璃相均匀无剥釉。",
      en: "Thick multi-dip glaze displays deep emerald-jade scatter with crisp molded twin-fish handles.",
    },
  },
  {
    id: "ryv-109",
    code: "RYV-109",
    name: { zh: "甜白暗刻缠枝碗", en: "Sweet-White Incised Lotus Bowl" },
    lineage: "jingdezhen",
    lineageLabel: { zh: "景德镇窑", en: "Jingdezhen" },
    firingTemp: "1,310 °C",
    craquelure: { zh: "无纹玉釉", en: "Uncrazed Gloss" },
    humidity: "46% RH",
    status: "exhibited",
    notes: {
      zh: "迎光透视可见内壁极细暗刻缠枝莲纹，白胎半透明如羊脂凝玉。",
      en: "Backlit raking study reveals incised scrolling lotus petals through translucent high-kaolin walls.",
    },
  },
  {
    id: "ryv-115",
    code: "RYV-115",
    name: { zh: "青花海水云龙扁壶", en: "Kiln-Cobalt Cloud-Wave Moon Flask" },
    lineage: "jingdezhen",
    lineageLabel: { zh: "景德镇窑", en: "Jingdezhen" },
    firingTemp: "1,285 °C",
    craquelure: { zh: "局部细开片", en: "Localized Hairline" },
    humidity: "47% RH",
    status: "conservation",
    notes: {
      zh: "釉下钴料浓处偶见铁锈结晶斑，当前正进行显微釉面光谱与无损荧光扫描。",
      en: "Underglaze cobalt shows natural iron-oxide crystallization; currently undergoing non-invasive glaze spectroscopy.",
    },
  },
  {
    id: "ryv-122",
    code: "RYV-122",
    name: { zh: "粉青弦纹三足炉", en: "Powder-Celadon Tripod Censer" },
    lineage: "longquan",
    lineageLabel: { zh: "龙泉青瓷", en: "Longquan Jade" },
    firingTemp: "1,260 °C",
    craquelure: { zh: "金丝铁线双纹", en: "Dual Ice & Gold" },
    humidity: "50% RH",
    status: "vault",
    notes: {
      zh: "炉腹三道凸起弦纹釉薄微现白筋，典藏于恒温避光库房待秋季特展调出。",
      en: "Raised bowstring ribs reveal delicate pale body tone through thinner glaze; resting in dark climate vault.",
    },
  },
  {
    id: "ryv-128",
    code: "RYV-128",
    name: { zh: "天青莲花式温碗", en: "Celadon Ten-Petal Lotus Warming Bowl" },
    lineage: "ru",
    lineageLabel: { zh: "汝窑天青", en: "Ru-Yao Sky" },
    firingTemp: "1,240 °C",
    craquelure: { zh: "冰裂蝉翼纹", en: "Cicada-Wing Ice" },
    humidity: "48% RH",
    status: "conservation",
    notes: {
      zh: "十瓣莲口弧线匀称，口沿微小金缮旧修处已完成显微记录与防潮加固。",
      en: "Ten-lobed lotus rim with historic gold-lacquer seam recently catalogued and humidity-stabilized.",
    },
  },
];

export default function PorcelainCeladonGlazeWorkspace({ locale = "zh" }: { locale?: PrcLocale }) {
  const isZh = locale === "zh";
  const [lineage, setLineage] = React.useState<KilnLineage>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("ryv-101");
  const [inspectedIds, setInspectedIds] = React.useState<string[]>(["ryv-101"]);

  const filtered = ARCHIVE_SPECIMENS.filter((row) => {
    const matchLineage = lineage === "all" || row.lineage === lineage;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      row.code.toLowerCase().includes(q) ||
      row.name.zh.toLowerCase().includes(q) ||
      row.name.en.toLowerCase().includes(q) ||
      row.craquelure.zh.toLowerCase().includes(q) ||
      row.craquelure.en.toLowerCase().includes(q);
    return matchLineage && matchQuery;
  });

  const selected =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? ARCHIVE_SPECIMENS[0];
  const isLogged = inspectedIds.includes(selected.id);

  const toggleInspected = (id: string) => {
    setInspectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="prc-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1180px] space-y-6">
        <PrcVitrineCard active>
          {/* Header & Kiln Lineage Tabs */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="prc-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--prc-cobalt-text)] uppercase">
                RU-YAO CELADON VITRINE · CONSERVATION LEDGER
              </div>
              <h1 className="prc-display mt-1 text-2xl font-bold text-[var(--prc-ink)] sm:text-3xl">
                {isZh ? "馆藏青瓷器物与开片修复台账" : "Celadon Archive & Conservation Ledger"}
              </h1>
            </div>
            <PrcTabs
              value={lineage}
              onChange={setLineage}
              ariaLabel={isZh ? "按窑口釉色筛选" : "Filter archive by kiln lineage"}
              items={[
                {
                  id: "all",
                  label: isZh ? "全部馆藏" : "All Wares",
                  count: ARCHIVE_SPECIMENS.length,
                },
                { id: "ru", label: isZh ? "汝窑天青" : "Ru-Yao", count: 2 },
                { id: "longquan", label: isZh ? "龙泉青瓷" : "Longquan", count: 2 },
                { id: "jingdezhen", label: isZh ? "景德镇窑" : "Jingdezhen", count: 2 },
              ]}
            />
          </div>

          {/* Search Bar & Reset Controls */}
          <div className="mt-5 grid gap-3 sm:grid-cols-12 sm:items-end">
            <div className="min-w-0 sm:col-span-8">
              <PrcInput
                label={
                  isZh
                    ? "检索藏品编号、器型或开片纹样"
                    : "Search by accession code, vessel, or craquelure"
                }
                placeholder={
                  isZh
                    ? "输入 RYV-101、冰裂、青花 或 Lotus..."
                    : "Type RYV-101, Cobalt, Jin-Si, Lotus..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-4 sm:justify-end">
              <span className="prc-mono text-xs text-[var(--prc-ink-muted)]">
                {isZh ? `共检出 ${filtered.length} 件器物` : `${filtered.length} specimens shown`}
              </span>
              {query || lineage !== "all" ? (
                <PrcButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setQuery("");
                    setLineage("all");
                  }}
                >
                  <PrcIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重置筛选" : "Reset"}
                </PrcButton>
              ) : null}
            </div>
          </div>

          {/* 12-Col Split: Overflow-Safe Conservation Table + Vessel Inspector */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              {filtered.length === 0 ? (
                <div className="prc-tray flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <PrcIcon icon={Search} size="lg" className="text-[var(--prc-ink-muted)]" />
                  <div className="text-sm font-semibold text-[var(--prc-ink)]">
                    {isZh ? "未检索到匹配的馆藏青瓷器物" : "No ceramic specimens match your filter"}
                  </div>
                  <PrcButton
                    size="sm"
                    variant="cobalt"
                    onClick={() => {
                      setQuery("");
                      setLineage("all");
                    }}
                  >
                    <PrcIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复全部馆藏台账" : "Restore Full Archive"}
                  </PrcButton>
                </div>
              ) : (
                <div className="prc-tray overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--prc-border)] text-[var(--prc-ink-muted)]">
                        <th className="prc-mono px-4 py-3 font-semibold">
                          {isZh ? "藏品号" : "ACCESSION"}
                        </th>
                        <th className="px-4 py-3 font-semibold">
                          {isZh ? "器物名称" : "SPECIMEN"}
                        </th>
                        <th className="px-4 py-3 font-semibold">{isZh ? "窑口釉系" : "LINEAGE"}</th>
                        <th className="prc-mono px-4 py-3 font-semibold">
                          {isZh ? "烧成温" : "FIRING"}
                        </th>
                        <th className="px-4 py-3 font-semibold">
                          {isZh ? "开片肌理" : "CRAQUELURE"}
                        </th>
                        <th className="px-4 py-3 font-semibold">{isZh ? "展陈状态" : "STATUS"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--prc-border-faint)]">
                      {filtered.map((row) => {
                        const isSelected = row.id === selected.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            className={`prc-transition cursor-pointer ${
                              isSelected
                                ? "bg-[var(--prc-bg-active)] text-[var(--prc-ink)]"
                                : "text-[var(--prc-ink-sub)] hover:bg-[var(--prc-bg-surface)]"
                            }`}
                          >
                            <td className="prc-mono px-4 py-3 font-semibold text-[var(--prc-cobalt-text)]">
                              {row.code}
                            </td>
                            <td className="px-4 py-3 font-semibold text-[var(--prc-ink)]">
                              {isZh ? row.name.zh : row.name.en}
                            </td>
                            <td className="px-4 py-3">
                              {isZh ? row.lineageLabel.zh : row.lineageLabel.en}
                            </td>
                            <td className="prc-mono px-4 py-3">{row.firingTemp}</td>
                            <td className="px-4 py-3">
                              {isZh ? row.craquelure.zh : row.craquelure.en}
                            </td>
                            <td className="px-4 py-3">
                              <PrcBadge
                                tone={
                                  row.status === "conservation"
                                    ? "ochre"
                                    : row.status === "exhibited"
                                      ? "celadon"
                                      : "neutral"
                                }
                              >
                                {row.status === "conservation"
                                  ? isZh
                                    ? "显微养护"
                                    : "STUDY"
                                  : row.status === "exhibited"
                                    ? isZh
                                      ? "展柜在展"
                                      : "VITRINE"
                                    : isZh
                                      ? "恒湿库房"
                                      : "VAULT"}
                              </PrcBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Right Selected Specimen Conservation Dossier */}
            <aside className="min-w-0 lg:col-span-4">
              <div className="prc-plinth flex h-full flex-col justify-between gap-4 p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="prc-mono text-[11px] font-semibold text-[var(--prc-cobalt-text)]">
                      {selected.code} · {isZh ? selected.lineageLabel.zh : selected.lineageLabel.en}
                    </span>
                    <PrcIcon icon={Archive} size="sm" className="text-[var(--prc-ink-muted)]" />
                  </div>
                  <h2 className="prc-display text-xl font-bold text-[var(--prc-ink)]">
                    {isZh ? selected.name.zh : selected.name.en}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--prc-ink-sub)]">
                    {isZh ? selected.notes.zh : selected.notes.en}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="prc-tray p-3">
                    <div className="prc-mono text-[10px] text-[var(--prc-ink-muted)]">
                      {isZh ? "烧成窑温" : "KILN TEMP"}
                    </div>
                    <div className="prc-mono mt-1 flex items-center gap-1 text-sm font-semibold text-[var(--prc-ink)]">
                      <PrcIcon icon={Flame} size="xs" className="text-[var(--prc-cobalt-text)]" />
                      {selected.firingTemp}
                    </div>
                  </div>
                  <div className="prc-tray p-3">
                    <div className="prc-mono text-[10px] text-[var(--prc-ink-muted)]">
                      {isZh ? "展柜湿度" : "VITRINE RH"}
                    </div>
                    <div className="prc-mono mt-1 text-sm font-semibold text-[var(--prc-celadon-text)]">
                      {selected.humidity}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[var(--prc-border)] pt-3">
                  <div className="flex items-center justify-between text-xs text-[var(--prc-ink-sub)]">
                    <span className="inline-flex items-center gap-1.5">
                      <PrcIcon icon={Layers} size="xs" />
                      {isZh ? "开片类型" : "Craquelure"}
                    </span>
                    <span className="font-semibold text-[var(--prc-ink)]">
                      {isZh ? selected.craquelure.zh : selected.craquelure.en}
                    </span>
                  </div>

                  <PrcButton
                    size="sm"
                    variant={isLogged ? "celadon" : "cobalt"}
                    className="w-full"
                    onClick={() => toggleInspected(selected.id)}
                  >
                    <PrcIcon icon={isLogged ? Check : ShieldCheck} size="xs" />
                    {isLogged
                      ? isZh
                        ? "已完成今日釉面巡检"
                        : "Daily Glaze Check Logged"
                      : isZh
                        ? "签核今日展柜巡检"
                        : "Log Glaze Inspection"}
                  </PrcButton>
                </div>
              </div>
            </aside>
          </div>
        </PrcVitrineCard>
      </div>
    </div>
  );
}
