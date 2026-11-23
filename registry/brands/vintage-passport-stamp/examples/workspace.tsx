import { RotateCcw, Search, Stamp } from "lucide-react";
import * as React from "react";
import {
  PspBadge,
  PspBookletFrame,
  PspButton,
  PspConsularSeal,
  PspIcon,
  PspInput,
  PspMrzBand,
  PspTabs,
  PspVisaStamp,
  type PspStampShape,
  type PspStampTone,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface VisaLedgerRow {
  id: string;
  folio: string;
  port: string;
  city: { zh: string; en: string };
  mode: "diplomatic" | "transit" | "maritime" | "airmail";
  date: string;
  stampCode: string;
  shape: PspStampShape;
  tone: PspStampTone;
  status: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const VISA_RECORDS: VisaLedgerRow[] = [
  {
    id: "v-01",
    folio: "PG. 14",
    port: "AUREA INTL",
    city: { zh: "奥雷亚国际航空港", en: "Aurea International Airfield" },
    mode: "diplomatic",
    date: "18 APR 1962",
    stampCode: "ADMITTED · AIR",
    shape: "oval-entry",
    tone: "teal",
    status: { zh: "外交准入", en: "DIPLOMATIC" },
    notes: {
      zh: "外交护照首次入境签注，印泥青椭圆戳盖印清晰，免检通关有效 90 日。",
      en: "Primary diplomatic entry stamped in ink-pad teal oval; 90-day consular privilege active.",
    },
  },
  {
    id: "v-02",
    folio: "PG. 19",
    port: "GENEVA RAIL",
    city: { zh: "日内瓦国际列车口岸", en: "Geneva International Rail Post" },
    mode: "transit",
    date: "04 JUN 1962",
    stampCode: "CONSULAR · 72H",
    shape: "octagon-transit",
    tone: "burgundy",
    status: { zh: "72h 过境", en: "TRANSIT 72H" },
    notes: {
      zh: "酒红八角列车过境签注，经阿尔卑斯直达快车通道核验放行。",
      en: "Burgundy octagonal rail transit endorsement verified along Alpine express corridor.",
    },
  },
  {
    id: "v-03",
    folio: "PG. 22",
    port: "PORT VERONA",
    city: { zh: "维罗纳远洋客轮海港", en: "Port Verona Ocean Terminal" },
    mode: "maritime",
    date: "29 AUG 1962",
    stampCode: "SEA ENTRY · OK",
    shape: "diamond-maritime",
    tone: "cobalt",
    status: { zh: "海港通关", en: "MARITIME OK" },
    notes: {
      zh: "海港靛蓝菱形通关戳，查验邮轮登船清册及领事邮袋铅封完好。",
      en: "Cobalt maritime diamond stamp recording liner arrival and sealed consular courier pouch.",
    },
  },
  {
    id: "v-04",
    folio: "PG. 27",
    port: "KYOTO AIRMAIL",
    city: { zh: "京都航空邮政交换局", en: "Kyoto Airmail Exchange Post" },
    mode: "airmail",
    date: "11 OCT 1962",
    stampCode: "PAR AVION · 09",
    shape: "round-airmail",
    tone: "ochre",
    status: { zh: "航空特递", en: "PAR AVION" },
    notes: {
      zh: "航空圆戳记录跨太平洋信使班机抵达时刻与检疫放行章。",
      en: "Circular airmail dispatch stamp logging trans-Pacific courier arrival and customs release.",
    },
  },
  {
    id: "v-05",
    folio: "PG. 31",
    port: "LISBON CUSTOMS",
    city: { zh: "里斯本海关联合查验站", en: "Lisbon Joint Customs Station" },
    mode: "diplomatic",
    date: "02 DEC 1962",
    stampCode: "CUSTOMS · HEX",
    shape: "hex-customs",
    tone: "teal",
    status: { zh: "免税核验", en: "DUTY FREE" },
    notes: {
      zh: "六角形海关免税放行章，附带领事馆双语公文袋登记序号。",
      en: "Hexagonal customs exemption stamp referencing bilingual diplomatic manifest serial.",
    },
  },
];

export default function VintagePassportWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [modeFilter, setModeFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(VISA_RECORDS[0].id);

  const filtered = VISA_RECORDS.filter((rec) => {
    const matchMode = modeFilter === "all" || rec.mode === modeFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      rec.port.toLowerCase().includes(q) ||
      rec.city.zh.toLowerCase().includes(q) ||
      rec.city.en.toLowerCase().includes(q) ||
      rec.folio.toLowerCase().includes(q);
    return matchMode && matchQuery;
  });

  const active = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setModeFilter("all");
    setQuery("");
    setSelectedId(VISA_RECORDS[0].id);
  };

  return (
    <div className="psp-root psp-guilloche-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="psp-booklet flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <PspConsularSeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-teal-text)] uppercase">
                TRANSIT ARCHIVE · VISA ENDORSEMENT LEDGER
              </div>
              <h1 className="psp-serif text-lg font-bold text-[var(--psp-ink)] sm:text-xl">
                {isZh ? "国际口岸签注与出入境台账" : "Port-of-Entry & Visa Stamp Ledger"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PspBadge tone="teal">
              {filtered.length} / {VISA_RECORDS.length} {isZh ? "枚戳记" : "STAMPS"}
            </PspBadge>
            <PspBadge tone="burgundy">BOOKLET UTO-1962</PspBadge>
          </div>
        </header>

        {/* Filter Bar */}
        <div className="psp-booklet p-4 sm:p-5">
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <PspInput
                label={isZh ? "检索口岸代码、城市或签证页码" : "Search Port, City, or Visa Folio"}
                prefix="PORT"
                placeholder={isZh ? "例如 AUREA、日内瓦、PG. 19…" : "e.g. AUREA, Geneva, PG. 19…"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <div className="psp-mono mb-1.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--psp-ink-secondary)] uppercase">
                {isZh ? "按通关签证类别筛选" : "Filter by Transit Endorsement Type"}
              </div>
              <PspTabs
                value={modeFilter}
                onChange={setModeFilter}
                tabs={[
                  { id: "all", label: isZh ? "全部" : "ALL" },
                  { id: "diplomatic", label: isZh ? "外交签注" : "DIPLOMATIC" },
                  { id: "transit", label: isZh ? "铁路过境" : "TRANSIT" },
                  { id: "maritime", label: isZh ? "海港通关" : "MARITIME" },
                  { id: "airmail", label: isZh ? "航空信使" : "AIRMAIL" },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Responsive Stamp Table */}
          <PspBookletFrame
            pageNo="BORDER LEDGER · ENDORSEMENTS"
            code={`${filtered.length} ENTRIES`}
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div className="psp-recess flex flex-col items-center justify-center border border-[var(--psp-border-strong)] p-8 text-center">
                <PspIcon icon={Search} size="lg" className="text-[var(--psp-burgundy-text)]" />
                <div className="psp-serif mt-3 text-base font-bold text-[var(--psp-ink)]">
                  {isZh ? "当前检索无匹配口岸签证戳" : "No Matching Visa Endorsements"}
                </div>
                <p className="mt-1 max-w-sm text-xs text-[var(--psp-ink-muted)]">
                  {isZh
                    ? "请清除关键词或重置签证类别，以恢复全部出入境口岸台账记录。"
                    : "Clear your query or reset category tabs to restore all booklet port stamps."}
                </p>
                <div className="mt-4">
                  <PspButton variant="teal" size="sm" onClick={resetFilters}>
                    <PspIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置签注台账" : "Reset Transit Ledger"}</span>
                  </PspButton>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-[var(--psp-border-strong)] bg-[var(--psp-bg-surface)]">
                      <th className="psp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--psp-ink-secondary)] uppercase">
                        {isZh ? "页码" : "FOLIO"}
                      </th>
                      <th className="psp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--psp-ink-secondary)] uppercase">
                        {isZh ? "入境口岸" : "PORT OF ENTRY"}
                      </th>
                      <th className="psp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--psp-ink-secondary)] uppercase">
                        {isZh ? "盖印日期" : "STAMP DATE"}
                      </th>
                      <th className="psp-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--psp-ink-secondary)] uppercase">
                        {isZh ? "签注状态" : "ENDORSEMENT"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((rec) => {
                      const isSelected = active?.id === rec.id;
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => setSelectedId(rec.id)}
                          style={{
                            backgroundColor: isSelected
                              ? "var(--psp-bg-mrz)"
                              : "var(--psp-bg-elevated)",
                          }}
                          className="psp-transition cursor-pointer border-b border-[var(--psp-border)] hover:bg-[var(--psp-bg-surface)]"
                        >
                          <td className="psp-mono px-3 py-3 text-xs font-bold text-[var(--psp-teal-text)]">
                            {rec.folio}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-sm font-semibold text-[var(--psp-ink)]">
                              {isZh ? rec.city.zh : rec.city.en}
                            </div>
                            <div className="psp-mono text-[11px] text-[var(--psp-ink-muted)]">
                              {rec.port} · {rec.stampCode}
                            </div>
                          </td>
                          <td className="psp-mono px-3 py-3 text-xs font-semibold text-[var(--psp-ink-secondary)]">
                            {rec.date}
                          </td>
                          <td className="px-3 py-3">
                            <PspBadge tone={rec.tone}>
                              {isZh ? rec.status.zh : rec.status.en}
                            </PspBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </PspBookletFrame>

          {/* Stamp Dossier Inspector */}
          <PspBookletFrame
            pageNo={active ? `STAMP INSPECTOR · ${active.folio}` : "STAMP INSPECTOR"}
            code={active ? active.port : "EMPTY"}
            perforated
            className="lg:col-span-5"
          >
            {active ? (
              <div className="space-y-4">
                <div className="psp-recess flex items-center justify-center border border-[var(--psp-border)] p-4">
                  <PspVisaStamp
                    key={active.id}
                    shape={active.shape}
                    tone={active.tone}
                    port={active.port}
                    date={active.date}
                    code={active.stampCode}
                    tilt={-5}
                    className="psp-stamp-press h-28 w-44"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="psp-serif text-base font-bold text-[var(--psp-ink)]">
                    {isZh ? active.city.zh : active.city.en}
                  </h3>
                  <PspBadge tone={active.tone}>
                    {isZh ? active.status.zh : active.status.en}
                  </PspBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--psp-ink-secondary)]">
                  {isZh ? active.notes.zh : active.notes.en}
                </p>
                <div className="overflow-hidden border border-[var(--psp-border-strong)]">
                  <PspMrzBand surname="TONENOTE" givenName={active.port} passportNo="TN1891962" />
                </div>
                <PspButton variant="teal" className="w-full" onClick={resetFilters}>
                  <PspIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "检阅全部口岸签注" : "View All Port Stamps"}</span>
                </PspButton>
              </div>
            ) : (
              <p className="text-sm text-[var(--psp-ink-muted)]">
                {isZh
                  ? "请先重置筛选条件以检视口岸签证戳。"
                  : "Reset filters to inspect a visa stamp."}
              </p>
            )}
          </PspBookletFrame>
        </div>
      </div>
    </div>
  );
}
