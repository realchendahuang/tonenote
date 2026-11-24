import {
  Activity,
  Anchor,
  Cpu,
  GitBranch,
  Layers,
  Play,
  Radio,
  ShieldCheck,
  Thermometer,
} from "lucide-react";
import * as React from "react";
import {
  AegisFacetMark,
  BlpButton,
  BlpCallout,
  BlpIcon,
  BlpPanel,
  BlpSegmentedControl,
  BlpTag,
} from "../primitives";

type DomainKey = "maritime" | "grid" | "coldchain";

interface DomainProfile {
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  objectsCount: string;
  linksCount: string;
  fusionLatency: string;
  confidence: string;
  alertNote: { zh: string; en: string };
  alertIntent: "primary" | "warning" | "success";
  nodes: { id: string; label: string; rid: string; status: "primary" | "success" | "warning" }[];
}

const DOMAIN_PROFILES: Record<DomainKey, DomainProfile> = {
  maritime: {
    title: { zh: "海运走廊传感器融合态势", en: "Maritime Corridor Sensor-Fusion Posture" },
    subtitle: {
      zh: "融合 AIS 航迹、港口泊位排程与货柜温控遥测，毫秒级追踪异常偏航。",
      en: "Fuses AIS vessel tracks, berth schedules, and container telemetry for sub-second anomaly triage.",
    },
    objectsCount: "48,920",
    linksCount: "312,440",
    fusionLatency: "14.2 ms",
    confidence: "99.4%",
    alertNote: {
      zh: "北太平洋航线检测到 2 艘货轮预计抵港延迟 > 4h，已自动重算冷链换装窗口。",
      en: "2 container vessels flagged > 4h ETA drift in North Pacific; cold-chain handoff windows recomputed.",
    },
    alertIntent: "warning",
    nodes: [
      { id: "n1", label: "MV-KESTREL", rid: "rid.vessel.8841", status: "primary" },
      { id: "n2", label: "BERTH-N04", rid: "rid.port.rot-04", status: "warning" },
      { id: "n3", label: "CONT-912A", rid: "rid.cargo.912a", status: "success" },
      { id: "n4", label: "AIS-RELAY", rid: "rid.feed.ais-09", status: "primary" },
    ],
  },
  grid: {
    title: { zh: "区域微电网负荷与拓扑工作台", en: "Regional Microgrid Load & Topology Suite" },
    subtitle: {
      zh: "实时聚合变电站母线遥测、风电出力预测与跨区联络线安全裕度。",
      en: "Aggregates substation telemetry, wind dispatch curves, and inter-tie thermal margins in real time.",
    },
    objectsCount: "112,640",
    linksCount: "894,110",
    fusionLatency: "9.8 ms",
    confidence: "99.8%",
    alertNote: {
      zh: "全部 14 座 220kV 变电站相角稳定，储能削峰策略已进入自动闭环状态。",
      en: "All 14 220kV substations nominal; battery peak-shaving dispatch operating in closed loop.",
    },
    alertIntent: "success",
    nodes: [
      { id: "n1", label: "SUB-WEST-02", rid: "rid.grid.sub-02", status: "success" },
      { id: "n2", label: "WIND-FARM-7", rid: "rid.gen.wf-07", status: "primary" },
      { id: "n3", label: "BESS-BANK-4", rid: "rid.stor.b4", status: "success" },
      { id: "n4", label: "TIE-LINE-11", rid: "rid.line.tl-11", status: "primary" },
    ],
  },
  coldchain: {
    title: { zh: "生物冷链合规与批次血缘监控", en: "Biologics Cold-Chain & Batch Lineage Ops" },
    subtitle: {
      zh: "按批次号关联温湿度记录仪、航空干冰舱与临床站点签收证明。",
      en: "Links lot identifiers across cryogenic loggers, air-freight manifests, and clinical receiving records.",
    },
    objectsCount: "26,410",
    linksCount: "168,900",
    fusionLatency: "18.6 ms",
    confidence: "99.6%",
    alertNote: {
      zh: "批次 LOT-409C 温控曲线全程保持在 -72.4°C ± 0.6°C 阈值区间内。",
      en: "Batch LOT-409C thermal profile verified within -72.4°C ± 0.6°C compliance corridor.",
    },
    alertIntent: "primary",
    nodes: [
      { id: "n1", label: "LOT-409C", rid: "rid.lot.409c", status: "primary" },
      { id: "n2", label: "CRYO-POD-18", rid: "rid.pod.cr18", status: "success" },
      { id: "n3", label: "HUB-ZRH-01", rid: "rid.hub.zrh01", status: "primary" },
      { id: "n4", label: "CLINIC-22", rid: "rid.site.cl22", status: "success" },
    ],
  },
};

export default function PalantirBlueprintLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [domain, setDomain] = React.useState<DomainKey>("maritime");
  const [selectedNodeId, setSelectedNodeId] = React.useState("n1");
  const [recomputing, setRecomputing] = React.useState(false);

  const profile = DOMAIN_PROFILES[domain];
  const activeNode = profile.nodes.find((n) => n.id === selectedNodeId) ?? profile.nodes[0];

  const handleDomainChange = (next: DomainKey) => {
    setDomain(next);
    setSelectedNodeId("n1");
  };

  const handleRecompute = () => {
    setRecomputing(true);
    window.setTimeout(() => setRecomputing(false), 500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--blp-bg)",
        color: "var(--blp-ink)",
        fontFamily: "var(--blp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Full-Bleed Blueprint Desktop Top Navigation Bar */}
      <nav
        style={{
          backgroundColor: "var(--blp-surface)",
          borderColor: "var(--blp-border)",
          boxShadow: "var(--blp-shadow-card)",
        }}
        className="border-b px-4 py-2 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2.5">
            <AegisFacetMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-semibold tracking-[-0.01em]">
                  {isZh ? "盾构本体工作台 · Aegis" : "Aegis Ontology Workbench"}
                </span>
                <span
                  style={{ color: "var(--blp-ink-muted)" }}
                  className="hidden text-[11px] sm:inline"
                >
                  / {isZh ? "传感器融合态势" : "Corridor Fusion"}
                </span>
                <BlpTag intent="success" dot>
                  {isZh ? "LIVE 实时融合" : "LIVE FUSION"}
                </BlpTag>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <BlpSegmentedControl
              ariaLabel={isZh ? "选择运行态势域" : "Select operational domain"}
              value={domain}
              onChange={handleDomainChange}
              options={[
                { value: "maritime", label: isZh ? "海运走廊" : "Maritime" },
                { value: "grid", label: isZh ? "能源微网" : "Power Grid" },
                { value: "coldchain", label: isZh ? "生物冷链" : "Cold Chain" },
              ]}
            />
            <BlpButton intent="primary" loading={recomputing} onClick={handleRecompute}>
              {!recomputing && <BlpIcon icon={Play} size="sm" />}
              {isZh ? "重算图谱" : "Recompute"}
            </BlpButton>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6 lg:px-8">
        {/* Main Split Hero & Live Ontology Preview */}
        <div className="grid gap-4 lg:grid-cols-12">
          <BlpPanel
            title={
              isZh ? "运行态势总览 · 实时本体引擎" : "Operational Posture · Live Ontology Engine"
            }
            rightElement={<BlpTag intent="primary">TIER-2 CLEARANCE</BlpTag>}
            className="lg:col-span-7"
            bodyClassName="space-y-4 p-4"
          >
            <div className="space-y-1.5">
              <h1 className="text-lg leading-tight font-semibold tracking-[-0.02em] sm:text-xl">
                {profile.title[isZh ? "zh" : "en"]}
              </h1>
              <p style={{ color: "var(--blp-ink-secondary)" }} className="text-xs leading-relaxed">
                {profile.subtitle[isZh ? "zh" : "en"]}
              </p>
            </div>
            {/* 4 Tabular KPI Cells */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  label: isZh ? "活跃本体对象" : "Active Objects",
                  value: profile.objectsCount,
                  tag: "+3.2%",
                  intent: "primary" as const,
                },
                {
                  label: isZh ? "关联边数量" : "Ontology Links",
                  value: profile.linksCount,
                  tag: "INDEXED",
                  intent: "default" as const,
                },
                {
                  label: isZh ? "融合延迟 p95" : "Fusion p95",
                  value: profile.fusionLatency,
                  tag: "NOMINAL",
                  intent: "success" as const,
                },
                {
                  label: isZh ? "数据置信度" : "Confidence",
                  value: profile.confidence,
                  tag: "SHA-256",
                  intent: "indigo" as const,
                },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  style={{
                    backgroundColor: "var(--blp-surface-code)",
                    borderColor: "var(--blp-border)",
                    borderRadius: "var(--blp-radius-sm)",
                  }}
                  className="min-w-0 space-y-1.5 border p-2.5"
                >
                  <div style={{ color: "var(--blp-ink-muted)" }} className="truncate text-[11px]">
                    {kpi.label}
                  </div>
                  <div
                    style={{ fontFamily: "var(--blp-font-mono)" }}
                    className="blp-tabular text-base font-semibold tracking-tight"
                  >
                    {kpi.value}
                  </div>
                  <BlpTag intent={kpi.intent}>{kpi.tag}</BlpTag>
                </div>
              ))}
            </div>

            <BlpCallout
              intent={profile.alertIntent}
              title={isZh ? "当前态势摘要" : "Operational Briefing"}
            >
              {profile.alertNote[isZh ? "zh" : "en"]}
            </BlpCallout>

            {/* Quick Action Strip */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <BlpButton intent="default" onClick={() => handleDomainChange("maritime")}>
                <BlpIcon icon={Anchor} size="sm" />
                {isZh ? "航迹融合" : "AIS Fusion"}
              </BlpButton>
              <BlpButton intent="default" onClick={() => handleDomainChange("grid")}>
                <BlpIcon icon={Activity} size="sm" />
                {isZh ? "母线遥测" : "Grid Load"}
              </BlpButton>
              <BlpButton intent="default" onClick={() => handleDomainChange("coldchain")}>
                <BlpIcon icon={Thermometer} size="sm" />
                {isZh ? "冷链溯源" : "Thermal Audit"}
              </BlpButton>
            </div>
          </BlpPanel>

          {/* Right Interactive Mini Ontology Graph */}
          <BlpPanel
            title={isZh ? "交互式实体关系预览" : "Interactive Entity Graph Preview"}
            rightElement={<BlpTag intent="indigo">{activeNode.rid}</BlpTag>}
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-3.5"
          >
            <div
              style={{
                backgroundColor: "var(--blp-surface-code)",
                borderColor: "var(--blp-border)",
                borderRadius: "var(--blp-radius-sm)",
                boxShadow: "var(--blp-shadow-inset)",
              }}
              className="border p-2"
            >
              <svg
                viewBox="0 0 280 140"
                className="h-36 w-full"
                role="img"
                aria-label="Ontology graph"
              >
                <line
                  x1="0"
                  y1="35"
                  x2="280"
                  y2="35"
                  stroke="var(--blp-grid-line)"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="70"
                  x2="280"
                  y2="70"
                  stroke="var(--blp-grid-line)"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="105"
                  x2="280"
                  y2="105"
                  stroke="var(--blp-grid-line)"
                  strokeWidth="1"
                />
                <line
                  x1="60"
                  y1="70"
                  x2="140"
                  y2="34"
                  stroke="var(--blp-border-strong)"
                  strokeWidth="1.4"
                />
                <line
                  x1="60"
                  y1="70"
                  x2="140"
                  y2="106"
                  stroke="var(--blp-border-strong)"
                  strokeWidth="1.4"
                />
                <line
                  x1="140"
                  y1="34"
                  x2="224"
                  y2="70"
                  stroke="var(--blp-primary-ink)"
                  strokeWidth="1.6"
                />
                <line
                  x1="140"
                  y1="106"
                  x2="224"
                  y2="70"
                  stroke="var(--blp-success-ink)"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
                {[
                  { node: profile.nodes[0], x: 60, y: 70 },
                  { node: profile.nodes[1], x: 140, y: 34 },
                  { node: profile.nodes[2], x: 140, y: 106 },
                  { node: profile.nodes[3], x: 224, y: 70 },
                ].map(({ node, x, y }) => {
                  const isSel = node.id === activeNode.id;
                  const strokeVar =
                    node.status === "warning"
                      ? "var(--blp-warning)"
                      : node.status === "success"
                        ? "var(--blp-success)"
                        : "var(--blp-primary)";
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x - 38}
                        y={y - 16}
                        width="76"
                        height="32"
                        rx="3"
                        fill={isSel ? "var(--blp-surface-elevated)" : "var(--blp-surface)"}
                        stroke={isSel ? "var(--blp-border-focus)" : strokeVar}
                        strokeWidth={isSel ? "2" : "1.2"}
                      />
                      <text
                        x={x}
                        y={y + 3}
                        textAnchor="middle"
                        fill="var(--blp-ink)"
                        fontSize="9"
                        fontWeight="600"
                        fontFamily="var(--blp-font-mono)"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {profile.nodes.map((n) => (
                <BlpTag
                  key={n.id}
                  intent={n.status}
                  interactive
                  selected={n.id === activeNode.id}
                  onClick={() => setSelectedNodeId(n.id)}
                >
                  {n.label}
                </BlpTag>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--blp-surface-elevated)",
                borderColor: "var(--blp-border)",
                borderRadius: "var(--blp-radius-sm)",
              }}
              className="flex items-center justify-between gap-2 border px-2.5 py-2 text-xs"
            >
              <span style={{ color: "var(--blp-ink-secondary)" }}>
                {isZh ? "选中节点" : "Selected Node"}: <strong>{activeNode.label}</strong>
              </span>
              <span
                style={{ color: "var(--blp-primary-ink)", fontFamily: "var(--blp-font-mono)" }}
                className="text-[11px]"
              >
                {activeNode.rid}
              </span>
            </div>
          </BlpPanel>
        </div>

        {/* Bottom Architectural Capabilities */}
        <div
          style={{
            backgroundColor: "var(--blp-surface)",
            borderColor: "var(--blp-border)",
            borderRadius: "var(--blp-radius-md)",
            boxShadow: "var(--blp-shadow-card)",
          }}
          className="grid gap-3 border p-3.5 sm:grid-cols-3"
        >
          {[
            {
              icon: Layers,
              title: isZh ? "30px 桌面级控件密度" : "30px Desktop Control Density",
              desc: isZh
                ? "微斜面按钮与内凹输入槽清晰划分操作层与数据层。"
                : "Beveled buttons and inset inputs separate action controls from read-only telemetry.",
            },
            {
              icon: GitBranch,
              title: isZh ? "端到端本体血缘可追溯" : "End-to-End Lineage Provenance",
              desc: isZh
                ? "每个衍生指标均附带不可变 SHA-256 上游流水线摘要。"
                : "Every derived object carries immutable SHA-256 upstream pipeline hashes.",
            },
            {
              icon: ShieldCheck,
              title: isZh ? "列级密级标记与访问审计" : "Column-Level Markings & Audit",
              desc: isZh
                ? "细粒度安全标签与不可变查询审计日志贯穿暗室态势台与日间审阅端。"
                : "Fine-grained security markings and immutable query audit logs enforced across every analyst session.",
            },
          ].map((feat) => (
            <div key={feat.title} className="flex min-w-0 items-start gap-2.5">
              <span
                style={{
                  backgroundColor: "var(--blp-primary-soft)",
                  color: "var(--blp-primary-ink)",
                  borderRadius: "var(--blp-radius-sm)",
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
              >
                <BlpIcon icon={feat.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold">{feat.title}</div>
                <p style={{ color: "var(--blp-ink-muted)" }} className="mt-0.5 text-[11px]">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle status footer */}
        <div
          style={{ color: "var(--blp-ink-muted)", fontFamily: "var(--blp-font-mono)" }}
          className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px]"
        >
          <span className="inline-flex items-center gap-1.5">
            <BlpIcon icon={Radio} size="xs" />
            AEGIS-ONTOLOGY-ENGINE v5.4 · CLUSTER-NORTH
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BlpIcon icon={Cpu} size="xs" />
            FRAME 16.6ms · ZERO-BOUNCE
          </span>
        </div>
      </div>
    </div>
  );
}
