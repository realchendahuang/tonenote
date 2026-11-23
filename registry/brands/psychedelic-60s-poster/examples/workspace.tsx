import { RotateCcw, Sun, Ticket } from "lucide-react";
import * as React from "react";
import {
  PsyBadge,
  PsyButton,
  PsyIcon,
  PsyInput,
  PsyPosterFrame,
  PsyPosterPlate,
  PsyTicketStub,
  type PsyDuotone,
  type PsyPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface ConcertBillRecord {
  id: string;
  billNo: string;
  serial: string;
  duotone: PsyDuotone;
  duotoneLabel: string;
  editionState: "first-print" | "reprint" | "sold-out";
  plate: PsyPlateId;
  title: { zh: string; en: string };
  venue: { zh: string; en: string };
  dateLabel: string;
  runSize: string;
  price: string;
}

const BILLS: ConcertBillRecord[] = [
  {
    id: "b1",
    billNo: "SBP-67-01",
    serial: "NO. 0674",
    duotone: "plum-marigold",
    duotoneLabel: "PLUM × MARIGOLD",
    editionState: "first-print",
    plate: "fillmore-sunburst",
    title: { zh: "夏至日冕迷幻交响夜", en: "Solstice Sunburst Electric Night" },
    venue: { zh: "旧金山日冕舞厅", en: "Sunburst Ballroom, SF" },
    dateLabel: "JUNE 16–18, 1967",
    runSize: "500 LITHO",
    price: "$3.50 ADV",
  },
  {
    id: "b2",
    billNo: "SBP-67-04",
    serial: "NO. 0721",
    duotone: "plum-teal",
    duotoneLabel: "PLUM × PEACOCK",
    editionState: "first-print",
    plate: "peacock-mandala",
    title: { zh: "孔雀蔓藤午夜电吉他专场", en: "Peacock Mandala Electric Set" },
    venue: { zh: "阿瓦隆穹顶厅", en: "Avalon Dome Hall, SF" },
    dateLabel: "JULY 22, 1967",
    runSize: "400 LITHO",
    price: "$4.00 DOOR",
  },
  {
    id: "b3",
    billNo: "SBP-67-08",
    serial: "NO. 0789",
    duotone: "teal-marigold",
    duotoneLabel: "PEACOCK × MARIGOLD",
    editionState: "reprint",
    plate: "serpentine-waves",
    title: { zh: "蛇形声浪民谣实验之夜", en: "Serpentine Acid-Folk Review" },
    venue: { zh: "海特街声景馆", en: "Haight Sound Annex, SF" },
    dateLabel: "AUG 11–12, 1967",
    runSize: "750 LITHO",
    price: "$3.00 ADV",
  },
  {
    id: "b4",
    billNo: "SBP-67-11",
    serial: "NO. 0844",
    duotone: "plum-marigold",
    duotoneLabel: "PLUM × MARIGOLD",
    editionState: "sold-out",
    plate: "electric-lotus",
    title: { zh: "电光莲瓣双日摇滚节", en: "Electric Lotus Twin-Bill" },
    venue: { zh: "旧金山日冕舞厅", en: "Sunburst Ballroom, SF" },
    dateLabel: "SEPT 02–03, 1967",
    runSize: "300 LITHO",
    price: "$4.50 ADV",
  },
  {
    id: "b5",
    billNo: "SBP-67-14",
    serial: "NO. 0945",
    duotone: "teal-marigold",
    duotoneLabel: "PEACOCK × MARIGOLD",
    editionState: "first-print",
    plate: "cosmic-archway",
    title: { zh: "星云拱门秋分迷幻之夜", en: "Cosmic Archway Equinox" },
    venue: { zh: "金门公园声景厅", en: "Golden Gate Pavilion, SF" },
    dateLabel: "SEPT 22–23, 1967",
    runSize: "500 LITHO",
    price: "$3.00 ADV",
  },
  {
    id: "b6",
    billNo: "SBP-67-19",
    serial: "NO. 1018",
    duotone: "plum-teal",
    duotoneLabel: "PLUM × PEACOCK",
    editionState: "reprint",
    plate: "ticket-crest",
    title: { zh: "复古票根藏家跨年义演", en: "Collector Stub New Year Benefit" },
    venue: { zh: "阿瓦隆穹顶厅", en: "Avalon Dome Hall, SF" },
    dateLabel: "DEC 31, 1967",
    runSize: "600 LITHO",
    price: "$5.00 ADV",
  },
];

export default function Psychedelic60sPosterWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [duotoneFilter, setDuotoneFilter] = React.useState<"all" | PsyDuotone>("all");
  const [stateFilter, setStateFilter] = React.useState<"all" | ConcertBillRecord["editionState"]>(
    "all"
  );
  const [selectedId, setSelectedId] = React.useState(BILLS[0].id);

  const filtered = BILLS.filter((bill) => {
    if (duotoneFilter !== "all" && bill.duotone !== duotoneFilter) return false;
    if (stateFilter !== "all" && bill.editionState !== stateFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${bill.billNo} ${bill.serial} ${bill.title.zh} ${bill.title.en} ${bill.venue.zh} ${bill.venue.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const active = filtered.find((b) => b.id === selectedId) ?? filtered[0] ?? BILLS[0];

  const resetFilters = () => {
    setQuery("");
    setDuotoneFilter("all");
    setStateFilter("all");
  };

  const stateBadge = (s: ConcertBillRecord["editionState"]) => {
    if (s === "first-print") return { tone: "teal" as const, zh: "初版原印", en: "1ST PRINT" };
    if (s === "reprint") return { tone: "marigold" as const, zh: "二版套印", en: "2ND RUN" };
    return { tone: "rose" as const, zh: "藏品售罄", en: "SOLD OUT" };
  };

  return (
    <div className="psy-root psy-ripple-rings min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Filter Console */}
        <PsyPosterFrame
          billNo="SBP-67 ARCHIVE VAULT"
          duotone={`${filtered.length} / ${BILLS.length} CONCERT BILLS`}
          title={isZh ? "1967 音乐会海报与票根典藏库" : "1967 Concert Bill & Ticket Stub Archive"}
          band="band"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <PsyInput
                label={isZh ? "检索海报编号、演出或场地" : "Search Bill No, Show, or Venue"}
                placeholder={
                  isZh ? "例如 SBP-67-04 / 日冕 / 阿瓦隆..." : "e.g. SBP-67-04, Sunburst, Avalon..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="min-w-0 md:col-span-7">
              <div className="psy-mono mb-1.5 text-[11px] font-bold tracking-[0.08em] text-[var(--psy-ink)] uppercase">
                {isZh ? "按双色调油墨筛选" : "Filter by Ink Duotone"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "all", zh: "全部油墨", en: "All Inks" },
                    { id: "plum-marigold", zh: "李子紫 × 金盏花", en: "Plum × Marigold" },
                    { id: "plum-teal", zh: "李子紫 × 孔雀青", en: "Plum × Peacock" },
                    { id: "teal-marigold", zh: "孔雀青 × 金盏花", en: "Peacock × Marigold" },
                  ] as const
                ).map((opt) => (
                  <PsyButton
                    key={opt.id}
                    variant={duotoneFilter === opt.id ? "plum" : "cream"}
                    size="sm"
                    onClick={() => setDuotoneFilter(opt.id)}
                  >
                    {isZh ? opt.zh : opt.en}
                  </PsyButton>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-[var(--psy-border-strong)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="psy-mono text-[10px] font-bold tracking-[0.08em] text-[var(--psy-ink-muted)] uppercase">
                {isZh ? "印次状态：" : "EDITION:"}
              </span>
              {(
                [
                  { id: "all", zh: "全部", en: "ALL" },
                  { id: "first-print", zh: "初版原印", en: "1ST PRINT" },
                  { id: "reprint", zh: "二版套印", en: "2ND RUN" },
                  { id: "sold-out", zh: "售罄", en: "SOLD OUT" },
                ] as const
              ).map((st) => (
                <PsyButton
                  key={st.id}
                  variant={stateFilter === st.id ? "teal" : "ghost"}
                  size="sm"
                  onClick={() => setStateFilter(st.id)}
                >
                  {isZh ? st.zh : st.en}
                </PsyButton>
              ))}
            </div>
            <PsyButton variant="cream" size="sm" onClick={resetFilters}>
              <PsyIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </PsyButton>
          </div>
        </PsyPosterFrame>

        {/* Bill Table + Live Ticket Stub Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PsyPosterFrame
            billNo="PRINT RUN LEDGER"
            duotone="OVERFLOW-X-AUTO SAFE"
            title={isZh ? "演出海报与票根台账" : "Lithograph & Stub Ledger"}
            band="surface"
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--psy-bg-recess)",
                  borderColor: "var(--psy-border-strong)",
                }}
                className="psy-sunburst-wash rounded-[var(--psy-radius-control)] border-2 p-8 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--psy-bg-elevated)",
                    borderColor: "var(--psy-border-strong)",
                  }}
                  className="mx-auto max-w-sm rounded-[var(--psy-radius-control)] border-2 p-5"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--psy-border-strong)] bg-[var(--psy-plum)] text-[var(--psy-on-plum)]">
                    <PsyIcon icon={Sun} size="md" />
                  </div>
                  <div className="psy-display mt-3 text-base font-black text-[var(--psy-ink)]">
                    {isZh ? "未找到匹配的 1967 演出海报" : "No Matching 1967 Concert Bills"}
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--psy-ink-muted)]">
                    {isZh
                      ? "当前双色调油墨与检索关键词暂无结果，点击下方一键恢复全部 6 张馆藏海报。"
                      : "Your current ink and search filters matched zero posters. Restore all 6 archived bills below."}
                  </p>
                  <div className="mt-4">
                    <PsyButton variant="plum" size="sm" onClick={resetFilters}>
                      <PsyIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复全部 6 张海报" : "Restore All 6 Bills"}</span>
                    </PsyButton>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-[var(--psy-radius-control)] border-2 border-[var(--psy-border-strong)]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--psy-bg-surface)",
                        borderColor: "var(--psy-border-strong)",
                      }}
                      className="psy-mono border-b-2 text-[10px] font-bold tracking-[0.08em] text-[var(--psy-ink)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "版号" : "Bill No"}</th>
                      <th className="px-3 py-2.5">{isZh ? "演出与场地" : "Concert & Venue"}</th>
                      <th className="px-3 py-2.5">{isZh ? "双色油墨" : "Duotone"}</th>
                      <th className="px-3 py-2.5">{isZh ? "票价" : "Price"}</th>
                      <th className="px-3 py-2.5">{isZh ? "印次" : "Run"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((bill) => {
                      const isSel = bill.id === active.id;
                      const badge = stateBadge(bill.editionState);
                      return (
                        <tr
                          key={bill.id}
                          onClick={() => setSelectedId(bill.id)}
                          style={{
                            backgroundColor: isSel
                              ? "var(--psy-bg-band)"
                              : "var(--psy-bg-elevated)",
                            borderColor: "var(--psy-border)",
                          }}
                          className="psy-transition cursor-pointer border-b"
                        >
                          <td className="psy-mono px-3 py-3 text-xs font-bold text-[var(--psy-plum-text)]">
                            {bill.billNo}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-xs font-bold text-[var(--psy-ink)]">
                              {isZh ? bill.title.zh : bill.title.en}
                            </div>
                            <div className="text-[11px] text-[var(--psy-ink-muted)]">
                              {isZh ? bill.venue.zh : bill.venue.en} · {bill.dateLabel}
                            </div>
                          </td>
                          <td className="psy-mono px-3 py-3 text-[11px] font-bold text-[var(--psy-marigold-text)]">
                            {bill.duotoneLabel}
                          </td>
                          <td className="psy-mono px-3 py-3 text-xs font-bold text-[var(--psy-ink)]">
                            {bill.price}
                          </td>
                          <td className="px-3 py-3">
                            <PsyBadge tone={badge.tone}>{isZh ? badge.zh : badge.en}</PsyBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </PsyPosterFrame>

          {/* Right Poster & Ticket Stub Inspector */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <PsyPosterFrame
              billNo={active.billNo}
              duotone={active.runSize}
              title={isZh ? "打孔票根与版画检视" : "Poster & Stub Inspector"}
              band="plum"
            >
              <PsyPosterPlate
                plate={active.plate}
                duotone={active.duotone}
                headline={`${active.billNo} · ${active.serial}`}
                className="h-52 w-full"
              />
              <div className="mt-4">
                <PsyTicketStub
                  serial={active.serial}
                  showTitle={isZh ? active.title.zh : active.title.en}
                  venue={isZh ? active.venue.zh : active.venue.en}
                  dateLabel={active.dateLabel}
                  price={active.price}
                  duotoneLabel={active.duotoneLabel}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <PsyButton
                  variant="marigold"
                  size="sm"
                  onClick={() => {
                    const idx = BILLS.findIndex((b) => b.id === active.id);
                    const next = BILLS[(idx + 1) % BILLS.length];
                    setSelectedId(next.id);
                  }}
                >
                  <PsyIcon icon={Ticket} size="xs" />
                  <span>{isZh ? "检视下一场演出" : "Inspect Next Bill"}</span>
                </PsyButton>
              </div>
            </PsyPosterFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
