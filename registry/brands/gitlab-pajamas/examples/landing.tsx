import { CheckCircle2, GitBranch, GitMerge, Lock, Play, ShieldCheck, Terminal } from "lucide-react";
import * as React from "react";
import {
  ForgeFlowMark,
  GlpButton,
  GlpCard,
  GlpIcon,
  GlpPipelineChain,
  GlpScopedLabel,
  type GlpStageNode,
  GlpStatusPill,
  GlpWeightBadge,
} from "../primitives";

const INITIAL_STAGES: GlpStageNode[] = [
  { id: "build", name: "Build", status: "passed", duration: "0m 58s", job: "docker:build-amd64" },
  { id: "unit", name: "Unit", status: "passed", duration: "1m 42s", job: "go:test-race" },
  { id: "sast", name: "SAST", status: "passed", duration: "1m 05s", job: "sec:sast-semgrep" },
  {
    id: "staging",
    name: "Staging",
    status: "running",
    duration: "0m 39s",
    job: "helm:rollout-stage",
  },
  { id: "prod", name: "Prod", status: "manual", duration: "—", job: "helm:rollout-prod" },
];

export default function GitLabPajamasLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stages, setStages] = React.useState<GlpStageNode[]>(INITIAL_STAGES);
  const [selectedId, setSelectedId] = React.useState("staging");
  const [triggering, setTriggering] = React.useState(false);

  const selected = stages.find((s) => s.id === selectedId) ?? stages[0];

  const handleTriggerManual = () => {
    setTriggering(true);
    window.setTimeout(() => {
      setStages((prev) =>
        prev.map((st) =>
          st.id === "staging"
            ? { ...st, status: "passed", duration: "1m 14s" }
            : st.id === "prod"
              ? { ...st, status: "passed", duration: "0m 46s" }
              : st
        )
      );
      setSelectedId("prod");
      setTriggering(false);
    }, 450);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top DevSecOps Navbar */}
        <header
          style={{
            backgroundColor: "var(--glp-bg-surface)",
            borderColor: "var(--glp-border)",
            borderRadius: "var(--glp-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-2.5"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <ForgeFlowMark className="h-6 w-6" />
            <span className="truncate text-sm font-bold tracking-[-0.01em]">
              {isZh ? "熔流研发台 ForgeFlow DevSecOps" : "ForgeFlow DevSecOps"}
            </span>
            <GlpStatusPill status="indigo" label="v17.6" compact />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <GlpButton variant="default" size="sm">
              <GlpIcon icon={GitBranch} size="xs" />
              <span>{isZh ? "查看代码仓" : "Browse repo"}</span>
            </GlpButton>
            <GlpButton variant="indigo" size="sm">
              <GlpIcon icon={GitMerge} size="xs" />
              <span>{isZh ? "新建合并请求" : "New Merge Request"}</span>
            </GlpButton>
          </div>
        </header>

        {/* Hero Split: Narrative + Live Interactive Pipeline & Approval Preview */}
        <div className="grid gap-5 lg:grid-cols-12">
          <GlpCard
            className="lg:col-span-5"
            bodyClassName="flex h-full flex-col justify-between gap-5 p-5"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <GlpScopedLabel scope="platform" value="single-app" tone="indigo" />
                <GlpScopedLabel scope="release" value="2026.11" tone="orange" />
              </div>
              <h1 className="text-2xl leading-[1.16] font-bold tracking-[-0.03em] sm:text-[28px]">
                {isZh ? (
                  <>
                    一条<span style={{ color: "var(--glp-indigo-ink)" }}>端到端流水线</span>
                    串联规划、代码与安全发布。
                  </>
                ) : (
                  <>
                    One calm{" "}
                    <span style={{ color: "var(--glp-indigo-ink)" }}>DevSecOps platform</span> from
                    issue weight to prod deploy.
                  </>
                )}
              </h1>
              <p
                style={{ color: "var(--glp-ink-secondary)" }}
                className="text-xs leading-relaxed sm:text-[13px]"
              >
                {isZh
                  ? "以清晰的中性表面、4px 状态胶囊与可点击圆形 CI/CD 阶段链取代碎片化工具拼接，让每次 Merge Request 审批与 SAST 门禁一目了然。"
                  : "Replace fragmented toolchains with calm neutral surfaces, crisp 4px status pills, connected circular CI/CD stages, and policy-backed Merge Request approvals."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <GlpButton
                  variant="indigo"
                  size="md"
                  loading={triggering}
                  onClick={handleTriggerManual}
                >
                  <GlpIcon icon={Play} size="xs" />
                  <span>
                    {stages.every((s) => s.status === "passed")
                      ? isZh
                        ? "全部阶段已通过"
                        : "All stages passed"
                      : isZh
                        ? "批准并推进生产发布"
                        : "Trigger Prod Rollout"}
                  </span>
                </GlpButton>
                <GlpButton variant="default" size="md">
                  <GlpIcon icon={Terminal} size="xs" />
                  <span>.forge-ci.yml</span>
                </GlpButton>
              </div>

              <div
                style={{ borderColor: "var(--glp-border)" }}
                className="grid grid-cols-3 gap-2 border-t pt-3"
              >
                <div>
                  <div style={{ color: "var(--glp-ink-muted)" }} className="text-[10px]">
                    {isZh ? "日均流水线" : "Daily Pipelines"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-indigo-ink)" }}
                    className="glp-tabular text-sm font-bold"
                  >
                    12,480
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--glp-ink-muted)" }} className="text-[10px]">
                    {isZh ? "SAST 拦截率" : "SAST Catch"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-passed-ink)" }}
                    className="glp-tabular text-sm font-bold"
                  >
                    99.4%
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--glp-ink-muted)" }} className="text-[10px]">
                    {isZh ? "平均构建耗时" : "Median Build"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-orange-ink)" }}
                    className="glp-tabular text-sm font-bold"
                  >
                    2m 41s
                  </div>
                </div>
              </div>
            </div>
          </GlpCard>

          {/* Interactive Connected Pipeline + Approval Card */}
          <GlpCard
            elevated
            header={
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-indigo-ink)" }}
                >
                  Pipeline #904218
                </span>
                <span style={{ color: "var(--glp-ink-muted)" }} className="text-xs font-normal">
                  feat/zero-downtime-runner
                </span>
              </div>
            }
            actions={
              <div className="flex items-center gap-1.5">
                <GlpWeightBadge weight={5} />
                <GlpStatusPill
                  status={stages.every((s) => s.status === "passed") ? "passed" : "running"}
                  compact
                />
              </div>
            }
            className="lg:col-span-7"
            bodyClassName="space-y-4 p-5"
          >
            {/* Connected Circular Stage Graph */}
            <div
              style={{
                backgroundColor: "var(--glp-bg-canvas)",
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-sm)",
              }}
              className="overflow-x-auto border px-4 py-4"
            >
              <GlpPipelineChain
                stages={stages}
                selectedId={selected.id}
                onSelect={(st) => setSelectedId(st.id)}
              />
            </div>

            {/* Selected Stage Detail Bar */}
            <div
              style={{
                backgroundColor: "var(--glp-bg-code)",
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-sm)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5"
            >
              <div className="min-w-0 space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold">{selected.name}</span>
                  <code
                    style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-ink-muted)" }}
                    className="text-[11px]"
                  >
                    {selected.job}
                  </code>
                </div>
                <div style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                  {isZh
                    ? "点击上方圆形节点切换检验任意 CI 阶段"
                    : "Click any stage circle above to inspect job state"}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-ink-secondary)" }}
                  className="glp-tabular text-xs font-semibold"
                >
                  {selected.duration}
                </span>
                <GlpStatusPill status={selected.status} compact />
              </div>
            </div>

            {/* Security Scan Gate Summary */}
            <div className="grid gap-2.5 sm:grid-cols-3">
              {[
                {
                  name: "SAST Scan",
                  detail: isZh ? "0 高危漏洞" : "0 Critical CVEs",
                  status: "passed" as const,
                },
                {
                  name: "Container Scan",
                  detail: isZh ? "镜像已签名" : "Cosign verified",
                  status: "passed" as const,
                },
                {
                  name: "MR Approvals",
                  detail: isZh ? "2 / 2 已批准" : "2 / 2 Approved",
                  status: "indigo" as const,
                },
              ].map((gate) => (
                <div
                  key={gate.name}
                  style={{
                    backgroundColor: "var(--glp-bg-surface)",
                    borderColor: "var(--glp-border)",
                    borderRadius: "var(--glp-radius-sm)",
                  }}
                  className="space-y-1.5 border p-3"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold">{gate.name}</span>
                    <GlpStatusPill status={gate.status} compact />
                  </div>
                  <div style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                    {gate.detail}
                  </div>
                </div>
              ))}
            </div>
          </GlpCard>
        </div>

        {/* Bottom Lifecycle Pillars */}
        <div
          style={{
            backgroundColor: "var(--glp-bg-surface)",
            borderColor: "var(--glp-border)",
            borderRadius: "var(--glp-radius-md)",
          }}
          className="grid gap-3 border p-4 sm:grid-cols-3"
        >
          {[
            {
              icon: CheckCircle2,
              title: isZh ? "规则驱动合并审批" : "Rule-Based MR Approvals",
              desc: isZh
                ? "Code Owners、安全团队与合规审计多轨把关"
                : "Code Owners, AppSec, and release gates in one widget",
            },
            {
              icon: ShieldCheck,
              title: isZh ? "左移 DevSecOps 扫描" : "Shift-Left Security Gates",
              desc: isZh
                ? "每次提交自动执行 SAST、密钥与依赖扫描"
                : "Automatic SAST, secret detection, and SBOM scans per push",
            },
            {
              icon: Lock,
              title: isZh ? "可审计受保护环境" : "Protected Deploy Environments",
              desc: isZh
                ? "手动审批节点 + 签名提交保障生产变更"
                : "Manual deployment approvals with signed-commit verification",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-2.5">
              <span
                style={{
                  backgroundColor: "var(--glp-indigo-soft)",
                  color: "var(--glp-indigo-ink)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
              >
                <GlpIcon icon={item.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold">{item.title}</div>
                <div style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
