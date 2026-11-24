import {
  Activity,
  ArrowRight,
  Check,
  Code2,
  Copy,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  Rocket,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { GlBadge, GlButton, GlLabel, GlpIcon, TanukiPrismMark } from "../primitives";

type LifecycleStageId = "plan" | "code" | "build" | "secure" | "deploy" | "monitor";

interface LifecycleSpec {
  id: LifecycleStageId;
  label: { zh: string; en: string };
  headline: { zh: string; en: string };
  desc: { zh: string; en: string };
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  scope: string;
  scopeVal: string;
  yamlFile: string;
  yaml: string;
  scanSummary: { zh: string; en: string };
  scanStatus: "passed" | "running" | "indigo" | "orange";
}

const LIFECYCLE_STAGES: LifecycleSpec[] = [
  {
    id: "plan",
    label: { zh: "规划 Plan", en: "Plan" },
    headline: {
      zh: "用 Epic、里程碑与 Issue Weight 量化交付节奏",
      en: "Align roadmaps with Epics, Milestones, and Issue Weights",
    },
    desc: {
      zh: "在代码仓内直接规划迭代权重、Scoped Labels 与依赖路线图，消除项目管理与提交记录之间的断层。",
      en: "Track iteration velocity, scoped labels, and dependency boards right beside source repositories.",
    },
    icon: Layers,
    scope: "stage",
    scopeVal: "plan",
    yamlFile: ".gitlab/issue_templates/feature.md",
    yaml: `---
name: Edge Gateway Feature Proposal
labels: ["workflow::planning", "priority::p1"]
weight: 5
---
### Rollout Acceptance Criteria
- [ ] Zero-downtime mTLS certificate rotation
- [ ] SAST & Dependency scanning gates green`,
    scanSummary: {
      zh: "Milestone 17.6 · 42 个 Issue 权重总计 128 · 燃尽图正常",
      en: "Milestone 17.6 · 42 issues totaling weight 128 · On track",
    },
    scanStatus: "indigo",
  },
  {
    id: "code",
    label: { zh: "编码 Code", en: "Code" },
    headline: {
      zh: "由 CODEOWNERS 驱动的 Merge Request 与行内评审",
      en: "Merge Requests backed by CODEOWNERS and inline diff reviews",
    },
    desc: {
      zh: "每次推送自动触发流水线验证、安全差异对比与强制评审规则，确保主分支随时处于可发布状态。",
      en: "Every push triggers pipeline checks, diff annotations, and required approvals to keep main deployable.",
    },
    icon: Code2,
    scope: "stage",
    scopeVal: "code",
    yamlFile: ".gitlab/CODEOWNERS",
    yaml: `# Security-critical TLS & Auth paths require 2 approvals
[Security & Crypto][2] @appsec-team @platform-maintainers
pkg/tls/**
pkg/auth/**

[CI Infrastructure] @release-engineering
.gitlab-ci.yml`,
    scanSummary: {
      zh: "CODEOWNERS 规则已匹配 · 强制 2 名 Maintainer 签名批准",
      en: "CODEOWNERS matched · 2 Maintainer approvals enforced",
    },
    scanStatus: "passed",
  },
  {
    id: "build",
    label: { zh: "构建 Build", en: "Build" },
    headline: {
      zh: "声明式 .gitlab-ci.yml 与弹性 Kubernetes Runner 集群",
      en: "Declarative .gitlab-ci.yml pipelines on autoscaling runners",
    },
    desc: {
      zh: "通过有向无环图（DAG `needs:`）并行执行编译、单测与 OCI 镜像打包，自动复用分布式构建缓存。",
      en: "Run parallel DAG jobs with needs:, shared object caches, and signed OCI builds across Kubernetes fleets.",
    },
    icon: Terminal,
    scope: "stage",
    scopeVal: "build",
    yamlFile: ".gitlab-ci.yml",
    yaml: `stages: [lint, test, secure, package, deploy]

build_oci:
  stage: package
  needs: ["unit_go_race", "sast_semgrep"]
  image: gcr.io/kaniko-project/executor:v1.23
  script:
    - /kaniko/executor --context . --destination $CI_REGISTRY_IMAGE:$CI_COMMIT_SHORT_SHA`,
    scanSummary: {
      zh: "Pipeline #904218 · 6 阶段并行耗时 2m 34s · 缓存命中 94%",
      en: "Pipeline #904218 · 6-stage DAG finished in 2m 34s · 94% cache hit",
    },
    scanStatus: "passed",
  },
  {
    id: "secure",
    label: { zh: "安全 Secure", en: "Secure" },
    headline: {
      zh: "内置 SAST、密钥泄露扫描与 SBOM 依赖合规门禁",
      en: "Built-in SAST, Secret Detection, and SBOM compliance gates",
    },
    desc: {
      zh: "安全扫描直接嵌入 Merge Request 审批卡片，高危漏洞在代码合入前即被精确拦截并指向源码行号。",
      en: "Surface SAST, container scanning, and secret detection diffs inside every Merge Request before merge.",
    },
    icon: ShieldCheck,
    scope: "stage",
    scopeVal: "secure",
    yamlFile: ".gitlab-ci.yml (Security Include)",
    yaml: `include:
  - template: Jobs/SAST.gitlab-ci.yml
  - template: Jobs/Secret-Detection.gitlab-ci.yml
  - template: Jobs/Container-Scanning.gitlab-ci.yml

variables:
  SAST_EXCLUDED_PATHS: "vendor/,testdata/"
  CS_SEVERITY_THRESHOLD: "HIGH"`,
    scanSummary: {
      zh: "SAST 0 高危 · Secret Detection 0 泄露 · Cosign 镜像已签名",
      en: "SAST 0 Critical/High · 0 leaked secrets · Cosign signature verified",
    },
    scanStatus: "passed",
  },
  {
    id: "deploy",
    label: { zh: "发布 Deploy", en: "Deploy" },
    headline: {
      zh: "受保护环境审批、金丝雀灰度与一键回滚",
      en: "Protected environments, canary rollouts, and instant rollbacks",
    },
    desc: {
      zh: "结合受保护分支规则与手动生产审批门禁，安全推进 Helm / GitOps 金丝雀发布并完整保留审计日志。",
      en: "Gate production deployments with protected environments, manual play triggers, and auditable Helm rollouts.",
    },
    icon: Rocket,
    scope: "stage",
    scopeVal: "deploy",
    yamlFile: ".gitlab-ci.yml (Prod Canary)",
    yaml: `deploy_prod_canary:
  stage: deploy
  environment:
    name: production/eu-central
    deployment_tier: production
  when: manual
  rules:
    - if: $CI_COMMIT_BRANCH == $CI_DEFAULT_BRANCH`,
    scanSummary: {
      zh: "production/eu-central 受保护 · 等待 Release Manager 手动放行",
      en: "production/eu-central protected · Awaiting manual release approval",
    },
    scanStatus: "orange",
  },
  {
    id: "monitor",
    label: { zh: "观测 Monitor", en: "Monitor" },
    headline: {
      zh: "实时 DORA 效能指标与发布健康度回溯",
      en: "Live DORA metrics and deployment health telemetry",
    },
    desc: {
      zh: "自动汇总部署频率、变更前置时间、变更失败率与平均恢复时间，让工程效能改进有据可依。",
      en: "Measure Deployment Frequency, Lead Time for Changes, Change Failure Rate, and MTTR automatically.",
    },
    icon: Activity,
    scope: "stage",
    scopeVal: "monitor",
    yamlFile: "dora_telemetry_snapshot.json",
    yaml: `{
  "environment": "production/eu-central",
  "deployment_frequency": "18.4 / day",
  "lead_time_for_changes": "1.6 hours",
  "change_failure_rate": "1.2%",
  "time_to_restore_service": "11 minutes"
}`,
    scanSummary: {
      zh: "DORA 四项指标连续 90 天保持 Elite 级别",
      en: "All 4 DORA benchmarks sustained in Elite tier over 90 days",
    },
    scanStatus: "passed",
  },
];

export default function GitLabPajamasLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeStageId, setActiveStageId] = React.useState<LifecycleStageId>("build");
  const [copiedYaml, setCopiedYaml] = React.useState(false);

  const stage = LIFECYCLE_STAGES.find((s) => s.id === activeStageId) ?? LIFECYCLE_STAGES[2];

  const handleCopyYaml = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(stage.yaml).catch(() => {});
    }
    setCopiedYaml(true);
    window.setTimeout(() => setCopiedYaml(false), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Subtle Tanuki Orange + GitLab Purple Top Brand Ribbon */}
      <div
        style={{
          background:
            "linear-gradient(90deg, var(--glp-flame) 0%, var(--glp-orange) 34%, var(--glp-gold) 56%, var(--glp-indigo) 100%)",
        }}
        className="h-[3px] w-full"
      />

      {/* Edge-to-Edge GitLab Platform Header & Navigation */}
      <header
        style={{
          backgroundColor: "var(--glp-bg-surface)",
          borderColor: "var(--glp-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex items-center gap-2">
              <TanukiPrismMark className="h-7 w-7" />
              <span className="glp-display text-[15px] font-bold tracking-[-0.02em]">
                {isZh ? "GitLab DevSecOps 平台" : "GitLab DevSecOps"}
              </span>
            </div>
            <nav
              aria-label="Main navigation"
              style={{ color: "var(--glp-ink-secondary)" }}
              className="hidden items-center gap-5 text-xs font-medium md:flex"
            >
              <a href="#platform" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "平台架构" : "Platform"}
              </a>
              <a href="#solutions" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "解决方案" : "Solutions"}
              </a>
              <a href="#cicd" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                CI/CD
              </a>
              <a href="#security" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "安全合规" : "Security"}
              </a>
              <a href="#docs" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "文档" : "Docs"}
              </a>
              <a href="#pricing" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "定价" : "Pricing"}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <GlButton variant="default" size="sm">
              {isZh ? "登录" : "Sign in"}
            </GlButton>
            <GlButton variant="indigo" size="sm">
              <span>{isZh ? "免费试用" : "Get free trial"}</span>
              <GlpIcon icon={ArrowRight} size="xs" />
            </GlButton>
          </div>
        </div>
      </header>

      {/* Hero Section with Tanuki Orange + Purple Accent Badge & Platform Thesis */}
      <section
        style={{
          backgroundColor: "var(--glp-bg-canvas)",
          borderColor: "var(--glp-border)",
        }}
        className="border-b px-4 pt-10 pb-12 sm:px-6 sm:pt-14 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <GlLabel scope="platform" value="single-app" tone="indigo" />
                <GlLabel scope="release" value="17.6" tone="orange" />
              </div>

              <h1 className="glp-display text-3xl leading-[1.1] font-bold tracking-[-0.03em] sm:text-4xl lg:text-[44px]">
                {isZh ? (
                  <>
                    用一套 <span style={{ color: "var(--glp-indigo-ink)" }}>DevSecOps 平台</span>
                    ，贯通从规划到安全发布的每一步。
                  </>
                ) : (
                  <>
                    Ship faster with the{" "}
                    <span style={{ color: "var(--glp-indigo-ink)" }}>
                      most comprehensive DevSecOps
                    </span>{" "}
                    platform.
                  </>
                )}
              </h1>

              <p
                style={{ color: "var(--glp-ink-secondary)" }}
                className="max-w-2xl text-sm leading-relaxed sm:text-[15px]"
              >
                {isZh
                  ? "告别碎片化 CI/CD 与安全插件拼接。在同一套代码仓、流水线引擎与审批门禁下协同推进代码评审、SAST 扫描与生产灰度发布。"
                  : "Replace brittle point-tool chains with one unified source control, CI/CD pipeline engine, SAST security scanner, and compliance workflow."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <GlButton variant="confirm" size="lg">
                  <span>{isZh ? "立即创建项目" : "Start your free trial"}</span>
                  <GlpIcon icon={ArrowRight} size="sm" />
                </GlButton>
                <GlButton variant="default" size="lg">
                  <GlpIcon icon={GitBranch} size="sm" />
                  <span>{isZh ? "浏览 CI/CD 模板" : "Explore CI/CD Catalog"}</span>
                </GlButton>
              </div>
            </div>

            {/* Right: Live Pipeline Throughput & DORA Metrics Card */}
            <div
              style={{
                backgroundColor: "var(--glp-bg-surface)",
                borderColor: "var(--glp-border)",
                borderRadius: "var(--glp-radius-lg)",
                boxShadow: "var(--glp-shadow-elevated)",
              }}
              className="min-w-0 space-y-4 border p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <GlpIcon icon={Gauge} size="sm" className="text-[var(--glp-indigo-ink)]" />
                  <span>
                    {isZh ? "实时 DORA 效能与流水线吞吐" : "Live Pipeline & DORA Telemetry"}
                  </span>
                </div>
                <GlBadge status="passed" label="Elite Tier" compact />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    label: isZh ? "部署频率" : "Deploy Frequency",
                    val: "18.4 / day",
                    delta: "+34%",
                    color: "var(--glp-passed-ink)",
                  },
                  {
                    label: isZh ? "变更前置时间" : "Lead Time",
                    val: "1.6 hrs",
                    delta: "-41%",
                    color: "var(--glp-indigo-ink)",
                  },
                  {
                    label: isZh ? "变更失败率" : "Change Failure",
                    val: "1.2%",
                    delta: "0 crit CVE",
                    color: "var(--glp-blue-ink)",
                  },
                  {
                    label: isZh ? "平均恢复时间" : "MTTR",
                    val: "11 min",
                    delta: "Auto-rollback",
                    color: "var(--glp-orange-ink)",
                  },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    style={{
                      backgroundColor: "var(--glp-bg-canvas)",
                      borderColor: "var(--glp-border)",
                      borderRadius: "var(--glp-radius-sm)",
                    }}
                    className="space-y-1 border p-3"
                  >
                    <div style={{ color: "var(--glp-ink-muted)" }} className="text-[10px]">
                      {metric.label}
                    </div>
                    <div
                      style={{ color: metric.color }}
                      className="glp-mono glp-tabular text-base font-bold"
                    >
                      {metric.val}
                    </div>
                    <div style={{ color: "var(--glp-ink-muted)" }} className="glp-mono text-[10px]">
                      {metric.delta}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "var(--glp-bg-code)",
                  borderColor: "var(--glp-border)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="flex items-center justify-between border px-3 py-2 text-[11px]"
              >
                <span style={{ color: "var(--glp-ink-secondary)" }}>
                  {isZh ? "过去 24h 活跃 Runner 作业" : "Active Runner Jobs (24h)"}
                </span>
                <span
                  className="glp-mono glp-tabular font-semibold"
                  style={{ color: "var(--glp-passed-ink)" }}
                >
                  148,920 passed · 99.3%
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive DevSecOps Lifecycle Stage Explorer */}
      <section id="cicd" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="space-y-1">
            <div
              style={{ color: "var(--glp-orange-ink)" }}
              className="glp-mono text-[11px] font-semibold tracking-wider uppercase"
            >
              {isZh ? "端到端生命周期浏览器" : "END-TO-END DEVSECOPS LIFECYCLE"}
            </div>
            <h2 className="glp-display text-2xl font-bold tracking-[-0.025em] sm:text-3xl">
              {isZh
                ? "点击切换六个生命周期阶段，预览实时配置与安全门禁"
                : "Explore all six lifecycle stages with live .gitlab-ci.yml & security gates"}
            </h2>
          </div>

          {/* 6-Stage Horizontal Stage Selector */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {LIFECYCLE_STAGES.map((st, idx) => {
              const active = st.id === stage.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStageId(st.id)}
                  style={{
                    backgroundColor: active ? "var(--glp-indigo-soft)" : "var(--glp-bg-surface)",
                    borderColor: active ? "var(--glp-indigo)" : "var(--glp-border)",
                    color: active ? "var(--glp-indigo-ink)" : "var(--glp-ink-secondary)",
                    borderRadius: "var(--glp-radius-md)",
                  }}
                  className="glp-btn-motion glp-focus-ring flex cursor-pointer items-center gap-2 border px-3 py-2.5 text-left text-xs font-semibold"
                >
                  <span
                    style={{
                      backgroundColor: active ? "var(--glp-indigo)" : "var(--glp-bg-subtle)",
                      color: active ? "var(--glp-ink-on-indigo)" : "var(--glp-ink-muted)",
                      borderRadius: "var(--glp-radius-sm)",
                    }}
                    className="glp-mono inline-flex h-5 w-5 shrink-0 items-center justify-center text-[10px]"
                  >
                    {idx + 1}
                  </span>
                  <span className="truncate">{st.label[isZh ? "zh" : "en"]}</span>
                </button>
              );
            })}
          </div>

          {/* Stage Split Preview: Narrative + .gitlab-ci.yml & Security Scan */}
          <div
            style={{
              backgroundColor: "var(--glp-bg-surface)",
              borderColor: "var(--glp-border)",
              borderRadius: "var(--glp-radius-lg)",
              boxShadow: "var(--glp-shadow-card)",
            }}
            className="grid overflow-hidden border lg:grid-cols-12"
          >
            <div
              style={{ borderColor: "var(--glp-border)" }}
              className="flex flex-col justify-between gap-5 border-b p-5 sm:p-6 lg:col-span-5 lg:border-r lg:border-b-0"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--glp-indigo-soft)",
                      color: "var(--glp-indigo-ink)",
                      borderRadius: "var(--glp-radius-sm)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center"
                  >
                    <GlpIcon icon={stage.icon} size="md" />
                  </span>
                  <GlLabel scope={stage.scope} value={stage.scopeVal} tone="indigo" />
                </div>
                <h3 className="glp-display text-xl font-bold tracking-[-0.02em]">
                  {stage.headline[isZh ? "zh" : "en"]}
                </h3>
                <p
                  style={{ color: "var(--glp-ink-secondary)" }}
                  className="text-xs leading-relaxed sm:text-[13px]"
                >
                  {stage.desc[isZh ? "zh" : "en"]}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "var(--glp-bg-canvas)",
                  borderColor: "var(--glp-border)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="space-y-2 border p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold">
                    {isZh ? "阶段门禁与安全摘要" : "Stage Gate & Security Preview"}
                  </span>
                  <GlBadge status={stage.scanStatus} compact />
                </div>
                <p style={{ color: "var(--glp-ink-secondary)" }} className="text-[11px]">
                  {stage.scanSummary[isZh ? "zh" : "en"]}
                </p>
              </div>
            </div>

            <div className="flex flex-col lg:col-span-7">
              <div
                style={{
                  backgroundColor: "var(--glp-bg-canvas)",
                  borderColor: "var(--glp-border)",
                }}
                className="flex items-center justify-between gap-2 border-b px-4 py-2.5"
              >
                <span className="glp-mono text-xs font-semibold">{stage.yamlFile}</span>
                <GlButton variant="default" size="sm" onClick={handleCopyYaml}>
                  <GlpIcon icon={copiedYaml ? Check : Copy} size="xs" />
                  <span>
                    {copiedYaml ? (isZh ? "已复制" : "Copied") : isZh ? "复制配置" : "Copy"}
                  </span>
                </GlButton>
              </div>
              <div
                style={{ backgroundColor: "var(--glp-bg-code)" }}
                className="flex-1 overflow-x-auto p-4 sm:p-5"
              >
                <pre
                  style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-ink)" }}
                  className="text-xs leading-relaxed"
                >
                  {stage.yaml}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Column DevSecOps Platform Footer */}
      <footer
        style={{
          backgroundColor: "var(--glp-bg-canvas)",
          borderColor: "var(--glp-border)",
        }}
        className="border-t px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-3 lg:col-span-2">
              <div className="flex items-center gap-2">
                <TanukiPrismMark className="h-6 w-6" />
                <span className="glp-display text-sm font-bold">
                  {isZh ? "GitLab DevSecOps 平台" : "GitLab DevSecOps Platform"}
                </span>
              </div>
              <p
                style={{ color: "var(--glp-ink-muted)" }}
                className="max-w-xs text-xs leading-relaxed"
              >
                {isZh
                  ? "面向现代工程团队的单一应用 DevSecOps 平台，统一代码托管、CI/CD 流水线与安全合规。"
                  : "The single-application DevSecOps platform uniting source code, CI/CD pipelines, security scanning, and compliance."}
              </p>
              <div className="flex items-center gap-2">
                <GlBadge
                  status="passed"
                  label={isZh ? "全部 Runner 节点在线" : "All Runners Operational"}
                  compact
                />
              </div>
            </div>

            {[
              {
                title: isZh ? "平台能力" : "Platform",
                links: isZh
                  ? ["源码与 Merge Request", "CI/CD 流水线", "SAST & 容器安全", "软件包与镜像仓"]
                  : ["Source & MRs", "CI/CD Pipelines", "SAST & Security", "Container Registry"],
              },
              {
                title: isZh ? "解决方案" : "Solutions",
                links: isZh
                  ? ["企业合规治理", "GitOps 与 K8s", "敏捷研发规划", "自托管 Runner"]
                  : [
                      "Enterprise Compliance",
                      "GitOps & K8s",
                      "Agile Planning",
                      "Self-Hosted Runners",
                    ],
              },
              {
                title: isZh ? "开发者资源" : "Resources",
                links: isZh
                  ? ["Pajamas 设计规范", "CI/CD YAML 参考", "API 文档", "系统状态"]
                  : [
                      "Pajamas Design System",
                      "CI/CD YAML Reference",
                      "REST & GraphQL API",
                      "Status Page",
                    ],
              },
            ].map((col) => (
              <div key={col.title} className="space-y-2.5">
                <div className="text-xs font-bold">{col.title}</div>
                <ul className="space-y-1.5">
                  {col.links.map((item) => (
                    <li key={item}>
                      <a
                        href="#footer"
                        onClick={(e) => e.preventDefault()}
                        style={{ color: "var(--glp-ink-muted)" }}
                        className="text-xs hover:underline"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ borderColor: "var(--glp-border)", color: "var(--glp-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-5 text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5">
              <GlpIcon icon={Lock} size="xs" />
              <span>
                {isZh
                  ? "SOC 2 Type II · ISO 27001 · FIPS 140-3 合规就绪"
                  : "SOC 2 Type II · ISO 27001 · FIPS 140-3 Ready"}
              </span>
            </span>
            <span className="glp-mono">Pajamas UI · GitLab Sans &amp; Mono</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
