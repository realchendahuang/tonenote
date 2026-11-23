import {
  ChevronRight,
  Database,
  Globe,
  Menu,
  PanelBottomClose,
  PanelBottomOpen,
  RotateCcw,
  Search,
  Server,
  Shield,
} from "lucide-react";
import * as React from "react";
import {
  CldButton,
  CldContainer,
  CldFlashbar,
  CldIcon,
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
  cpu: string;
  mem: string;
  status: CldStatusType;
  sg: string;
  owner: string;
}

const INSTANCES: ComputeInstance[] = [
  {
    id: "sg-09a4f2c1",
    name: "checkout-api-prod-01",
    type: "c7g.2xlarge",
    az: "us-east-1a",
    ip: "10.24.12.104",
    cpu: "38%",
    mem: "61%",
    status: "running",
    sg: "sg-prod-web-01",
    owner: "platform-core",
  },
  {
    id: "sg-07c2e19b",
    name: "ledger-worker-prod-02",
    type: "m7i.4xlarge",
    az: "us-east-1b",
    ip: "10.24.18.42",
    cpu: "84%",
    mem: "79%",
    status: "warning",
    sg: "sg-prod-worker-04",
    owner: "payments-eng",
  },
  {
    id: "sg-04b8d0aa",
    name: "search-indexer-03",
    type: "r7g.2xlarge",
    az: "us-east-1c",
    ip: "10.24.22.19",
    cpu: "24%",
    mem: "52%",
    status: "running",
    sg: "sg-prod-search-02",
    owner: "discovery-ops",
  },
  {
    id: "sg-01f9c73e",
    name: "batch-replay-canary",
    type: "c7g.xlarge",
    az: "us-east-1a",
    ip: "10.24.30.88",
    cpu: "0%",
    mem: "0%",
    status: "stopped",
    sg: "sg-staging-batch",
    owner: "data-infra",
  },
];

export default function CloudscapeWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navOpen, setNavOpen] = React.useState(true);
  const [activeNav, setActiveNav] = React.useState<"instances" | "volumes" | "vpcs" | "iam">(
    "instances"
  );
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("sg-09a4f2c1");
  const [splitOpen, setSplitOpen] = React.useState(true);
  const [splitTab, setSplitTab] = React.useState<"details" | "monitoring" | "tags">("details");
  const [showFlash, setShowFlash] = React.useState(true);
  const [compact, setCompact] = React.useState(false);

  const filtered = INSTANCES.filter(
    (row) =>
      !query.trim() ||
      row.name.toLowerCase().includes(query.toLowerCase()) ||
      row.id.toLowerCase().includes(query.toLowerCase()) ||
      row.az.toLowerCase().includes(query.toLowerCase())
  );

  const selected = INSTANCES.find((r) => r.id === selectedId) ?? INSTANCES[0];

  const statusLabel = (st: CldStatusType) => {
    if (st === "running") return isZh ? "运行中" : "Running";
    if (st === "warning") return isZh ? "高负载" : "High Load";
    if (st === "stopped") return isZh ? "已停止" : "Stopped";
    return st;
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cld-bg)",
        color: "var(--cld-ink)",
        fontFamily: "var(--cld-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      <header
        style={{
          backgroundColor: "var(--cld-nav-bg)",
          borderBottom: "1px solid var(--cld-nav-border)",
          color: "var(--cld-nav-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6"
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
          <div className="flex items-center gap-1 text-xs font-bold">
            <span>StrataGrid</span>
            <CldIcon icon={ChevronRight} size="xs" />
            <span style={{ color: "var(--cld-nav-ink-muted)" }}>
              {isZh ? "计算实例" : "Compute Instances"}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSplitOpen((v) => !v)}
          style={{
            border: "1px solid var(--cld-nav-border)",
            borderRadius: "var(--cld-radius-pill)",
            color: "var(--cld-nav-ink)",
          }}
          className="cld-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold"
        >
          <CldIcon icon={splitOpen ? PanelBottomClose : PanelBottomOpen} size="xs" />
          <span>
            {splitOpen
              ? isZh
                ? "收起分栏"
                : "Hide Split Panel"
              : isZh
                ? "展开分栏"
                : "Show Split Panel"}
          </span>
        </button>
      </header>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-4 sm:px-6 lg:px-8">
        {showFlash ? (
          <CldFlashbar
            tone="warning"
            title={isZh ? "实例 sg-07c2e19b CPU 告警" : "Instance sg-07c2e19b CPU Alert"}
            message={
              isZh
                ? "us-east-1b 账务处理节点 CPU 持续超过 80%，点击下方行可在分栏中查看实时监控。"
                : "us-east-1b ledger worker exceeded 80% CPU; select its row to inspect Split Panel metrics."
            }
            onDismiss={() => setShowFlash(false)}
          />
        ) : null}

        <div className="grid items-start gap-4 lg:grid-cols-12">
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
                  { id: "instances", icon: Server, label: isZh ? "计算实例 (4)" : "Instances (4)" },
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
                    onClick={() => setActiveNav(nav.id)}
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

          <div className={`min-w-0 space-y-4 ${navOpen ? "lg:col-span-9" : "lg:col-span-12"}`}>
            <CldContainer
              title={
                isZh
                  ? `计算实例资源表 (${filtered.length})`
                  : `Compute Instances (${filtered.length})`
              }
              subtitle={
                isZh
                  ? "点击任意行即可在底部 Split Panel 检视详情与监控"
                  : "Select any row to inspect live details in the Split Panel below"
              }
              actions={
                <>
                  <CldButton variant="normal" size="sm" onClick={() => setCompact((v) => !v)}>
                    {compact ? (isZh ? "标准行高" : "Comfortable") : isZh ? "高密行高" : "Compact"}
                  </CldButton>
                  <CldButton variant="primary" size="sm">
                    {isZh ? "启动实例" : "Launch Instance"}
                  </CldButton>
                </>
              }
            >
              <div className="space-y-3">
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
                        ? "按实例名、ID 或可用区筛选 (如 sg-09a4f2)…"
                        : "Filter instances by name, ID, or AZ (e.g. sg-09a4f2)…"
                    }
                    style={{ color: "var(--cld-ink)" }}
                    className="w-full bg-transparent text-xs outline-none"
                  />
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
                    <CldButton variant="normal" size="sm" onClick={() => setQuery("")}>
                      <CldIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "重置过滤条件" : "Clear Filter"}</span>
                    </CldButton>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="cld-tabular w-full min-w-[560px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            backgroundColor: "var(--cld-surface-alt)",
                            color: "var(--cld-ink-secondary)",
                            borderBottom: "1px solid var(--cld-border)",
                          }}
                        >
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
                              <td className={`px-2.5 ${compact ? "py-1.5" : "py-2.5"}`}>
                                <div className="font-bold" style={{ color: "var(--cld-blue-ink)" }}>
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
                                {row.cpu} · {row.mem}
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

            {splitOpen ? (
              <CldContainer
                className="cld-drawer-in"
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
                subtitle={isZh ? "Split Panel 实时资源详情" : "Split Panel Live Inspector"}
                actions={
                  <div className="flex flex-wrap items-center gap-1">
                    {(
                      [
                        { id: "details", label: isZh ? "基础详情" : "Details" },
                        { id: "monitoring", label: isZh ? "性能监控" : "Monitoring" },
                        { id: "tags", label: isZh ? "安全与标签" : "Security & Tags" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSplitTab(tab.id)}
                        style={{
                          backgroundColor:
                            splitTab === tab.id ? "var(--cld-blue)" : "var(--cld-surface)",
                          color:
                            splitTab === tab.id
                              ? "var(--cld-ink-on-blue)"
                              : "var(--cld-ink-secondary)",
                          border: "1px solid var(--cld-border)",
                          borderRadius: "var(--cld-radius-pill)",
                        }}
                        className="cld-btn-motion cld-focus-ring cursor-pointer px-2.5 py-1 text-[11px] font-bold"
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                }
              >
                {splitTab === "details" ? (
                  <div className="cld-tabular grid gap-3 sm:grid-cols-3">
                    {[
                      { k: isZh ? "私有 IPv4" : "Private IPv4", v: selected.ip },
                      { k: isZh ? "实例规格" : "Instance Type", v: selected.type },
                      { k: isZh ? "安全组" : "Security Group", v: selected.sg },
                    ].map((kv) => (
                      <div
                        key={kv.k}
                        style={{
                          backgroundColor: "var(--cld-surface-alt)",
                          border: "1px solid var(--cld-border)",
                          borderRadius: "var(--cld-radius-md)",
                        }}
                        className="p-3"
                      >
                        <div style={{ color: "var(--cld-ink-muted)" }} className="text-[11px]">
                          {kv.k}
                        </div>
                        <div
                          style={{ fontFamily: "var(--cld-font-mono)" }}
                          className="mt-1 text-xs font-bold"
                        >
                          {kv.v}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : splitTab === "monitoring" ? (
                  <div className="cld-tabular grid gap-3 sm:grid-cols-2">
                    {[
                      { label: "CPU Utilization", pct: Number.parseInt(selected.cpu, 10) || 4 },
                      { label: "Memory Utilization", pct: Number.parseInt(selected.mem, 10) || 4 },
                    ].map((m) => (
                      <div key={m.label} className="space-y-1.5">
                        <div className="flex justify-between text-xs font-bold">
                          <span>{m.label}</span>
                          <span style={{ fontFamily: "var(--cld-font-mono)" }}>{m.pct}%</span>
                        </div>
                        <div
                          style={{ backgroundColor: "var(--cld-surface-alt)" }}
                          className="h-2.5 w-full overflow-hidden rounded-full border border-[var(--cld-border)]"
                        >
                          <div
                            style={{
                              width: `${m.pct}%`,
                              backgroundColor: m.pct > 75 ? "var(--cld-amber)" : "var(--cld-blue)",
                            }}
                            className="h-full rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2 text-xs">
                    {[`owner=${selected.owner}`, `az=${selected.az}`, `sg=${selected.sg}`].map(
                      (tag) => (
                        <span
                          key={tag}
                          style={{
                            backgroundColor: "var(--cld-surface-alt)",
                            border: "1px solid var(--cld-border)",
                            borderRadius: "var(--cld-radius-sm)",
                            fontFamily: "var(--cld-font-mono)",
                          }}
                          className="px-2.5 py-1"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>
                )}
              </CldContainer>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
