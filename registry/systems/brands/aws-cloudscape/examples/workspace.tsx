import {
  Activity,
  BookOpen,
  Database,
  Filter,
  Globe,
  HelpCircle,
  Menu,
  PanelBottom,
  PanelRight,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Server,
  Shield,
  Square,
  Tag,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CldBreadcrumbs,
  CldButton,
  CldContainer,
  CldFlashbar,
  type CldFlashTone,
  CldIcon,
  CldKeyValuePairs,
  CldStatusIndicator,
  type CldStatusType,
  StrataGridMark,
} from "../primitives";

interface ComputeInstance {
  id: string;
  name: string;
  type: string;
  az: string;
  ip: string;
  dns: string;
  vpc: string;
  iam: string;
  cpu: number;
  mem: number;
  cpuHistory: number[];
  status: CldStatusType;
  sg: string;
  tags: Array<{ k: string; v: string }>;
}

const INITIAL_INSTANCES: ComputeInstance[] = [
  {
    id: "sg-09a4f2c1",
    name: "checkout-api-prod-01",
    type: "c7g.2xlarge",
    az: "us-east-1a",
    ip: "10.24.12.104",
    dns: "ip-10-24-12-104.internal",
    vpc: "vpc-0a91f4c2",
    iam: "role/checkout-api-exec",
    cpu: 38,
    mem: 61,
    cpuHistory: [28, 34, 31, 40, 36, 42, 38],
    status: "running",
    sg: "sg-prod-web-01",
    tags: [
      { k: "owner", v: "platform-core" },
      { k: "env", v: "production" },
      { k: "tier", v: "edge-api" },
    ],
  },
  {
    id: "sg-07c2e19b",
    name: "ledger-worker-prod-02",
    type: "m7i.4xlarge",
    az: "us-east-1b",
    ip: "10.24.18.42",
    dns: "ip-10-24-18-42.internal",
    vpc: "vpc-0a91f4c2",
    iam: "role/ledger-worker-exec",
    cpu: 84,
    mem: 79,
    cpuHistory: [62, 68, 74, 79, 86, 82, 84],
    status: "warning",
    sg: "sg-prod-worker-04",
    tags: [
      { k: "owner", v: "payments-eng" },
      { k: "env", v: "production" },
    ],
  },
  {
    id: "sg-04b8d0aa",
    name: "search-indexer-03",
    type: "r7g.2xlarge",
    az: "us-east-1c",
    ip: "10.24.22.19",
    dns: "ip-10-24-22-19.internal",
    vpc: "vpc-0a91f4c2",
    iam: "role/search-indexer-ro",
    cpu: 24,
    mem: 52,
    cpuHistory: [18, 22, 26, 21, 25, 23, 24],
    status: "running",
    sg: "sg-prod-search-02",
    tags: [
      { k: "owner", v: "discovery-ops" },
      { k: "env", v: "production" },
    ],
  },
  {
    id: "sg-01f9c73e",
    name: "batch-replay-canary",
    type: "c7g.xlarge",
    az: "us-east-1a",
    ip: "10.24.30.88",
    dns: "ip-10-24-30-88.internal",
    vpc: "vpc-0a91f4c2",
    iam: "role/batch-replay-job",
    cpu: 0,
    mem: 0,
    cpuHistory: [4, 2, 0, 0, 0, 0, 0],
    status: "stopped",
    sg: "sg-staging-batch",
    tags: [
      { k: "owner", v: "data-infra" },
      { k: "env", v: "staging" },
    ],
  },
];

interface PropertyToken {
  id: string;
  key: "state" | "az" | "type";
  value: string;
}

const SUGGESTED_TOKENS: PropertyToken[] = [
  { id: "state=running", key: "state", value: "running" },
  { id: "state=warning", key: "state", value: "warning" },
  { id: "state=stopped", key: "state", value: "stopped" },
  { id: "az=us-east-1a", key: "az", value: "us-east-1a" },
  { id: "az=us-east-1b", key: "az", value: "us-east-1b" },
  { id: "type=c7g.2xlarge", key: "type", value: "c7g.2xlarge" },
];

export default function CloudscapeWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navOpen, setNavOpen] = React.useState(true);
  const [helpOpen, setHelpOpen] = React.useState(false);
  const [activeNav, setActiveNav] = React.useState<"instances" | "volumes" | "vpcs" | "iam">(
    "instances"
  );
  const [instances, setInstances] = React.useState<ComputeInstance[]>(INITIAL_INSTANCES);
  const [query, setQuery] = React.useState("");
  const [tokens, setTokens] = React.useState<PropertyToken[]>([]);
  const [selectedId, setSelectedId] = React.useState("sg-09a4f2c1");
  const [splitOpen, setSplitOpen] = React.useState(true);
  const [splitPos, setSplitPos] = React.useState<"bottom" | "side">("bottom");
  const [splitTab, setSplitTab] = React.useState<"details" | "security" | "monitoring" | "tags">(
    "details"
  );
  const [metricRange, setMetricRange] = React.useState<"1h" | "6h" | "24h">("1h");
  const [compact, setCompact] = React.useState(false);
  const [newTagKey, setNewTagKey] = React.useState("");
  const [newTagVal, setNewTagVal] = React.useState("");

  const [flashes, setFlashes] = React.useState<
    Array<{ id: string; tone: CldFlashTone; title: string; message: string }>
  >([
    {
      id: "init-warn",
      tone: "warning",
      title: isZh ? "实例 sg-07c2e19b CPU 告警" : "Instance sg-07c2e19b CPU Alert",
      message: isZh
        ? "us-east-1b 账务处理节点 CPU 持续达到 84%，可在下方表格选中并在 Split Panel 查看实时曲线。"
        : "us-east-1b ledger worker reached 84% CPU; select row to inspect live Split Panel telemetry.",
    },
  ]);

  const pushFlash = (tone: CldFlashTone, title: string, message: string) => {
    setFlashes((prev) => [{ id: `f-${Date.now()}`, tone, title, message }, ...prev.slice(0, 2)]);
  };

  const toggleToken = (tok: PropertyToken) => {
    setTokens((prev) =>
      prev.some((t) => t.id === tok.id) ? prev.filter((t) => t.id !== tok.id) : [...prev, tok]
    );
  };

  const filtered = instances.filter((row) => {
    const matchesText =
      !query.trim() ||
      row.name.toLowerCase().includes(query.toLowerCase()) ||
      row.id.toLowerCase().includes(query.toLowerCase()) ||
      row.az.toLowerCase().includes(query.toLowerCase()) ||
      row.type.toLowerCase().includes(query.toLowerCase());
    const matchesTokens = tokens.every((tok) => {
      if (tok.key === "state") return row.status === tok.value;
      if (tok.key === "az") return row.az === tok.value;
      return row.type === tok.value;
    });
    return matchesText && matchesTokens;
  });

  const selected = instances.find((r) => r.id === selectedId) ?? instances[0];

  const statusLabel = (st: CldStatusType) => {
    if (st === "running") return isZh ? "运行中" : "Running";
    if (st === "warning") return isZh ? "高负载" : "High Load";
    if (st === "stopped") return isZh ? "已停止" : "Stopped";
    if (st === "info") return isZh ? "重启中" : "Rebooting";
    return st;
  };

  const mutateInstanceState = (action: "start" | "stop" | "reboot") => {
    if (action === "start") {
      setInstances((prev) =>
        prev.map((item) =>
          item.id === selected.id
            ? {
                ...item,
                status: "running",
                cpu: 32,
                mem: 54,
                cpuHistory: [10, 18, 25, 30, 34, 31, 32],
              }
            : item
        )
      );
      pushFlash(
        "success",
        isZh ? "实例已启动" : "Instance Started",
        isZh
          ? `${selected.name} (${selected.id}) 已进入运行态。`
          : `${selected.name} (${selected.id}) transitioned to running.`
      );
    } else if (action === "stop") {
      setInstances((prev) =>
        prev.map((item) =>
          item.id === selected.id
            ? { ...item, status: "stopped", cpu: 0, mem: 0, cpuHistory: [12, 6, 0, 0, 0, 0, 0] }
            : item
        )
      );
      pushFlash(
        "info",
        isZh ? "实例已停止" : "Instance Stopped",
        isZh
          ? `${selected.name} (${selected.id}) 已完成优雅停机并释放计算槽位。`
          : `${selected.name} (${selected.id}) gracefully drained and stopped.`
      );
    } else {
      setInstances((prev) =>
        prev.map((item) =>
          item.id === selected.id
            ? {
                ...item,
                status: "running",
                cpu: 26,
                mem: 48,
                cpuHistory: [78, 45, 14, 19, 24, 28, 26],
              }
            : item
        )
      );
      pushFlash(
        "success",
        isZh ? "实例已重启" : "Instance Rebooted",
        isZh
          ? `${selected.name} (${selected.id}) 已完成滚动重启，CPU 回落至 26%。`
          : `${selected.name} (${selected.id}) completed soft reboot; CPU stabilized at 26%.`
      );
    }
  };

  const handleLaunchNew = () => {
    const suffix = Math.floor(1000 + Math.random() * 8999).toString(16);
    const id = `sg-0${suffix}e4`;
    const nextInst: ComputeInstance = {
      id,
      name: `edge-worker-prod-0${instances.length + 1}`,
      type: "c7g.2xlarge",
      az: "us-east-1a",
      ip: `10.24.16.${60 + instances.length}`,
      dns: `ip-10-24-16-${60 + instances.length}.internal`,
      vpc: "vpc-0a91f4c2",
      iam: "role/edge-worker-exec",
      cpu: 18,
      mem: 36,
      cpuHistory: [12, 16, 20, 19, 17, 18, 18],
      status: "running",
      sg: "sg-prod-web-01",
      tags: [
        { k: "owner", v: "platform-core" },
        { k: "env", v: "production" },
      ],
    };
    setInstances((prev) => [nextInst, ...prev]);
    setSelectedId(id);
    setSplitOpen(true);
    pushFlash(
      "success",
      isZh ? "新计算实例已启动" : "New Instance Launched",
      isZh
        ? `已创建 ${nextInst.name} (${nextInst.id}) 并挂载至 us-east-1a。`
        : `Provisioned ${nextInst.name} (${nextInst.id}) in us-east-1a.`
    );
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTagKey.trim() || !newTagVal.trim()) return;
    setInstances((prev) =>
      prev.map((item) =>
        item.id === selected.id
          ? { ...item, tags: [...item.tags, { k: newTagKey.trim(), v: newTagVal.trim() }] }
          : item
      )
    );
    pushFlash(
      "info",
      isZh ? "标签已写入" : "Tag Attached",
      `${selected.id} · ${newTagKey.trim()}=${newTagVal.trim()}`
    );
    setNewTagKey("");
    setNewTagVal("");
  };

  const navLabels: Record<typeof activeNav, { zh: string; en: string }> = {
    instances: { zh: "计算实例", en: "Instances" },
    volumes: { zh: "块存储卷", en: "Block Volumes" },
    vpcs: { zh: "VPC 子网", en: "VPC Subnets" },
    iam: { zh: "安全组", en: "Security Groups" },
  };

  const chartSeries = React.useMemo(() => {
    const mult = metricRange === "1h" ? 1 : metricRange === "6h" ? 0.92 : 0.85;
    return selected.cpuHistory.map((v, i) =>
      Math.max(0, Math.min(100, Math.round(v * mult + (i % 2 === 0 ? 3 : -2))))
    );
  }, [selected.cpuHistory, metricRange]);

  const sparkPath = chartSeries
    .map((val, idx) => {
      const x = 12 + (idx / (chartSeries.length - 1)) * 276;
      const y = 78 - (val / 100) * 66;
      return `${idx === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");

  const renderSplitPanel = () => (
    <CldContainer
      className="cld-drawer-in min-w-0"
      title={
        <span className="flex flex-wrap items-center gap-2">
          <span>{selected.name}</span>
          <span
            style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-ink-muted)" }}
            className="text-xs font-normal"
          >
            ({selected.id})
          </span>
        </span>
      }
      subtitle={
        splitPos === "side"
          ? isZh
            ? "Split Panel · 右侧停靠模式"
            : "Split Panel · Side Dock"
          : isZh
            ? "Split Panel · 底部停靠模式"
            : "Split Panel · Bottom Dock"
      }
      actions={
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setSplitPos((p) => (p === "bottom" ? "side" : "bottom"))}
            title={isZh ? "切换底部/右侧分栏位置" : "Toggle bottom/side split position"}
            style={{
              backgroundColor: "var(--cld-surface)",
              color: "var(--cld-ink-secondary)",
              border: "1px solid var(--cld-border)",
              borderRadius: "var(--cld-radius-sm)",
            }}
            className="cld-focus-ring inline-flex h-6 cursor-pointer items-center gap-1 px-2 text-[10px] font-bold"
          >
            <CldIcon icon={splitPos === "bottom" ? PanelRight : PanelBottom} size="xs" />
            <span>
              {splitPos === "bottom" ? (isZh ? "停靠右侧" : "Side") : isZh ? "停靠底部" : "Bottom"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSplitOpen(false)}
            aria-label={isZh ? "关闭分栏" : "Close Split Panel"}
            style={{ color: "var(--cld-ink-muted)" }}
            className="cld-focus-ring cursor-pointer rounded-[4px] p-1"
          >
            <CldIcon icon={X} size="xs" />
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--cld-border)] pb-2.5">
          {(
            [
              { id: "details", label: isZh ? "基础详情" : "Details" },
              { id: "security", label: isZh ? "安全组" : "Security" },
              { id: "monitoring", label: isZh ? "实时监控" : "Monitoring" },
              {
                id: "tags",
                label: isZh ? `标签 (${selected.tags.length})` : `Tags (${selected.tags.length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSplitTab(tab.id)}
              style={{
                backgroundColor: splitTab === tab.id ? "var(--cld-blue)" : "var(--cld-surface)",
                color: splitTab === tab.id ? "var(--cld-ink-on-blue)" : "var(--cld-ink-secondary)",
                border: "1px solid var(--cld-border)",
                borderRadius: "var(--cld-radius-pill)",
              }}
              className="cld-btn-motion cld-focus-ring cursor-pointer px-2.5 py-1 text-[11px] font-bold"
            >
              {tab.label}
            </button>
          ))}
        </div>

        {splitTab === "details" ? (
          <CldKeyValuePairs
            columns={splitPos === "side" ? 2 : 3}
            items={[
              { label: isZh ? "私有 IPv4" : "Private IPv4", value: selected.ip, mono: true },
              { label: isZh ? "实例规格" : "Instance Type", value: selected.type, mono: true },
              { label: isZh ? "可用区" : "Availability Zone", value: selected.az, mono: true },
              { label: isZh ? "所属 VPC" : "VPC ID", value: selected.vpc, mono: true },
              { label: isZh ? "内部 DNS" : "Private DNS", value: selected.dns, mono: true },
              { label: isZh ? "IAM 实例配置" : "IAM Profile", value: selected.iam, mono: true },
            ]}
          />
        ) : splitTab === "security" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-bold">
                <CldIcon icon={Shield} size="xs" />
                <span style={{ fontFamily: "var(--cld-font-mono)" }}>{selected.sg}</span>
              </span>
              <CldStatusIndicator
                status="running"
                label={isZh ? "最小权限合规" : "Zero-Trust Compliant"}
              />
            </div>
            <div className="overflow-x-auto">
              <table className="cld-tabular w-full min-w-[340px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--cld-surface-alt)",
                      color: "var(--cld-ink-secondary)",
                    }}
                  >
                    <th className="px-2.5 py-1.5 font-bold">{isZh ? "协议/端口" : "Port"}</th>
                    <th className="px-2.5 py-1.5 font-bold">{isZh ? "来源 CIDR" : "Source"}</th>
                    <th className="px-2.5 py-1.5 font-bold">{isZh ? "策略" : "Rule"}</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { port: "TCP 443", src: "10.24.0.0/16", rule: "HTTPS Ingress" },
                    { port: "TCP 8443", src: "sg-alb-edge", rule: "Mesh mTLS" },
                    { port: "TCP 9090", src: "10.24.4.0/24", rule: "Telemetry Scrape" },
                  ].map((r) => (
                    <tr key={r.port} className="border-t border-[var(--cld-border)]">
                      <td
                        style={{ fontFamily: "var(--cld-font-mono)" }}
                        className="px-2.5 py-1.5 font-semibold"
                      >
                        {r.port}
                      </td>
                      <td style={{ fontFamily: "var(--cld-font-mono)" }} className="px-2.5 py-1.5">
                        {r.src}
                      </td>
                      <td style={{ color: "var(--cld-ink-secondary)" }} className="px-2.5 py-1.5">
                        {r.rule}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : splitTab === "monitoring" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-xs font-bold">
                <CldIcon icon={Activity} size="xs" />
                <span>{isZh ? "CPU 利用率趋势" : "Live CPU Utilization"}</span>
              </span>
              <div className="flex items-center gap-1">
                {(["1h", "6h", "24h"] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setMetricRange(r)}
                    style={{
                      backgroundColor:
                        metricRange === r ? "var(--cld-blue-soft)" : "var(--cld-surface)",
                      color: metricRange === r ? "var(--cld-blue-ink)" : "var(--cld-ink-muted)",
                      border: "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-xs)",
                      fontFamily: "var(--cld-font-mono)",
                    }}
                    className="cursor-pointer px-2 py-0.5 text-[10px] font-bold"
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--cld-surface-alt)",
                border: "1px solid var(--cld-border)",
                borderRadius: "var(--cld-radius-md)",
              }}
              className="p-2.5"
            >
              <svg
                viewBox="0 0 300 90"
                className="h-24 w-full"
                role="img"
                aria-label="CPU Sparkline"
              >
                {[18, 48, 78].map((y) => (
                  <line
                    key={y}
                    x1="12"
                    x2="288"
                    y1={y}
                    y2={y}
                    stroke="var(--cld-border)"
                    strokeDasharray="3 3"
                  />
                ))}
                <path
                  d={sparkPath}
                  fill="none"
                  stroke={selected.cpu > 75 ? "var(--cld-orange)" : "var(--cld-blue)"}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {chartSeries.map((val, idx) => {
                  const cx = 12 + (idx / (chartSeries.length - 1)) * 276;
                  const cy = 78 - (val / 100) * 66;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r="3"
                      fill={selected.cpu > 75 ? "var(--cld-orange)" : "var(--cld-blue)"}
                    />
                  );
                })}
              </svg>
            </div>

            <div className="cld-tabular grid gap-3 sm:grid-cols-2">
              {[
                { label: "CPU Utilization", pct: selected.cpu },
                { label: "Memory Utilization", pct: selected.mem },
              ].map((m) => (
                <div key={m.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{m.label}</span>
                    <span style={{ fontFamily: "var(--cld-font-mono)" }}>{m.pct}%</span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--cld-surface-alt)" }}
                    className="h-2 w-full overflow-hidden rounded-full border border-[var(--cld-border)]"
                  >
                    <div
                      style={{
                        width: `${Math.max(2, m.pct)}%`,
                        backgroundColor: m.pct > 75 ? "var(--cld-orange)" : "var(--cld-blue)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 text-xs">
              {selected.tags.map((t) => (
                <span
                  key={`${t.k}-${t.v}`}
                  style={{
                    backgroundColor: "var(--cld-surface-alt)",
                    border: "1px solid var(--cld-border)",
                    borderRadius: "var(--cld-radius-sm)",
                    fontFamily: "var(--cld-font-mono)",
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1"
                >
                  <CldIcon icon={Tag} size="xs" />
                  <span>
                    {t.k}={t.v}
                  </span>
                </span>
              ))}
            </div>
            <form onSubmit={handleAddTag} className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={newTagKey}
                onChange={(e) => setNewTagKey(e.target.value)}
                placeholder={isZh ? "键 (如 cost-center)" : "Key (e.g. cost-center)"}
                style={{
                  backgroundColor: "var(--cld-surface)",
                  border: "1px solid var(--cld-border-strong)",
                  borderRadius: "var(--cld-radius-md)",
                  color: "var(--cld-ink)",
                  fontFamily: "var(--cld-font-mono)",
                }}
                className="w-32 px-2.5 py-1 text-xs outline-none"
              />
              <input
                type="text"
                value={newTagVal}
                onChange={(e) => setNewTagVal(e.target.value)}
                placeholder={isZh ? "值 (如 finops)" : "Value (e.g. finops)"}
                style={{
                  backgroundColor: "var(--cld-surface)",
                  border: "1px solid var(--cld-border-strong)",
                  borderRadius: "var(--cld-radius-md)",
                  color: "var(--cld-ink)",
                  fontFamily: "var(--cld-font-mono)",
                }}
                className="w-32 px-2.5 py-1 text-xs outline-none"
              />
              <CldButton type="submit" variant="normal" size="sm">
                <CldIcon icon={Plus} size="xs" />
                <span>{isZh ? "添加标签" : "Add Tag"}</span>
              </CldButton>
            </form>
          </div>
        )}
      </div>
    </CldContainer>
  );

  return (
    <div
      style={{
        backgroundColor: "var(--cld-bg)",
        color: "var(--cld-ink)",
        fontFamily: "var(--cld-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      {/* TopNavigation */}
      <nav
        style={{
          backgroundColor: "var(--cld-nav-bg)",
          borderBottom: "1px solid var(--cld-nav-border)",
          color: "var(--cld-nav-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setNavOpen((v) => !v)}
            aria-label={isZh ? "切换导航抽屉" : "Toggle navigation drawer"}
            style={{
              border: "1px solid var(--cld-nav-border)",
              borderRadius: "var(--cld-radius-sm)",
              color: "var(--cld-nav-ink)",
            }}
            className="cld-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center"
          >
            <CldIcon icon={Menu} size="sm" />
          </button>
          <StrataGridMark className="h-6 w-6" />
          <span className="text-xs font-bold">
            {isZh ? "StrataGrid · 计算控制台" : "StrataGrid · Compute Console"}
          </span>
          <span
            style={{
              backgroundColor: "rgba(255,255,255,0.08)",
              color: "var(--cld-nav-ink-muted)",
              fontFamily: "var(--cld-font-mono)",
              borderRadius: "var(--cld-radius-pill)",
            }}
            className="hidden px-2 py-0.5 text-[10px] sm:inline"
          >
            us-east-1
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSplitOpen((v) => !v)}
            style={{
              backgroundColor: splitOpen ? "var(--cld-blue)" : "transparent",
              color: splitOpen ? "var(--cld-ink-on-blue)" : "var(--cld-nav-ink)",
              border: "1px solid var(--cld-nav-border)",
              borderRadius: "var(--cld-radius-pill)",
            }}
            className="cld-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold"
          >
            <CldIcon icon={splitPos === "side" ? PanelRight : PanelBottom} size="xs" />
            <span>
              {splitOpen ? (isZh ? "分栏已展开" : "Split Panel") : isZh ? "展开分栏" : "Open Split"}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setHelpOpen((v) => !v)}
            aria-label={isZh ? "切换帮助面板" : "Toggle Help Tools Drawer"}
            style={{
              backgroundColor: helpOpen ? "var(--cld-orange)" : "transparent",
              color: helpOpen ? "#000716" : "var(--cld-nav-ink)",
              border: "1px solid var(--cld-nav-border)",
              borderRadius: "var(--cld-radius-pill)",
            }}
            className="cld-focus-ring inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 text-[11px] font-bold"
          >
            <CldIcon icon={HelpCircle} size="xs" />
            <span>{isZh ? "帮助" : "Help"}</span>
          </button>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-3.5 px-4 pt-3.5 sm:px-6 lg:px-8">
        {/* BreadcrumbGroup */}
        <CldBreadcrumbs
          items={[
            { id: "root", label: isZh ? "层格云" : "StrataGrid" },
            { id: "compute", label: isZh ? "弹性计算" : "Compute" },
            { id: activeNav, label: navLabels[activeNav][locale] },
            { id: selected.id, label: selected.id },
          ]}
          onSelect={(id) => {
            if (id === "root" || id === "compute") {
              setActiveNav("instances");
              setQuery("");
              setTokens([]);
            }
          }}
        />

        {/* Stacked Flashbar */}
        {flashes.length > 0 ? (
          <div className="space-y-2">
            {flashes.map((f) => (
              <CldFlashbar
                key={f.id}
                tone={f.tone}
                title={f.title}
                message={f.message}
                onDismiss={() => setFlashes((prev) => prev.filter((item) => item.id !== f.id))}
              />
            ))}
          </div>
        ) : null}

        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Left Service Navigation Drawer */}
          {navOpen ? (
            <aside
              style={{
                backgroundColor: "var(--cld-surface)",
                border: "1px solid var(--cld-border)",
                borderRadius: "var(--cld-radius-lg)",
                boxShadow: "var(--cld-shadow-card)",
              }}
              className="cld-drawer-in min-w-0 space-y-1 p-3 lg:col-span-3"
            >
              <div
                style={{ color: "var(--cld-ink-muted)" }}
                className="px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh ? "计算与网络抽屉" : "Service Navigation"}
              </div>
              {(
                [
                  {
                    id: "instances",
                    icon: Server,
                    label: isZh
                      ? `计算实例 (${instances.length})`
                      : `Instances (${instances.length})`,
                  },
                  {
                    id: "volumes",
                    icon: Database,
                    label: isZh ? "块存储卷 (12)" : "Block Volumes (12)",
                  },
                  { id: "vpcs", icon: Globe, label: isZh ? "VPC 子网 (6)" : "VPC Subnets (6)" },
                  {
                    id: "iam",
                    icon: Shield,
                    label: isZh ? "安全组 (9)" : "Security Groups (9)",
                  },
                ] as const
              ).map((nav) => {
                const active = activeNav === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => {
                      setActiveNav(nav.id);
                      if (nav.id === "iam") {
                        setSplitTab("security");
                        setSplitOpen(true);
                      } else if (nav.id === "volumes") {
                        setSplitTab("monitoring");
                        setSplitOpen(true);
                      } else if (nav.id === "vpcs") {
                        setSplitTab("details");
                        setSplitOpen(true);
                      }
                    }}
                    style={{
                      backgroundColor: active ? "var(--cld-blue-soft)" : "transparent",
                      color: active ? "var(--cld-blue-ink)" : "var(--cld-ink-secondary)",
                      borderLeft: active ? "3px solid var(--cld-blue)" : "3px solid transparent",
                      borderRadius: "var(--cld-radius-sm)",
                    }}
                    className="cld-btn-motion cld-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-xs font-bold"
                  >
                    <CldIcon icon={nav.icon} size="xs" />
                    <span className="truncate">{nav.label}</span>
                  </button>
                );
              })}
            </aside>
          ) : null}

          {/* Main Workspace + Optional Side SplitPanel / Help Drawer */}
          <div
            className={`min-w-0 space-y-4 ${
              navOpen && helpOpen
                ? "lg:col-span-6"
                : navOpen || helpOpen
                  ? "lg:col-span-9"
                  : "lg:col-span-12"
            }`}
          >
            <div
              className={
                splitOpen && splitPos === "side"
                  ? "grid items-start gap-4 xl:grid-cols-12"
                  : "space-y-4"
              }
            >
              <div
                className={splitOpen && splitPos === "side" ? "min-w-0 xl:col-span-7" : "min-w-0"}
              >
                <CldContainer
                  title={
                    isZh
                      ? `计算实例资源表 (${filtered.length}/${instances.length})`
                      : `Compute Instances (${filtered.length}/${instances.length})`
                  }
                  subtitle={
                    isZh
                      ? "支持 PropertyFilter 属性过滤与实例启停状态机"
                      : "PropertyFilter token search & live instance lifecycle actions"
                  }
                  actions={
                    <div className="flex flex-wrap items-center gap-1.5">
                      <CldButton
                        variant="normal"
                        size="sm"
                        disabled={selected.status === "running"}
                        onClick={() => mutateInstanceState("start")}
                      >
                        <CldIcon icon={Play} size="xs" />
                        <span>{isZh ? "启动" : "Start"}</span>
                      </CldButton>
                      <CldButton
                        variant="normal"
                        size="sm"
                        disabled={selected.status === "stopped"}
                        onClick={() => mutateInstanceState("stop")}
                      >
                        <CldIcon icon={Square} size="xs" />
                        <span>{isZh ? "停止" : "Stop"}</span>
                      </CldButton>
                      <CldButton
                        variant="normal"
                        size="sm"
                        disabled={selected.status === "stopped"}
                        onClick={() => mutateInstanceState("reboot")}
                      >
                        <CldIcon icon={RefreshCw} size="xs" />
                        <span>{isZh ? "重启" : "Reboot"}</span>
                      </CldButton>
                      <CldButton variant="normal" size="sm" onClick={() => setCompact((v) => !v)}>
                        {compact ? (isZh ? "标准" : "Regular") : isZh ? "高密" : "Compact"}
                      </CldButton>
                      <CldButton variant="primary" size="sm" onClick={handleLaunchNew}>
                        <CldIcon icon={Plus} size="xs" />
                        <span>{isZh ? "启动实例" : "Launch"}</span>
                      </CldButton>
                    </div>
                  }
                >
                  <div className="space-y-3">
                    {/* PropertyFilter Bar */}
                    <div className="space-y-2">
                      <div
                        style={{
                          backgroundColor: "var(--cld-surface)",
                          border: "1px solid var(--cld-border-strong)",
                          borderRadius: "var(--cld-radius-md)",
                        }}
                        className="cld-input-shell flex items-center gap-2 px-3 py-1.5"
                      >
                        <CldIcon icon={Search} size="xs" />
                        <input
                          type="text"
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder={
                            isZh
                              ? "按实例名、ID、规格或可用区筛选 (如 sg-09a4f2)…"
                              : "Filter by name, ID, type, or AZ (e.g. sg-09a4f2)…"
                          }
                          style={{ color: "var(--cld-ink)" }}
                          className="w-full bg-transparent text-xs outline-none"
                        />
                        {query || tokens.length > 0 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setQuery("");
                              setTokens([]);
                            }}
                            style={{ color: "var(--cld-blue-ink)" }}
                            className="shrink-0 cursor-pointer text-[11px] font-bold hover:underline"
                          >
                            {isZh ? "重置筛选" : "Reset"}
                          </button>
                        ) : null}
                      </div>

                      {/* Quick PropertyFilter Chips */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          style={{ color: "var(--cld-ink-muted)" }}
                          className="inline-flex items-center gap-1 text-[10px] font-bold uppercase"
                        >
                          <CldIcon icon={Filter} size="xs" />
                          <span>{isZh ? "属性筛选:" : "Filter:"}</span>
                        </span>
                        {SUGGESTED_TOKENS.map((tok) => {
                          const activeTok = tokens.some((t) => t.id === tok.id);
                          return (
                            <button
                              key={tok.id}
                              type="button"
                              onClick={() => toggleToken(tok)}
                              style={{
                                backgroundColor: activeTok
                                  ? "var(--cld-blue-soft)"
                                  : "var(--cld-surface-alt)",
                                color: activeTok
                                  ? "var(--cld-blue-ink)"
                                  : "var(--cld-ink-secondary)",
                                border: activeTok
                                  ? "1px solid var(--cld-blue)"
                                  : "1px solid var(--cld-border)",
                                borderRadius: "var(--cld-radius-sm)",
                                fontFamily: "var(--cld-font-mono)",
                              }}
                              className="cld-btn-motion cld-focus-ring inline-flex cursor-pointer items-center gap-1 px-2 py-0.5 text-[10px] font-semibold"
                            >
                              <span>
                                {tok.key} = {tok.value}
                              </span>
                              {activeTok ? <X size={10} /> : null}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {filtered.length === 0 ? (
                      <div
                        style={{
                          backgroundColor: "var(--cld-surface-alt)",
                          border: "1px dashed var(--cld-border-strong)",
                          borderRadius: "var(--cld-radius-md)",
                        }}
                        className="flex flex-col items-center gap-2 py-6 text-center"
                      >
                        <p className="text-xs font-bold">
                          {isZh ? "无匹配计算实例" : "No matching compute instances"}
                        </p>
                        <CldButton
                          variant="normal"
                          size="sm"
                          onClick={() => {
                            setQuery("");
                            setTokens([]);
                          }}
                        >
                          <CldIcon icon={RotateCcw} size="xs" />
                          <span>{isZh ? "重置过滤条件" : "Reset Filters"}</span>
                        </CldButton>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="cld-tabular w-full min-w-[540px] border-collapse text-left text-xs">
                          <thead>
                            <tr
                              style={{
                                backgroundColor: "var(--cld-surface-alt)",
                                color: "var(--cld-ink-secondary)",
                                borderBottom: "1px solid var(--cld-border)",
                              }}
                            >
                              <th className="w-8 px-2 py-2" />
                              <th className="px-2.5 py-2 font-bold">
                                {isZh ? "名称 / ID" : "Name / ID"}
                              </th>
                              <th className="px-2.5 py-2 font-bold">{isZh ? "规格" : "Type"}</th>
                              <th className="px-2.5 py-2 font-bold">{isZh ? "状态" : "State"}</th>
                              <th className="px-2.5 py-2 font-bold">{isZh ? "可用区" : "AZ"}</th>
                              <th className="px-2.5 py-2 font-bold">CPU / MEM</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filtered.map((row) => {
                              const isSel = row.id === selected.id;
                              return (
                                <tr
                                  key={row.id}
                                  onClick={() => {
                                    setSelectedId(row.id);
                                    setSplitOpen(true);
                                  }}
                                  style={{
                                    backgroundColor: isSel
                                      ? "var(--cld-surface-selected)"
                                      : "transparent",
                                    borderBottom: "1px solid var(--cld-border)",
                                  }}
                                  className="cursor-pointer transition-colors hover:bg-[var(--cld-surface-hover)]"
                                >
                                  <td className="px-2 py-2 text-center">
                                    <span
                                      style={{
                                        borderColor: isSel
                                          ? "var(--cld-blue)"
                                          : "var(--cld-border-strong)",
                                        backgroundColor: isSel ? "var(--cld-blue)" : "transparent",
                                      }}
                                      className="inline-block h-3.5 w-3.5 rounded-full border-2"
                                    />
                                  </td>
                                  <td className={`px-2.5 ${compact ? "py-1.5" : "py-2.5"}`}>
                                    <div
                                      className="font-bold"
                                      style={{ color: "var(--cld-blue-ink)" }}
                                    >
                                      {row.name}
                                    </div>
                                    <div
                                      style={{
                                        fontFamily: "var(--cld-font-mono)",
                                        color: "var(--cld-ink-muted)",
                                      }}
                                      className="text-[10px]"
                                    >
                                      {row.id}
                                    </div>
                                  </td>
                                  <td
                                    style={{ fontFamily: "var(--cld-font-mono)" }}
                                    className={`px-2.5 text-[11px] ${compact ? "py-1.5" : "py-2.5"}`}
                                  >
                                    {row.type}
                                  </td>
                                  <td className={`px-2.5 ${compact ? "py-1.5" : "py-2.5"}`}>
                                    <CldStatusIndicator
                                      status={row.status}
                                      label={statusLabel(row.status)}
                                      pulse={row.status === "running"}
                                    />
                                  </td>
                                  <td
                                    style={{ fontFamily: "var(--cld-font-mono)" }}
                                    className={`px-2.5 text-[11px] ${compact ? "py-1.5" : "py-2.5"}`}
                                  >
                                    {row.az}
                                  </td>
                                  <td
                                    style={{ fontFamily: "var(--cld-font-mono)" }}
                                    className={`px-2.5 text-[11px] font-semibold ${compact ? "py-1.5" : "py-2.5"}`}
                                  >
                                    {row.cpu}% · {row.mem}%
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </CldContainer>
              </div>

              {splitOpen ? (
                <div className={splitPos === "side" ? "min-w-0 xl:col-span-5" : "min-w-0"}>
                  {renderSplitPanel()}
                </div>
              ) : null}
            </div>
          </div>

          {/* Toggleable Right Help Tools Drawer */}
          {helpOpen ? (
            <aside className="cld-drawer-in min-w-0 lg:col-span-3">
              <CldContainer
                title={
                  <span className="flex items-center gap-1.5">
                    <CldIcon icon={BookOpen} size="sm" />
                    <span>{isZh ? "帮助工具抽屉" : "Help Tools"}</span>
                  </span>
                }
                actions={
                  <button
                    type="button"
                    onClick={() => setHelpOpen(false)}
                    aria-label="Close help drawer"
                    style={{ color: "var(--cld-ink-muted)" }}
                    className="cld-focus-ring cursor-pointer rounded-[4px] p-1"
                  >
                    <CldIcon icon={X} size="xs" />
                  </button>
                }
              >
                <div className="space-y-3 text-xs leading-relaxed">
                  <p style={{ color: "var(--cld-ink-secondary)" }}>
                    {isZh
                      ? "选中任意计算节点后，可执行启动、停机或滚动重启操作；状态变更将实时写入顶部 Flashbar 队列。"
                      : "Select any instance to Start, Stop, or Reboot; lifecycle changes emit stacked Flashbar broadcasts."}
                  </p>
                  <div
                    style={{
                      backgroundColor: "var(--cld-surface-alt)",
                      border: "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-md)",
                    }}
                    className="space-y-1.5 p-2.5"
                  >
                    <div className="font-bold">
                      {isZh ? "PropertyFilter 快捷提示" : "PropertyFilter Tips"}
                    </div>
                    <ul
                      style={{ color: "var(--cld-ink-secondary)" }}
                      className="list-disc space-y-1 pl-4"
                    >
                      <li>
                        {isZh
                          ? "点击多个属性胶囊可叠加与条件"
                          : "Combine multiple chips for AND filtering"}
                      </li>
                      <li>
                        {isZh
                          ? "可随时在底部/侧栏间切换 Split Panel"
                          : "Switch Split Panel between Bottom and Side dock"}
                      </li>
                    </ul>
                  </div>
                </div>
              </CldContainer>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
