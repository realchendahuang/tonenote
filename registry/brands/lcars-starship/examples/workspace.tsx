import {
  Activity,
  AlertTriangle,
  Cpu,
  Layers,
  Power,
  Radar,
  RefreshCw,
  Search,
  Shield,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  LcarsAlertSwitch,
  LcarsBadge,
  LcarsElbowFrame,
  LcarsIcon,
  LcarsInput,
  LcarsPillButton,
  LcarsStatusBar,
  lcarsConditionClass,
  type LcarsCondition,
  type LcarsLocale,
  type LcarsTone,
} from "../primitives";

type SubsystemCategory = "all" | "propulsion" | "sensors" | "tactical" | "core";
type SubsystemHealth = "all" | "nominal" | "caution" | "alert" | "standby";
type DeckRange = "all" | "upper" | "mid" | "lower";

interface ShipSubsystem {
  id: string;
  deck: number;
  category: Exclude<SubsystemCategory, "all">;
  health: Exclude<SubsystemHealth, "all">;
  nameZh: string;
  nameEn: string;
  officerZh: string;
  officerEn: string;
  outputPct: number;
  epsMw: number;
  tempK: number;
  noteZh: string;
  noteEn: string;
}

const INITIAL_SUBSYSTEMS: ShipSubsystem[] = [
  {
    id: "SYS-0101",
    deck: 1,
    category: "core",
    health: "nominal",
    nameZh: "主舰桥战术与导航中枢",
    nameEn: "Main Bridge Command Console",
    officerZh: "伊芙琳·万斯中校",
    officerEn: "Cmdr. Evelyn Vance",
    outputPct: 98,
    epsMw: 42.6,
    tempK: 294,
    noteZh: "全套电容弯管终端响应延迟 < 0.04ms，冗余光学总线处于双机热备。",
    noteEn: "All capacitive elbow stations respond below 0.04ms on dual optical buses.",
  },
  {
    id: "SYS-0412",
    deck: 4,
    category: "sensors",
    health: "nominal",
    nameZh: "星图实验室与长程子空间阵列",
    nameEn: "Astrometrics & Long-Range Array",
    officerZh: "高桥空博士",
    officerEn: "Dr. Sora Takahashi",
    outputPct: 92,
    epsMw: 118.4,
    tempK: 288,
    noteZh: "正在执行船帆座电离星云重力波频谱分析，14.2 光年波束清晰。",
    noteEn: "Executing Vela Ion Nebula gravimetric sweep across 14.2 light-year corridor.",
  },
  {
    id: "SYS-0704",
    deck: 7,
    category: "core",
    health: "nominal",
    nameZh: "等线性主计算机核心 A/B 组",
    nameEn: "Isolinear Computer Core A/B",
    officerZh: "林维中尉",
    officerEn: "Lt. Wei Lin",
    outputPct: 96,
    epsMw: 164.0,
    tempK: 279,
    noteZh: "光学晶片阵列零校验错误，图书馆检索吞吐量 4.82 Petaquad/s。",
    noteEn: "Zero optical chip parity errors; library retrieval throughput 4.82 Petaquad/s.",
  },
  {
    id: "SYS-1108",
    deck: 11,
    category: "core",
    health: "standby",
    nameZh: "医疗舱生物遥测与隔离屏障",
    nameEn: "Sickbay Biometric Telemetry Bay",
    officerZh: "海伦·科瓦奇医生",
    officerEn: "Dr. Helena Kovacs",
    outputPct: 68,
    epsMw: 28.5,
    tempK: 295,
    noteZh: "常规巡航待命模式，全舰 418 名舰员生命体征基线已归档。",
    noteEn: "Cruise standby profile; biometric baselines archived for all 418 crew.",
  },
  {
    id: "SYS-1402",
    deck: 14,
    category: "tactical",
    health: "caution",
    nameZh: "主偏导护盾发生器阵列",
    nameEn: "Primary Deflector Shield Grid",
    officerZh: "玛雅·奥卡福上尉",
    officerEn: "Lt. Maya Okafor",
    outputPct: 84,
    epsMw: 312.8,
    tempK: 342,
    noteZh: "右舷 3 号发射器存在轻微星云离子静电漂移，建议执行谐波重校。",
    noteEn: "Starboard emitter 03 shows mild ion static drift; harmonic recalibration advised.",
  },
  {
    id: "SYS-1809",
    deck: 18,
    category: "propulsion",
    health: "nominal",
    nameZh: "正反物质曲速反应核心舱",
    nameEn: "Matter-Antimatter Warp Core Bay",
    officerZh: "塔里克·哈达德少校",
    officerEn: "Lt. Cmdr. Tariq Haddad",
    outputPct: 94,
    epsMw: 1480.0,
    tempK: 318,
    noteZh: "氘/反氘注入比严格保持 1:1，双晶腔体热辐射曲线平直。",
    noteEn: "Deuterium-antideuterium injection ratio locked at 1:1 with flat thermal curve.",
  },
  {
    id: "SYS-2105",
    deck: 21,
    category: "sensors",
    health: "standby",
    nameZh: "02 号穿梭机甲板牵引光束",
    nameEn: "Shuttlebay 02 Tractor & Beacon",
    officerZh: "大卫·门罗准尉",
    officerEn: "Ens. David Monroe",
    outputPct: 54,
    epsMw: 36.2,
    tempK: 291,
    noteZh: "02 号勘测穿梭机已完成气闸加压与航电自检，等待起飞许可。",
    noteEn: "Survey Pod 02 pressurized and pre-flight checked; awaiting launch clearance.",
  },
  {
    id: "SYS-2419",
    deck: 24,
    category: "propulsion",
    health: "alert",
    nameZh: "EPS 等离子体导流管 4-B 歧管",
    nameEn: "EPS Plasma Conduit Manifold 4-B",
    officerZh: "塔里克·哈达德少校",
    officerEn: "Lt. Cmdr. Tariq Haddad",
    outputPct: 47,
    epsMw: 224.5,
    tempK: 416,
    noteZh: "4-B 歧管微压阀过热告警，可立即切换辅助分流或运行等级-2 诊断。",
    noteEn:
      "Manifold 4-B micro-regulator over-temp warning; engage bypass or run Level-2 diagnostic.",
  },
];

const HEALTH_TONE: Record<Exclude<SubsystemHealth, "all">, LcarsTone> = {
  nominal: "sky",
  caution: "amber",
  alert: "crimson",
  standby: "lavender",
};

export default function LcarsWorkspaceScene({ locale = "zh" }: { locale?: LcarsLocale }) {
  const isZh = locale === "zh";

  const [condition, setCondition] = React.useState<LcarsCondition>("normal");
  const [subsystems, setSubsystems] = React.useState<ShipSubsystem[]>(INITIAL_SUBSYSTEMS);
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<SubsystemCategory>("all");
  const [health, setHealth] = React.useState<SubsystemHealth>("all");
  const [deckRange, setDeckRange] = React.useState<DeckRange>("all");
  const [selectedId, setSelectedId] = React.useState<string>("SYS-2419");
  const [recalibratingId, setRecalibratingId] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return subsystems.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (health !== "all" && item.health !== health) return false;
      if (deckRange === "upper" && item.deck > 8) return false;
      if (deckRange === "mid" && (item.deck < 9 || item.deck > 16)) return false;
      if (deckRange === "lower" && item.deck < 17) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.nameZh.toLowerCase().includes(q) ||
        item.nameEn.toLowerCase().includes(q) ||
        item.officerZh.toLowerCase().includes(q) ||
        item.officerEn.toLowerCase().includes(q) ||
        `deck ${item.deck}`.includes(q)
      );
    });
  }, [subsystems, query, category, health, deckRange]);

  const inspected = subsystems.find((s) => s.id === selectedId) ?? filtered[0] ?? subsystems[0];

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setHealth("all");
    setDeckRange("all");
  };

  const toggleBypass = (id: string) => {
    setSubsystems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextHealth: Exclude<SubsystemHealth, "all"> =
          item.health === "standby" ? "nominal" : "standby";
        return {
          ...item,
          health: nextHealth,
          outputPct: nextHealth === "standby" ? 35 : 92,
        };
      })
    );
  };

  const runRecalibration = (id: string) => {
    setRecalibratingId(id);
    window.setTimeout(() => {
      setSubsystems((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                health: "nominal",
                outputPct: Math.min(99, Math.max(91, item.outputPct + 24)),
                tempK: Math.min(item.tempK, 305),
              }
            : item
        )
      );
      setRecalibratingId(null);
    }, 450);
  };

  const healthLabel = (h: Exclude<SubsystemHealth, "all">) => {
    if (h === "nominal") return isZh ? "标称运行" : "NOMINAL";
    if (h === "caution") return isZh ? "注意漂移" : "CAUTION";
    if (h === "alert") return isZh ? "过载告警" : "ALERT";
    return isZh ? "隔离待命" : "STANDBY";
  };

  return (
    <div
      className={`lcr-root min-h-full w-full overflow-x-hidden ${lcarsConditionClass(condition)}`}
    >
      <div className="mx-auto max-w-[1200px] px-3 py-6 sm:px-6 sm:py-10">
        <LcarsElbowFrame
          code="DIR-407"
          title={isZh ? "子午号甲板子系统遥测目录" : "DECK SUBSYSTEM TELEMETRY DIRECTORY"}
          subtitle={`${filtered.length} / ${subsystems.length} NODES`}
          footerCode="USS MERIDIAN NCC-407 // DECKS 01-24 LIVE ISOLINEAR INVENTORY"
          condition={condition}
          railItems={[
            {
              code: "ALL-DK",
              label: isZh ? "全部甲板" : "ALL DECKS",
              tone: "peach",
              active: deckRange === "all",
              onClick: () => setDeckRange("all"),
            },
            {
              code: "DK 01-08",
              label: isZh ? "上层甲板" : "UPPER",
              tone: "sky",
              active: deckRange === "upper",
              onClick: () => setDeckRange("upper"),
            },
            {
              code: "DK 09-16",
              label: isZh ? "中层甲板" : "MIDSHIP",
              tone: "lavender",
              active: deckRange === "mid",
              onClick: () => setDeckRange("mid"),
            },
            {
              code: "DK 17-24",
              label: isZh ? "轮机底层" : "ENGINE",
              tone: "amber",
              active: deckRange === "lower",
              onClick: () => setDeckRange("lower"),
            },
          ]}
          headerSlot={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <LcarsBadge tone="sky">
                  <LcarsIcon icon={Layers} size="xs" />
                  <span>
                    {isZh
                      ? `已匹配 ${filtered.length} 项子系统`
                      : `${filtered.length} MATCHING NODES`}
                  </span>
                </LcarsBadge>
                <LcarsBadge tone="crimson">
                  <LcarsIcon icon={AlertTriangle} size="xs" />
                  <span>
                    {subsystems.filter((s) => s.health === "alert").length}{" "}
                    {isZh ? "项告警" : "ALERTS"}
                  </span>
                </LcarsBadge>
              </div>
              <LcarsAlertSwitch condition={condition} onChange={setCondition} locale={locale} />
            </div>
          }
        >
          {/* FILTER CONTROL BAR */}
          <section
            style={{
              borderColor: "var(--lcr-rule)",
              backgroundColor: "var(--lcr-bg-surface)",
            }}
            className="mb-5 space-y-3.5 rounded-[4px] border p-4"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
              <div className="min-w-0 md:col-span-5">
                <LcarsInput
                  label={isZh ? "检索子系统、代码或值更官" : "QUERY SUBSYSTEM, CODE OR OFFICER"}
                  code="FILTER"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isZh ? "如 SYS-2419 / 曲速 / 护盾..." : "e.g. SYS-2419, Warp, Shield..."
                  }
                />
              </div>

              <div className="min-w-0 md:col-span-7">
                <div className="lcr-mono mb-1.5 text-[10px] font-bold uppercase text-[var(--lcr-ink-muted)]">
                  {isZh ? "核心系统分类" : "SUBSYSTEM DOMAIN"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "all", label: isZh ? "全部" : "ALL", tone: "peach" as LcarsTone },
                      {
                        id: "propulsion",
                        label: isZh ? "曲速动力" : "PROPULSION",
                        tone: "amber" as LcarsTone,
                      },
                      {
                        id: "sensors",
                        label: isZh ? "传感星图" : "SENSORS",
                        tone: "sky" as LcarsTone,
                      },
                      {
                        id: "tactical",
                        label: isZh ? "战术护盾" : "TACTICAL",
                        tone: "crimson" as LcarsTone,
                      },
                      {
                        id: "core",
                        label: isZh ? "核心主控" : "CORE",
                        tone: "lavender" as LcarsTone,
                      },
                    ] as const
                  ).map((cat) => (
                    <LcarsPillButton
                      key={cat.id}
                      size="sm"
                      shape="pill"
                      tone={category === cat.id ? cat.tone : "outline"}
                      onClick={() => setCategory(cat.id)}
                    >
                      {cat.label}
                    </LcarsPillButton>
                  ))}
                </div>
              </div>
            </div>

            <div
              style={{ borderColor: "var(--lcr-rule-faint)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="lcr-mono mr-1 text-[10px] font-bold uppercase text-[var(--lcr-ink-muted)]">
                  {isZh ? "戒备状态：" : "STATUS:"}
                </span>
                {(
                  [
                    { id: "all", label: isZh ? "全部状态" : "ALL" },
                    { id: "nominal", label: isZh ? "标称" : "NOMINAL" },
                    { id: "caution", label: isZh ? "注意" : "CAUTION" },
                    { id: "alert", label: isZh ? "告警" : "ALERT" },
                    { id: "standby", label: isZh ? "待命" : "STANDBY" },
                  ] as const
                ).map((st) => (
                  <LcarsPillButton
                    key={st.id}
                    size="sm"
                    shape="block"
                    tone={
                      health === st.id
                        ? st.id === "all"
                          ? "peach"
                          : HEALTH_TONE[st.id]
                        : "outline"
                    }
                    onClick={() => setHealth(st.id)}
                  >
                    {st.label}
                  </LcarsPillButton>
                ))}
              </div>

              {query || category !== "all" || health !== "all" || deckRange !== "all" ? (
                <LcarsPillButton size="sm" tone="outline" shape="pill" onClick={resetFilters}>
                  <LcarsIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "清除筛选" : "RESET"}</span>
                </LcarsPillButton>
              ) : null}
            </div>
          </section>

          {/* DIRECTORY LIST + INSPECTOR */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
            {/* Left 8: Filtered Subsystems or Empty Recovery Panel */}
            <div className="min-w-0 space-y-3 lg:col-span-8">
              {filtered.length === 0 ? (
                <div
                  style={{
                    borderColor: "var(--lcr-amber)",
                    backgroundColor: "var(--lcr-bg-surface)",
                  }}
                  className="lcr-panel-boot flex min-w-0 flex-col items-center justify-center rounded-[4px] border border-dashed px-6 py-12 text-center"
                >
                  <div
                    style={{
                      backgroundColor: "var(--lcr-amber-soft)",
                      color: "var(--lcr-amber-text)",
                    }}
                    className="lcr-pill mb-3 inline-flex h-12 w-12 items-center justify-center"
                  >
                    <LcarsIcon icon={Search} size="lg" />
                  </div>
                  <h2 className="lcr-display text-xl font-bold text-[var(--lcr-ink)]">
                    {isZh ? "未匹配到符合条件的甲板子系统" : "NO MATCHING SHIPBOARD SUBSYSTEMS"}
                  </h2>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--lcr-ink-secondary)]">
                    {isZh
                      ? "当前甲板层级、核心域或关键字筛选组合返回空结果。请一键恢复全舰 24 层甲板遥测目录。"
                      : "The current deck tier, subsystem domain, and query combination returned zero active telemetry nodes."}
                  </p>
                  <div className="mt-5">
                    <LcarsPillButton tone="peach" shape="pill" onClick={resetFilters}>
                      <LcarsIcon icon={RefreshCw} size="xs" />
                      <span>{isZh ? "重置筛选并恢复全舰目录" : "RESTORE ALL DECK SUBSYSTEMS"}</span>
                    </LcarsPillButton>
                  </div>
                </div>
              ) : (
                filtered.map((item) => {
                  const tone = HEALTH_TONE[item.health];
                  const isSelected = inspected?.id === item.id;
                  return (
                    <article
                      key={item.id}
                      style={{
                        borderColor: isSelected ? `var(--lcr-${tone})` : "var(--lcr-rule)",
                        borderLeftColor: `var(--lcr-${tone})`,
                        backgroundColor: isSelected
                          ? "var(--lcr-bg-elevated)"
                          : "var(--lcr-bg-surface)",
                      }}
                      className="lcr-transition min-w-0 rounded-[4px] border border-l-[8px] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="lcr-mono text-[11px] font-bold text-[var(--lcr-amber-text)]">
                              {item.id}
                            </span>
                            <LcarsBadge tone="muted">
                              <span>DECK {String(item.deck).padStart(2, "0")}</span>
                            </LcarsBadge>
                            <LcarsBadge tone={tone} solid={item.health === "alert"}>
                              <span>{healthLabel(item.health)}</span>
                            </LcarsBadge>
                          </div>
                          <h3 className="lcr-display mt-1.5 text-lg font-bold text-[var(--lcr-ink)]">
                            {isZh ? item.nameZh : item.nameEn}
                          </h3>
                          <p className="mt-1 text-xs text-[var(--lcr-ink-secondary)]">
                            {isZh ? item.noteZh : item.noteEn}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                          <LcarsPillButton
                            size="sm"
                            shape="cap-left"
                            tone={isSelected ? "sky" : "outline"}
                            onClick={() => setSelectedId(item.id)}
                          >
                            <span>{isZh ? "检视" : "INSPECT"}</span>
                          </LcarsPillButton>
                          <LcarsPillButton
                            size="sm"
                            shape="cap-right"
                            tone={item.health === "standby" ? "peach" : "outline"}
                            onClick={() => toggleBypass(item.id)}
                          >
                            <LcarsIcon icon={Power} size="xs" />
                            <span>
                              {item.health === "standby"
                                ? isZh
                                  ? "恢复"
                                  : "ONLINE"
                                : isZh
                                  ? "隔离"
                                  : "BYPASS"}
                            </span>
                          </LcarsPillButton>
                        </div>
                      </div>

                      <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
                        <div className="min-w-0 sm:col-span-7">
                          <LcarsStatusBar
                            label={isZh ? "负载效率" : "EFFICIENCY"}
                            value={item.outputPct}
                            tone={tone}
                          />
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-5 sm:justify-end">
                          <span className="lcr-mono text-[11px] font-semibold text-[var(--lcr-sky-text)]">
                            {item.epsMw.toFixed(1)} MW
                          </span>
                          <span className="lcr-mono text-[11px] text-[var(--lcr-ink-muted)]">
                            {item.tempK} K
                          </span>
                          <span className="lcr-mono truncate text-[10px] text-[var(--lcr-ink-muted)]">
                            {isZh ? item.officerZh : item.officerEn}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>

            {/* Right 4: Live Diagnostic Inspector */}
            {inspected ? (
              <aside
                style={{
                  borderColor: "var(--lcr-rule-strong)",
                  backgroundColor: "var(--lcr-bg-surface)",
                }}
                className="min-w-0 space-y-4 rounded-[4px] border p-4 lg:col-span-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="lcr-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--lcr-peach-text)]">
                      {isZh ? "等线性节点诊断视窗" : "LIVE NODE INSPECTOR"}
                    </span>
                    <h2 className="lcr-display mt-1 text-xl font-bold text-[var(--lcr-ink)]">
                      {inspected.id}
                    </h2>
                  </div>
                  <LcarsIcon
                    icon={
                      inspected.category === "tactical"
                        ? Shield
                        : inspected.category === "sensors"
                          ? Radar
                          : inspected.category === "propulsion"
                            ? Activity
                            : Cpu
                    }
                    size="lg"
                    className="text-[var(--lcr-amber-text)]"
                  />
                </div>

                <div
                  style={{
                    backgroundColor: "var(--lcr-screen-bg)",
                    borderColor: "var(--lcr-screen-rule)",
                  }}
                  className="space-y-2.5 rounded-[4px] border p-3.5 text-[var(--lcr-screen-ink)]"
                >
                  <div className="lcr-display text-sm font-bold text-[var(--lcr-screen-peach)]">
                    {isZh ? inspected.nameZh : inspected.nameEn}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-[2px] bg-[var(--lcr-screen-surface)] p-2">
                      <div className="lcr-mono text-[9px] text-[var(--lcr-screen-muted)]">
                        {isZh ? "甲板位置" : "DECK"}
                      </div>
                      <div className="lcr-mono text-sm font-bold text-[var(--lcr-screen-sky)]">
                        DECK {String(inspected.deck).padStart(2, "0")}
                      </div>
                    </div>
                    <div className="rounded-[2px] bg-[var(--lcr-screen-surface)] p-2">
                      <div className="lcr-mono text-[9px] text-[var(--lcr-screen-muted)]">
                        {isZh ? "EPS 负载" : "EPS DRAW"}
                      </div>
                      <div className="lcr-mono text-sm font-bold text-[var(--lcr-screen-amber)]">
                        {inspected.epsMw.toFixed(1)} MW
                      </div>
                    </div>
                    <div className="rounded-[2px] bg-[var(--lcr-screen-surface)] p-2">
                      <div className="lcr-mono text-[9px] text-[var(--lcr-screen-muted)]">
                        {isZh ? "管路温度" : "THERMAL"}
                      </div>
                      <div className="lcr-mono text-sm font-bold text-[var(--lcr-screen-lavender)]">
                        {inspected.tempK} K
                      </div>
                    </div>
                    <div className="rounded-[2px] bg-[var(--lcr-screen-surface)] p-2">
                      <div className="lcr-mono text-[9px] text-[var(--lcr-screen-muted)]">
                        {isZh ? "输出占比" : "OUTPUT"}
                      </div>
                      <div className="lcr-mono text-sm font-bold text-[var(--lcr-screen-peach)]">
                        {inspected.outputPct}%
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="lcr-mono text-[10px] font-bold uppercase text-[var(--lcr-ink-muted)]">
                    {isZh ? "责任值更官" : "ASSIGNED OFFICER"}
                  </div>
                  <div className="text-sm font-semibold text-[var(--lcr-ink)]">
                    {isZh ? inspected.officerZh : inspected.officerEn}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--lcr-ink-secondary)]">
                    {isZh ? inspected.noteZh : inspected.noteEn}
                  </p>
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <LcarsPillButton
                    tone="amber"
                    shape="pill"
                    loading={recalibratingId === inspected.id}
                    onClick={() => runRecalibration(inspected.id)}
                    className="w-full"
                  >
                    <LcarsIcon icon={Wrench} size="xs" />
                    <span>
                      {recalibratingId === inspected.id
                        ? isZh
                          ? "执行等线性重校..."
                          : "RECALIBRATING NODE..."
                        : isZh
                          ? "运行等级-2 校准与清警"
                          : "RUN LEVEL-2 RECALIBRATION"}
                    </span>
                  </LcarsPillButton>
                  <LcarsPillButton
                    tone="outline"
                    shape="pill"
                    onClick={() => toggleBypass(inspected.id)}
                    className="w-full"
                  >
                    <LcarsIcon icon={Power} size="xs" />
                    <span>
                      {inspected.health === "standby"
                        ? isZh
                          ? "解除隔离并重新上线"
                          : "RESTORE TO ONLINE BUS"
                        : isZh
                          ? "切换辅助分流（待命隔离）"
                          : "ISOLATE TO AUXILIARY BYPASS"}
                    </span>
                  </LcarsPillButton>
                </div>
              </aside>
            ) : null}
          </div>
        </LcarsElbowFrame>
      </div>
    </div>
  );
}
