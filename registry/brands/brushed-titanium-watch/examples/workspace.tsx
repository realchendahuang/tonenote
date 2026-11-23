import { Award, Check, Compass, RotateCcw, Search, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  TtnBadge,
  TtnButton,
  TtnIcon,
  TtnInput,
  TtnTabs,
  TtnWatchCase,
  type TtnBadgeTone,
  type TtnLocale,
} from "../primitives";

type ComplicationFilter = "all" | "chronograph" | "chronometer" | "gmt";

interface CalibreLedgerRow {
  id: string;
  refCode: string;
  name: { zh: string; en: string };
  finish: { zh: string; en: string };
  category: "chronograph" | "chronometer" | "gmt";
  beatRateVph: number;
  amplitudeDeg: number;
  dailyRateSd: number;
  powerReserveH: number;
  jewels: number;
  positionDrifts: [number, number, number, number, number, number];
  tone: TtnBadgeTone;
  status: { zh: string; en: string };
  note: { zh: string; en: string };
}

const POSITIONS = ["DU", "DD", "CU", "CD", "CL", "CR"] as const;

const MOVEMENTS: CalibreLedgerRow[] = [
  {
    id: "mov-1",
    refCode: "CV-01-TI5",
    name: { zh: "瓦尔一号五级钛天文台", en: "Calibre V-01 Ti-5 Chronometer" },
    finish: { zh: "拉丝钛夹板 · 钻石倒角", en: "Brushed Ti-5 · Anglage" },
    category: "chronometer",
    beatRateVph: 28800,
    amplitudeDeg: 304,
    dailyRateSd: -1.1,
    powerReserveH: 64,
    jewels: 27,
    positionDrifts: [-0.8, -1.2, -1.6, -0.9, -1.4, -0.7],
    tone: "lume",
    status: { zh: "COSC 通过", en: "COSC Passed" },
    note: {
      zh: "无卡度微调摆轮在 8°C、23°C、38°C 三温区下最大方位差仅 0.9 s/d，达到精密天文台金标。",
      en: "Free-sprung balance holds max positional delta to 0.9 s/d across 8°C, 23°C, and 38°C thermal stages.",
    },
  },
  {
    id: "mov-2",
    refCode: "CV-04-FLY",
    name: { zh: "高频导柱轮飞返计时", en: "Calibre V-04 Flyback Chrono" },
    finish: { zh: "烟熏钛桥板 · 烤蓝螺丝", en: "Smoked Ti · Blued Screws" },
    category: "chronograph",
    beatRateVph: 36000,
    amplitudeDeg: 296,
    dailyRateSd: 0.8,
    powerReserveH: 56,
    jewels: 33,
    positionDrifts: [0.6, 1.1, 1.4, 0.5, 0.9, 0.3],
    tone: "sapphire",
    status: { zh: "计时锁定", en: "Chrono Lock" },
    note: {
      zh: "垂直离合耦合计时秒针启动零抖动，连续启停 400 次后摆幅衰减低于 4°。",
      en: "Vertical clutch engages sweep seconds with zero stutter; amplitude drop stays under 4° across 400 cycles.",
    },
  },
  {
    id: "mov-3",
    refCode: "CV-07-REG",
    name: { zh: "三针一线精密规范针", en: "Calibre V-07 Régulateur" },
    finish: { zh: "喷砂银钛 · 太阳纹副盘", en: "Bead-Blasted · Snailing" },
    category: "chronometer",
    beatRateVph: 21600,
    amplitudeDeg: 310,
    dailyRateSd: 1.5,
    powerReserveH: 72,
    jewels: 29,
    positionDrifts: [1.1, 1.8, 2.2, 1.3, 1.6, 1.0],
    tone: "lume",
    status: { zh: "动储满弦", en: "Full Wind" },
    note: {
      zh: "独立时分秒分置下沉式副盘避免指针遮挡，双发条盒确保第 60 小时仍维持 285° 高摆幅。",
      en: "Coaxial regulator subdials eliminate hand occlusion while twin barrels maintain 285° amplitude at hour 60.",
    },
  },
  {
    id: "mov-4",
    refCode: "CV-12-GMT",
    name: { zh: "双时区蓝宝石昼夜表圈", en: "Calibre V-12 Dual-Time GMT" },
    finish: { zh: "五级钛双向 24 齿表圈", en: "Bidirectional 24-Click Bezel" },
    category: "gmt",
    beatRateVph: 28800,
    amplitudeDeg: 282,
    dailyRateSd: 3.4,
    powerReserveH: 60,
    jewels: 31,
    positionDrifts: [2.8, 3.6, 4.1, 3.2, 3.7, 3.0],
    tone: "gold",
    status: { zh: "待精调", en: "Regulating" },
    note: {
      zh: "表冠向上方位（CU）出现 +4.1 s/d 偏快趋势，建议微调惯性砝码螺丝 1/8 圈后复检。",
      en: "Crown-Up position trends +4.1 s/d fast; adjust inertia weight screws by 1/8 turn before final sign-off.",
    },
  },
  {
    id: "mov-5",
    refCode: "CV-19-RTR",
    name: { zh: "双追针钛金试验机芯", en: "Calibre V-19 Rattrapante Prototype" },
    finish: { zh: "镂空拉丝钛夹板 · 红宝石钳", en: "Openworked Ti · Ruby Clamp" },
    category: "chronograph",
    beatRateVph: 36000,
    amplitudeDeg: 258,
    dailyRateSd: -5.2,
    powerReserveH: 48,
    jewels: 38,
    positionDrifts: [-4.6, -5.4, -6.1, -4.9, -5.5, -4.7],
    tone: "ruby",
    status: { zh: "超差告警", en: "Out of Spec" },
    note: {
      zh: "追针夹钳释放阻力偏高导致摆幅跌至 258°、日差低于 -4 s/d 下限，已暂停发运并移交微调台。",
      en: "Split-seconds clamp drag pulls amplitude to 258° and rate below the -4 s/d COSC floor; held for bench tuning.",
    },
  },
];

// Map daily rate (-7..+7 s/d) to SVG y coordinate (82..14)
function rateToY(sd: number): number {
  const clamped = Math.max(-7, Math.min(7, sd));
  return Number((48 - (clamped / 7) * 34).toFixed(1));
}

export default function BrushedTitaniumWatchWorkspace({ locale = "zh" }: { locale?: TtnLocale }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState<ComplicationFilter>("all");
  const [selectedId, setSelectedId] = React.useState<string>("mov-1");
  const [signedOff, setSignedOff] = React.useState<Record<string, boolean>>({ "mov-1": true });

  const filtered = MOVEMENTS.filter((item) => {
    const matchesCat = categoryFilter === "all" || item.category === categoryFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.refCode.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q) ||
      item.finish.zh.toLowerCase().includes(q) ||
      item.finish.en.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const activeMovement =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? MOVEMENTS[0];
  const isSigned = Boolean(signedOff[activeMovement.id]);

  const resetFilters = () => {
    setQuery("");
    setCategoryFilter("all");
  };

  return (
    <div className="ttn-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Filter & Header Watch Case */}
        <TtnWatchCase
          active
          calibreCode="ATELIER CALIBRE-V · COSC SIX-POSITION BENCH LEDGER"
          showScrews
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <h1 className="ttn-display text-[22px] font-bold text-[var(--ttn-ink)] sm:text-[26px]">
                {isZh
                  ? "COSC 六方位走时与机芯检校台账"
                  : "COSC Six-Position Chronometer Bench Ledger"}
              </h1>
              <p className="text-[13px] text-[var(--ttn-ink-sub)]">
                {isZh
                  ? "依据 ISO 3159 标准（-4 / +6 s/d）逐枚审核五级拉丝钛机芯摆幅、偏振与六方位日差。"
                  : "Audit Grade-5 titanium calibres against ISO 3159 chronometer tolerance (-4 / +6 s/d) across all six testing positions."}
              </p>
            </div>
            <TtnBadge tone="lume">ISO 3159 · -4/+6 S/D</TtnBadge>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <TtnInput
                id="ttn-bench-search"
                label={isZh ? "检索机芯编号 / 名称 / 工艺" : "Filter reference, calibre, or finish"}
                placeholder={isZh ? "如 CV-04、飞返、蓝宝石..." : "e.g. CV-04, Flyback, GMT..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <TtnTabs
                ariaLabel={isZh ? "按机芯复杂功能筛选" : "Filter by movement complication"}
                value={categoryFilter}
                onChange={setCategoryFilter}
                items={[
                  {
                    value: "all",
                    label: isZh ? "全部机芯" : "All Calibres",
                    count: MOVEMENTS.length,
                  },
                  {
                    value: "chronometer",
                    label: isZh ? "天文台" : "Chronometer",
                    count: MOVEMENTS.filter((m) => m.category === "chronometer").length,
                  },
                  {
                    value: "chronograph",
                    label: isZh ? "计时码表" : "Chronograph",
                    count: MOVEMENTS.filter((m) => m.category === "chronograph").length,
                  },
                  {
                    value: "gmt",
                    label: isZh ? "双时区" : "GMT",
                    count: MOVEMENTS.filter((m) => m.category === "gmt").length,
                  },
                ]}
              />
            </div>
          </div>
        </TtnWatchCase>

        {/* Main Matrix + Six-Position Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <TtnWatchCase calibreCode="CALIBRE RATE & AMPLITUDE MATRIX">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <TtnIcon icon={Search} size="sm" className="text-[var(--ttn-lume-text)]" />
                  <h2 className="ttn-display text-[16px] font-bold text-[var(--ttn-ink)]">
                    {isZh
                      ? `在检机芯列表（${filtered.length}）`
                      : `Bench Calibres (${filtered.length})`}
                  </h2>
                </div>
                {(query || categoryFilter !== "all") && (
                  <TtnButton variant="outline" size="sm" onClick={resetFilters}>
                    <TtnIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选" : "Reset"}</span>
                  </TtnButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="ttn-subdial-well flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <TtnIcon icon={Compass} size="lg" className="text-[var(--ttn-lume-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--ttn-ink)]">
                    {isZh ? "当前检校工位无匹配机芯" : "No calibres match this bench filter"}
                  </div>
                  <p className="max-w-[38ch] text-[12.5px] text-[var(--ttn-ink-muted)]">
                    {isZh
                      ? "清空检索词或切回全部复杂功能分组，以恢复完整 COSC 走时台账。"
                      : "Clear the search string or restore all complication groups to inspect logged calibres."}
                  </p>
                  <TtnButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复全部机芯" : "Restore Full Ledger"}
                  </TtnButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--ttn-border)] text-[11px] font-semibold tracking-[0.08em] text-[var(--ttn-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "编号" : "Ref"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "机芯与工艺" : "Calibre & Finish"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "振频 / 摆幅" : "Beat / Amp"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "平均日差" : "Rate"}</th>
                        <th className="py-2.5 text-right">{isZh ? "检校态" : "Status"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = item.id === activeMovement.id;
                        const rateFormatted = `${item.dailyRateSd > 0 ? "+" : ""}${item.dailyRateSd.toFixed(1)} s/d`;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`ttn-transition cursor-pointer border-b border-[var(--ttn-border-faint)] ${
                              isSelected
                                ? "bg-[var(--ttn-bg-active)]"
                                : "bg-transparent hover:bg-[var(--ttn-bg-surface)]"
                            }`}
                          >
                            <td className="ttn-mono py-3 pr-3 font-semibold text-[var(--ttn-lume-text)]">
                              {item.refCode}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="font-semibold text-[var(--ttn-ink)]">
                                {isZh ? item.name.zh : item.name.en}
                              </div>
                              <div className="text-[11.5px] text-[var(--ttn-ink-muted)]">
                                {isZh ? item.finish.zh : item.finish.en}
                              </div>
                            </td>
                            <td className="ttn-mono py-3 pr-3 text-[var(--ttn-ink-sub)]">
                              {item.beatRateVph.toLocaleString()} · {item.amplitudeDeg}°
                            </td>
                            <td
                              className="ttn-mono py-3 pr-3 font-semibold"
                              style={{
                                color:
                                  item.dailyRateSd < -4 || item.dailyRateSd > 6
                                    ? "var(--ttn-ruby-text)"
                                    : "var(--ttn-sapphire-text)",
                              }}
                            >
                              {rateFormatted}
                            </td>
                            <td className="py-3 text-right">
                              <TtnBadge tone={item.tone}>
                                {isZh ? item.status.zh : item.status.en}
                              </TtnBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </TtnWatchCase>
          </div>

          {/* Right Column: Active Movement Six-Position COSC Corridor Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <TtnWatchCase active calibreCode="SIX-POSITION COSC INSPECTOR" showScrews>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <TtnBadge tone={activeMovement.tone}>{activeMovement.refCode}</TtnBadge>
                  <span className="ttn-mono text-[11.5px] font-semibold text-[var(--ttn-lume-text)]">
                    {activeMovement.amplitudeDeg}° AMP
                  </span>
                </div>

                <div>
                  <h3 className="ttn-display text-[19px] font-bold text-[var(--ttn-ink)]">
                    {isZh ? activeMovement.name.zh : activeMovement.name.en}
                  </h3>
                  <div className="mt-0.5 text-[12px] text-[var(--ttn-ink-muted)]">
                    {isZh ? activeMovement.finish.zh : activeMovement.finish.en}
                  </div>
                </div>

                {/* Inline SVG Six-Position COSC Tolerance Corridor Chart */}
                <div className="ttn-subdial-well p-3">
                  <div className="ttn-mono mb-1.5 flex items-center justify-between text-[10.5px] text-[var(--ttn-ink-muted)]">
                    <span>{isZh ? "六方位日差走廊" : "6-POS RATE CORRIDOR"}</span>
                    <span>-4 / +6 S/D</span>
                  </div>
                  <svg
                    viewBox="0 0 240 96"
                    fill="none"
                    className="h-[96px] w-full"
                    role="img"
                    aria-label={isZh ? "六方位走时日差折线图" : "Six-position daily rate chart"}
                  >
                    {/* COSC +6 / 0 / -4 horizontal guide lines */}
                    <line
                      x1="12"
                      y1={rateToY(6)}
                      x2="228"
                      y2={rateToY(6)}
                      stroke="var(--ttn-gold)"
                      strokeWidth="0.9"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="12"
                      y1={rateToY(0)}
                      x2="228"
                      y2={rateToY(0)}
                      stroke="var(--ttn-border-strong)"
                      strokeWidth="1"
                    />
                    <line
                      x1="12"
                      y1={rateToY(-4)}
                      x2="228"
                      y2={rateToY(-4)}
                      stroke="var(--ttn-ruby)"
                      strokeWidth="0.9"
                      strokeDasharray="3 3"
                    />

                    {/* Connected positional drift polyline */}
                    <polyline
                      fill="none"
                      stroke="var(--ttn-lume)"
                      strokeWidth="2"
                      points={activeMovement.positionDrifts
                        .map((d, i) => `${24 + i * 38},${rateToY(d)}`)
                        .join(" ")}
                    />
                    {activeMovement.positionDrifts.map((d, i) => (
                      <g key={POSITIONS[i]}>
                        <circle
                          cx={24 + i * 38}
                          cy={rateToY(d)}
                          r="3.4"
                          fill={d < -4 || d > 6 ? "var(--ttn-ruby)" : "var(--ttn-lume)"}
                        />
                        <text
                          x={24 + i * 38}
                          y="92"
                          textAnchor="middle"
                          fill="var(--ttn-ink-muted)"
                          style={{ fontFamily: "var(--ttn-font-mono)", fontSize: "8.5px" }}
                        >
                          {POSITIONS[i]}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                <p className="text-[13px] leading-relaxed text-[var(--ttn-ink-sub)]">
                  {isZh ? activeMovement.note.zh : activeMovement.note.en}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="ttn-brushed-plate p-2.5">
                    <div className="ttn-mono text-[10px] text-[var(--ttn-ink-muted)]">
                      {isZh ? "动力储存" : "POWER RESERVE"}
                    </div>
                    <div className="ttn-mono mt-0.5 text-[14px] font-bold text-[var(--ttn-ink)]">
                      {activeMovement.powerReserveH} h
                    </div>
                  </div>
                  <div className="ttn-brushed-plate p-2.5">
                    <div className="ttn-mono text-[10px] text-[var(--ttn-ink-muted)]">
                      {isZh ? "红宝石轴承" : "JEWELS"}
                    </div>
                    <div className="ttn-mono mt-0.5 text-[14px] font-bold text-[var(--ttn-lume-text)]">
                      {activeMovement.jewels} Ruby
                    </div>
                  </div>
                </div>

                {isSigned ? (
                  <div className="ttn-brushed-plate flex items-center gap-2 p-2.5 text-[12px] font-medium text-[var(--ttn-lume-text)]">
                    <TtnIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `${activeMovement.refCode} 已加盖瓦尔工坊天文台印记。`
                        : `${activeMovement.refCode} stamped with Atelier COSC hallmark.`}
                    </span>
                  </div>
                ) : null}

                <TtnButton
                  variant={isSigned ? "outline" : "primary"}
                  className="w-full"
                  onClick={() =>
                    setSignedOff((prev) => ({
                      ...prev,
                      [activeMovement.id]: !prev[activeMovement.id],
                    }))
                  }
                >
                  <TtnIcon icon={isSigned ? Check : Award} size="sm" />
                  <span>
                    {isSigned
                      ? isZh
                        ? "撤销印记并重新调校"
                        : "Re-Open Bench Regulation"
                      : isZh
                        ? "签发 COSC 走时证书"
                        : "Sign Off COSC Certificate"}
                  </span>
                </TtnButton>
              </div>
            </TtnWatchCase>
          </div>
        </div>
      </div>
    </div>
  );
}
