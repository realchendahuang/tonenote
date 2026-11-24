import {
  Check,
  Eye,
  Filter,
  Flower2,
  Layers,
  RotateCcw,
  ScrollText,
  Search,
  Sparkles,
  Stamp,
  X,
} from "lucide-react";
import * as React from "react";
import {
  NvuBadge,
  NvuBotanicalEmblem,
  NvuButton,
  NvuIcon,
  NvuInput,
  NvuLithoSpecimen,
  NvuTabs,
  NvuWhiplashFrame,
  type NvuFrameArchStyle,
  type NvuLithoMotif,
  type NvuLocale,
} from "../primitives";

type PlateCategory = "all" | "floral" | "poster" | "gilded" | "proof";

interface ArchivePlate {
  id: string;
  catalogNo: string;
  motif: NvuLithoMotif;
  frameStyle: NvuFrameArchStyle;
  category: Exclude<PlateCategory, "all">;
  title: { zh: string; en: string };
  series: { zh: string; en: string };
  stones: number;
  editionPulled: number;
  editionTotal: number;
  paperStock: string;
  status: "bat-approved" | "proofing" | "vaulted";
  notes: { zh: string; en: string };
  goldLeaf: boolean;
}

const INITIAL_PLATES: ArchivePlate[] = [
  {
    id: "pl-01",
    catalogNo: "FLR-1898-01",
    motif: "iris-dawn",
    frameStyle: "mucha-halo",
    category: "poster",
    title: { zh: "晨曦鸢尾 · 巴黎花展主海报", en: "Iris of Dawn · Exposition Poster" },
    series: { zh: "四季花卉系列", en: "Four Seasons Suite" },
    stones: 4,
    editionPulled: 44,
    editionTotal: 60,
    paperStock: "300g Ivory Vellum",
    status: "bat-approved",
    notes: {
      zh: "鼠尾草绿二号石版湿度保持 62%，赤陶花瓣边缘套准误差小于 0.2mm。",
      en: "Stone II (Sage) held at 62% rag dampness; terracotta keyline registration locked within 0.2mm.",
    },
    goldLeaf: true,
  },
  {
    id: "pl-02",
    catalogNo: "FLR-1898-04",
    motif: "lily-halo",
    frameStyle: "guimard-arch",
    category: "gilded",
    title: { zh: "盛夏温室百合 · 烫金特印版", en: "Conservatory Lily · Gilded Edition" },
    series: { zh: "巴黎铁艺拱廊志", en: "Parisian Ironwork Folios" },
    stones: 5,
    editionPulled: 28,
    editionTotal: 50,
    paperStock: "300g Arches Cream Rag",
    status: "proofing",
    notes: {
      zh: "需在古赭底色干透 24 小时后手扫 24K 金粉，避免金箔粘连叶脉细线。",
      en: "Allow antique ochre pass 24h to cure before burnishing 24K gold dust along the upper arch.",
    },
    goldLeaf: true,
  },
  {
    id: "pl-03",
    catalogNo: "FLR-1899-07",
    motif: "wisteria-arch",
    frameStyle: "secession-vine",
    category: "floral",
    title: { zh: "暮色紫藤花廊 · 孔雀铜绿变体", en: "Twilight Wisteria · Peacock State" },
    series: { zh: "植物温室标本集", en: "Botanical Conservatory Plates" },
    stones: 4,
    editionPulled: 19,
    editionTotal: 45,
    paperStock: "280g Warm Cotton",
    status: "bat-approved",
    notes: {
      zh: "孔雀铜绿与鼠尾草绿叠印处层次通透，垂蔓底部留白可供藏家题签。",
      en: "Peacock verdigris overprints sage cleanly; wide lower cartouche reserved for patron calligraphy.",
    },
    goldLeaf: false,
  },
  {
    id: "pl-04",
    catalogNo: "FLR-1899-12",
    motif: "poppy-vine",
    frameStyle: "mucha-halo",
    category: "proof",
    title: { zh: "秋藤虞美人 · 一号试印校样", en: "Autumn Poppy · First State Trial Proof" },
    series: { zh: "工坊孤本试印", en: "Atelier Trial Proofs" },
    stones: 3,
    editionPulled: 6,
    editionTotal: 15,
    paperStock: "310g Hand-Deckled Parchment",
    status: "proofing",
    notes: {
      zh: "待核准威尼斯赤陶墨层饱和度，建议减薄 8% 调墨油以突出纸面纤维。",
      en: "Inspecting Venetian terracotta density — reduce linseed varnish 8% so cotton tooth breathes through.",
    },
    goldLeaf: true,
  },
  {
    id: "pl-05",
    catalogNo: "FLR-1897-09",
    motif: "iris-dawn",
    frameStyle: "secession-vine",
    category: "gilded",
    title: { zh: "维也纳卷草鸢尾 · 典藏金边本", en: "Secession Vine Iris · Gilt Collector Folio" },
    series: { zh: "花韵早期藏品", en: "Early Salon Editions" },
    stones: 5,
    editionPulled: 40,
    editionTotal: 40,
    paperStock: "300g Ivory Vellum",
    status: "vaulted",
    notes: {
      zh: "全部 40 版已签章售罄，原始石灰岩母版已打磨封存至地下石版库。",
      en: "Edition of 40 fully signed and distributed; original limestone matrix vaulted in cellar archive.",
    },
    goldLeaf: true,
  },
  {
    id: "pl-06",
    catalogNo: "FLR-1900-02",
    motif: "lily-halo",
    frameStyle: "mucha-halo",
    category: "floral",
    title: { zh: "金环白百合 · 植物学解剖印样", en: "Haloed White Lily · Flora Plate" },
    series: { zh: "植物温室标本集", en: "Botanical Conservatory Plates" },
    stones: 3,
    editionPulled: 12,
    editionTotal: 35,
    paperStock: "250g Laid Vellum",
    status: "bat-approved",
    notes: {
      zh: "淡赭色光环仅印一版，强调轻盈线条与大面积暖象牙留白。",
      en: "Single light ochre halo impression emphasizes fine keyline botany and quiet ivory parchment.",
    },
    goldLeaf: false,
  },
];

export default function ArtNouveauWorkspace({ locale = "zh" }: { locale?: NvuLocale }) {
  const isZh = locale === "zh";
  const [plates, setPlates] = React.useState<ArchivePlate[]>(INITIAL_PLATES);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<PlateCategory>("all");
  const [inspectedId, setInspectedId] = React.useState<string | null>("pl-01");
  const [benchDraft, setBenchDraft] = React.useState("");

  const filteredPlates = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return plates.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      return (
        p.catalogNo.toLowerCase().includes(q) ||
        p.title.zh.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.series.zh.toLowerCase().includes(q) ||
        p.series.en.toLowerCase().includes(q) ||
        p.paperStock.toLowerCase().includes(q)
      );
    });
  }, [plates, query, category]);

  const inspectedPlate = plates.find((p) => p.id === inspectedId) ?? null;

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
  };

  const approvePlate = (id: string) => {
    setPlates((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "bat-approved",
              editionPulled: Math.min(item.editionTotal, item.editionPulled + 1),
            }
          : item
      )
    );
  };

  const saveBenchNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = benchDraft.trim();
    if (!trimmed || !inspectedPlate) return;
    setPlates((prev) =>
      prev.map((item) =>
        item.id === inspectedPlate.id
          ? {
              ...item,
              notes: isZh ? { ...item.notes, zh: trimmed } : { ...item.notes, en: trimmed },
            }
          : item
      )
    );
    setBenchDraft("");
  };

  const statusMeta = (status: ArchivePlate["status"]) => {
    if (status === "bat-approved") {
      return {
        tone: "sage" as const,
        label: isZh ? "已签准印 · BAT" : "BAT APPROVED",
      };
    }
    if (status === "proofing") {
      return {
        tone: "terracotta" as const,
        label: isZh ? "校样试印中" : "PROOFING",
      };
    }
    return {
      tone: "ochre" as const,
      label: isZh ? "母版已入库" : "VAULTED",
    };
  };

  return (
    <div className="nvu-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Bench Header */}
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <NvuBotanicalEmblem className="h-9 w-9 shrink-0 text-[var(--nvu-ink)]" />
            <div className="min-w-0">
              <div className="nvu-engraved text-[10px] font-semibold text-[var(--nvu-ochre-text)]">
                {isZh
                  ? "ATELIER FLORÉAL · 石版母版与校样台"
                  : "ATELIER FLORÉAL · LITHOGRAPH ARCHIVE BENCH"}
              </div>
              <h1 className="nvu-display mt-0.5 text-2xl font-semibold text-[var(--nvu-ink)] sm:text-3xl">
                {isZh ? "母版馆藏目录与版次核验" : "Limestone Plate Archive & Proofing Desk"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NvuBadge tone="sage">
              <NvuIcon icon={Layers} size="xs" />
              <span>
                {isZh ? `${plates.length} 块登记母版` : `${plates.length} REGISTERED PLATES`}
              </span>
            </NvuBadge>
            <NvuBadge tone="ochre">
              <NvuIcon icon={Stamp} size="xs" />
              <span>
                {isZh
                  ? `${plates.filter((p) => p.status === "bat-approved").length} 版准印`
                  : `${plates.filter((p) => p.status === "bat-approved").length} BAT SIGNED`}
              </span>
            </NvuBadge>
          </div>
        </header>

        {/* Search & Category Filter Toolbar */}
        <div
          style={{
            backgroundColor: "var(--nvu-bg-elevated)",
            borderColor: "var(--nvu-rule-strong)",
            boxShadow: "var(--nvu-shadow-card)",
          }}
          className="mb-6 flex flex-col gap-4 rounded-[16px] border p-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="relative min-w-0 flex-1 lg:max-w-md">
            <NvuInput
              aria-label={isZh ? "检索石版母版" : "Search lithograph plates"}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isZh
                  ? "按编目号（FLR-1898）、花卉名称或纸张检索…"
                  : "Search by catalog no. (FLR-1898), motif, or paper stock..."
              }
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={isZh ? "清空搜索" : "Clear search"}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-full p-1 text-[var(--nvu-ink-muted)] hover:text-[var(--nvu-ink)] focus-visible:outline-2 focus-visible:outline-[var(--nvu-ochre)]"
              >
                <NvuIcon icon={X} size="xs" />
              </button>
            ) : (
              <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-[var(--nvu-ink-muted)]">
                <NvuIcon icon={Search} size="xs" />
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs text-[var(--nvu-ink-muted)]">
              <NvuIcon icon={Filter} size="xs" />
              <span>{isZh ? "工艺分类" : "Category"}</span>
            </span>
            <NvuTabs
              ariaLabel={isZh ? "母版分类筛选" : "Filter plates by category"}
              value={category}
              onChange={setCategory}
              options={[
                { value: "all", label: isZh ? "全部" : "All" },
                { value: "floral", label: isZh ? "植物标本" : "Flora" },
                { value: "poster", label: isZh ? "展演海报" : "Posters" },
                { value: "gilded", label: isZh ? "烫金典藏" : "Gilded" },
                { value: "proof", label: isZh ? "孤本试印" : "Trial Proofs" },
              ]}
            />
          </div>
        </div>

        {/* Main Split Bench: Archive Grid + Plate Inspection Drawer */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Archive List Column */}
          <div className={`min-w-0 ${inspectedPlate ? "lg:col-span-7" : "lg:col-span-12"}`}>
            {filteredPlates.length === 0 ? (
              /* REAL EMPTY STATE WITH ONE-CLICK RECOVERY BUTTON */
              <div
                style={{
                  backgroundColor: "var(--nvu-bg-surface)",
                  borderColor: "var(--nvu-rule-strong)",
                }}
                className="flex flex-col items-center justify-center rounded-[18px] border border-dashed px-6 py-14 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--nvu-bg-elevated)",
                    borderColor: "var(--nvu-rule)",
                  }}
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border text-[var(--nvu-ochre-text)]"
                >
                  <NvuIcon icon={ScrollText} size="lg" />
                </div>
                <h2 className="nvu-display text-2xl font-semibold text-[var(--nvu-ink)]">
                  {isZh ? "未找到匹配的石版母版档案" : "No Matching Limestone Plates Found"}
                </h2>
                <p className="mt-2 max-w-md text-sm text-[var(--nvu-ink-secondary)]">
                  {isZh
                    ? `当前关键词「${query || "—"}」与分类筛选下暂无登记印样。您可以一键重置筛选条件以恢复全部馆藏母版。`
                    : `No archived impressions match "${query || "current filter"}" under this category. Reset filters to restore the full atelier catalog.`}
                </p>
                <div className="mt-5">
                  <NvuButton variant="sage" onClick={resetFilters}>
                    <NvuIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置全部馆藏筛选" : "Reset Archive Filters"}</span>
                  </NvuButton>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredPlates.map((plate) => {
                  const selected = inspectedPlate?.id === plate.id;
                  const meta = statusMeta(plate.status);
                  return (
                    <article
                      key={plate.id}
                      style={{
                        backgroundColor: selected
                          ? "var(--nvu-bg-elevated)"
                          : "var(--nvu-bg-surface)",
                        borderColor: selected ? "var(--nvu-ochre)" : "var(--nvu-rule)",
                        boxShadow: selected ? "var(--nvu-shadow-card)" : "none",
                      }}
                      className="nvu-transition flex min-w-0 flex-col justify-between rounded-[16px] border p-4"
                    >
                      <div className="min-w-0">
                        <div className="mb-3 flex items-start justify-between gap-2">
                          <span className="nvu-mono text-[11px] font-medium text-[var(--nvu-ochre-text)]">
                            {plate.catalogNo}
                          </span>
                          <NvuBadge tone={meta.tone}>{meta.label}</NvuBadge>
                        </div>

                        <div className="flex min-w-0 items-start gap-3">
                          <div className="w-20 shrink-0">
                            <NvuLithoSpecimen
                              motif={plate.motif}
                              frameStyle={plate.frameStyle}
                              layers={{
                                keyline: true,
                                sage: true,
                                ochre: true,
                                terracotta: true,
                                goldLeaf: plate.goldLeaf,
                              }}
                              editionCode={plate.catalogNo.slice(-4)}
                              className="p-1.5"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h2 className="nvu-display text-lg leading-snug font-semibold text-[var(--nvu-ink)]">
                              {isZh ? plate.title.zh : plate.title.en}
                            </h2>
                            <div className="mt-1 text-xs text-[var(--nvu-ink-muted)]">
                              {isZh ? plate.series.zh : plate.series.en}
                            </div>
                            <div className="nvu-mono mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[var(--nvu-ink-secondary)]">
                              <span>
                                {isZh ? `${plate.stones} 块分色石版` : `${plate.stones} stones`}
                              </span>
                              <span>
                                {plate.editionPulled}/{plate.editionTotal}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div
                        style={{ borderColor: "var(--nvu-rule-faint)" }}
                        className="mt-4 flex items-center justify-between gap-2 border-t pt-3"
                      >
                        <span className="truncate text-[11px] text-[var(--nvu-ink-muted)]">
                          {plate.paperStock}
                        </span>
                        <NvuButton
                          size="sm"
                          variant={selected ? "ochre" : "vellum"}
                          onClick={() => setInspectedId(plate.id)}
                        >
                          <NvuIcon icon={Eye} size="xs" />
                          <span>{isZh ? "检视母版" : "Inspect"}</span>
                        </NvuButton>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Plate Inspection Drawer */}
          {inspectedPlate ? (
            <aside
              aria-label={isZh ? "石版母版检视抽屉" : "Plate inspection drawer"}
              className="min-w-0 lg:col-span-5"
            >
              <NvuWhiplashFrame
                variant="arch"
                accent="sage"
                eyebrow={isZh ? "校样检视抽屉 · PLATE INSPECTOR" : "PLATE INSPECTION DRAWER"}
                footerNote={`${inspectedPlate.catalogNo} · ${inspectedPlate.paperStock}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <NvuBadge tone={statusMeta(inspectedPlate.status).tone}>
                          {statusMeta(inspectedPlate.status).label}
                        </NvuBadge>
                        {inspectedPlate.goldLeaf ? (
                          <NvuBadge tone="ochre">
                            <NvuIcon icon={Sparkles} size="xs" />
                            <span>24K GILT</span>
                          </NvuBadge>
                        ) : null}
                      </div>
                      <h2 className="nvu-display mt-2 text-2xl leading-tight font-semibold text-[var(--nvu-ink)]">
                        {isZh ? inspectedPlate.title.zh : inspectedPlate.title.en}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => setInspectedId(null)}
                      aria-label={isZh ? "收起检视抽屉" : "Close inspector drawer"}
                      style={{
                        borderColor: "var(--nvu-rule)",
                        backgroundColor: "var(--nvu-bg-surface)",
                      }}
                      className="nvu-transition shrink-0 cursor-pointer rounded-full border p-1.5 text-[var(--nvu-ink-muted)] hover:text-[var(--nvu-ink)] focus-visible:outline-2 focus-visible:outline-[var(--nvu-ochre)]"
                    >
                      <NvuIcon icon={X} size="xs" />
                    </button>
                  </div>

                  <div className="mx-auto max-w-[230px]">
                    <NvuLithoSpecimen
                      motif={inspectedPlate.motif}
                      frameStyle={inspectedPlate.frameStyle}
                      layers={{
                        keyline: true,
                        sage: true,
                        ochre: true,
                        terracotta: true,
                        goldLeaf: inspectedPlate.goldLeaf,
                      }}
                      editionCode={inspectedPlate.catalogNo}
                    />
                  </div>

                  {/* Specs Strip */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {[
                      {
                        label: isZh ? "分色石版" : "STONES",
                        val: `${inspectedPlate.stones}`,
                      },
                      {
                        label: isZh ? "已印版次" : "PULLED",
                        val: `${inspectedPlate.editionPulled}/${inspectedPlate.editionTotal}`,
                      },
                      {
                        label: isZh ? "烫金工艺" : "GILDING",
                        val: inspectedPlate.goldLeaf
                          ? isZh
                            ? "手扫金箔"
                            : "24K Leaf"
                          : isZh
                            ? "纯矿墨"
                            : "Ink Only",
                      },
                    ].map((cell) => (
                      <div
                        key={cell.label}
                        style={{
                          backgroundColor: "var(--nvu-bg-surface)",
                          borderColor: "var(--nvu-rule-faint)",
                        }}
                        className="rounded-[10px] border px-2 py-2"
                      >
                        <div className="nvu-mono text-[9px] text-[var(--nvu-ink-muted)]">
                          {cell.label}
                        </div>
                        <div className="nvu-mono mt-0.5 text-xs font-semibold text-[var(--nvu-ink)]">
                          {cell.val}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Printmaker Notes */}
                  <div
                    style={{
                      backgroundColor: "var(--nvu-bg-surface)",
                      borderColor: "var(--nvu-rule)",
                    }}
                    className="rounded-[12px] border p-3.5"
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-[var(--nvu-sage-text)]">
                      <NvuIcon icon={Flower2} size="xs" />
                      <span>{isZh ? "印台校色手记" : "PRESS REGISTRATION NOTE"}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                      {isZh ? inspectedPlate.notes.zh : inspectedPlate.notes.en}
                    </p>
                  </div>

                  {/* Add Bench Note + BAT Approval Action */}
                  <form onSubmit={saveBenchNote} className="space-y-3">
                    <NvuInput
                      label={isZh ? "更新校样手记" : "UPDATE PROOFING NOTE"}
                      value={benchDraft}
                      onChange={(e) => setBenchDraft(e.target.value)}
                      placeholder={
                        isZh
                          ? "记录墨层配比或纸张含水量…"
                          : "Record ink viscosity or rag moisture note..."
                      }
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <NvuButton
                        type="button"
                        variant="sage"
                        disabled={inspectedPlate.status === "vaulted"}
                        onClick={() => approvePlate(inspectedPlate.id)}
                      >
                        <NvuIcon icon={Check} size="xs" />
                        <span>
                          {inspectedPlate.status === "vaulted"
                            ? isZh
                              ? "版次已满封存"
                              : "Edition Complete"
                            : isZh
                              ? "签发准印 (+1 印样)"
                              : "Sign BAT (+1 Pull)"}
                        </span>
                      </NvuButton>
                      <NvuButton type="submit" variant="vellum" disabled={!benchDraft.trim()}>
                        <span>{isZh ? "保存手记" : "Save Note"}</span>
                      </NvuButton>
                    </div>
                  </form>
                </div>
              </NvuWhiplashFrame>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
