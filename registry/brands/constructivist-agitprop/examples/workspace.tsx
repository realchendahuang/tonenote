import { Printer, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  CnvAgitPlate,
  CnvBadge,
  CnvBroadsheetPanel,
  CnvButton,
  CnvIcon,
  CnvInput,
  CnvTabs,
  CnvWedgeMark,
  type CnvPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type MediumFilter = "all" | "litho" | "montage" | "woodblock" | "kiosk";
type PassFilter = "all" | "2-ink" | "3-ink";

interface PressEdition {
  id: string;
  year: string;
  medium: Exclude<MediumFilter, "all">;
  passes: Exclude<PassFilter, "all">;
  plate: CnvPlateId;
  angle: number;
  copies: number;
  stock: string;
  title: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const PRESS_EDITIONS: PressEdition[] = [
  {
    id: "PR24-001",
    year: "1919",
    medium: "litho",
    passes: "2-ink",
    plate: "red-wedge",
    angle: -30,
    copies: 5000,
    stock: "KRAFT 160GSM",
    title: { zh: "红楔与几何张力石版招贴", en: "Red Wedge Geometric Lithograph" },
    notes: {
      zh: "双滚筒朱红与碳黑直接叠印于未漂白牛皮新闻纸，主斜轴精确锁定 -30°。",
      en: "Two-drum vermilion and soot carbon lithograph struck directly onto unbleached kraft stock along a -30° axis.",
    },
  },
  {
    id: "PR24-005",
    year: "1924",
    medium: "montage",
    passes: "2-ink",
    plate: "megaphone-beam",
    angle: -18,
    copies: 12000,
    stock: "NEWSPRINT 120GSM",
    title: { zh: "城市图书馆扩声双色海报", en: "Civic Library Acoustic Broadsheet" },
    notes: {
      zh: "放射状朱红声束与高对比摄影半色调结合，专用于车站与报亭高空招贴。",
      en: "Radiating vermilion acoustic cone paired with high-contrast halftone blocks built for transit concourses.",
    },
  },
  {
    id: "PR24-009",
    year: "1926",
    medium: "montage",
    passes: "3-ink",
    plate: "photomontage-frame",
    angle: -22,
    copies: 7500,
    stock: "OFFSET 150GSM",
    title: { zh: "纪录片周摄影蒙太奇招贴", en: "Documentary Week Kino Poster" },
    notes: {
      zh: "加印信号赭黄作为时间场次标戳，强反差黑白剧照以斜切相框嵌入右下主栏。",
      en: "Adds a third signal-ochre screening stamp over tilted black-and-red montage frames.",
    },
  },
  {
    id: "PR24-014",
    year: "1925",
    medium: "woodblock",
    passes: "2-ink",
    plate: "diagonal-press",
    angle: -45,
    copies: 3000,
    stock: "KRAFT 200GSM",
    title: { zh: "粗木活字双年展通告", en: "Woodblock Biennial Broadside" },
    notes: {
      zh: "整版采用 45° 斜切木刻双色套版，墨层厚重并保留手工纸边压痕。",
      en: "Cut across a 45° diagonal woodblock divide with heavy carbon ink coverage and raw deckle edges.",
    },
  },
  {
    id: "PR24-018",
    year: "1928",
    medium: "kiosk",
    passes: "3-ink",
    plate: "kiosk-tower",
    angle: -34,
    copies: 1400,
    stock: "CARD 260GSM",
    title: { zh: "街头折叠报亭施工蓝图册", en: "Folding Street Kiosk Blueprint" },
    notes: {
      zh: "含可拼装木梁详图与三色立面标牌说明，用于春季公共阅读广场布展。",
      en: "Assembly manual and three-ink signage elevation sheet for demountable public reading pavilions.",
    },
  },
  {
    id: "PR24-022",
    year: "1931",
    medium: "woodblock",
    passes: "3-ink",
    plate: "gear-axis",
    angle: -26,
    copies: 6200,
    stock: "NEWSPRINT 140GSM",
    title: { zh: "工业印刷机械图谱特刊", en: "Rotary Press Mechanical Atlas" },
    notes: {
      zh: "以齿轮虚线圆环配合双斜箭向量，直观拆解双色轮转印机走纸路线。",
      en: "Combines a dashed rotary cylinder emblem with twin diagonal vectors charting duotone paper feed paths.",
    },
  },
];

export default function ConstructivistWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [medium, setMedium] = React.useState<MediumFilter>("all");
  const [passes, setPasses] = React.useState<PassFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(PRESS_EDITIONS[0].id);

  const filtered = PRESS_EDITIONS.filter((item) => {
    if (medium !== "all" && item.medium !== medium) return false;
    if (passes !== "all" && item.passes !== passes) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${item.id} ${item.title.zh} ${item.title.en} ${item.stock} ${item.year}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeItem =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? PRESS_EDITIONS[0];

  const resetAll = () => {
    setMedium("all");
    setPasses("all");
    setQuery("");
  };

  return (
    <div className="cnv-root cnv-halftone min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--cnv-rule)",
            borderWidth: "var(--cnv-rule-width)",
            backgroundColor: "var(--cnv-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-solid p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <CnvWedgeMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="cnv-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--cnv-red-text)]">
                RED WEDGE PRESS 24 · {isZh ? "印社制版台账" : "PRINT-RUN ARCHIVE"}
              </div>
              <h1 className="cnv-display text-2xl uppercase sm:text-3xl">
                {isZh ? "版次调度与套印档案" : "PRESS EDITION WORKSPACE"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CnvBadge tone="ink">
              {isZh
                ? `共 ${filtered.length} / ${PRESS_EDITIONS.length} 版`
                : `${filtered.length} / ${PRESS_EDITIONS.length} PLATES`}
            </CnvBadge>
            <CnvButton variant="surface" size="sm" onClick={resetAll}>
              <CnvIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </CnvButton>
          </div>
        </header>

        <CnvBroadsheetPanel
          code="FILTER · PRESS"
          title={isZh ? "媒介工艺与套色印次筛选" : "MEDIUM & INK-PASS FILTERS"}
          shadow="none"
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <CnvInput
                label={isZh ? "检索印版编号、标题或纸张" : "SEARCH PLATE ID, TITLE OR STOCK"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "例如 PR24-005、KRAFT 或 电影..." : "e.g. PR24-005, KRAFT, Kino..."
                }
              />
            </div>
            <div className="min-w-0 space-y-2.5 lg:col-span-7">
              <div className="cnv-mono flex items-center gap-1.5 text-[11px] font-bold uppercase">
                <CnvIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "制版工艺" : "PRINT MEDIUM"}</span>
              </div>
              <CnvTabs
                value={medium}
                onChange={setMedium}
                accent="red"
                items={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "litho", label: isZh ? "石版" : "Litho" },
                  { value: "montage", label: isZh ? "蒙太奇" : "Montage" },
                  { value: "woodblock", label: isZh ? "木刻" : "Woodblock" },
                  { value: "kiosk", label: isZh ? "展亭" : "Kiosk" },
                ]}
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="cnv-mono text-[10px] font-bold uppercase text-[var(--cnv-ink-muted)]">
                  {isZh ? "印次：" : "INK PASSES:"}
                </span>
                {(["all", "2-ink", "3-ink"] as PassFilter[]).map((p) => (
                  <CnvButton
                    key={p}
                    size="sm"
                    variant={passes === p ? (p === "3-ink" ? "ochre" : "ink") : "surface"}
                    onClick={() => setPasses(p)}
                  >
                    {p === "all" ? (isZh ? "全部印次" : "ALL") : p.toUpperCase()}
                  </CnvButton>
                ))}
              </div>
            </div>
          </div>
        </CnvBroadsheetPanel>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <CnvBroadsheetPanel
              code="SCHEDULE"
              title={isZh ? "轮转机排印台账" : "ROTARY PRESS LEDGER"}
              ribbon="ACTIVE"
              striped
            >
              {filtered.length === 0 ? (
                <div
                  style={{
                    borderColor: "var(--cnv-rule)",
                    backgroundColor: "var(--cnv-bg-surface)",
                  }}
                  className="border-[3px] p-6 text-center"
                >
                  <div className="cnv-diagonal-band mx-auto mb-3 h-4 w-44 border-2 border-[var(--cnv-rule)]" />
                  <div className="cnv-condensed flex items-center justify-center gap-2 text-lg font-extrabold uppercase">
                    <CnvIcon icon={Search} size="sm" />
                    <span>{isZh ? "当前条件无匹配印版" : "ZERO MATCHING PRESS PLATES"}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--cnv-ink-secondary)]">
                    {isZh
                      ? "请重置工艺与印次筛选条件，立即恢复红楔印社全部历史印版记录。"
                      : "Reset medium and ink-pass filters to restore the full Red Wedge Press 24 edition catalog."}
                  </p>
                  <div className="mt-4">
                    <CnvButton variant="red" size="sm" onClick={resetAll}>
                      <CnvIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复全部印版" : "Restore Full Ledger"}</span>
                    </CnvButton>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr
                        style={{
                          borderBottomColor: "var(--cnv-rule)",
                          backgroundColor: "var(--cnv-bg-surface)",
                        }}
                        className="cnv-mono border-b-[3px] text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--cnv-ink-muted)]"
                      >
                        <th className="px-3 py-2.5">{isZh ? "版号" : "PLATE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "招贴标题" : "TITLE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "套色" : "PASSES"}</th>
                        <th className="px-3 py-2.5">{isZh ? "轴角" : "AXIS"}</th>
                        <th className="px-3 py-2.5 text-right">{isZh ? "印数" : "COPIES"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const isSelected = row.id === activeItem.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              borderBottomColor: "var(--cnv-rule-subtle)",
                              backgroundColor: isSelected
                                ? "var(--cnv-red-soft)"
                                : "var(--cnv-bg-elevated)",
                            }}
                            className="cnv-transition cursor-pointer border-b-2 text-xs hover:bg-[var(--cnv-bg-surface)]"
                          >
                            <td className="cnv-mono px-3 py-3 font-bold text-[var(--cnv-red-text)]">
                              {row.id}
                            </td>
                            <td className="px-3 py-3 font-bold text-[var(--cnv-ink)]">
                              <div>{row.title[locale]}</div>
                              <div className="cnv-mono text-[10px] text-[var(--cnv-ink-muted)]">
                                {row.year} · {row.stock}
                              </div>
                            </td>
                            <td className="px-3 py-3">
                              <CnvBadge tone={row.passes === "2-ink" ? "red" : "ochre"}>
                                {row.passes}
                              </CnvBadge>
                            </td>
                            <td className="cnv-mono px-3 py-3 font-bold">{row.angle}°</td>
                            <td className="cnv-mono px-3 py-3 text-right font-bold">
                              {row.copies.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </CnvBroadsheetPanel>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <CnvBroadsheetPanel
              code={activeItem.id}
              title={isZh ? "套色印版检视器" : "PLATE REGISTRATION INSPECTOR"}
              shadow="red"
            >
              <CnvAgitPlate
                plate={activeItem.plate}
                angle={activeItem.angle}
                className="h-44 w-full"
              />
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="cnv-condensed text-xl font-extrabold uppercase">
                    {activeItem.title[locale]}
                  </h2>
                  <CnvBadge tone="ink">{activeItem.year}</CnvBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--cnv-ink-secondary)]">
                  {activeItem.notes[locale]}
                </p>
                <div
                  style={{
                    borderColor: "var(--cnv-rule)",
                    backgroundColor: "var(--cnv-bg-surface)",
                  }}
                  className="grid grid-cols-2 gap-3 border-2 p-3"
                >
                  <div>
                    <div className="cnv-mono text-[10px] font-bold uppercase text-[var(--cnv-ink-muted)]">
                      {isZh ? "承印纸张" : "PAPER STOCK"}
                    </div>
                    <div className="cnv-mono mt-0.5 flex items-center gap-1 text-xs font-bold">
                      <CnvIcon icon={Printer} size="xs" />
                      <span>{activeItem.stock}</span>
                    </div>
                  </div>
                  <div>
                    <div className="cnv-mono text-[10px] font-bold uppercase text-[var(--cnv-ink-muted)]">
                      {isZh ? "斜切倾角" : "WEDGE AXIS"}
                    </div>
                    <div className="cnv-mono mt-0.5 text-xs font-bold text-[var(--cnv-red-text)]">
                      {activeItem.angle}° · {activeItem.passes.toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>
            </CnvBroadsheetPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
