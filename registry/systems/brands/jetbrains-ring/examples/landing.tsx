import {
  Activity,
  CheckCircle2,
  Code2,
  Cpu,
  GitBranch,
  GitPullRequest,
  Play,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  ForgelineMark,
  JbrAlert,
  JbrButton,
  JbrIcon,
  JbrIsland,
  JbrSegmentedTabs,
  JbrTag,
} from "../primitives";

type SuiteModuleKey = "tracker" | "pipelines" | "packages";

interface SuiteProfile {
  headline: { zh: string; en: string };
  subcopy: { zh: string; en: string };
  metrics: {
    label: { zh: string; en: string };
    value: string;
    delta: string;
    tone: "primary" | "success" | "warning";
  }[];
  alertTitle: { zh: string; en: string };
  alertBody: { zh: string; en: string };
  alertTone: "primary" | "success" | "warning";
  chains: {
    id: string;
    name: string;
    ref: string;
    status: "success" | "primary" | "warning";
    statusLabel: { zh: string; en: string };
    duration: string;
    tests: string;
  }[];
}

const SUITE_PROFILES: Record<SuiteModuleKey, SuiteProfile> = {
  tracker: {
    headline: {
      zh: "面向 IDE 工程师的结构化缺陷与冲刺工作台",
      en: "Structured Issue Tracking & Sprint Workbench for IDE Teams",
    },
    subcopy: {
      zh: "在同一套 28px Islands 岛屿界面中联动 Query Assist 语法检索、Git 分支关联与自动构建回归验证。",
      en: "Unite structured Query Assist filtering, Git commit linking, and automated build regression checks inside one 28px Islands workspace.",
    },
    metrics: [
      {
        label: { zh: "当前冲刺未闭环", en: "Open Sprint Issues" },
        value: "42",
        delta: "-9 vs last wk",
        tone: "primary",
      },
      {
        label: { zh: "平均修复周期", en: "Median Fix Time" },
        value: "4.6h",
        delta: "SLA 99.2%",
        tone: "success",
      },
      {
        label: { zh: "待验证回归单", en: "Awaiting QA Verify" },
        value: "7",
        delta: "2 P1 active",
        tone: "warning",
      },
      {
        label: { zh: "查询索引延迟", en: "Query Index Latency" },
        value: "11ms",
        delta: "18.4k issues",
        tone: "primary",
      },
    ],
    alertTitle: { zh: "26.2 里程碑冻结窗口已开启", en: "Release 26.2 Freeze Window Active" },
    alertBody: {
      zh: "仅允许标记 cherry-pick:26.2 的缺陷修复进入主干构建链，常规特性自动分流至 next-26.3。",
      en: "Only issues tagged cherry-pick:26.2 trigger release pipeline runs; feature PRs route to next-26.3.",
    },
    alertTone: "primary",
    chains: [
      {
        id: "c1",
        name: "CORE-2418 · Incremental Index Lock",
        ref: "fix/index-rwlock",
        status: "success",
        statusLabel: { zh: "已验证", en: "Verified" },
        duration: "01m 48s",
        tests: "642 pass",
      },
      {
        id: "c2",
        name: "KRNL-894 · LSP Hover Debounce",
        ref: "feat/lsp-hover",
        status: "primary",
        statusLabel: { zh: "运行中", en: "Running" },
        duration: "00m 54s",
        tests: "318 / 490",
      },
      {
        id: "c3",
        name: "UI-1102 · High-DPI Gutter Clip",
        ref: "fix/hidpi-gutter",
        status: "warning",
        statusLabel: { zh: "排队中", en: "Queued" },
        duration: "--",
        tests: "waiting",
      },
    ],
  },
  pipelines: {
    headline: {
      zh: "多平台增量编译与构建依赖链检视中心",
      en: "Multi-Target Incremental Compilation & Build Chain Console",
    },
    subcopy: {
      zh: "跨 Linux、macOS arm64 与 Windows 构建代理复用增量缓存，分钟级定位失败测试与退出码。",
      en: "Share incremental compilation caches across Linux, macOS arm64, and Windows agents with instant exit-code and flaky-test triage.",
    },
    metrics: [
      {
        label: { zh: "24h 构建通过率", en: "24h Pipeline Pass" },
        value: "98.4%",
        delta: "314 / 319",
        tone: "success",
      },
      {
        label: { zh: "缓存命中率", en: "Build Cache Hit" },
        value: "91.7%",
        delta: "-6m avg save",
        tone: "primary",
      },
      {
        label: { zh: "在线构建代理", en: "Online Build Agents" },
        value: "28 / 32",
        delta: "4 warm idle",
        tone: "success",
      },
      {
        label: { zh: "隔离不稳定测试", en: "Muted Flaky Tests" },
        value: "2",
        delta: "auto-retried",
        tone: "warning",
      },
    ],
    alertTitle: { zh: "全部核心构建代理运行健康", en: "All Core Build Agent Pools Nominal" },
    alertBody: {
      zh: "eu-central 与 ap-east 镜像缓存已同步最新 JDK 21 与 Rust 1.85 工具链，队列等待均值 9 秒。",
      en: "EU-Central and AP-East caches synced JDK 21 and Rust 1.85 toolchains; median queue wait is 9s.",
    },
    alertTone: "success",
    chains: [
      {
        id: "c1",
        name: "Build #4812 · Core Compiler",
        ref: "main @ 9a4c1ef",
        status: "success",
        statusLabel: { zh: "通过", en: "Passed" },
        duration: "02m 18s",
        tests: "1,428 pass",
      },
      {
        id: "c2",
        name: "Build #4813 · Native arm64 Wheel",
        ref: "release/26.2",
        status: "primary",
        statusLabel: { zh: "编译中", en: "Building" },
        duration: "01m 09s",
        tests: "step 2 / 4",
      },
      {
        id: "c3",
        name: "Build #4811 · Nightly Fuzz Matrix",
        ref: "nightly/fuzz",
        status: "warning",
        statusLabel: { zh: "2 个波动", en: "2 Flaky" },
        duration: "07m 42s",
        tests: "4,910 pass",
      },
    ],
  },
  packages: {
    headline: {
      zh: "受签制品仓库与内部插件分发枢纽",
      en: "Signed Artifact Feeds & Internal IDE Plugin Registry",
    },
    subcopy: {
      zh: "统一托管 Maven、npm 与原生 CLI 制品，按项目角色自动执行 SBOM 清单与 GPG 签名核验。",
      en: "Host Maven, npm, and native CLI artifacts with automatic SBOM generation, GPG attestation, and project-scoped retention rules.",
    },
    metrics: [
      {
        label: { zh: "已签名制品包", en: "Signed Packages" },
        value: "1,284",
        delta: "100% SBOM",
        tone: "success",
      },
      {
        label: { zh: "周分发流量", en: "Weekly Registry Pulls" },
        value: "84.2k",
        delta: "+14% WoW",
        tone: "primary",
      },
      {
        label: { zh: "待审批外部依赖", en: "Pending License Audit" },
        value: "3",
        delta: "Apache/MIT",
        tone: "warning",
      },
      {
        label: { zh: "镜像校验耗时", en: "Digest Verify Time" },
        value: "38ms",
        delta: "SHA-256",
        tone: "primary",
      },
    ],
    alertTitle: { zh: "制品保留策略将在今晚执行清理", en: "Snapshot Retention Sweep Scheduled" },
    alertBody: {
      zh: "超过 30 天的未标记 snapshot 构建产物将自动归档，正式 release/26.2 制品永久锁定。",
      en: "Untagged snapshot artifacts older than 30 days will archive tonight; release/26.2 packages remain pinned.",
    },
    alertTone: "warning",
    chains: [
      {
        id: "c1",
        name: "@forgeline/ring-tokens@26.2.1",
        ref: "npm-internal",
        status: "success",
        statusLabel: { zh: "已签发", en: "Published" },
        duration: "19s",
        tests: "SHA verified",
      },
      {
        id: "c2",
        name: "org.forgeline:kernel-lsp:26.2.1",
        ref: "maven-releases",
        status: "success",
        statusLabel: { zh: "已签发", en: "Published" },
        duration: "24s",
        tests: "GPG OK",
      },
      {
        id: "c3",
        name: "forgeline-cli-darwin-arm64.tar.gz",
        ref: "native-bin",
        status: "primary",
        statusLabel: { zh: "公证中", en: "Notarizing" },
        duration: "01m 05s",
        tests: "SBOM ready",
      },
    ],
  },
};

export default function JetBrainsRingLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [moduleKey, setModuleKey] = React.useState<SuiteModuleKey>("tracker");
  const [selectedChainId, setSelectedChainId] = React.useState("c1");
  const [syncing, setSyncing] = React.useState(false);

  const profile = SUITE_PROFILES[moduleKey];
  const activeChain = profile.chains.find((c) => c.id === selectedChainId) ?? profile.chains[0];

  const switchModule = (next: SuiteModuleKey) => {
    setModuleKey(next);
    setSelectedChainId("c1");
  };

  const handleTriggerSync = () => {
    setSyncing(true);
    window.setTimeout(() => setSyncing(false), 800);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--jbr-bg)",
        color: "var(--jbr-ink)",
        fontFamily: "var(--jbr-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Full-Bleed JetBrains Hub / IDE Top Navigation Bar */}
      <nav
        style={{
          backgroundColor: "var(--jbr-surface)",
          borderColor: "var(--jbr-border)",
          boxShadow: "var(--jbr-shadow-card)",
        }}
        className="border-b px-4 py-2 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <ForgelineMark className="h-6 w-6" />
            <span className="text-[13px] font-semibold tracking-[-0.01em]">Forgeline DevSuite</span>
            <JbrTag tone="purple" mono>
              release/26.2
            </JbrTag>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <JbrSegmentedTabs
              ariaLabel={isZh ? "研发套件模块" : "Suite modules"}
              value={moduleKey}
              onChange={switchModule}
              options={[
                { value: "tracker", label: isZh ? "缺陷追踪" : "Issues", badge: "42" },
                { value: "pipelines", label: isZh ? "构建链" : "Pipelines", badge: "98%" },
                { value: "packages", label: isZh ? "制品库" : "Packages", badge: "1.2k" },
              ]}
            />
            <JbrButton variant="primary" size="md" loading={syncing} onClick={handleTriggerSync}>
              {!syncing ? <JbrIcon icon={Play} size="sm" /> : null}
              {isZh ? "运行流水线" : "Run Pipeline"}
            </JbrButton>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-3 p-4 sm:p-6">
        {/* Hero Islands Grid */}
        <div className="grid gap-3 lg:grid-cols-12">
          <JbrIsland
            className="lg:col-span-7"
            activeAccent
            title={
              <span className="flex items-center gap-2">
                <JbrIcon icon={Code2} size="sm" />
                <span>{isZh ? "Forgeline Islands 工作空间" : "Forgeline Islands Workspace"}</span>
              </span>
            }
            headerRight={
              <JbrTag tone="success" dot>
                {isZh ? "28/32 代理在线" : "28/32 Agents Online"}
              </JbrTag>
            }
            bodyClassName="space-y-4 p-4"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <JbrTag tone="primary">JDK 21 · Rust 1.85</JbrTag>
                <JbrTag tone="default">{isZh ? "增量编译缓存" : "Incremental Cache"}</JbrTag>
                <JbrTag tone="default">{isZh ? "分支预检" : "Branch Pre-Flight"}</JbrTag>
              </div>
              <h1 className="text-[20px] leading-[1.22] font-semibold tracking-[-0.02em] sm:text-[23px]">
                {isZh ? profile.headline.zh : profile.headline.en}
              </h1>
              <p
                style={{ color: "var(--jbr-ink-secondary)" }}
                className="text-[13px] leading-[1.6]"
              >
                {isZh ? profile.subcopy.zh : profile.subcopy.en}
              </p>
            </div>

            {/* Compact 4-Up Telemetry Strip */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {profile.metrics.map((m) => (
                <div
                  key={m.label.en}
                  style={{
                    backgroundColor: "var(--jbr-surface-inset)",
                    borderColor: "var(--jbr-border)",
                    borderRadius: "var(--jbr-radius-md)",
                  }}
                  className="min-w-0 border p-2.5"
                >
                  <div style={{ color: "var(--jbr-ink-muted)" }} className="truncate text-[11px]">
                    {isZh ? m.label.zh : m.label.en}
                  </div>
                  <div
                    style={{ fontFamily: "var(--jbr-font-mono)" }}
                    className="jbr-tabular mt-1 text-[17px] font-semibold tracking-[-0.02em]"
                  >
                    {m.value}
                  </div>
                  <div className="mt-1">
                    <JbrTag tone={m.tone}>{m.delta}</JbrTag>
                  </div>
                </div>
              ))}
            </div>

            <JbrAlert
              tone={profile.alertTone}
              title={isZh ? profile.alertTitle.zh : profile.alertTitle.en}
            >
              {isZh ? profile.alertBody.zh : profile.alertBody.en}
            </JbrAlert>
          </JbrIsland>

          {/* Right Live Build/Task Chain Inspector Island */}
          <JbrIsland
            className="lg:col-span-5"
            title={
              <span className="flex items-center gap-2">
                <JbrIcon icon={Activity} size="sm" />
                <span>{isZh ? "活动构建与提交链" : "Live Build & Commit Chain"}</span>
              </span>
            }
            headerRight={
              <span
                style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                className="jbr-tabular flex items-center gap-1.5 text-[11px]"
              >
                <span
                  style={{ backgroundColor: "var(--jbr-success)" }}
                  className="jbr-pulse-runner inline-block h-1.5 w-1.5 rounded-full"
                />
                eu-runner-04
              </span>
            }
            bodyClassName="space-y-3 p-3.5"
          >
            <div className="space-y-1.5">
              {profile.chains.map((item) => {
                const selected = item.id === activeChain.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedChainId(item.id)}
                    style={{
                      backgroundColor: selected
                        ? "var(--jbr-primary-soft)"
                        : "var(--jbr-surface-inset)",
                      borderColor: selected ? "var(--jbr-brand-cobalt)" : "var(--jbr-border)",
                      borderRadius: "var(--jbr-radius-md)",
                    }}
                    className="jbr-btn-motion jbr-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <div
                        style={{ color: "var(--jbr-ink)" }}
                        className="truncate text-[12px] font-semibold"
                      >
                        {item.name}
                      </div>
                      <div
                        style={{
                          color: "var(--jbr-ink-muted)",
                          fontFamily: "var(--jbr-font-mono)",
                        }}
                        className="mt-0.5 flex items-center gap-2 text-[11px]"
                      >
                        <span className="inline-flex items-center gap-1 truncate">
                          <JbrIcon icon={GitBranch} size="xs" />
                          {item.ref}
                        </span>
                        <span className="jbr-tabular shrink-0">{item.duration}</span>
                      </div>
                    </div>
                    <JbrTag tone={item.status} dot>
                      {isZh ? item.statusLabel.zh : item.statusLabel.en}
                    </JbrTag>
                  </button>
                );
              })}
            </div>

            {/* Selected Chain Telemetry Summary */}
            <div
              key={activeChain.id}
              style={{
                backgroundColor: "var(--jbr-surface-code)",
                borderColor: "var(--jbr-border)",
                borderRadius: "var(--jbr-radius-md)",
              }}
              className="jbr-panel-in space-y-2 border p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ color: "var(--jbr-primary-ink)", fontFamily: "var(--jbr-font-mono)" }}
                  className="truncate text-[11px] font-semibold"
                >
                  {activeChain.ref}
                </span>
                <span
                  style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                  className="jbr-tabular text-[11px]"
                >
                  {activeChain.tests}
                </span>
              </div>
              <pre
                style={{
                  color: "var(--jbr-ink-secondary)",
                  fontFamily: "var(--jbr-font-mono)",
                }}
                className="overflow-x-auto text-[11px] leading-[1.55]"
              >
                {`[19:24:02] checkout ${activeChain.ref}
[19:24:11] cache-restore hit=91.7% (incremental)
[19:25:04] verify-suite -> ${activeChain.tests} (${activeChain.duration})`}
              </pre>
            </div>
          </JbrIsland>
        </div>

        {/* Bottom 3-Column Feature Capabilities Islands */}
        <div className="grid gap-3 md:grid-cols-3">
          {[
            {
              icon: Terminal,
              tag: "QUERY ASSIST",
              title: { zh: "结构化语法检索", en: "Typed Query Assist" },
              body: {
                zh: "以 project:、state:、assignee: 令牌替代冗长下拉筛选，键盘回车即完成千条缺陷过滤。",
                en: "Replace stacked dropdowns with typed project:, state:, and assignee: tokens for instant keyboard triage.",
              },
            },
            {
              icon: Cpu,
              tag: "BUILD CHAINS",
              title: { zh: "可视化构建依赖链", en: "Connected Build Chains" },
              body: {
                zh: "自动追踪上游编译、并行测试矩阵与制品签名步骤，仅重跑受变更影响的下游节点。",
                en: "Track compile, parallel test matrices, and artifact signing stages while re-running only affected nodes.",
              },
            },
            {
              icon: ShieldCheck,
              tag: "HUB RBAC",
              title: { zh: "细粒度令牌与仓库治理", en: "Scoped PAT & VCS Governance" },
              body: {
                zh: "为每个 CI 代理池与开发者发放最小权限访问令牌，完整记录仓库拉取与发布审计。",
                en: "Issue minimal-scope personal tokens and agent pool credentials with full VCS and release audit trails.",
              },
            },
          ].map((card) => (
            <JbrIsland key={card.tag} bodyClassName="space-y-2 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--jbr-primary-ink)" }}>
                  <JbrIcon icon={card.icon} size="md" />
                </span>
                <JbrTag tone="default">{card.tag}</JbrTag>
              </div>
              <h3 className="text-[13px] font-semibold">{isZh ? card.title.zh : card.title.en}</h3>
              <p
                style={{ color: "var(--jbr-ink-secondary)" }}
                className="text-[12px] leading-[1.6]"
              >
                {isZh ? card.body.zh : card.body.en}
              </p>
            </JbrIsland>
          ))}
        </div>

        {/* Compact Status Footer Strip */}
        <footer
          style={{
            backgroundColor: "var(--jbr-surface)",
            borderColor: "var(--jbr-border)",
            borderRadius: "var(--jbr-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2 text-[11px]"
        >
          <div
            style={{ color: "var(--jbr-ink-muted)" }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-1">
              <JbrIcon icon={CheckCircle2} size="xs" />
              {isZh ? "增量缓存与代理池就绪" : "Incremental Cache & Agents Healthy"}
            </span>
            <span className="inline-flex items-center gap-1">
              <JbrIcon icon={GitPullRequest} size="xs" />
              {isZh ? "Forgeline DevSuite 26.2" : "Forgeline DevSuite 26.2"}
            </span>
          </div>
          <span style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}>
            Forgeline Hub · build 262.4812
          </span>
        </footer>
      </div>
    </div>
  );
}
