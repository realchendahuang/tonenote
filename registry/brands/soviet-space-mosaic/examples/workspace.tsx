import { Orbit, RotateCcw, Satellite } from "lucide-react";
import * as React from "react";
import {
  SvmBadge,
  SvmBrassFrieze,
  SvmButton,
  SvmIcon,
  SvmInput,
  SvmMissionPlaque,
  SvmMonumentFrame,
  SvmMosaicMural,
  type SvmMuralId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface MuralCatalogRecord {
  id: string;
  code: string;
  glazeFamily: "cobalt" | "vermilion" | "brass" | "pine";
  conservation: "restored" | "monument" | "survey";
  mural: SvmMuralId;
  title: { zh: string; en: string };
  location: { zh: string; en: string };
  orbitSpec: string;
  tileCount: string;
  dimensions: string;
}

const MURALS: MuralCatalogRecord[] = [
  {
    id: "m1",
    code: "ZOP-61-01",
    glazeFamily: "cobalt",
    conservation: "monument",
    mural: "sputnik-orbit-arc",
    title: { zh: "伴星一号椭圆轨壁画", en: "Sputnik Elliptical Orbit Mural" },
    location: { zh: "主穹顶北立面", en: "Main Dome North Facade" },
    orbitSpec: "939 KM · 65.1°",
    tileCount: "18,400 TILES",
    dimensions: "8.4 × 4.2 M",
  },
  {
    id: "m2",
    code: "ZOP-61-04",
    glazeFamily: "brass",
    conservation: "restored",
    mural: "cosmonaut-visor-ray",
    title: { zh: "宇航员金面罩星芒壁画", en: "Cosmonaut Gilded Visor Frieze" },
    location: { zh: "东柱廊纪念墙", en: "East Colonnade Wall" },
    orbitSpec: "327 KM · 64.9°",
    tileCount: "24,200 TILES",
    dimensions: "9.6 × 5.0 M",
  },
  {
    id: "m3",
    code: "ZOP-61-09",
    glazeFamily: "vermilion",
    conservation: "monument",
    mural: "vostok-launch-plume",
    title: { zh: "东方号点火朱红尾焰", en: "Vostok Vermilion Launch Plume" },
    location: { zh: "发射厅圆顶门廊", en: "Launch Rotunda Portal" },
    orbitSpec: "108 MIN · 1961",
    tileCount: "15,800 TILES",
    dimensions: "6.8 × 6.8 M",
  },
  {
    id: "m4",
    code: "ZOP-61-14",
    glazeFamily: "cobalt",
    conservation: "survey",
    mural: "lunar-telemetry-dish",
    title: { zh: "月球遥测天线阵壁画", en: "Lunar Telemetry Dish Relief" },
    location: { zh: "深空通讯馆西翼", en: "Deep-Space Relay West Wing" },
    orbitSpec: "384,400 KM",
    tileCount: "12,600 TILES",
    dimensions: "7.2 × 3.6 M",
  },
  {
    id: "m5",
    code: "ZOP-61-18",
    glazeFamily: "pine",
    conservation: "restored",
    mural: "orbital-station-dock",
    title: { zh: "轨道空间站太阳能翼对接", en: "Orbital Station Solar Dock" },
    location: { zh: "轨道工程中庭", en: "Orbital Engineering Atrium" },
    orbitSpec: "408 KM · 51.6°",
    tileCount: "21,000 TILES",
    dimensions: "10.2 × 4.5 M",
  },
  {
    id: "m6",
    code: "ZOP-61-22",
    glazeFamily: "brass",
    conservation: "monument",
    mural: "star-compass-frieze",
    title: { zh: "八芒星辰方位罗盘壁画", en: "Eight-Point Star Compass Frieze" },
    location: { zh: "天文馆南阶梯厅", en: "Planetarium South Stairhall" },
    orbitSpec: "AZIMUTH 0°–360°",
    tileCount: "14,900 TILES",
    dimensions: "5.5 × 5.5 M",
  },
];

export default function SovietSpaceMosaicWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [glazeFilter, setGlazeFilter] = React.useState<"all" | MuralCatalogRecord["glazeFamily"]>(
    "all"
  );
  const [statusFilter, setStatusFilter] = React.useState<
    "all" | MuralCatalogRecord["conservation"]
  >("all");
  const [selectedId, setSelectedId] = React.useState(MURALS[0].id);

  const filtered = MURALS.filter((rec) => {
    if (glazeFilter !== "all" && rec.glazeFamily !== glazeFilter) return false;
    if (statusFilter !== "all" && rec.conservation !== statusFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${rec.code} ${rec.title.zh} ${rec.title.en} ${rec.location.zh} ${rec.location.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const active = filtered.find((m) => m.id === selectedId) ?? filtered[0] ?? MURALS[0];

  const resetFilters = () => {
    setQuery("");
    setGlazeFilter("all");
    setStatusFilter("all");
  };

  const statusBadge = (s: MuralCatalogRecord["conservation"]) => {
    if (s === "monument") return { tone: "cobalt" as const, zh: "原址纪念碑", en: "MONUMENT" };
    if (s === "restored") return { tone: "pine" as const, zh: "釉面已修复", en: "RESTORED" };
    return { tone: "brassTile" as const, zh: "测绘归档中", en: "IN SURVEY" };
  };

  return (
    <div className="svm-root svm-orbital-grid min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Filter Panel */}
        <SvmMonumentFrame
          code="ZOP-61 MURAL REGISTRY"
          orbit={`${filtered.length} / ${MURALS.length} SMALT MURALS`}
          title={isZh ? "航天马赛克壁画与轨道参数库" : "Architectural Space Mosaic & Smalt Archive"}
          band="band"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <SvmInput
                label={isZh ? "检索壁画编号、主题或展厅" : "Search Mural Code, Subject, or Hall"}
                placeholder={
                  isZh ? "例如 ZOP-61-04 / 伴星 / 穹顶..." : "e.g. ZOP-61-04, Sputnik, Dome..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="min-w-0 md:col-span-7">
              <div className="svm-mono mb-1.5 text-[11px] font-bold tracking-[0.1em] text-[var(--svm-ink)] uppercase">
                {isZh ? "按主导釉色筛选" : "Filter by Dominant Smalt Glaze"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "all", zh: "全部釉色", en: "All Glazes" },
                    { id: "cobalt", zh: "宇宙钴蓝", en: "Cobalt" },
                    { id: "vermilion", zh: "航天员朱红", en: "Vermilion" },
                    { id: "brass", zh: "伴星黄铜", en: "Brass Gold" },
                    { id: "pine", zh: "遥测松绿", en: "Pine" },
                  ] as const
                ).map((opt) => (
                  <SvmButton
                    key={opt.id}
                    variant={glazeFilter === opt.id ? "cobalt" : "stone"}
                    size="sm"
                    onClick={() => setGlazeFilter(opt.id)}
                  >
                    {isZh ? opt.zh : opt.en}
                  </SvmButton>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--svm-border-strong)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="svm-mono text-[10px] font-bold tracking-[0.1em] text-[var(--svm-ink-muted)] uppercase">
                {isZh ? "保护状态：" : "CONSERVATION:"}
              </span>
              {(
                [
                  { id: "all", zh: "全部", en: "ALL" },
                  { id: "monument", zh: "原址纪念碑", en: "MONUMENT" },
                  { id: "restored", zh: "已修复", en: "RESTORED" },
                  { id: "survey", zh: "测绘中", en: "SURVEY" },
                ] as const
              ).map((st) => (
                <SvmButton
                  key={st.id}
                  variant={statusFilter === st.id ? "vermilion" : "ghost"}
                  size="sm"
                  onClick={() => setStatusFilter(st.id)}
                >
                  {isZh ? st.zh : st.en}
                </SvmButton>
              ))}
            </div>
            <SvmButton variant="stone" size="sm" onClick={resetFilters}>
              <SvmIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </SvmButton>
          </div>
        </SvmMonumentFrame>

        {/* Ledger Table & Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <SvmMonumentFrame
            code="ORBITAL SMALT LEDGER"
            orbit="OVERFLOW-X-AUTO SAFE"
            title={isZh ? "壁画釉砖与轨道参数台账" : "Smalt Tile & Orbital Telemetry Ledger"}
            band="surface"
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--svm-bg-recess)",
                  borderColor: "var(--svm-border-strong)",
                }}
                className="svm-tessera-grid border-2 p-8 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--svm-bg-elevated)",
                    borderColor: "var(--svm-border-strong)",
                  }}
                  className="mx-auto max-w-sm border-2 p-5"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center border-2 border-[var(--svm-border-strong)] bg-[var(--svm-cobalt)] text-[var(--svm-on-cobalt)]">
                    <SvmIcon icon={Orbit} size="md" />
                  </div>
                  <div className="svm-display mt-3 text-base font-bold text-[var(--svm-ink)] uppercase">
                    {isZh ? "未检出匹配的航天壁画" : "No Matching Space Murals"}
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--svm-ink-muted)]">
                    {isZh
                      ? "当前主导釉色与检索词无匹配项，点击下方恢复 ZOP-61 全部 6 幅壁画档案。"
                      : "Your current glaze and search filters matched zero murals. Restore all 6 ZOP-61 records below."}
                  </p>
                  <div className="mt-4">
                    <SvmButton variant="cobalt" size="sm" onClick={resetFilters}>
                      <SvmIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复全部 6 幅壁画" : "Restore All 6 Murals"}</span>
                    </SvmButton>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto border-2 border-[var(--svm-border-strong)]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--svm-bg-surface)",
                        borderColor: "var(--svm-border-strong)",
                      }}
                      className="svm-mono border-b-2 text-[10px] font-bold tracking-[0.1em] text-[var(--svm-ink)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "编号" : "Code"}</th>
                      <th className="px-3 py-2.5">{isZh ? "壁画与展位" : "Mural & Hall"}</th>
                      <th className="px-3 py-2.5">{isZh ? "轨道参数" : "Orbit Spec"}</th>
                      <th className="px-3 py-2.5">{isZh ? "釉砖数" : "Tiles"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((rec) => {
                      const isSel = rec.id === active.id;
                      const badge = statusBadge(rec.conservation);
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => setSelectedId(rec.id)}
                          style={{
                            backgroundColor: isSel
                              ? "var(--svm-bg-band)"
                              : "var(--svm-bg-elevated)",
                            borderColor: "var(--svm-border)",
                          }}
                          className="svm-transition cursor-pointer border-b"
                        >
                          <td className="svm-mono px-3 py-3 text-xs font-bold text-[var(--svm-cobalt-text)]">
                            {rec.code}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-xs font-bold text-[var(--svm-ink)]">
                              {isZh ? rec.title.zh : rec.title.en}
                            </div>
                            <div className="text-[11px] text-[var(--svm-ink-muted)]">
                              {isZh ? rec.location.zh : rec.location.en} · {rec.dimensions}
                            </div>
                          </td>
                          <td className="svm-mono px-3 py-3 text-xs font-semibold text-[var(--svm-ink)]">
                            {rec.orbitSpec}
                          </td>
                          <td className="svm-mono px-3 py-3 text-xs font-bold text-[var(--svm-brass-text)]">
                            {rec.tileCount}
                          </td>
                          <td className="px-3 py-3">
                            <SvmBadge tone={badge.tone}>{isZh ? badge.zh : badge.en}</SvmBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </SvmMonumentFrame>

          {/* Right Mural Inspector */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <SvmMonumentFrame
              code={active.code}
              orbit={active.orbitSpec}
              title={isZh ? "釉面壁画实时检视器" : "Live Mural & Plaque Inspector"}
              band="cobalt"
            >
              <SvmMosaicMural
                mural={active.mural}
                inscription={`${active.code} · ${active.tileCount}`}
                className="h-56 w-full"
              />
              <div className="mt-4">
                <SvmMissionPlaque
                  code={active.code}
                  title={isZh ? active.title.zh : active.title.en}
                  orbitSpec={active.orbitSpec}
                  tesserae={`${isZh ? active.location.zh : active.location.en} · ${active.tileCount}`}
                  dimensions={active.dimensions}
                />
              </div>
              <div className="mt-4">
                <SvmBrassFrieze orbitLabel={active.orbitSpec} tileCount={active.dimensions} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <SvmButton
                  variant="brassTile"
                  size="sm"
                  onClick={() => {
                    const idx = MURALS.findIndex((m) => m.id === active.id);
                    const next = MURALS[(idx + 1) % MURALS.length];
                    setSelectedId(next.id);
                  }}
                >
                  <SvmIcon icon={Satellite} size="xs" />
                  <span>{isZh ? "检视下一幅壁画" : "Inspect Next Mural"}</span>
                </SvmButton>
              </div>
            </SvmMonumentFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
