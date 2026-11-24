import {
  Activity,
  Box,
  Check,
  Code2,
  GitMerge,
  Layers,
  Loader2,
  Play,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  GlBadge,
  GlBreadcrumb,
  GlButton,
  GlLabel,
  GlPipelineMiniGraph,
  GlTabs,
  GlWeightBadge,
  GlpIcon,
  TanukiPrismMark,
  type GlpPipelineStatus,
} from "../primitives";

type SidebarSection = "plan" | "code" | "build" | "secure" | "deploy" | "operate";
type WorkspaceView = "dag" | "board";

interface DagStageJob {
  id: string;
  stage: string;
  jobName: string;
  status: GlpPipelineStatus;
  duration: string;
  runner: string;
  trace: string[];
}

const INITIAL_DAG: DagStageJob[] = [
  {
    id: "lint",
    stage: "Lint",
    jobName: "golangci-lint",
    status: "passed",
    duration: "0m 28s",
    runner: "k8s-eu-arm64-02",
    trace: [
      "$ golangci-lint run --timeout=3m ./...",
      "INFO [runner] Running 14 linters across 86 Go packages",
      "INFO [runner] 0 issues found in 24.8s",
      "Job succeeded",
    ],
  },
  {
    id: "test",
    stage: "Test",
    jobName: "go:test-race",
    status: "passed",
    duration: "1m 46s",
    runner: "k8s-eu-amd64-09",
    trace: [
      "$ go test -race -coverprofile=coverage.out ./...",
      "ok  acme.io/edge-gateway/pkg/tls     4.12s  coverage: 94.2%",
      "ok  acme.io/edge-gateway/pkg/proxy   8.44s  coverage: 91.8%",
      "PASS · total coverage 92.6% · Job succeeded",
    ],
  },
  {
    id: "sast",
    stage: "SAST/DAST",
    jobName: "semgrep:sast-v4",
    status: "passed",
    duration: "0m 51s",
    runner: "sec-isolated-01",
    trace: [
      "$ /analyzer run --ruleset=owasp-top10,go-crypto",
      "[INFO] Scanned 142 source files (0 critical, 0 high, 1 medium)",
      "[INFO] Uploaded gl-sast-report.json artifact (48 KB)",
      "Job succeeded",
    ],
  },
  {
    id: "package",
    stage: "Package",
    jobName: "kaniko:build-oci",
    status: "failed",
    duration: "0m 42s",
    runner: "k8s-eu-builder-04",
    trace: [
      "$ /kaniko/executor --context . --dockerfile Dockerfile",
      "INFO[0019] Pushing image registry.acme.cloud/edge-gateway:84a9c2f",
      "ERROR: registry timeout during layer blob upload (504 Gateway Timeout)",
      "ERROR: Job failed: exit code 1",
    ],
  },
  {
    id: "staging",
    stage: "Staging",
    jobName: "helm:rollout-stage",
    status: "running",
    duration: "0m 34s",
    runner: "k8s-stage-agent-01",
    trace: [
      "$ helm upgrade --install edge-gateway ./charts/gateway -n staging",
      'Release "edge-gateway" upgraded. Waiting for 3/3 pods Ready...',
      "pod/edge-gateway-7b9d4c running · readiness probe 200 OK",
      "Streaming rollout telemetry...",
    ],
  },
  {
    id: "prod",
    stage: "Prod",
    jobName: "helm:rollout-prod",
    status: "manual",
    duration: "—",
    runner: "prod-protected-01",
    trace: [
      "Manual deployment gate for environment: production/eu-central",
      "Protected rule: Requires Maintainer role + passed Package & Staging jobs.",
      "Click 'Play job' to trigger progressive 10% canary rollout.",
    ],
  },
];

interface BoardCard {
  iid: string;
  title: { zh: string; en: string };
  column: "dev" | "review" | "ready";
  weight: number;
  author: string;
  label: { scope: string; value: string; tone: "indigo" | "orange" | "blue" | "passed" };
  stages: { id: string; name: string; status: GlpPipelineStatus }[];
}

const BOARD_CARDS: BoardCard[] = [
  {
    iid: "!1845",
    title: {
      zh: "为 gRPC 网关启用 HTTP/3 QUIC 连接复用",
      en: "Enable HTTP/3 QUIC connection pooling on edge proxy",
    },
    column: "dev",
    weight: 5,
    author: "k.sato",
    label: { scope: "workflow", value: "in-dev", tone: "blue" },
    stages: [
      { id: "1", name: "L", status: "passed" },
      { id: "2", name: "T", status: "running" },
      { id: "3", name: "S", status: "manual" },
    ],
  },
  {
    iid: "!1842",
    title: {
      zh: "零停机 mTLS 客户端证书自动轮换器",
      en: "Zero-downtime mTLS client certificate rotator",
    },
    column: "review",
    weight: 8,
    author: "lin.zhou",
    label: { scope: "workflow", value: "in-review", tone: "indigo" },
    stages: [
      { id: "1", name: "L", status: "passed" },
      { id: "2", name: "T", status: "passed" },
      { id: "3", name: "S", status: "passed" },
    ],
  },
  {
    iid: "!1839",
    title: {
      zh: "修补 SAST 规则集并升级 Envoy 代理至 1.32",
      en: "Patch SAST ruleset and upgrade Envoy sidecar to 1.32",
    },
    column: "review",
    weight: 3,
    author: "m.patel",
    label: { scope: "priority", value: "p1", tone: "orange" },
    stages: [
      { id: "1", name: "L", status: "passed" },
      { id: "2", name: "T", status: "failed" },
      { id: "3", name: "S", status: "manual" },
    ],
  },
  {
    iid: "!1834",
    title: {
      zh: "发布 2026.11 金丝雀部署清单与回滚探针",
      en: "Ship 2026.11 canary manifest with auto-rollback probes",
    },
    column: "ready",
    weight: 3,
    author: "e.alvarez",
    label: { scope: "security", value: "sast-clean", tone: "passed" },
    stages: [
      { id: "1", name: "L", status: "passed" },
      { id: "2", name: "T", status: "passed" },
      { id: "3", name: "S", status: "passed" },
    ],
  },
];

function stageBorderColor(status: GlpPipelineStatus): string {
  if (status === "passed") return "var(--glp-passed)";
  if (status === "running") return "var(--glp-blue)";
  if (status === "failed") return "var(--glp-failed)";
  if (status === "manual") return "var(--glp-orange)";
  return "var(--glp-warning)";
}

export default function GitLabPajamasWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebar, setSidebar] = React.useState<SidebarSection>("build");
  const [view, setView] = React.useState<WorkspaceView>("dag");
  const [jobs, setJobs] = React.useState<DagStageJob[]>(INITIAL_DAG);
  const [selectedJobId, setSelectedJobId] = React.useState("package");
  const [busyJobId, setBusyJobId] = React.useState<string | null>(null);

  const selectedJob = jobs.find((j) => j.id === selectedJobId) ?? jobs[0];

  const handleRetryOrPlay = (jobId: string) => {
    setBusyJobId(jobId);
    setSelectedJobId(jobId);
    window.setTimeout(() => {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? {
                ...j,
                status: "passed",
                duration: jobId === "prod" ? "0m 44s" : "0m 39s",
                trace:
                  jobId === "prod"
                    ? [
                        "$ helm upgrade --install edge-gateway ./charts/gateway -n prod",
                        "Canary traffic shifted to 10% -> 100% (0 5xx errors)",
                        "Deployment verified in production/eu-central",
                        "Job succeeded",
                      ]
                    : [
                        "$ /kaniko/executor --context . --dockerfile Dockerfile",
                        "INFO[0014] Pushing image registry.acme.cloud/edge-gateway:84a9c2f",
                        "INFO[0032] Digest sha256:9f41e8c2... signed with Cosign",
                        "Job succeeded",
                      ],
              }
            : j
        )
      );
      setBusyJobId(null);
    }, 450);
  };

  const navItems: Array<{
    id: SidebarSection;
    label: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    count: number;
    targetView?: WorkspaceView;
  }> = [
    {
      id: "plan",
      label: isZh ? "规划 Plan" : "Plan",
      icon: Layers,
      count: 48,
      targetView: "board",
    },
    { id: "code", label: isZh ? "代码 Code" : "Code", icon: Code2, count: 14, targetView: "board" },
    { id: "build", label: isZh ? "构建 Build" : "Build", icon: Box, count: 904, targetView: "dag" },
    {
      id: "secure",
      label: isZh ? "安全 Secure" : "Secure",
      icon: ShieldCheck,
      count: 1,
      targetView: "dag",
    },
    {
      id: "deploy",
      label: isZh ? "发布 Deploy" : "Deploy",
      icon: Rocket,
      count: 4,
      targetView: "dag",
    },
    {
      id: "operate",
      label: isZh ? "运维 Operate" : "Operate",
      icon: Activity,
      count: 6,
      targetView: "dag",
    },
  ];

  const allPassed = jobs.every((j) => j.status === "passed");
  const hasFailed = jobs.some((j) => j.status === "failed");

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden lg:flex-row"
    >
      {/* Authentic GitLab Super Sidebar (Left Navigation Rail) */}
      <aside
        aria-label="Super Sidebar"
        style={{
          backgroundColor: "var(--glp-bg-surface)",
          borderColor: "var(--glp-border)",
        }}
        className="shrink-0 border-b px-3 py-3 lg:w-60 lg:border-r lg:border-b-0 lg:py-4"
      >
        <div className="mb-3 flex items-center justify-between gap-2 px-2">
          <div className="flex min-w-0 items-center gap-2">
            <TanukiPrismMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="truncate text-xs font-bold">edge-gateway</div>
              <div
                style={{ color: "var(--glp-ink-muted)" }}
                className="glp-mono truncate text-[10px]"
              >
                acme-cloud
              </div>
            </div>
          </div>
          <GlBadge status="indigo" label="E" compact hideIcon />
        </div>

        <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          {navItems.map((item) => {
            const active = sidebar === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSidebar(item.id);
                  if (item.targetView) setView(item.targetView);
                }}
                style={{
                  backgroundColor: active ? "var(--glp-indigo-soft)" : "transparent",
                  color: active ? "var(--glp-indigo-ink)" : "var(--glp-ink-secondary)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="glp-btn-motion glp-focus-ring flex shrink-0 cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-xs font-semibold whitespace-nowrap lg:w-full"
              >
                <span className="flex items-center gap-2">
                  <GlpIcon icon={item.icon} size="sm" />
                  <span>{item.label}</span>
                </span>
                <span
                  style={{
                    backgroundColor: active ? "var(--glp-bg-surface)" : "var(--glp-bg-subtle)",
                    color: active ? "var(--glp-indigo-ink)" : "var(--glp-ink-muted)",
                    borderRadius: "var(--glp-radius-pill)",
                  }}
                  className="glp-mono glp-tabular px-1.5 py-0.2 text-[10px]"
                >
                  {item.count}
                </span>
              </button>
            );
          })}
        </nav>

        <div
          style={{
            backgroundColor: "var(--glp-bg-canvas)",
            borderColor: "var(--glp-border)",
            borderRadius: "var(--glp-radius-sm)",
          }}
          className="mt-4 hidden space-y-1.5 border p-2.5 lg:block"
        >
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span>{isZh ? "活跃 Runner" : "Active Runners"}</span>
            <span className="glp-mono" style={{ color: "var(--glp-passed-ink)" }}>
              12 online
            </span>
          </div>
          <div style={{ color: "var(--glp-ink-muted)" }} className="glp-mono text-[10px]">
            main · 84a9c2f · TLS 1.3
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="min-w-0 flex-1 space-y-4 p-4 sm:p-6">
        {/* Top Breadcrumb + Title + Actions */}
        <div className="space-y-3">
          <GlBreadcrumb
            items={[
              { label: "acme-cloud" },
              { label: "edge-gateway" },
              {
                label:
                  view === "dag"
                    ? isZh
                      ? "流水线 #904218"
                      : "Pipelines"
                    : isZh
                      ? "看板"
                      : "Boards",
                current: true,
              },
            ]}
          />

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="glp-display text-xl font-bold tracking-[-0.02em]">
                {view === "dag"
                  ? isZh
                    ? "CI/CD 流水线 #904218"
                    : "CI/CD Pipeline #904218"
                  : isZh
                    ? "Merge Request 与 Issue 迭代看板"
                    : "Issue & Merge Request Board"}
              </h1>
              <GlBadge
                status={allPassed ? "passed" : hasFailed ? "failed" : "running"}
                label={
                  allPassed
                    ? "Passed"
                    : hasFailed
                      ? isZh
                        ? "部分失败"
                        : "Failed (1 job)"
                      : "Running"
                }
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GlButton variant="default" size="sm" onClick={() => setJobs(INITIAL_DAG)}>
                <GlpIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "重置演示状态" : "Reset Run"}</span>
              </GlButton>
              <GlButton
                variant="confirm"
                size="sm"
                onClick={() => handleRetryOrPlay(hasFailed ? "package" : "prod")}
              >
                <GlpIcon icon={Play} size="xs" />
                <span>
                  {hasFailed
                    ? isZh
                      ? "重试失败作业"
                      : "Retry Failed"
                    : isZh
                      ? "触发生产发布"
                      : "Play Prod Rollout"}
                </span>
              </GlButton>
            </div>
          </div>

          <GlTabs
            activeId={view}
            onChange={setView}
            tabs={[
              {
                id: "dag",
                label: isZh ? "Pipeline 阶段 DAG 图" : "Pipeline DAG",
                count: jobs.length,
              },
              {
                id: "board",
                label: isZh ? "Issue / MR 看板" : "Issue / MR Board",
                count: BOARD_CARDS.length,
              },
            ]}
          />
        </div>

        {view === "dag" ? (
          <div className="space-y-4">
            {/* Interactive 6-Stage CI/CD Pipeline DAG Visualizer */}
            <section
              style={{
                backgroundColor: "var(--glp-bg-surface)",
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-md)",
                boxShadow: "var(--glp-shadow-card)",
              }}
              className="overflow-x-auto border p-4 sm:p-5"
            >
              <div className="min-w-[780px] space-y-3">
                {/* Crisp SVG Edge Strip connecting the 6 columns */}
                <svg viewBox="0 0 900 22" className="h-5 w-full" aria-hidden="true">
                  {[75, 225, 375, 525, 675].map((x1, idx) => {
                    const x2 = x1 + 150;
                    const st = jobs[idx]?.status;
                    const strokeColor =
                      st === "passed"
                        ? "var(--glp-passed)"
                        : st === "failed"
                          ? "var(--glp-failed)"
                          : "var(--glp-connector)";
                    return (
                      <path
                        key={x1}
                        d={`M ${x1} 11 C ${x1 + 55} 11, ${x2 - 55} 11, ${x2} 11`}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="1.75"
                      />
                    );
                  })}
                  {jobs.map((j, idx) => (
                    <circle
                      key={j.id}
                      cx={75 + idx * 150}
                      cy={11}
                      r="4.5"
                      fill={stageBorderColor(j.status)}
                    />
                  ))}
                </svg>

                {/* 6 Stage Columns */}
                <div className="grid grid-cols-6 gap-2.5">
                  {jobs.map((job) => {
                    const selected = job.id === selectedJob.id;
                    const busy = busyJobId === job.id;
                    return (
                      <div key={job.id} className="space-y-1.5">
                        <div
                          style={{ color: "var(--glp-ink-muted)" }}
                          className="text-center text-[10px] font-bold tracking-wider uppercase"
                        >
                          {job.stage}
                        </div>
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedJobId(job.id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelectedJobId(job.id);
                            }
                          }}
                          style={{
                            backgroundColor: selected
                              ? "var(--glp-indigo-soft)"
                              : "var(--glp-bg-canvas)",
                            borderColor: selected
                              ? "var(--glp-indigo)"
                              : stageBorderColor(job.status),
                            borderRadius: "var(--glp-radius-md)",
                          }}
                          className="glp-stage-node glp-focus-ring cursor-pointer space-y-2 border p-2.5"
                        >
                          <div className="flex items-center justify-between gap-1">
                            <span
                              style={{ color: stageBorderColor(job.status) }}
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full"
                            >
                              <GlpIcon
                                icon={
                                  job.status === "passed"
                                    ? Check
                                    : job.status === "failed"
                                      ? X
                                      : job.status === "running"
                                        ? Loader2
                                        : Play
                                }
                                size="xs"
                                className={job.status === "running" ? "glp-running-ring" : ""}
                              />
                            </span>
                            <span
                              style={{ color: "var(--glp-ink-muted)" }}
                              className="glp-mono glp-tabular text-[10px]"
                            >
                              {job.duration}
                            </span>
                          </div>

                          <div className="glp-mono truncate text-[11px] font-semibold">
                            {job.jobName}
                          </div>

                          {job.status === "failed" || job.status === "manual" ? (
                            <GlButton
                              variant={job.status === "failed" ? "default" : "dashed"}
                              size="sm"
                              loading={busy}
                              className="w-full"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleRetryOrPlay(job.id);
                              }}
                            >
                              <GlpIcon
                                icon={job.status === "failed" ? RefreshCw : Play}
                                size="xs"
                              />
                              <span>
                                {job.status === "failed"
                                  ? isZh
                                    ? "重试"
                                    : "Retry"
                                  : isZh
                                    ? "执行"
                                    : "Play"}
                              </span>
                            </GlButton>
                          ) : (
                            <GlBadge status={job.status} compact />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Live Job Trace Drawer */}
            <section
              style={{
                backgroundColor: "var(--glp-bg-surface)",
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-md)",
                boxShadow: "var(--glp-shadow-card)",
              }}
              className="glp-panel-in overflow-hidden border"
            >
              <div
                style={{
                  backgroundColor: "var(--glp-bg-canvas)",
                  borderColor: "var(--glp-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <GlpIcon icon={Terminal} size="sm" />
                  <span className="glp-mono">{selectedJob.jobName}</span>
                  <GlBadge status={selectedJob.status} compact />
                  <span style={{ color: "var(--glp-ink-muted)" }} className="glp-mono text-[11px]">
                    runner: {selectedJob.runner}
                  </span>
                </div>
                <span
                  style={{ color: "var(--glp-ink-muted)" }}
                  className="glp-mono glp-tabular text-[11px]"
                >
                  {selectedJob.duration}
                </span>
              </div>
              <div
                style={{ backgroundColor: "var(--glp-bg-code)" }}
                className="overflow-x-auto p-4"
              >
                <pre
                  style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-ink)" }}
                  className="space-y-1 text-xs leading-relaxed"
                >
                  {selectedJob.trace.map((line, i) => (
                    <div key={i} className="flex gap-3">
                      <span
                        style={{ color: "var(--glp-ink-muted)" }}
                        className="glp-tabular w-5 shrink-0 text-right select-none"
                      >
                        {i + 1}
                      </span>
                      <span
                        style={{
                          color: line.startsWith("ERROR")
                            ? "var(--glp-failed-ink)"
                            : line.includes("succeeded")
                              ? "var(--glp-passed-ink)"
                              : "var(--glp-ink)",
                        }}
                      >
                        {line}
                      </span>
                    </div>
                  ))}
                </pre>
              </div>
            </section>
          </div>
        ) : (
          /* Issue / MR Board Switcher */
          <div className="grid gap-4 md:grid-cols-3">
            {(
              [
                { key: "dev", title: "workflow::in-dev", tone: "blue" },
                { key: "review", title: "workflow::in-review", tone: "indigo" },
                { key: "ready", title: "workflow::ready-to-merge", tone: "passed" },
              ] as const
            ).map((col) => {
              const items = BOARD_CARDS.filter((c) => c.column === col.key);
              return (
                <section
                  key={col.key}
                  style={{
                    backgroundColor: "var(--glp-bg-surface)",
                    borderColor: "var(--glp-border)",
                    borderRadius: "var(--glp-radius-md)",
                  }}
                  className="space-y-3 border p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <GlLabel
                      scope={col.title.split("::")[0]}
                      value={col.title.split("::")[1]}
                      tone={col.tone}
                    />
                    <span
                      style={{ color: "var(--glp-ink-muted)" }}
                      className="glp-mono glp-tabular text-xs font-semibold"
                    >
                      {items.length}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {items.map((card) => (
                      <article
                        key={card.iid}
                        style={{
                          backgroundColor: "var(--glp-bg-canvas)",
                          borderColor: "var(--glp-border)",
                          borderRadius: "var(--glp-radius-sm)",
                        }}
                        className="space-y-2.5 border p-3"
                      >
                        <div className="flex items-start gap-1.5 text-xs font-semibold">
                          <GlpIcon
                            icon={GitMerge}
                            size="sm"
                            className="mt-0.5 text-[var(--glp-indigo-ink)]"
                          />
                          <span>{card.title[isZh ? "zh" : "en"]}</span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <span
                              style={{ color: "var(--glp-indigo-ink)" }}
                              className="glp-mono font-semibold"
                            >
                              {card.iid}
                            </span>
                            <GlWeightBadge weight={card.weight} />
                          </div>
                          <GlPipelineMiniGraph stages={card.stages} compact />
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
