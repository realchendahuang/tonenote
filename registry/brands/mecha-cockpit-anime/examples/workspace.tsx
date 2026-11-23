import { Cpu, RotateCcw, Search, ShieldAlert } from "lucide-react";
import * as React from "react";
import {
  MchAlertSwitcher,
  MchBadge,
  MchBanner,
  MchButton,
  MchFrame,
  MchIcon,
  MchInput,
  MchTabs,
  mchAlertClass,
  type MchAlertMode,
  type MchBadgeTone,
  type MchLocale,
} from "../primitives";

type SubsystemGroup = "all" | "neural" | "reactor" | "barrier";

interface SubsystemNode {
  id: string;
  code: string;
  name: { zh: string; en: string };
  group: Exclude<SubsystemGroup, "all">;
  coreOwner: "KAGURA-01" | "TSUKIMI-02" | "HIKARI-03";
  loadPct: number;
  tempC: number;
  tone: MchBadgeTone;
  status: { zh: string; en: string };
  detail: { zh: string; en: string };
}

const SUBSYSTEMS: SubsystemNode[] = [
  {
    id: "sub-1",
    code: "NRL-01",
    name: { zh: "A10 神经同步中继总线", en: "A10 Neural Harmonic Relay" },
    group: "neural",
    coreOwner: "TSUKIMI-02",
    loadPct: 72,
    tempC: 37,
    tone: "sync",
    status: { zh: "相位锁定", en: "LOCKED" },
    detail: {
      zh: "维持驾驶员与机甲脊柱光缆双通道零延迟反馈，当前谐波偏移控制在 +1.2° 以内。",
      en: "Maintains zero-latency optical feedback between pilot plug and dorsal spine within +1.2 deg drift.",
    },
  },
  {
    id: "sub-2",
    code: "RCT-04",
    name: { zh: "外部主脐带供电整流器", en: "Umbilical Power Rectifier" },
    group: "reactor",
    coreOwner: "KAGURA-01",
    loadPct: 84,
    tempC: 68,
    tone: "amber",
    status: { zh: "高载运行", en: "HIGH LOAD" },
    detail: {
      zh: "输出 418.4 MW 高压直流至主驱动臂，断缆瞬间可在 14 ms 内无缝切换内部核电池。",
      en: "Supplies 418.4 MW DC to primary actuators with 14 ms automatic cutoff to internal cell.",
    },
  },
  {
    id: "sub-3",
    code: "BRR-07",
    name: { zh: "右舷 B-02 蜂巢力场发生器", en: "Starboard B-02 Hex Emitter" },
    group: "barrier",
    coreOwner: "HIKARI-03",
    loadPct: 96,
    tempC: 94,
    tone: "vermilion",
    status: { zh: "热负载告警", en: "OVERHEAT" },
    detail: {
      zh: "右舷蜂巢阻隔单元承受定向冲击后完整度降至 44%，建议切换备用冷却回路并限制相位增益。",
      en: "Starboard hex barrier dropped to 44% integrity after directional surge; engage auxiliary coolant loop.",
    },
  },
  {
    id: "sub-4",
    code: "NRL-09",
    name: { zh: "双目全向光幕投影阵列", en: "360° Cockpit Optical Dome" },
    group: "neural",
    coreOwner: "TSUKIMI-02",
    loadPct: 58,
    tempC: 42,
    tone: "cyan",
    status: { zh: "清晰标定", en: "CALIBRATED" },
    detail: {
      zh: "无死角投射外部装甲视角与 JIS 战术矢量标尺，强光条件下自动抑制眩光溢出。",
      en: "Projects unobstructed exterior optical horizon and collimated JIS range reticles with anti-glare clamp.",
    },
  },
  {
    id: "sub-5",
    code: "RCT-12",
    name: { zh: "液态冷却剂循环泵组", en: "Primary Coolant Pump Array" },
    group: "reactor",
    coreOwner: "KAGURA-01",
    loadPct: 64,
    tempC: 49,
    tone: "sync",
    status: { zh: "循环正常", en: "NOMINAL" },
    detail: {
      zh: "双冗余散热管网保持核心反应槽温度恒定，备用泵处于热待命状态。",
      en: "Dual-redundant coolant loops regulate reactor core temperature with hot standby pump armed.",
    },
  },
];

export default function MechaCockpitAnimeWorkspace({ locale = "zh" }: { locale?: MchLocale }) {
  const isZh = locale === "zh";
  const [alertMode, setAlertMode] = React.useState<MchAlertMode>("amber");
  const [group, setGroup] = React.useState<SubsystemGroup>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("sub-3");

  const filtered = SUBSYSTEMS.filter((item) => {
    const matchGroup = group === "all" || item.group === group;
    const q = query.trim().toLowerCase();
    const matchQuery =
      q.length === 0 ||
      item.code.toLowerCase().includes(q) ||
      item.coreOwner.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q);
    return matchGroup && matchQuery;
  });

  const activeNode = filtered.find((s) => s.id === selectedId) ?? filtered[0] ?? SUBSYSTEMS[0];

  const handleReset = () => {
    setGroup("all");
    setQuery("");
    setSelectedId("sub-1");
  };

  return (
    <div className={`mch-root ${mchAlertClass(alertMode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <MchFrame active hazard>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="mch-mono text-[11px] font-bold tracking-[0.14em] text-[var(--mch-alert-text)] uppercase">
                AIGIS-07 // TRI-CORE CONSENSUS & SUBSYSTEM LEDGER
              </div>
              <h1 className="mch-display mt-1 text-[23px] font-bold text-[var(--mch-ink)] uppercase sm:text-[27px]">
                {isZh ? "三重超算合议与机甲子系统台账" : "Tri-Core Consensus & Subsystem Ledger"}
              </h1>
            </div>
            <MchAlertSwitcher mode={alertMode} onChange={setAlertMode} locale={locale} />
          </div>
          <div className="mt-4">
            <MchBanner
              code="CONSENSUS // 3-NODE"
              jp="三重演算合議"
              zh="KAGURA-01 批准 · TSUKIMI-02 批准 · HIKARI-03 护盾预警"
              en="KAGURA-01 APPROVE · TSUKIMI-02 APPROVE · HIKARI-03 BARRIER ADVISORY"
              statusLabel="2/3 NOMINAL"
              tone="amber"
              locale={locale}
            />
          </div>
        </MchFrame>

        {/* Filter Toolbar */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <MchTabs
            value={group}
            onChange={setGroup}
            items={[
              { id: "all", label: isZh ? "全部节点" : "ALL" },
              { id: "neural", label: isZh ? "神经总线" : "NEURAL" },
              { id: "reactor", label: isZh ? "动力反应" : "REACTOR" },
              { id: "barrier", label: isZh ? "蜂巢护盾" : "BARRIER" },
            ]}
          />
          <div className="flex min-w-0 flex-1 items-end gap-2 md:max-w-[360px]">
            <div className="min-w-0 flex-1">
              <MchInput
                id="mch-sub-search"
                label={isZh ? "检索代码或核心" : "FILTER NODE OR CORE"}
                placeholder={isZh ? "例如 BRR-07 / HIKARI" : "e.g. BRR-07 / HIKARI"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <MchButton variant="outline" onClick={handleReset} className="shrink-0">
              <MchIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "复位" : "RESET"}</span>
            </MchButton>
          </div>
        </div>

        {/* Table + Live Node Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <MchFrame>
              {filtered.length === 0 ? (
                <div className="mch-chamber flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <MchIcon icon={Search} size="lg" className="text-[var(--mch-ink-muted)]" />
                  <div className="mch-display text-[17px] font-bold text-[var(--mch-ink)] uppercase">
                    {isZh ? "未检出匹配子系统节点" : "NO SUBSYSTEM NODES FOUND"}
                  </div>
                  <p className="max-w-[40ch] text-[13px] text-[var(--mch-ink-muted)]">
                    {isZh
                      ? "请重置分组或检索关键词以恢复全部三重超算监控条目。"
                      : "Reset the active group or search query to restore all tri-core telemetry entries."}
                  </p>
                  <MchButton variant="primary" onClick={handleReset}>
                    {isZh ? "复位监控列表" : "RESET FILTERS"}
                  </MchButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[var(--mch-border)]">
                        <th className="mch-mono px-3 py-2 text-[10.5px] font-bold tracking-[0.1em] text-[var(--mch-ink-muted)] uppercase">
                          NODE
                        </th>
                        <th className="mch-mono px-3 py-2 text-[10.5px] font-bold tracking-[0.1em] text-[var(--mch-ink-muted)] uppercase">
                          {isZh ? "子系统" : "SUBSYSTEM"}
                        </th>
                        <th className="mch-mono px-3 py-2 text-[10.5px] font-bold tracking-[0.1em] text-[var(--mch-ink-muted)] uppercase">
                          {isZh ? "主控核心" : "CORE"}
                        </th>
                        <th className="mch-mono px-3 py-2 text-[10.5px] font-bold tracking-[0.1em] text-[var(--mch-ink-muted)] uppercase">
                          {isZh ? "负载" : "LOAD"}
                        </th>
                        <th className="mch-mono px-3 py-2 text-[10.5px] font-bold tracking-[0.1em] text-[var(--mch-ink-muted)] uppercase">
                          {isZh ? "温升" : "TEMP"}
                        </th>
                        <th className="mch-mono px-3 py-2 text-[10.5px] font-bold tracking-[0.1em] text-[var(--mch-ink-muted)] uppercase">
                          {isZh ? "状态" : "STATE"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((node) => {
                        const selected = node.id === activeNode.id;
                        return (
                          <tr
                            key={node.id}
                            onClick={() => setSelectedId(node.id)}
                            className={`mch-transition cursor-pointer border-b border-[var(--mch-border-faint)] ${
                              selected
                                ? "bg-[var(--mch-bg-active)]"
                                : "hover:bg-[var(--mch-bg-surface)]"
                            }`}
                          >
                            <td className="mch-mono px-3 py-2.5 text-[12px] font-bold text-[var(--mch-alert-text)]">
                              {node.code}
                            </td>
                            <td className="px-3 py-2.5 text-[13px] font-semibold text-[var(--mch-ink)]">
                              {node.name[isZh ? "zh" : "en"]}
                            </td>
                            <td className="mch-mono px-3 py-2.5 text-[11.5px] text-[var(--mch-ink-sub)]">
                              {node.coreOwner}
                            </td>
                            <td className="mch-mono px-3 py-2.5 text-[12px] font-bold text-[var(--mch-ink)]">
                              {node.loadPct}%
                            </td>
                            <td className="mch-mono px-3 py-2.5 text-[12px] text-[var(--mch-ink-sub)]">
                              {node.tempC}°C
                            </td>
                            <td className="px-3 py-2.5">
                              <MchBadge tone={node.tone}>
                                {node.status[isZh ? "zh" : "en"]}
                              </MchBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </MchFrame>
          </div>

          <div className="min-w-0 lg:col-span-4">
            <MchFrame active hazard={activeNode.tone === "vermilion"}>
              <div className="flex items-center justify-between gap-2">
                <span className="mch-mono text-[11px] font-bold tracking-[0.12em] text-[var(--mch-alert-text)] uppercase">
                  {activeNode.code} · {activeNode.coreOwner}
                </span>
                <MchBadge tone={activeNode.tone}>{activeNode.status[isZh ? "zh" : "en"]}</MchBadge>
              </div>
              <h2 className="mch-display mt-2 text-[19px] font-bold text-[var(--mch-ink)] uppercase">
                {activeNode.name[isZh ? "zh" : "en"]}
              </h2>
              <p className="mt-2 text-[13px] leading-[1.6] text-[var(--mch-ink-sub)]">
                {activeNode.detail[isZh ? "zh" : "en"]}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--mch-border-faint)] pt-4">
                <div className="mch-deck p-2.5">
                  <div className="mch-mono text-[10px] text-[var(--mch-ink-muted)] uppercase">
                    {isZh ? "通道负载" : "BUS LOAD"}
                  </div>
                  <div className="mch-mono mt-0.5 text-[16px] font-bold text-[var(--mch-ink)]">
                    {activeNode.loadPct}%
                  </div>
                </div>
                <div className="mch-deck p-2.5">
                  <div className="mch-mono text-[10px] text-[var(--mch-ink-muted)] uppercase">
                    {isZh ? "核心温度" : "CORE TEMP"}
                  </div>
                  <div className="mch-mono mt-0.5 flex items-center gap-1 text-[16px] font-bold text-[var(--mch-alert-text)]">
                    <MchIcon icon={activeNode.tone === "vermilion" ? ShieldAlert : Cpu} size="xs" />
                    <span>{activeNode.tempC}°C</span>
                  </div>
                </div>
              </div>
            </MchFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
