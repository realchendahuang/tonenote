import { RotateCcw, Search, Stamp } from "lucide-react";
import * as React from "react";
import {
  LtpBadge,
  LtpButton,
  LtpChaseFrame,
  LtpFoundryMark,
  LtpIcon,
  LtpInput,
  LtpSpecimenPlate,
  LtpTabs,
  type LtpBadgeTone,
  type LtpPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface WoodtypeFount {
  id: string;
  code: string;
  name: { zh: string; en: string };
  styleClass: "egyptian" | "tuscan" | "gothic" | "fleuron";
  stock: { zh: string; en: string };
  picaLines: string;
  points: string;
  sortsAvailable: number;
  sortsTotal: number;
  status: { zh: string; en: string };
  tone: LtpBadgeTone;
  plate: LtpPlateId;
  notes: { zh: string; en: string };
}

const FOUNTS: WoodtypeFount[] = [
  {
    id: "f-01",
    code: "AWB-E12",
    name: { zh: "阿尔德维奇十二行埃及粗衬线", en: "Aldwych 12-Line Egyptian Slab" },
    styleClass: "egyptian",
    stock: { zh: "端切梨木", en: "End-Grain Pearwood" },
    picaLines: "12-LINE",
    points: "144 PT",
    sortsAvailable: 214,
    sortsTotal: 220,
    status: { zh: "可用锁版", en: "READY" },
    tone: "verdigris",
    plate: "broadside-poster",
    notes: {
      zh: "用于大型招贴通栏主标题，油墨饱和度极高，适配 450 克棉麻纸深压。",
      en: "Flagship poster display fount cut in dense pearwood; holds rich carbon ink coverage on 450 gsm rag stock.",
    },
  },
  {
    id: "f-02",
    code: "AWB-T10",
    name: { zh: "弗利特分叉托斯卡纳雕花体", en: "Fleet Bifurcated Tuscan Display" },
    styleClass: "tuscan",
    stock: { zh: "北美岩枫木", en: "Rock Maple" },
    picaLines: "10-LINE",
    points: "120 PT",
    sortsAvailable: 142,
    sortsTotal: 160,
    status: { zh: "套红校样", en: "PROOFING" },
    tone: "crimson",
    plate: "colophon-seal",
    notes: {
      zh: "双叉衬线配中腰钻石饰节，常以朱红油墨印制剧目名称与首行尾题。",
      en: "Ornamental bifurcated serifs with medial diamonds; prized for second-pass crimson playbill lines.",
    },
  },
  {
    id: "f-03",
    code: "AWB-G08",
    name: { zh: "铁路窄体无衬线木活字", en: "Railway Condensed Wood Gothic" },
    styleClass: "gothic",
    stock: { zh: "端切梨木", en: "End-Grain Pearwood" },
    picaLines: "8-LINE",
    points: "96 PT",
    sortsAvailable: 268,
    sortsTotal: 280,
    status: { zh: "可用锁版", en: "READY" },
    tone: "verdigris",
    plate: "woodtype-case",
    notes: {
      zh: "极高字宽压缩比，适用于 18 派卡窄栏时刻表与船期公告栏。",
      en: "Tightly condensed horizontal set engineered for 18-pica railway notices and shipping departures.",
    },
  },
  {
    id: "f-04",
    code: "AWB-F04",
    name: { zh: "尾题菱形花饰与黄铜双线套组", en: "Colophon Diamond Fleurons & Brass Rules" },
    styleClass: "fleuron",
    stock: { zh: "黄杨木/黄铜", en: "Boxwood & Brass" },
    picaLines: "4-LINE",
    points: "48 PT",
    sortsAvailable: 88,
    sortsTotal: 96,
    status: { zh: "备墨清洗", en: "CLEANING" },
    tone: "ochre",
    plate: "ornament-fleuron",
    notes: {
      zh: "包含 24 点至 48 点菱形花饰、指形符号与双线铜条，用于栏间分割。",
      en: "Modular 24 pt to 48 pt printer diamonds, manicules, and double brass rules for broadside section breaks.",
    },
  },
  {
    id: "f-05",
    code: "AWB-E06",
    name: { zh: "六行派卡铸字标本副标题体", en: "Six-Line Clarendon Specimen Subhead" },
    styleClass: "egyptian",
    stock: { zh: "北美岩枫木", en: "Rock Maple" },
    picaLines: "6-LINE",
    points: "72 PT",
    sortsAvailable: 196,
    sortsTotal: 200,
    status: { zh: "在机压印", en: "ON PRESS" },
    tone: "slate",
    plate: "point-scale-gauge",
    notes: {
      zh: "兼顾粗衬线力度与清晰字怀，适合双语招贴副标题与日期标尺。",
      en: "Balanced bracketed slab proportions ideal for secondary broadside decks and tabular edition dates.",
    },
  },
];

export default function LetterpressWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(FOUNTS[0].id);

  const filtered = FOUNTS.filter((item) => {
    const matchCat = category === "all" || item.styleClass === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.code.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q) ||
      item.stock.zh.toLowerCase().includes(q) ||
      item.stock.en.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const active = filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
    setSelectedId(FOUNTS[0].id);
  };

  return (
    <div className="ltp-root ltp-rag-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Galley Header */}
        <header className="ltp-chase flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <LtpFoundryMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="ltp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ltp-crimson-text)] uppercase">
                FOUNDRY INVENTORY · GALLEY LEDGER
              </div>
              <h1 className="ltp-display text-lg text-[var(--ltp-ink)] sm:text-xl">
                {isZh ? "木活字盘库存与派卡标本台账" : "Woodtype Inventory & Pica Ledger"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LtpBadge tone="ink">
              {filtered.length} / {FOUNTS.length} {isZh ? "副字盘" : "FOUNTS"}
            </LtpBadge>
            <LtpBadge tone="ochre">PEARWOOD &amp; MAPLE</LtpBadge>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="ltp-chase p-4 sm:p-5">
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <LtpInput
                label={isZh ? "检索字盘编号、字名或木料" : "Search Fount Code, Name, or Wood"}
                prefix="FIND"
                placeholder={
                  isZh ? "例如 AWB-E12、梨木、Tuscan…" : "e.g. AWB-E12, Pearwood, Tuscan…"
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <div className="ltp-mono mb-1.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--ltp-ink-secondary)] uppercase">
                {isZh ? "按字类筛选" : "Filter by Woodtype Classification"}
              </div>
              <LtpTabs
                value={category}
                onChange={setCategory}
                tabs={[
                  { id: "all", label: isZh ? "全部" : "ALL" },
                  { id: "egyptian", label: isZh ? "埃及粗衬线" : "EGYPTIAN" },
                  { id: "tuscan", label: isZh ? "托斯卡纳" : "TUSCAN" },
                  { id: "gothic", label: isZh ? "窄体哥特" : "GOTHIC" },
                  { id: "fleuron", label: isZh ? "尾题花边" : "FLEURON" },
                ]}
              />
            </div>
          </div>
        </div>

        {/* Main Split: Responsive Pica Table + Block Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <LtpChaseFrame
            folio="CASE INVENTORY · PICA LEDGER"
            measure={`${filtered.length} ENTRIES`}
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div className="ltp-deboss flex flex-col items-center justify-center border border-[var(--ltp-border-strong)] p-8 text-center">
                <LtpIcon icon={Search} size="lg" className="text-[var(--ltp-crimson-text)]" />
                <div className="ltp-serif mt-3 text-base font-bold text-[var(--ltp-ink)]">
                  {isZh ? "未找到匹配的木活字字盘" : "No Matching Woodtype Founts"}
                </div>
                <p className="mt-1 max-w-sm text-xs text-[var(--ltp-ink-muted)]">
                  {isZh
                    ? "请清除检索词或重置字类筛选，以恢复完整的阿尔德维奇铸字坊台账。"
                    : "Clear your query or reset classification filters to restore the full Aldwych foundry catalog."}
                </p>
                <div className="mt-4">
                  <LtpButton variant="crimson" size="sm" onClick={resetFilters}>
                    <LtpIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置字盘台账" : "Reset Inventory Filters"}</span>
                  </LtpButton>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-[var(--ltp-rule)] bg-[var(--ltp-bg-surface)]">
                      <th className="ltp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--ltp-ink-secondary)] uppercase">
                        {isZh ? "编号" : "CODE"}
                      </th>
                      <th className="ltp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--ltp-ink-secondary)] uppercase">
                        {isZh ? "字盘名称与木料" : "FOUNT & STOCK"}
                      </th>
                      <th className="ltp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--ltp-ink-secondary)] uppercase">
                        {isZh ? "派卡/点数" : "PICA / PT"}
                      </th>
                      <th className="ltp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--ltp-ink-secondary)] uppercase">
                        {isZh ? "在盘字粒" : "SORTS"}
                      </th>
                      <th className="ltp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--ltp-ink-secondary)] uppercase">
                        {isZh ? "状态" : "STATUS"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((item) => {
                      const isSelected = active?.id === item.id;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          style={{
                            backgroundColor: isSelected
                              ? "var(--ltp-bg-wood)"
                              : "var(--ltp-bg-elevated)",
                          }}
                          className="ltp-transition cursor-pointer border-b border-[var(--ltp-border)] hover:bg-[var(--ltp-bg-surface)]"
                        >
                          <td className="ltp-mono px-3 py-3 text-xs font-bold text-[var(--ltp-crimson-text)]">
                            {item.code}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-sm font-semibold text-[var(--ltp-ink)]">
                              {isZh ? item.name.zh : item.name.en}
                            </div>
                            <div className="ltp-mono text-[11px] text-[var(--ltp-ink-muted)]">
                              {isZh ? item.stock.zh : item.stock.en}
                            </div>
                          </td>
                          <td className="ltp-mono px-3 py-3 text-xs text-[var(--ltp-ink-secondary)]">
                            <div>{item.picaLines}</div>
                            <div className="text-[11px] text-[var(--ltp-ink-muted)]">
                              {item.points}
                            </div>
                          </td>
                          <td className="ltp-mono px-3 py-3 text-xs font-semibold text-[var(--ltp-ink)]">
                            {item.sortsAvailable}/{item.sortsTotal}
                          </td>
                          <td className="px-3 py-3">
                            <LtpBadge tone={item.tone}>
                              {isZh ? item.status.zh : item.status.en}
                            </LtpBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </LtpChaseFrame>

          {/* Galley Block Inspector */}
          <LtpChaseFrame
            folio={active ? `GALLEY INSPECTOR · ${active.code}` : "GALLEY INSPECTOR"}
            measure={active ? active.points : "EMPTY"}
            band="wood"
            className="lg:col-span-5"
          >
            {active ? (
              <div className="space-y-4">
                <LtpSpecimenPlate
                  plate={active.plate}
                  showCrimsonRule
                  deboss
                  className="ltp-proof-strike h-44 w-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="ltp-serif text-base font-bold text-[var(--ltp-ink)]">
                    {isZh ? active.name.zh : active.name.en}
                  </h3>
                  <LtpBadge tone={active.tone}>
                    {isZh ? active.status.zh : active.status.en}
                  </LtpBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ltp-ink-secondary)]">
                  {isZh ? active.notes.zh : active.notes.en}
                </p>
                <div className="grid grid-cols-2 gap-2.5 border-t border-[var(--ltp-border)] pt-3">
                  <div className="ltp-deboss border border-[var(--ltp-border)] p-2.5">
                    <div className="ltp-mono text-[10px] text-[var(--ltp-ink-muted)] uppercase">
                      {isZh ? "行高规格" : "BODY MEASURE"}
                    </div>
                    <div className="ltp-mono mt-0.5 text-sm font-bold text-[var(--ltp-ink)]">
                      {active.picaLines} · {active.points}
                    </div>
                  </div>
                  <div className="ltp-deboss border border-[var(--ltp-border)] p-2.5">
                    <div className="ltp-mono text-[10px] text-[var(--ltp-ink-muted)] uppercase">
                      {isZh ? "字粒完整率" : "SORT INTEGRITY"}
                    </div>
                    <div className="ltp-mono mt-0.5 text-sm font-bold text-[var(--ltp-ink)]">
                      {Math.round((active.sortsAvailable / active.sortsTotal) * 100)}%
                    </div>
                  </div>
                </div>
                <LtpButton variant="crimson" className="w-full" onClick={resetFilters}>
                  <LtpIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "调取完整字盘样本" : "Call Full Galley Tray"}</span>
                </LtpButton>
              </div>
            ) : (
              <p className="text-sm text-[var(--ltp-ink-muted)]">
                {isZh ? "请先恢复筛选条件以检视木活字印版。" : "Reset filters to inspect a fount."}
              </p>
            )}
          </LtpChaseFrame>
        </div>
      </div>
    </div>
  );
}
