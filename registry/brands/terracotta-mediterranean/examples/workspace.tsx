import { Flame, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  TrcArchCard,
  TrcArchMark,
  TrcBadge,
  TrcButton,
  TrcIcon,
  TrcInput,
  TrcVillaPlate,
  type TrcPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface KilnArtifact {
  id: string;
  batch: string;
  medium: "terracotta" | "limewash" | "cobalt-glaze";
  status: "kiln-ready" | "curing" | "archived";
  tempC: number;
  clayRatio: string;
  plate: TrcPlateId;
  glaze: "terracotta" | "cobalt" | "olive";
  title: { zh: string; en: string };
  origin: { zh: string; en: string };
}

const ARTIFACTS: KilnArtifact[] = [
  {
    id: "cs-14",
    batch: "CS08-14",
    medium: "terracotta",
    status: "kiln-ready",
    tempC: 1020,
    clayRatio: "78% Red / 22% Grog",
    plate: "terracotta-amphora",
    glaze: "terracotta",
    title: { zh: "手工拉坯双耳贮油赤陶罐", en: "Hand-Thrown Olive Oil Amphora" },
    origin: { zh: "托斯卡纳红陶土", en: "Tuscan Iron Earthenware" },
  },
  {
    id: "cs-17",
    batch: "CS08-17",
    medium: "cobalt-glaze",
    status: "kiln-ready",
    tempC: 1060,
    clayRatio: "Stoneware + Cobalt Oxide",
    plate: "kiln-glaze-vessels",
    glaze: "cobalt",
    title: { zh: "爱琴海钴蓝哑光长颈水瓶", en: "Aegean Cobalt Matte Carafe" },
    origin: { zh: "帕罗斯岛海砂釉", en: "Paros Mineral Cobalt Glaze" },
  },
  {
    id: "cs-19",
    batch: "CS08-19",
    medium: "limewash",
    status: "curing",
    tempC: 28,
    clayRatio: "Slaked Lime + Travertine Dust",
    plate: "limewash-loggia",
    glaze: "terracotta",
    title: { zh: "三道手工刮抹洞石石灰样板", en: "Three-Coat Travertine Limewash Panel" },
    origin: { zh: "熟化 18 个月矿石膏", en: "18-Month Aged Lime Putty" },
  },
  {
    id: "cs-22",
    batch: "CS08-22",
    medium: "terracotta",
    status: "curing",
    tempC: 980,
    clayRatio: "82% Clay / 18% Olive Ash",
    plate: "olive-courtyard",
    glaze: "olive",
    title: { zh: "橄榄灰釉庭院宽口花盆", en: "Olive-Ash Courtyard Planter" },
    origin: { zh: "安达卢西亚橄榄木灰", en: "Andalusian Olive-Wood Ash" },
  },
  {
    id: "cs-25",
    batch: "CS08-25",
    medium: "limewash",
    status: "archived",
    tempC: 1010,
    clayRatio: "Vaulted Plaster & Terracotta",
    plate: "twilight-lantern-niche",
    glaze: "terracotta",
    title: { zh: "暮色壁龛镂空陶土风灯罩", en: "Twilight Alcove Terracotta Lantern" },
    origin: { zh: "索利斯西廊典藏", en: "Casa Solis West Loggia Archive" },
  },
];

export default function TerracottaWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [medium, setMedium] = React.useState<"all" | KilnArtifact["medium"]>("all");
  const [status, setStatus] = React.useState<"all" | KilnArtifact["status"]>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(ARTIFACTS[0].id);

  const filtered = ARTIFACTS.filter((item) => {
    if (medium !== "all" && item.medium !== medium) return false;
    if (status !== "all" && item.status !== status) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${item.batch} ${item.title.zh} ${item.title.en} ${item.origin.zh} ${item.origin.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const inspected = filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? ARTIFACTS[0];

  const resetAll = () => {
    setMedium("all");
    setStatus("all");
    setQuery("");
  };

  return (
    <div className="trc-root trc-limewash-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="trc-courtyard-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TrcArchMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="trc-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--trc-olive-text)] uppercase">
                {isZh ? "窑烧陶器与石灰壁面批次档案" : "KILN FIRING & LIMEWASH ARCHIVE"}
              </div>
              <h1 className="trc-display text-2xl font-semibold text-[var(--trc-ink)]">
                {isZh ? "索利斯工坊器物与材质台账" : "Atelier Ceramic & Plaster Ledger"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TrcBadge tone="olive">
              {filtered.length} / {ARTIFACTS.length} {isZh ? "批次" : "BATCHES"}
            </TrcBadge>
            <TrcButton variant="limewash" size="sm" onClick={resetAll}>
              <TrcIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </TrcButton>
          </div>
        </header>

        {/* Filter Bar */}
        <TrcArchCard eyebrow="FILTER BY MEDIUM & KILN STAGE" trim="ochre">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4">
              <TrcInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索批次号、陶器名或产地..." : "Search batch, vessel, or clay..."
                }
                aria-label={isZh ? "搜索陶器批次" : "Search ceramic batch"}
              />
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 lg:col-span-4">
              {(
                [
                  { id: "all", zh: "全部材质", en: "All Media" },
                  { id: "terracotta", zh: "赤陶坯体", en: "Terracotta" },
                  { id: "limewash", zh: "洞石石灰", en: "Limewash" },
                  { id: "cobalt-glaze", zh: "爱琴海釉", en: "Cobalt Glaze" },
                ] as const
              ).map((m) => (
                <TrcButton
                  key={m.id}
                  size="sm"
                  variant={medium === m.id ? "terracotta" : "limewash"}
                  onClick={() => setMedium(m.id)}
                >
                  {isZh ? m.zh : m.en}
                </TrcButton>
              ))}
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 lg:col-span-4">
              {(
                [
                  { id: "all", zh: "全部阶段", en: "All Stages" },
                  { id: "kiln-ready", zh: "已出窑", en: "Fired" },
                  { id: "curing", zh: "阴干陈化", en: "Curing" },
                  { id: "archived", zh: "馆藏", en: "Archived" },
                ] as const
              ).map((s) => (
                <TrcButton
                  key={s.id}
                  size="sm"
                  variant={status === s.id ? "olive" : "limewash"}
                  onClick={() => setStatus(s.id)}
                >
                  {isZh ? s.zh : s.en}
                </TrcButton>
              ))}
            </div>
          </div>
        </TrcArchCard>

        {/* Batch Ledger + Arched Specimen Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TrcArchCard
            eyebrow="KILN BATCH LEDGER · OVERFLOW-X-AUTO"
            title={isZh ? "工坊烧制与陈化记录表" : "Ceramic Firing & Plaster Curing Ledger"}
            trim="terracotta"
            className="lg:col-span-8"
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  borderColor: "var(--trc-border-strong)",
                  borderRadius: "var(--trc-radius-card)",
                }}
                className="trc-alcove flex flex-col items-center justify-center border p-8 text-center"
              >
                <TrcIcon icon={Search} size="lg" className="text-[var(--trc-accent-text)]" />
                <div className="trc-display mt-3 text-base font-semibold text-[var(--trc-ink)]">
                  {isZh ? "未找到符合条件的陶器或石灰批次" : "No Batches Match Your Craft Filter"}
                </div>
                <p className="mt-1 max-w-sm text-xs text-[var(--trc-ink-muted)]">
                  {isZh
                    ? "请清除材质或阶段筛选条件，即可恢复展示全部 5 组工坊批次档案。"
                    : "Clear active medium or firing stage filters to restore all 5 Casa Solis craft batches."}
                </p>
                <div className="mt-4">
                  <TrcButton variant="terracotta" size="sm" onClick={resetAll}>
                    <TrcIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "恢复全部批次" : "Restore All Batches"}</span>
                  </TrcButton>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        borderColor: "var(--trc-border-strong)",
                        backgroundColor: "var(--trc-bg-surface)",
                      }}
                      className="trc-mono border-b text-[10px] font-semibold tracking-[0.1em] text-[var(--trc-ink-muted)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "批次" : "BATCH"}</th>
                      <th className="px-3 py-2.5">{isZh ? "器物 / 样板" : "SPECIMEN"}</th>
                      <th className="px-3 py-2.5">{isZh ? "胎土与配方" : "COMPOSITION"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "窑温" : "TEMP"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "STAGE"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--trc-border)]">
                    {filtered.map((item) => {
                      const active = item.id === inspected.id;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          style={{
                            backgroundColor: active ? "var(--trc-accent-soft)" : "transparent",
                          }}
                          className="trc-transition cursor-pointer hover:bg-[var(--trc-bg-surface)]"
                        >
                          <td className="trc-mono px-3 py-2.5 font-semibold text-[var(--trc-accent-text)]">
                            {item.batch}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="font-semibold text-[var(--trc-ink)]">
                              {isZh ? item.title.zh : item.title.en}
                            </div>
                            <div className="text-[11px] text-[var(--trc-ink-muted)]">
                              {isZh ? item.origin.zh : item.origin.en}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 text-[var(--trc-ink-secondary)]">
                            {item.clayRatio}
                          </td>
                          <td className="trc-mono px-3 py-2.5 text-right font-semibold text-[var(--trc-ink)]">
                            {item.tempC}°C
                          </td>
                          <td className="px-3 py-2.5">
                            <TrcBadge
                              tone={
                                item.status === "kiln-ready"
                                  ? "terracotta"
                                  : item.status === "curing"
                                    ? "olive"
                                    : "cobalt"
                              }
                            >
                              {item.status === "kiln-ready"
                                ? isZh
                                  ? "已出窑"
                                  : "FIRED"
                                : item.status === "curing"
                                  ? isZh
                                    ? "阴干中"
                                    : "CURING"
                                  : isZh
                                    ? "典藏"
                                    : "ARCHIVE"}
                            </TrcBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </TrcArchCard>

          <TrcArchCard
            eyebrow={`SPECIMEN · ${inspected.batch}`}
            title={isZh ? inspected.title.zh : inspected.title.en}
            trim="cobalt"
            className="lg:col-span-4"
          >
            <div
              style={{
                borderColor: "var(--trc-border)",
                backgroundColor: "var(--trc-bg-surface)",
              }}
              className="trc-arch-top overflow-hidden border p-2.5"
            >
              <TrcVillaPlate
                plate={inspected.plate}
                glaze={inspected.glaze}
                className="h-44 w-full"
              />
            </div>
            <div className="trc-alcove mt-4 space-y-2 rounded-lg border border-[var(--trc-border)] p-3.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[var(--trc-ink-muted)]">{isZh ? "原料产地" : "ORIGIN"}</span>
                <span className="font-semibold text-[var(--trc-ink)]">
                  {isZh ? inspected.origin.zh : inspected.origin.en}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[var(--trc-ink-muted)]">
                  {isZh ? "烧制/养护温度" : "TEMP"}
                </span>
                <span className="trc-mono font-semibold text-[var(--trc-accent-text)]">
                  {inspected.tempC}°C
                </span>
              </div>
              <div className="flex items-center gap-1.5 pt-1 text-[11px] text-[var(--trc-ink-muted)]">
                <TrcIcon icon={Flame} size="xs" />
                <span>{inspected.clayRatio}</span>
              </div>
            </div>
          </TrcArchCard>
        </div>
      </div>
    </div>
  );
}
