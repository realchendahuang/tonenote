import { RotateCcw, Ticket } from "lucide-react";
import * as React from "react";
import {
  KntBadge,
  KntButton,
  KntCroppedNumeral,
  KntHallMark,
  KntIcon,
  KntInput,
  KntKineticBars,
  KntPosterCard,
  KntPosterStage,
  type KntAccentTone,
  type KntPosterId,
  type KntRatioMode,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type EnsembleFilter = "all" | "orchestra" | "percussion" | "chamber" | "electronic";

interface ConcertEntry {
  id: string;
  code: string;
  numeral: string;
  ensemble: Exclude<EnsembleFilter, "all">;
  composition: KntPosterId;
  ratio: KntRatioMode;
  angle: number;
  title: { zh: string; en: string };
  composers: string;
  date: string;
  tempo: string;
  ratioLabel: string;
  status: { zh: string; en: string; tone: KntAccentTone };
}

const SCHEDULE: ReadonlyArray<ConcertEntry> = [
  {
    id: "khl-01",
    code: "KHL-64-01",
    numeral: "01",
    ensemble: "orchestra",
    composition: "acoustic-arcs",
    ratio: "sqrt2",
    angle: 30,
    title: { zh: "新维也纳乐派交响序曲", en: "Second Viennese Overture" },
    composers: "WEBERN · BERG",
    date: "14 NOV 1964",
    tempo: "128 BPM",
    ratioLabel: "1 : 1.414 : 2",
    status: { zh: "余票开放", en: "OPEN", tone: "teal" },
  },
  {
    id: "khl-02",
    code: "KHL-64-02",
    numeral: "02",
    ensemble: "percussion",
    composition: "diagonal-crescendo",
    ratio: "fibonacci",
    angle: 30,
    title: { zh: "双钢琴与打击乐斜向渐强", en: "Two Pianos & Percussion" },
    composers: "BARTOK · VARESE",
    date: "27 NOV 1964",
    tempo: "144 BPM",
    ratioLabel: "1 : 2 : 3 : 5",
    status: { zh: "首演加座", en: "PREMIERE", tone: "vermilion" },
  },
  {
    id: "khl-03",
    code: "KHL-64-03",
    numeral: "03",
    ensemble: "chamber",
    composition: "staccato-bars",
    ratio: "harmonic",
    angle: 15,
    title: { zh: "木管五重奏与断奏脉冲", en: "Woodwind Quintet Staccato" },
    composers: "HINDEMITH · LIGETI",
    date: "04 DEC 1964",
    tempo: "116 BPM",
    ratioLabel: "1 : 2 : 4 : 8",
    status: { zh: "余票开放", en: "OPEN", tone: "teal" },
  },
  {
    id: "khl-04",
    code: "KHL-64-04",
    numeral: "04",
    ensemble: "chamber",
    composition: "polyphonic-spiral",
    ratio: "sqrt2",
    angle: 30,
    title: { zh: "巴塞尔弦乐四重奏复调夜", en: "Basel Quartet Polyphony" },
    composers: "STRAVINSKY · BOULEZ",
    date: "11 DEC 1964",
    tempo: "108 BPM",
    ratioLabel: "1 : 1.414 : 2",
    status: { zh: "席位紧张", en: "LAST SEATS", tone: "ochre" },
  },
  {
    id: "khl-05",
    code: "KHL-64-05",
    numeral: "05",
    ensemble: "electronic",
    composition: "phase-shift",
    ratio: "harmonic",
    angle: 45,
    title: { zh: "磁带正弦波相位偏移实验", en: "Magnetic Tape Phase Study" },
    composers: "STOCKHAUSEN · BERIO",
    date: "18 DEC 1964",
    tempo: "160 BPM",
    ratioLabel: "440 : 660 HZ",
    status: { zh: "现场转播", en: "BROADCAST", tone: "cobalt" },
  },
  {
    id: "khl-06",
    code: "KHL-64-06",
    numeral: "06",
    ensemble: "orchestra",
    composition: "counterpoint-blocks",
    ratio: "fibonacci",
    angle: 0,
    title: { zh: "年末声学对位闭幕音乐会", en: "Year-End Counterpoint Finale" },
    composers: "MAHLER · NONO",
    date: "29 DEC 1964",
    tempo: "120 BPM",
    ratioLabel: "2 : 3 : 5 : 8",
    status: { zh: "特邀演目", en: "GALA", tone: "vermilion" },
  },
];

export default function KineticSwissPosterWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [ensemble, setEnsemble] = React.useState<EnsembleFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(SCHEDULE[0].id);

  const filtered = SCHEDULE.filter((item) => {
    const matchesEnsemble = ensemble === "all" || item.ensemble === ensemble;
    const q = query.trim().toLowerCase();
    if (!q) return matchesEnsemble;
    return (
      matchesEnsemble &&
      (item.code.toLowerCase().includes(q) ||
        item.composers.toLowerCase().includes(q) ||
        item.title.zh.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q))
    );
  });

  const active = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? SCHEDULE[0];

  const filters: ReadonlyArray<{ id: EnsembleFilter; zh: string; en: string }> = [
    { id: "all", zh: "全部演目", en: "ALL" },
    { id: "orchestra", zh: "交响乐团", en: "ORCHESTRA" },
    { id: "percussion", zh: "打击乐", en: "PERCUSSION" },
    { id: "chamber", zh: "室内乐", en: "CHAMBER" },
    { id: "electronic", zh: "电子声学", en: "ELECTRONIC" },
  ];

  const resetAll = () => {
    setEnsemble("all");
    setQuery("");
  };

  return (
    <div className="knt-root knt-poster-grid min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Stage Header */}
        <header className="knt-stage-band flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <KntHallMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="knt-mono text-[10px] font-bold tracking-[0.16em] uppercase opacity-80">
                KHL · 1964 CONCERT ARCHIVE &amp; RATIO MATRIX
              </div>
              <h1 className="knt-display text-lg font-black uppercase sm:text-xl">
                {isZh ? "乐季演目排期与声学比例矩阵" : "CONCERT SEASON SCHEDULE & RATIO MATRIX"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <KntBadge tone="cobalt" solid>
              {filtered.length} / {SCHEDULE.length} {isZh ? "场" : "CONCERTS"}
            </KntBadge>
            <KntBadge tone="vermilion" solid>
              SAISON 64
            </KntBadge>
          </div>
        </header>

        {/* Filter & Search Bar */}
        <KntPosterCard tone="surface">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="knt-mono text-[10px] font-bold tracking-[0.12em] text-[var(--knt-ink-muted)] uppercase">
                {isZh ? "按编制声部筛选：" : "FILTER BY ENSEMBLE:"}
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                  <KntButton
                    key={f.id}
                    size="sm"
                    variant={ensemble === f.id ? "cobalt" : "chalk"}
                    onClick={() => setEnsemble(f.id)}
                  >
                    {isZh ? f.zh : f.en}
                  </KntButton>
                ))}
              </div>
            </div>

            <div className="w-full min-w-0 md:w-72">
              <KntInput
                label={isZh ? "检索演目编号或作曲家" : "Search Opus or Composer"}
                prefix="KHL"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "如 BARTOK / 64-02" : "e.g. BARTOK / 64-02"}
              />
            </div>
          </div>
        </KntPosterCard>

        {/* 8 / 4 Schedule Ledger + Live Poster Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <KntPosterCard
            className="lg:col-span-8"
            index="MATRIX"
            tag={`${filtered.length} ACTIVE`}
            title={isZh ? "1964 音乐厅演目与拍速表" : "1964 PROGRAM & TEMPO LEDGER"}
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--knt-bg-recess)",
                  borderColor: "var(--knt-border-strong)",
                }}
                className="relative flex flex-col items-center justify-center overflow-hidden border-2 px-5 py-10 text-center"
              >
                <div className="pointer-events-none absolute -right-2 -bottom-4 opacity-15">
                  <KntCroppedNumeral value="00" size="xl" />
                </div>
                <div className="knt-display relative z-10 text-lg font-black text-[var(--knt-ink)] uppercase">
                  {isZh ? "未检得相符音乐会演目" : "NO MATCHING CONCERT PROGRAMS"}
                </div>
                <p className="relative z-10 mt-1 max-w-sm text-xs text-[var(--knt-ink-muted)]">
                  {isZh
                    ? "当前编制筛选或关键词下暂无场次，点击复位以恢复 1964 全季排期。"
                    : "No performances match your active ensemble filter or query. Restore the full 1964 schedule."}
                </p>
                <KntButton
                  size="sm"
                  variant="cobalt"
                  className="relative z-10 mt-4"
                  onClick={resetAll}
                >
                  <KntIcon icon={RotateCcw} size="xs" />
                  {isZh ? "复位全部筛选" : "RESET FILTERS"}
                </KntButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--knt-bg-surface)",
                        borderColor: "var(--knt-border-strong)",
                      }}
                      className="knt-mono border-y-2 text-[10px] font-bold tracking-[0.1em] text-[var(--knt-ink)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "编号" : "OPUS"}</th>
                      <th className="px-3 py-2.5">{isZh ? "演出曲目" : "PROGRAM"}</th>
                      <th className="px-3 py-2.5">{isZh ? "日期" : "DATE"}</th>
                      <th className="px-3 py-2.5">{isZh ? "拍速" : "TEMPO"}</th>
                      <th className="px-3 py-2.5">{isZh ? "比例" : "RATIO"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "STATE"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((item) => {
                      const selected = item.id === active.id;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          className={`knt-transition cursor-pointer border-b border-[var(--knt-border)] ${
                            selected
                              ? "bg-[var(--knt-bg-surface)]"
                              : "bg-transparent hover:bg-[var(--knt-bg-surface)]"
                          }`}
                        >
                          <td className="knt-mono px-3 py-3 text-xs font-bold text-[var(--knt-cobalt-text)]">
                            {item.code}
                          </td>
                          <td className="px-3 py-3">
                            <div className="knt-display text-sm font-black text-[var(--knt-ink)] uppercase">
                              {isZh ? item.title.zh : item.title.en}
                            </div>
                            <div className="knt-mono text-[10px] font-semibold text-[var(--knt-ink-muted)]">
                              {item.composers}
                            </div>
                          </td>
                          <td className="knt-mono px-3 py-3 text-xs font-semibold text-[var(--knt-ink-secondary)]">
                            {item.date}
                          </td>
                          <td className="knt-mono px-3 py-3 text-xs font-bold text-[var(--knt-ink)]">
                            {item.tempo}
                          </td>
                          <td className="knt-mono px-3 py-3 text-xs font-semibold text-[var(--knt-ochre-text)]">
                            {item.ratioLabel}
                          </td>
                          <td className="px-3 py-3">
                            <KntBadge tone={item.status.tone}>
                              {isZh ? item.status.zh : item.status.en}
                            </KntBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </KntPosterCard>

          {/* Right Live Poster Inspector */}
          <KntPosterCard
            className="lg:col-span-4"
            tone="surface"
            index={active.code}
            tag={`AXIS -${active.angle}°`}
            title={isZh ? active.title.zh : active.title.en}
          >
            <div key={active.id} className="knt-bar-step space-y-4">
              <KntPosterStage
                composition={active.composition}
                angle={active.angle}
                numeral={active.numeral}
                className="h-52 w-full"
              />
              <KntKineticBars ratio={active.ratio} orientation="horizontal" accent="vermilion" />

              <dl className="grid grid-cols-2 gap-2.5 border-t-2 border-[var(--knt-border-strong)] pt-3 text-xs">
                <div>
                  <dt className="knt-mono text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                    {isZh ? "作曲家" : "COMPOSERS"}
                  </dt>
                  <dd className="knt-mono mt-0.5 font-bold text-[var(--knt-ink)]">
                    {active.composers}
                  </dd>
                </div>
                <div>
                  <dt className="knt-mono text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                    {isZh ? "节拍 / 比例" : "TEMPO / RATIO"}
                  </dt>
                  <dd className="knt-mono mt-0.5 font-bold text-[var(--knt-cobalt-text)]">
                    {active.tempo}
                  </dd>
                </div>
              </dl>

              <KntButton variant="vermilion" size="sm" className="w-full">
                <KntIcon icon={Ticket} size="xs" />
                {isZh ? "预订本场音乐会席位" : "RESERVE CONCERT SEAT"}
              </KntButton>
            </div>
          </KntPosterCard>
        </div>
      </div>
    </div>
  );
}
