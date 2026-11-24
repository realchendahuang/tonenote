import { BookmarkCheck, CheckCircle2, RotateCcw, Search, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgAuthSeal,
  HlgBadge,
  HlgButton,
  HlgIcon,
  HlgInput,
  HlgPrismCard,
  HlgTabs,
  hlgAngleClass,
  type HlgAngleId,
  type HlgBadgeTone,
  type HlgLocale,
  type HlgSealState,
} from "../primitives";

type StatusFilter = "all" | "minted" | "pressing" | "vaulted";
type FoilGrade = "all" | "prism-cyan" | "opal-rose" | "bismuth" | "pearl";

interface PressingEdition {
  id: string;
  catalog: string;
  releaseTitle: { zh: string; en: string };
  artist: string;
  foilGrade: Exclude<FoilGrade, "all">;
  foilLabel: { zh: string; en: string };
  foilTone: HlgBadgeTone;
  masterSpec: string;
  editionNumber: string;
  availableCopies: number;
  status: Exclude<StatusFilter, "all">;
  sealState: HlgSealState;
  peakNm: number;
  refractiveIndex: number;
  pressingPlant: string;
  lacquerEngineer: string;
  matrixRunout: string;
  note: { zh: string; en: string };
}

const INITIAL_EDITIONS: PressingEdition[] = [
  {
    id: "ed-042",
    catalog: "PRSM-042",
    releaseTitle: { zh: "折射夜行 · 第四乐章", en: "Refractive Nocturne IV" },
    artist: "Sora Kaneko",
    foilGrade: "prism-cyan",
    foilLabel: { zh: "棱镜青箔", en: "Prism Cyan" },
    foilTone: "prism",
    masterSpec: "45 RPM · 180g",
    editionNumber: "042 / 500",
    availableCopies: 42,
    status: "minted",
    sealState: "verified",
    peakNm: 485,
    refractiveIndex: 1.54,
    pressingPlant: "Toyokasei Press · Tokyo",
    lacquerEngineer: "M. Takahashi",
    matrixRunout: "PRSM-042-A1 // 485NM",
    note: {
      zh: "首版 500 张完成热压全息箔印检测，高频动态范围与相位一致性达典藏级标准。",
      en: "First run of 500 stamped and checked; high-frequency air and stereo phase pass archival inspection.",
    },
  },
  {
    id: "ed-045",
    catalog: "PRSM-045",
    releaseTitle: { zh: "蛋白石回声室", en: "Opal Echo Chamber" },
    artist: "Nora Vellum",
    foilGrade: "opal-rose",
    foilLabel: { zh: "蛋白石玫", en: "Opal Rose" },
    foilTone: "opal",
    masterSpec: "33 RPM · 2LP",
    editionNumber: "118 / 300",
    availableCopies: 19,
    status: "minted",
    sealState: "verified",
    peakNm: 616,
    refractiveIndex: 1.48,
    pressingPlant: "Optimal Media · Berlin",
    lacquerEngineer: "H. Lindner",
    matrixRunout: "PRSM-045-B2 // OPAL",
    note: {
      zh: "双碟 180g 半透蛋白石玫彩胶，内封附手工烫印编号卡与模拟母带录音笔记。",
      en: "Double 180g translucent Opal Rose vinyl with numbered foil certificate and tape-session liner notes.",
    },
  },
  {
    id: "ed-049",
    catalog: "PRSM-049",
    releaseTitle: { zh: "铋晶电台 1998–2026", en: "Bismuth FM Sessions" },
    artist: "Kenji & Mirai",
    foilGrade: "bismuth",
    foilLabel: { zh: "铋晶衍射", en: "Bismuth" },
    foilTone: "iris",
    masterSpec: "45 RPM · DMM",
    editionNumber: "089 / 250",
    availableCopies: 67,
    status: "pressing",
    sealState: "refracting",
    peakNm: 534,
    refractiveIndex: 1.72,
    pressingPlant: "Record Industry · Haarlem",
    lacquerEngineer: "K. Vermeer",
    matrixRunout: "PRSM-049-DMM // BI",
    note: {
      zh: "铜盘直刻 DMM 压制批次正在进行温控冷却与光栅图面偏振抽检，预计本周封签。",
      en: "Direct Metal Mastering batch currently cooling and undergoing optical diffraction foil QA.",
    },
  },
  {
    id: "ed-051",
    catalog: "PRSM-051",
    releaseTitle: { zh: "雪花石膏午夜弦乐", en: "Alabaster Strings Live" },
    artist: "Quartet Koto",
    foilGrade: "pearl",
    foilLabel: { zh: "珠光白箔", en: "Pearl" },
    foilTone: "mint",
    masterSpec: "45 RPM · 180g",
    editionNumber: "014 / 200",
    availableCopies: 8,
    status: "minted",
    sealState: "verified",
    peakNm: 508,
    refractiveIndex: 1.58,
    pressingPlant: "Toyokasei Press · Tokyo",
    lacquerEngineer: "R. Sato",
    matrixRunout: "PRSM-051-A1 // PEARL",
    note: {
      zh: "珠光雪花白压纹外盒搭配低雾度冷箔侧脊，专为明亮展厅与客厅陈列调校。",
      en: "Embossed pearl alabaster slipcase with cold-foil spine tailored for sunlit gallery display.",
    },
  },
  {
    id: "ed-054",
    catalog: "PRSM-054",
    releaseTitle: { zh: "青蓝折射电子诗", en: "Cyan Refraction Etudes" },
    artist: "Linnea & Sol",
    foilGrade: "prism-cyan",
    foilLabel: { zh: "棱镜青箔", en: "Prism Cyan" },
    foilTone: "prism",
    masterSpec: "45 RPM · Spatial",
    editionNumber: "210 / 400",
    availableCopies: 54,
    status: "pressing",
    sealState: "refracting",
    peakNm: 472,
    refractiveIndex: 1.55,
    pressingPlant: "Optimal Media · Berlin",
    lacquerEngineer: "E. Weber",
    matrixRunout: "PRSM-054-A2 // CYAN",
    note: {
      zh: "第二批 200 张正在压制金属箔封套，同步生成双耳无损空间音频母带校验码。",
      en: "Second run of 200 sleeves in hot-foil stamping while binaural lossless master hashes finalize.",
    },
  },
  {
    id: "ed-031",
    catalog: "PRSM-031",
    releaseTitle: { zh: "黑曜石静默试片 #01", en: "Obsidian Test Press #01" },
    artist: "Studio Archive",
    foilGrade: "bismuth",
    foilLabel: { zh: "铋晶衍射", en: "Bismuth" },
    foilTone: "iris",
    masterSpec: "33 RPM · Test",
    editionNumber: "005 / 025",
    availableCopies: 0,
    status: "vaulted",
    sealState: "quarantined",
    peakNm: 642,
    refractiveIndex: 1.81,
    pressingPlant: "Prisma Lab · Shanghai",
    lacquerEngineer: "D. Chen",
    matrixRunout: "PRSM-031-TP // VAULT",
    note: {
      zh: "早期 25 张手工白标试压盘已全部入库恒湿金库封存，仅向创始藏家开放现场查阅。",
      en: "Early 25 hand-stamped white-label test pressings sealed in climate vault for archival reference.",
    },
  },
];

export default function HolographicIridescentWorkspace({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [editions, setEditions] = React.useState<PressingEdition[]>(INITIAL_EDITIONS);
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");
  const [foilFilter, setFoilFilter] = React.useState<FoilGrade>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("ed-042");
  const [verifyingId, setVerifyingId] = React.useState<string | null>(null);
  const [verifiedLog, setVerifiedLog] = React.useState<Record<string, string>>({
    "ed-042": "11:42 UTC",
  });
  const [reservedIds, setReservedIds] = React.useState<string[]>([]);

  const filtered = editions.filter((ed) => {
    const matchStatus = statusFilter === "all" || ed.status === statusFilter;
    const matchFoil = foilFilter === "all" || ed.foilGrade === foilFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      q.length === 0 ||
      ed.catalog.toLowerCase().includes(q) ||
      ed.artist.toLowerCase().includes(q) ||
      ed.releaseTitle.zh.toLowerCase().includes(q) ||
      ed.releaseTitle.en.toLowerCase().includes(q) ||
      ed.foilLabel.zh.toLowerCase().includes(q) ||
      ed.foilLabel.en.toLowerCase().includes(q);
    return matchStatus && matchFoil && matchQuery;
  });

  const activeEdition = filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? editions[0];
  const isReserved = reservedIds.includes(activeEdition.id);

  const mintedCount = editions.filter((e) => e.status === "minted").length;
  const pressingCount = editions.filter((e) => e.status === "pressing").length;
  const vaultedCount = editions.filter((e) => e.status === "vaulted").length;

  const handleReset = () => {
    setStatusFilter("all");
    setFoilFilter("all");
    setQuery("");
    setSelectedId("ed-042");
  };

  const handleVerifyStamp = (edition: PressingEdition) => {
    setVerifyingId(edition.id);
    window.setTimeout(() => {
      setVerifyingId(null);
      setVerifiedLog((prev) => ({
        ...prev,
        [edition.id]: isZh ? "刚刚复核通过" : "Verified just now",
      }));
      if (edition.status === "pressing") {
        setEditions((prev) =>
          prev.map((item) =>
            item.id === edition.id ? { ...item, status: "minted", sealState: "verified" } : item
          )
        );
      }
    }, 800);
  };

  const handleToggleReserve = (edition: PressingEdition) => {
    if (edition.status === "vaulted" && !reservedIds.includes(edition.id)) return;
    const exists = reservedIds.includes(edition.id);
    setReservedIds((prev) =>
      exists ? prev.filter((id) => id !== edition.id) : [...prev, edition.id]
    );
    setEditions((prev) =>
      prev.map((item) => {
        if (item.id !== edition.id) return item;
        return {
          ...item,
          availableCopies: exists
            ? item.availableCopies + 1
            : Math.max(0, item.availableCopies - 1),
        };
      })
    );
  };

  const statusBadge = (
    status: PressingEdition["status"]
  ): { tone: HlgBadgeTone; label: string } => {
    if (status === "minted") {
      return { tone: "mint", label: isZh ? "已铸印" : "MINTED" };
    }
    if (status === "pressing") {
      return { tone: "warn", label: isZh ? "压制中" : "PRESSING" };
    }
    return { tone: "danger", label: isZh ? "已封存" : "VAULTED" };
  };

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Vault Ledger Header + KPI Strip */}
        <HlgPrismCard active shimmer>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                PRISMA PRESS // EDITION VAULT & PRESSING LEDGER
              </div>
              <h1 className="hlg-display mt-1 text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                {isZh ? "限量版号藏品库与压片台账" : "Edition Vault & Pressing Ledger"}
              </h1>
            </div>
            <HlgAngleSwitcher angle={angle} onChange={setAngle} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="hlg-deck p-2.5">
              <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "已铸印批次" : "MINTED RUNS"}
              </div>
              <div className="hlg-mono mt-0.5 text-[18px] font-bold text-[var(--hlg-mint-text)]">
                {mintedCount}
              </div>
            </div>
            <div className="hlg-deck p-2.5">
              <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "压制检验中" : "IN PRESSING"}
              </div>
              <div className="hlg-mono mt-0.5 text-[18px] font-bold text-[var(--hlg-warn-text)]">
                {pressingCount}
              </div>
            </div>
            <div className="hlg-deck p-2.5">
              <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "金库封存" : "VAULTED"}
              </div>
              <div className="hlg-mono mt-0.5 text-[18px] font-bold text-[var(--hlg-iris-text)]">
                {vaultedCount}
              </div>
            </div>
            <div className="hlg-deck p-2.5">
              <div className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "已锁定版号" : "RESERVED"}
              </div>
              <div className="hlg-mono mt-0.5 text-[18px] font-bold text-[var(--hlg-angle-text)]">
                {reservedIds.length}
              </div>
            </div>
          </div>
        </HlgPrismCard>

        {/* Status Tabs + Foil Grade Filter + Search */}
        <div className="space-y-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <HlgTabs
              value={statusFilter}
              onChange={setStatusFilter}
              items={[
                { id: "all", label: isZh ? "全部批次" : "ALL" },
                { id: "minted", label: isZh ? "已铸印" : "MINTED" },
                { id: "pressing", label: isZh ? "压制中" : "PRESSING" },
                { id: "vaulted", label: isZh ? "已封存" : "VAULTED" },
              ]}
            />
            <div className="flex min-w-0 flex-1 items-end gap-2 md:max-w-[380px]">
              <div className="min-w-0 flex-1">
                <HlgInput
                  id="hlg-vault-search"
                  label={isZh ? "检索目录号、专辑或箔材" : "SEARCH CATALOG, TITLE OR FOIL"}
                  placeholder={isZh ? "例如 PRSM-042 / 蛋白石" : "e.g. PRSM-042 / Opal"}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <HlgButton variant="outline" onClick={handleReset} className="shrink-0">
                <HlgIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "复位" : "RESET"}</span>
              </HlgButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="hlg-mono mr-1 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
              {isZh ? "箔材等级" : "FOIL GRADE"}
            </span>
            {(
              [
                { id: "all", zh: "全部箔材", en: "All Foils" },
                { id: "prism-cyan", zh: "棱镜青", en: "Prism Cyan" },
                { id: "opal-rose", zh: "蛋白石玫", en: "Opal Rose" },
                { id: "bismuth", zh: "铋晶箔", en: "Bismuth" },
                { id: "pearl", zh: "珠光白", en: "Pearl" },
              ] as const
            ).map((foil) => {
              const active = foilFilter === foil.id;
              return (
                <button
                  key={foil.id}
                  type="button"
                  onClick={() => setFoilFilter(foil.id)}
                  className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-pill)] border px-2.5 py-1 text-[10.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
                    active
                      ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-soft)] text-[var(--hlg-angle-text)]"
                      : "border-[var(--hlg-border)] bg-[var(--hlg-bg-card)] text-[var(--hlg-ink-sub)] hover:text-[var(--hlg-ink)]"
                  }`}
                >
                  {isZh ? foil.zh : foil.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Pressing Ledger Table + Interactive Edition Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <HlgPrismCard>
              {filtered.length === 0 ? (
                <div className="hlg-chamber flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
                  <HlgIcon icon={Search} size="lg" className="text-[var(--hlg-ink-muted)]" />
                  <div className="hlg-display text-[16px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "未找到匹配的限量压片记录" : "No Matching Pressing Editions"}
                  </div>
                  <p className="max-w-[42ch] text-[13px] text-[var(--hlg-ink-muted)]">
                    {isZh
                      ? "当前状态、箔材等级或搜索词未命中任何发行版号，点击下方按钮恢复完整藏品台账。"
                      : "No holographic vinyl pressing matches the active filters or search query. Reset to view the full ledger."}
                  </p>
                  <HlgButton variant="primary" onClick={handleReset}>
                    {isZh ? "复位全部筛选" : "Reset All Filters"}
                  </HlgButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[var(--hlg-border)]">
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "目录号" : "CATALOG #"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "发行专辑" : "RELEASE TITLE"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "箔材" : "FOIL STOCK"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "母盘规格" : "MASTER SPEC"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "版号" : "EDITION"}
                        </th>
                        <th className="hlg-mono px-3 py-2 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                          {isZh ? "状态" : "STATUS"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((ed) => {
                        const selected = ed.id === activeEdition.id;
                        const badge = statusBadge(ed.status);
                        return (
                          <tr
                            key={ed.id}
                            onClick={() => setSelectedId(ed.id)}
                            className={`hlg-transition cursor-pointer border-b border-[var(--hlg-border-faint)] ${
                              selected
                                ? "bg-[var(--hlg-bg-active)]"
                                : "hover:bg-[var(--hlg-bg-surface)]"
                            }`}
                          >
                            <td className="hlg-mono px-3 py-2.5 text-[12px] font-bold text-[var(--hlg-angle-text)]">
                              {ed.catalog}
                            </td>
                            <td className="px-3 py-2.5">
                              <div className="text-[13px] font-semibold text-[var(--hlg-ink)]">
                                {ed.releaseTitle[isZh ? "zh" : "en"]}
                              </div>
                              <div className="hlg-mono text-[10.5px] text-[var(--hlg-ink-muted)]">
                                {ed.artist}
                              </div>
                            </td>
                            <td className="px-3 py-2.5">
                              <HlgBadge tone={ed.foilTone}>
                                {ed.foilLabel[isZh ? "zh" : "en"]}
                              </HlgBadge>
                            </td>
                            <td className="hlg-mono px-3 py-2.5 text-[11.5px] text-[var(--hlg-ink-sub)]">
                              {ed.masterSpec}
                            </td>
                            <td className="hlg-mono px-3 py-2.5 text-[12px] font-semibold text-[var(--hlg-ink)]">
                              {ed.editionNumber}
                            </td>
                            <td className="px-3 py-2.5">
                              <HlgBadge tone={badge.tone}>{badge.label}</HlgBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </HlgPrismCard>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <HlgPrismCard active shimmer className="space-y-4">
              <HlgAuthSeal
                serial={activeEdition.catalog}
                peakNm={activeEdition.peakNm}
                refractiveIndex={activeEdition.refractiveIndex}
                state={activeEdition.sealState}
                locale={locale}
                editionSpec={activeEdition.masterSpec}
              />

              <div className="space-y-2 border-t border-[var(--hlg-border-faint)] pt-3.5">
                <div className="hlg-display text-[16px] font-bold text-[var(--hlg-ink)]">
                  {activeEdition.releaseTitle[isZh ? "zh" : "en"]}
                </div>
                <p className="text-[12.5px] leading-[1.6] text-[var(--hlg-ink-sub)]">
                  {activeEdition.note[isZh ? "zh" : "en"]}
                </p>
              </div>

              {/* Foil Certificate Metadata */}
              <div className="hlg-deck space-y-1.5 p-3 text-[11.5px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="hlg-mono text-[var(--hlg-ink-muted)]">
                    {isZh ? "压片厂" : "PLANT"}
                  </span>
                  <span className="hlg-mono font-semibold text-[var(--hlg-ink)]">
                    {activeEdition.pressingPlant}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="hlg-mono text-[var(--hlg-ink-muted)]">
                    {isZh ? "刻盘师" : "LACQUER"}
                  </span>
                  <span className="hlg-mono font-semibold text-[var(--hlg-ink)]">
                    {activeEdition.lacquerEngineer}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="hlg-mono text-[var(--hlg-ink-muted)]">
                    {isZh ? "母盘刻字" : "MATRIX"}
                  </span>
                  <span className="hlg-mono font-semibold text-[var(--hlg-angle-text)]">
                    {activeEdition.matrixRunout}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="hlg-mono text-[var(--hlg-ink-muted)]">
                    {isZh ? "库存余量" : "AVAILABLE"}
                  </span>
                  <span className="hlg-mono font-semibold text-[var(--hlg-mint-text)]">
                    {activeEdition.availableCopies} {isZh ? "张" : "copies"}
                  </span>
                </div>
              </div>

              {verifiedLog[activeEdition.id] ? (
                <div
                  role="status"
                  className="hlg-chamber flex items-center gap-2 border-[var(--hlg-mint)] px-3 py-2 text-[11.5px] font-medium text-[var(--hlg-mint-text)]"
                >
                  <HlgIcon icon={CheckCircle2} size="xs" className="shrink-0" />
                  <span>
                    {isZh
                      ? `箔印核验记录：${verifiedLog[activeEdition.id]}`
                      : `Foil seal checked: ${verifiedLog[activeEdition.id]}`}
                  </span>
                </div>
              ) : null}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <HlgButton
                  variant="primary"
                  loading={verifyingId === activeEdition.id}
                  onClick={() => handleVerifyStamp(activeEdition)}
                >
                  <HlgIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {verifyingId === activeEdition.id
                      ? isZh
                        ? "核验中..."
                        : "Verifying..."
                      : isZh
                        ? "核验箔印"
                        : "Verify Seal"}
                  </span>
                </HlgButton>
                <HlgButton
                  variant={isReserved ? "ghost" : "outline"}
                  disabled={activeEdition.status === "vaulted" && !isReserved}
                  onClick={() => handleToggleReserve(activeEdition)}
                >
                  <HlgIcon icon={BookmarkCheck} size="xs" />
                  <span>
                    {activeEdition.status === "vaulted"
                      ? isZh
                        ? "已封存"
                        : "Vaulted"
                      : isReserved
                        ? isZh
                          ? "取消锁定"
                          : "Release"
                        : isZh
                          ? "锁定版号"
                          : "Reserve"}
                  </span>
                </HlgButton>
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
