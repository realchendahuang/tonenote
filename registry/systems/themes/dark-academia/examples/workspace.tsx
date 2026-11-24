import {
  BookMarked,
  BookOpen,
  Check,
  Copy,
  FileText,
  Filter,
  Library,
  Plus,
  Search,
  Stamp,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  AcademiaBadge,
  AcademiaButton,
  AcademiaFolioPlate,
  AcademiaIcon,
  AcademiaIndexCard,
  AcademiaOrnamentalRule,
  AcademiaRomanTabs,
  type AcademiaPlateKind,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type DisciplineFilter = "all" | "astronomia" | "philologia" | "botanica" | "architectura";
type CitationStyle = "chicago" | "mla" | "bibtex";

interface CatalogEntry {
  id: string;
  shelfCode: string;
  discipline: Exclude<DisciplineFilter, "all">;
  romanClass: string;
  title: { zh: string; en: string };
  author: { zh: string; en: string };
  year: string;
  origin: { zh: string; en: string };
  binding: { zh: string; en: string };
  collation: string;
  vaultStatus: { zh: string; en: string };
  note: { zh: string; en: string };
  plate: AcademiaPlateKind;
}

const CATALOG_ENTRIES: CatalogEntry[] = [
  {
    id: "ms-408",
    shelfCode: "MS. 408.B",
    discipline: "astronomia",
    romanClass: "CLASSIS IV · ASTRONOMIA",
    title: {
      zh: "黄铜平纬星盘与黄道历算注疏",
      en: "Treatise on the Planispheric Astrolabe & Ecliptic",
    },
    author: { zh: "奥雷利乌斯·卡西奥多鲁斯", en: "Aurelius Cassiodorus" },
    year: "1642",
    origin: { zh: "帕多瓦 · 大学印书局", en: "Padua · University Press" },
    binding: {
      zh: "牛血红小牛皮烫金书脊 · 铜扣",
      en: "Oxblood calfskin, gilt spine, brass clasps",
    },
    collation: "Folio · [8], 148, [4] ff. · 24 engraved plates",
    vaultStatus: { zh: "西翼善本库 · 限室内阅览", en: "West Vault · Reading Room Only" },
    note: {
      zh: "包含完整子午线赤纬修正表与两处十七世纪学者手写拉丁勘误边注。",
      en: "Complete meridian declination tables with two seventeenth-century Latin errata glosses.",
    },
    plate: "astrolabe",
  },
  {
    id: "ms-219",
    shelfCode: "MS. 219.F",
    discipline: "philologia",
    romanClass: "CLASSIS II · PHILOLOGIA",
    title: {
      zh: "修道院抄本学与古典拉丁韵律考",
      en: "Monastic Scriptoria & Classical Latin Prosody",
    },
    author: { zh: "海伦娜·冯·海德堡", en: "Helena von Heidelberg" },
    year: "1789",
    origin: { zh: "莱顿 · 古典语文学社", en: "Leiden · Philological Society" },
    binding: { zh: "猎人松绿羊皮面 · 亚麻线装", en: "Hunter pine vellum boards, sewn linen" },
    collation: "Quarto · xii, 212 pp. · double-column gloss",
    vaultStatus: { zh: "北廊书架 · 可调卷至席位", en: "North Gallery · Available for Carrel" },
    note: {
      zh: "系统记录铁胆墨水配比、鹅毛切口角度与中世纪双栏书页留白算法。",
      en: "Catalogs iron-gall ink chemistry, quill nib geometry, and medieval page proportion.",
    },
    plate: "codex",
  },
  {
    id: "ms-774",
    shelfCode: "MS. 774.A",
    discipline: "botanica",
    romanClass: "CLASSIS VII · BOTANICA",
    title: {
      zh: "高地药用植物与寒地苔藓压制标本",
      en: "Pressed Highland Flora & Cloister Mosses",
    },
    author: { zh: "托马斯·布莱克伍德", en: "Thomas Blackwood" },
    year: "1831",
    origin: { zh: "爱丁堡 · 皇家植物学会", en: "Edinburgh · Botanical Archive" },
    binding: { zh: "胡桃木夹板 · 无酸纯棉纸", en: "Walnut portfolio boards, acid-free rag" },
    collation: "Octavo · 96 mounted leaves · hand-inked index",
    vaultStatus: { zh: "松木阅览厅 · 需白手套翻阅", en: "Pine Hall · Archival Gloves Required" },
    note: {
      zh: "收录七十四份压制标本原叶与拉丁双名法索引，纸张保存完好无酸化。",
      en: "Seventy-four mounted botanical specimens indexed by binomial taxonomy on rag stock.",
    },
    plate: "herbarium",
  },
  {
    id: "ms-512",
    shelfCode: "MS. 512.C",
    discipline: "architectura",
    romanClass: "CLASSIS IX · ARCHITECTURA",
    title: {
      zh: "学院石拱回廊与圆顶书库测绘图集",
      en: "Measured Elevations of Collegiate Cloisters",
    },
    author: { zh: "塞巴斯蒂安·莫雷蒂", en: "Sebastiano Moretti" },
    year: "1754",
    origin: { zh: "博洛尼亚 · 建筑学院", en: "Bologna · Accademia di Architettura" },
    binding: { zh: "深棕山羊皮 · 大开本折页", en: "Espresso morocco leather, folding plates" },
    collation: "Imperial Folio · 64 double-page elevations",
    vaultStatus: { zh: "南翼绘图桌 · 开放预约", en: "South Drafting Table · Open Reserve" },
    note: {
      zh: "以 1:50 精确绘制尖拱肋架、采光天窗与木质书架阶梯的声学与采光比例。",
      en: "1:50 architectural plates charting vault ribs, lantern clerestories, and oak gallery stairs.",
    },
    plate: "cloister",
  },
  {
    id: "ms-603",
    shelfCode: "MS. 603.D",
    discipline: "astronomia",
    romanClass: "CLASSIS IV · MECHANICA",
    title: {
      zh: "齿轮天体仪构造与行星周期算表",
      en: "Geared Orrery Mechanics & Planetary Tables",
    },
    author: { zh: "约翰·哈里森门生录", en: "School of J. Harrison" },
    year: "1776",
    origin: { zh: "伦敦 · 格林威治刊本", en: "London · Greenwich Folio" },
    binding: { zh: "做旧黄铜角饰 · 亚麻书匣", en: "Brass corner mounts, linen slipcase" },
    collation: "Quarto · 118 pp. · 12 folding gear charts",
    vaultStatus: { zh: "西翼善本库 · 限室内阅览", en: "West Vault · Reading Room Only" },
    note: {
      zh: "详载黄铜行星齿轮比计算草图与十八世纪手工镌刻刻度盘规范。",
      en: "Includes brass gear-ratio worksheets and eighteenth-century hand-engraved dial scales.",
    },
    plate: "orrery",
  },
  {
    id: "ms-109",
    shelfCode: "MS. 109.E",
    discipline: "architectura",
    romanClass: "CLASSIS IX · BIBLIOTHECA",
    title: {
      zh: "锁链书库防潮通风与尖拱窗棂志",
      en: "Ventilation & Lancet Windows in Chained Libraries",
    },
    author: { zh: "玛格丽特·奥尔登", en: "Margaret Aldridge" },
    year: "1848",
    origin: { zh: "牛津 · 典籍保存委员会", en: "Oxford · Conservation Ledger" },
    binding: { zh: "栗色布面精装 · 烫金题签", en: "Chestnut buckram, gilt title label" },
    collation: "Octavo · 164 pp. · 18 architectural cuts",
    vaultStatus: { zh: "北廊书架 · 可调卷至席位", en: "North Gallery · Available for Carrel" },
    note: {
      zh: "总结百年石造藏书楼控制湿度与散射自然光的建筑构造实践。",
      en: "Synthesizes a century of stone-library hygrometry and diffused north-light glazing craft.",
    },
    plate: "archway",
  },
];

export default function DarkAcademiaWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [discipline, setDiscipline] = React.useState<DisciplineFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("ms-408");
  const [callSlipIds, setCallSlipIds] = React.useState<string[]>(["ms-408", "ms-219"]);
  const [citationStyle, setCitationStyle] = React.useState<CitationStyle>("chicago");
  const [copied, setCopied] = React.useState(false);

  const filtered = CATALOG_ENTRIES.filter((entry) => {
    const matchesDiscipline = discipline === "all" || entry.discipline === discipline;
    const q = query.trim().toLowerCase();
    if (!q) return matchesDiscipline;
    return (
      matchesDiscipline &&
      (entry.shelfCode.toLowerCase().includes(q) ||
        entry.title.zh.toLowerCase().includes(q) ||
        entry.title.en.toLowerCase().includes(q) ||
        entry.author.zh.toLowerCase().includes(q) ||
        entry.author.en.toLowerCase().includes(q))
    );
  });

  const activeEntry =
    CATALOG_ENTRIES.find((e) => e.id === selectedId) ?? filtered[0] ?? CATALOG_ENTRIES[0];

  const inCallSlip = callSlipIds.includes(activeEntry.id);

  const toggleCallSlip = (id: string) => {
    setCallSlipIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const formatCitation = (entry: CatalogEntry, style: CitationStyle) => {
    const author = isZh ? entry.author.zh : entry.author.en;
    const title = isZh ? entry.title.zh : entry.title.en;
    const origin = isZh ? entry.origin.zh : entry.origin.en;
    if (style === "chicago") {
      return `${author}. ${title}. ${origin}, ${entry.year}. Aurelian Collegiate Archive, ${entry.shelfCode}.`;
    }
    if (style === "mla") {
      return `${author}. "${title}." ${origin}, ${entry.year}, ${entry.shelfCode}.`;
    }
    return `@manuscript{${entry.id.replace("-", "_")}, author={${author}}, title={${title}}, year={${entry.year}}, note={${entry.shelfCode}}}`;
  };

  const citationText = formatCitation(activeEntry, citationStyle);

  const handleCopyCitation = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="aca-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Catalog Cabinet Header */}
        <header className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <AcademiaBadge tone="pine">
                  <AcademiaIcon icon={Library} size="xs" />
                  <span>
                    {isZh ? "栎木穿孔索引柜 · DRAWER A–M" : "OAK CARD CATALOG · DRAWER A–M"}
                  </span>
                </AcademiaBadge>
                <AcademiaBadge tone="brass">
                  <AcademiaIcon icon={FileText} size="xs" />
                  <span>
                    {isZh
                      ? `调卷单：${callSlipIds.length} 册`
                      : `CALL SLIPS: ${callSlipIds.length}`}
                  </span>
                </AcademiaBadge>
              </div>
              <h1 className="aca-serif mt-2 text-2xl font-semibold text-[var(--aca-ink)] sm:text-3xl">
                {isZh
                  ? "典籍索引卡目录与阅览室调卷台"
                  : "Library Index Card Catalog & Provenance Workbench"}
              </h1>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <AcademiaIcon
                icon={Search}
                size="xs"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--aca-ink-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "检索书架号 (MS. 408.B) 或题名..."
                    : "Filter shelf code (MS. 408.B) or title..."
                }
                aria-label={isZh ? "检索目录卡" : "Search card catalog"}
                style={{
                  borderColor: "var(--aca-rule-strong)",
                  backgroundColor: "var(--aca-bg-elevated)",
                  color: "var(--aca-ink)",
                  borderRadius: "var(--aca-radius-folio)",
                }}
                className="h-10 w-full border pr-3 pl-9 text-xs placeholder:text-[var(--aca-ink-muted)] focus:border-[var(--aca-brass)] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <AcademiaRomanTabs
              value={discipline}
              onChange={setDiscipline}
              options={[
                { value: "all", roman: "I", label: isZh ? "全部典藏" : "All Holdings" },
                { value: "astronomia", roman: "II", label: isZh ? "天体历算" : "Astronomy" },
                { value: "philologia", roman: "III", label: isZh ? "古典语文学" : "Philology" },
                { value: "botanica", roman: "IV", label: isZh ? "博物标本" : "Botany" },
                { value: "architectura", roman: "V", label: isZh ? "石构建筑" : "Architecture" },
              ]}
            />
            <span className="aca-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--aca-ink-muted)]">
              <AcademiaIcon icon={Filter} size="xs" />
              <span>
                {isZh ? `共 ${filtered.length} 张目录卡` : `${filtered.length} INDEX CARDS`}
              </span>
            </span>
          </div>
        </header>

        {/* Main 12-Col Split: Left Card Drawer Grid (7) + Right Provenance Inspector & Call Slip Queue (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Index Card Catalog Grid */}
          <div className="min-w-0 lg:col-span-7">
            {filtered.length === 0 ? (
              <div
                style={{
                  borderColor: "var(--aca-rule)",
                  backgroundColor: "var(--aca-bg-surface)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="border p-8 text-center"
              >
                <p className="aca-serif text-lg text-[var(--aca-ink)]">
                  {isZh ? "当前抽屉内未找到匹配手稿卡" : "No catalog cards match your shelf query"}
                </p>
                <div className="mt-4">
                  <AcademiaButton
                    size="sm"
                    variant="vellum"
                    onClick={() => {
                      setQuery("");
                      setDiscipline("all");
                    }}
                  >
                    <span>{isZh ? "重置目录筛选" : "Reset Drawer Filter"}</span>
                  </AcademiaButton>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filtered.map((entry) => {
                  const queued = callSlipIds.includes(entry.id);
                  return (
                    <div key={entry.id} className="min-w-0">
                      <AcademiaIndexCard
                        shelfCode={entry.shelfCode}
                        romanClass={entry.romanClass}
                        title={isZh ? entry.title.zh : entry.title.en}
                        author={`${isZh ? entry.author.zh : entry.author.en} · ${entry.year}`}
                        note={isZh ? entry.note.zh : entry.note.en}
                        meta={isZh ? entry.vaultStatus.zh : entry.vaultStatus.en}
                        selected={activeEntry.id === entry.id}
                        onClick={() => setSelectedId(entry.id)}
                        footer={
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="aca-mono text-[10px] text-[var(--aca-brass-text)]">
                              {entry.year} · FOLIO
                            </span>
                            {queued ? (
                              <AcademiaBadge tone="oxblood">
                                <AcademiaIcon icon={BookMarked} size="xs" />
                                <span>{isZh ? "已入调卷单" : "IN CALL SLIP"}</span>
                              </AcademiaBadge>
                            ) : null}
                          </div>
                        }
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Provenance Inspector & Reading Room Call-Slip Ledger */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            {/* Active Manuscript Dossier */}
            <div
              style={{
                borderColor: "var(--aca-brass)",
                backgroundColor: "var(--aca-bg-surface)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="border p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                  {isZh ? "手稿流传与装帧档案" : "MANUSCRIPT PROVENANCE DOSSIER"}
                </span>
                <span className="aca-mono text-xs font-semibold text-[var(--aca-oxblood-text)]">
                  {activeEntry.shelfCode}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="min-w-0 sm:col-span-5">
                  <AcademiaFolioPlate
                    kind={activeEntry.plate}
                    plateLabel={activeEntry.year}
                    aspect="portrait"
                  />
                </div>
                <div className="min-w-0 space-y-2.5 sm:col-span-7">
                  <h2 className="aca-serif text-xl leading-snug font-semibold text-[var(--aca-ink)]">
                    {isZh ? activeEntry.title.zh : activeEntry.title.en}
                  </h2>
                  <p className="aca-serif-italic text-sm text-[var(--aca-brass-text)]">
                    {isZh ? activeEntry.author.zh : activeEntry.author.en}
                  </p>
                  <dl className="space-y-1.5 pt-1 text-xs">
                    <div>
                      <dt className="aca-smallcaps text-[9px] text-[var(--aca-ink-muted)]">
                        {isZh ? "刊印出处" : "IMPRINT ORIGIN"}
                      </dt>
                      <dd className="text-[var(--aca-ink-secondary)]">
                        {isZh ? activeEntry.origin.zh : activeEntry.origin.en} ({activeEntry.year})
                      </dd>
                    </div>
                    <div>
                      <dt className="aca-smallcaps text-[9px] text-[var(--aca-ink-muted)]">
                        {isZh ? "装帧工艺" : "BINDING"}
                      </dt>
                      <dd className="text-[var(--aca-ink-secondary)]">
                        {isZh ? activeEntry.binding.zh : activeEntry.binding.en}
                      </dd>
                    </div>
                    <div>
                      <dt className="aca-smallcaps text-[9px] text-[var(--aca-ink-muted)]">
                        {isZh ? "版式页码" : "COLLATION"}
                      </dt>
                      <dd className="aca-mono text-[11px] text-[var(--aca-ink-secondary)]">
                        {activeEntry.collation}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <AcademiaButton
                  variant={inCallSlip ? "oxblood" : "brass"}
                  size="sm"
                  onClick={() => toggleCallSlip(activeEntry.id)}
                >
                  <AcademiaIcon icon={inCallSlip ? Check : Plus} size="xs" />
                  <span>
                    {inCallSlip
                      ? isZh
                        ? "已加入阅览室调卷单"
                        : "Queued in Call Slip"
                      : isZh
                        ? "加入调卷单"
                        : "Request to Desk"}
                  </span>
                </AcademiaButton>
                <AcademiaButton variant="pine" size="sm" onClick={handleCopyCitation}>
                  <AcademiaIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "引文已复制"
                        : "Citation Copied"
                      : isZh
                        ? "复制学术引文"
                        : "Copy Citation"}
                  </span>
                </AcademiaButton>
              </div>

              {/* Citation Formatter */}
              <div style={{ borderColor: "var(--aca-rule)" }} className="mt-5 border-t pt-4">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="aca-smallcaps text-[10px] text-[var(--aca-ink-muted)]">
                    {isZh ? "标准学术引文格式" : "SCHOLARLY CITATION"}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {(["chicago", "mla", "bibtex"] as CitationStyle[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setCitationStyle(st)}
                        style={{
                          borderColor:
                            citationStyle === st ? "var(--aca-brass)" : "var(--aca-rule)",
                          backgroundColor:
                            citationStyle === st ? "var(--aca-brass-soft)" : "transparent",
                          color:
                            citationStyle === st ? "var(--aca-brass-text)" : "var(--aca-ink-muted)",
                        }}
                        className="aca-mono cursor-pointer rounded-[2px] border px-2 py-0.5 text-[10px] uppercase"
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
                <p
                  style={{
                    borderColor: "var(--aca-rule)",
                    backgroundColor: "var(--aca-bg)",
                  }}
                  className="aca-mono break-words rounded-[2px] border p-3 text-[11px] leading-relaxed text-[var(--aca-ink-secondary)]"
                >
                  {citationText}
                </p>
              </div>
            </div>

            {/* Active Reading Room Call-Slip Queue */}
            <div
              style={{
                borderColor: "var(--aca-rule-strong)",
                backgroundColor: "var(--aca-bg-elevated)",
                borderRadius: "var(--aca-radius-card)",
              }}
              className="border p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5">
                  <AcademiaIcon icon={Stamp} size="xs" className="text-[var(--aca-oxblood-text)]" />
                  <span className="aca-smallcaps text-[var(--aca-ink)]">
                    {isZh ? "今日席位调卷单 · CARREL XIV" : "DESK CALL-SLIP QUEUE · CARREL XIV"}
                  </span>
                </div>
                <span className="aca-mono text-[11px] text-[var(--aca-brass-text)]">
                  {callSlipIds.length}/5
                </span>
              </div>

              <AcademiaOrnamentalRule numeral="§" className="mb-3" />

              {callSlipIds.length === 0 ? (
                <p className="aca-serif-italic py-3 text-sm text-[var(--aca-ink-muted)]">
                  {isZh
                    ? "调卷单暂空，请从左侧索引柜选取需要调阅的古籍。"
                    : "Your desk call-slip is empty. Select any index card to queue a folio."}
                </p>
              ) : (
                <ul className="space-y-2.5">
                  {callSlipIds.map((cid) => {
                    const item = CATALOG_ENTRIES.find((e) => e.id === cid);
                    if (!item) return null;
                    return (
                      <li
                        key={cid}
                        style={{
                          borderColor: "var(--aca-rule)",
                          backgroundColor: "var(--aca-bg-surface)",
                        }}
                        className="flex items-center justify-between gap-2 rounded-[2px] border px-3 py-2.5"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedId(item.id)}
                          className="min-w-0 flex-1 cursor-pointer text-left"
                        >
                          <div className="aca-mono text-[11px] text-[var(--aca-oxblood-text)]">
                            {item.shelfCode}
                          </div>
                          <div className="truncate text-xs font-medium text-[var(--aca-ink)]">
                            {isZh ? item.title.zh : item.title.en}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleCallSlip(item.id)}
                          aria-label={isZh ? "移出调卷单" : "Remove from call slip"}
                          className="aca-transition inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--aca-rule)] text-[var(--aca-ink-muted)] hover:border-[var(--aca-oxblood)] hover:text-[var(--aca-oxblood-text)]"
                        >
                          <AcademiaIcon icon={Trash2} size="xs" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="mt-4 flex items-center justify-between gap-2 text-[11px] text-[var(--aca-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <AcademiaIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "库房提卷约需 15 分钟" : "Vault retrieval ~15 mins"}</span>
                </span>
                <span className="aca-mono text-[var(--aca-brass-text)]">DESK XIV</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
