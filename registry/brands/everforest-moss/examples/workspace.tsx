import { Droplets, Leaf, RotateCcw, Search, Trees } from "lucide-react";
import * as React from "react";
import {
  EvfBadge,
  EvfButton,
  EvfIcon,
  EvfInput,
  EvfTabs,
  type EvfBadgeTone,
  type EvfLocale,
} from "../primitives";

type HabitatZone = "all" | "canopy" | "riparian" | "cliff";

interface SpecimenItem {
  id: string;
  code: string;
  zone: "canopy" | "riparian" | "cliff";
  species: string;
  common: { zh: string; en: string };
  moisture: string;
  altitude: string;
  condition: { zh: string; en: string; tone: EvfBadgeTone };
  note: { zh: string; en: string };
}

const SPECIMENS: SpecimenItem[] = [
  {
    id: "sp1",
    code: "BRY-104",
    zone: "canopy",
    species: "Sphagnum palustre",
    common: { zh: "阔叶泥炭藓", en: "Blunt-Leaved Bog Moss" },
    moisture: "92%",
    altitude: "1,420m",
    condition: { zh: "繁茂", en: "Thriving", tone: "sage" },
    note: {
      zh: "生于云雾针叶林腐木层，叶绿体与透明储水细胞交替分布，保湿性极强。",
      en: "Collected on cloud-forest nurse logs; alternating hyaline cells sustain prolonged mist retention.",
    },
  },
  {
    id: "sp2",
    code: "BRY-118",
    zone: "riparian",
    species: "Leucobryum glaucum",
    common: { zh: "垫状白发藓", en: "Pincushion Moss" },
    moisture: "85%",
    altitude: "980m",
    condition: { zh: "润泽", en: "Moist", tone: "aqua" },
    note: {
      zh: "溪谷北坡散射光下形成致密青灰藓垫，干燥时泛淡羊皮纸微光。",
      en: "Forms dense blue-sage cushions on shaded north creek banks; shifts warm parchment when dry.",
    },
  },
  {
    id: "sp3",
    code: "BRY-127",
    zone: "canopy",
    species: "Polytrichum commune",
    common: { zh: "大金发藓", en: "Common Haircap Moss" },
    moisture: "74%",
    altitude: "1,650m",
    condition: { zh: "孢子期", en: "Sporing", tone: "yellow" },
    note: {
      zh: "直立茎高约 18cm，秋季顶生琥珀色蒴帽，已采录光学显微切面。",
      en: "Erect 18cm stems bearing warm ochre calyptrae; optical cross-sections archived.",
    },
  },
  {
    id: "sp4",
    code: "BRY-142",
    zone: "cliff",
    species: "Marchantia polymorpha",
    common: { zh: "普通地钱", en: "Umbrella Liverwort" },
    moisture: "63%",
    altitude: "760m",
    condition: { zh: "偏干关注", en: "Dry Watch", tone: "red" },
    note: {
      zh: "红砂岩渗水裂缝样本，近期降雨偏少导致叶状体边缘微卷，需复测湿度。",
      en: "Sandstone seep voucher showing slight margin curling after a dry week; re-check RH.",
    },
  },
  {
    id: "sp5",
    code: "BRY-151",
    zone: "riparian",
    species: "Fontinalis antipyretica",
    common: { zh: "水藓", en: "Greater Water Moss" },
    moisture: "99%",
    altitude: "840m",
    condition: { zh: "珍稀", en: "Rare", tone: "purple" },
    note: {
      zh: "沉水生长于冷冽山涧砾石表面，是极佳的清澈水质指示植物。",
      en: "Submerged along cold gravel mountain brooks; reliable bio-indicator of pristine stream clarity.",
    },
  },
];

export default function EverforestMossWorkspace({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [zone, setZone] = React.useState<HabitatZone>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("sp1");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIMENS.filter((sp) => {
      if (zone !== "all" && sp.zone !== zone) return false;
      if (!q) return true;
      return (
        sp.code.toLowerCase().includes(q) ||
        sp.species.toLowerCase().includes(q) ||
        sp.common.zh.toLowerCase().includes(q) ||
        sp.common.en.toLowerCase().includes(q)
      );
    });
  }, [zone, query]);

  const active = filtered.find((sp) => sp.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setZone("all");
    setQuery("");
  };

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        <header className="evf-card flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="evf-display text-xl font-semibold text-[var(--evf-ink)]">
                {isZh ? "苔藓标本分类工作台" : "Bryophyte Specimen Ledger"}
              </h1>
              <EvfBadge tone="sage">
                {filtered.length} / {SPECIMENS.length}
              </EvfBadge>
            </div>
            <p className="mt-1 text-xs text-[var(--evf-ink-sub)]">
              {isZh
                ? "按林冠、溪涧与岩壁生境筛选馆藏标本，检视微气候湿度与田野笔记。"
                : "Filter pressed specimens by micro-habitat to inspect moisture metrics and ecological notes."}
            </p>
          </div>
          <EvfTabs
            value={zone}
            onChange={setZone}
            items={[
              { id: "all", label: isZh ? "全部生境" : "All", count: SPECIMENS.length },
              { id: "canopy", label: isZh ? "雾林林冠" : "Canopy", count: 2 },
              { id: "riparian", label: isZh ? "溪涧湿地" : "Riparian", count: 2 },
              { id: "cliff", label: isZh ? "砂岩岩缝" : "Cliff", count: 1 },
            ]}
          />
        </header>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="min-w-0 flex-1">
            <EvfInput
              aria-label={isZh ? "检索标本编号或学名" : "Search specimens"}
              placeholder={
                isZh
                  ? "搜索编号、中文名或拉丁学名（如 BRY-104、Sphagnum）..."
                  : "Search accession code or species (e.g. BRY-104, Sphagnum)..."
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          {query || zone !== "all" ? (
            <EvfButton variant="outline" onClick={resetAll}>
              <EvfIcon icon={RotateCcw} size="xs" />
              {isZh ? "重置筛选" : "Reset"}
            </EvfButton>
          ) : null}
        </div>

        {filtered.length === 0 ? (
          <div className="evf-card flex flex-col items-center justify-center space-y-3 p-10 text-center">
            <EvfIcon icon={Search} size="lg" className="text-[var(--evf-sage-text)]" />
            <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
              {isZh ? "未找到匹配的苔藓标本" : "No Matching Specimens"}
            </h2>
            <p className="max-w-md text-xs text-[var(--evf-ink-muted)]">
              {isZh
                ? "当前关键词或生境下无记录，点击下方按钮一键恢复完整标本名录。"
                : "No vouchers matched your query. Restore the full bryophyte herbarium below."}
            </p>
            <EvfButton variant="sage" onClick={resetAll}>
              <EvfIcon icon={RotateCcw} size="xs" />
              {isZh ? "恢复全部标本" : "Restore Herbarium"}
            </EvfButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="evf-card min-w-0 overflow-hidden lg:col-span-8">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--evf-rule)] bg-[var(--evf-bg-elevated)] text-[11px] uppercase tracking-[0.08em] text-[var(--evf-ink-muted)]">
                      <th className="evf-mono px-4 py-3 font-semibold">{isZh ? "编号" : "Code"}</th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "物种与学名" : "Species"}</th>
                      <th className="evf-mono px-4 py-3 font-semibold">{isZh ? "湿度" : "RH"}</th>
                      <th className="evf-mono px-4 py-3 font-semibold">
                        {isZh ? "海拔" : "Elev."}
                      </th>
                      <th className="px-4 py-3 font-semibold">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--evf-rule-faint)]">
                    {filtered.map((sp) => {
                      const isSel = active?.id === sp.id;
                      return (
                        <tr
                          key={sp.id}
                          onClick={() => setSelectedId(sp.id)}
                          className={[
                            "evf-transition cursor-pointer",
                            isSel
                              ? "bg-[var(--evf-aqua-soft)]"
                              : "hover:bg-[var(--evf-bg-elevated)]/65",
                          ].join(" ")}
                        >
                          <td className="evf-mono px-4 py-3 font-semibold text-[var(--evf-sage-text)]">
                            {sp.code}
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-[var(--evf-ink)]">
                              {isZh ? sp.common.zh : sp.common.en}
                            </div>
                            <div className="evf-display text-[11px] italic text-[var(--evf-ink-muted)]">
                              {sp.species}
                            </div>
                          </td>
                          <td className="evf-mono px-4 py-3 font-semibold text-[var(--evf-aqua-text)]">
                            {sp.moisture}
                          </td>
                          <td className="evf-mono px-4 py-3 text-[var(--evf-ink-sub)]">
                            {sp.altitude}
                          </td>
                          <td className="px-4 py-3">
                            <EvfBadge tone={sp.condition.tone}>
                              {isZh ? sp.condition.zh : sp.condition.en}
                            </EvfBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            {active ? (
              <aside className="evf-card min-w-0 space-y-4 p-5 lg:col-span-4">
                <div className="flex items-center justify-between gap-2">
                  <EvfBadge tone="sage">{active.code}</EvfBadge>
                  <EvfBadge tone={active.condition.tone}>
                    {isZh ? active.condition.zh : active.condition.en}
                  </EvfBadge>
                </div>
                <div>
                  <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                    {isZh ? active.common.zh : active.common.en}
                  </h2>
                  <p className="evf-display mt-0.5 text-xs italic text-[var(--evf-ink-muted)]">
                    {active.species}
                  </p>
                </div>

                <div className="evf-panel-deep grid grid-cols-2 gap-3 p-3.5">
                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-[var(--evf-ink-muted)]">
                      <EvfIcon icon={Droplets} size="xs" className="text-[var(--evf-aqua-text)]" />
                      <span>{isZh ? "微境湿度" : "Moisture"}</span>
                    </div>
                    <div className="evf-mono mt-1 text-base font-semibold text-[var(--evf-aqua-text)]">
                      {active.moisture}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-[var(--evf-ink-muted)]">
                      <EvfIcon icon={Trees} size="xs" className="text-[var(--evf-sage-text)]" />
                      <span>{isZh ? "采集海拔" : "Altitude"}</span>
                    </div>
                    <div className="evf-mono mt-1 text-base font-semibold text-[var(--evf-ink)]">
                      {active.altitude}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="evf-mono text-[11px] uppercase tracking-[0.08em] text-[var(--evf-ink-muted)]">
                    {isZh ? "标本形态记录" : "Morphology Notes"}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                    {isZh ? active.note.zh : active.note.en}
                  </p>
                </div>

                <div className="flex items-center gap-2 border-t border-[var(--evf-rule)] pt-3 text-xs text-[var(--evf-ink-muted)]">
                  <EvfIcon icon={Leaf} size="xs" className="text-[var(--evf-sage-text)]" />
                  <span>{isZh ? "无酸羊皮纸标本夹保存" : "Stored in acid-free rag folder"}</span>
                </div>
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
