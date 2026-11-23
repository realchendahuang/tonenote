import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  GitCommit,
  Play,
  RotateCw,
  Terminal,
  XCircle,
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
  type JbrTone,
} from "../primitives";

type StageId = "compile" | "tests" | "inspect" | "publish";
type StageStatus = "passed" | "running" | "failed" | "queued";

interface PipelineStage {
  id: StageId;
  stepNo: string;
  name: { zh: string; en: string };
  agent: string;
  duration: string;
  status: StageStatus;
  progress: number;
  summary: { zh: string; en: string };
  logs: { ts: string; level: "INFO" | "PASS" | "WARN" | "ERR"; msg: string }[];
  artifact: { name: string; size: string; sha256: string };
}

const INITIAL_STAGES: PipelineStage[] = [
  {
    id: "compile",
    stepNo: "01",
    name: { zh: "增量编译与依赖快照", en: "Incremental Compile & Snapshot" },
    agent: "forge-linux-x64-08",
    duration: "00m 41s",
    status: "passed",
    progress: 100,
    summary: {
      zh: "缓存命中 94%，产出 4 个核心模块 JAR 与类型定义",
      en: "94% remote cache hit; built 4 core modules and d.ts declarations",
    },
    logs: [
      {
        ts: "19:20:01",
        level: "INFO",
        msg: "Restoring incremental build cache key=linux-x64-26.2-9a4c1ef",
      },
      {
        ts: "19:20:08",
        level: "INFO",
        msg: "Compiling :core-indexer, :lsp-protocol, :ring-web-shell (parallel=8)",
      },
      {
        ts: "19:20:39",
        level: "PASS",
        msg: "0 compiler errors, 0 deprecation warnings across 412 files",
      },
      { ts: "19:20:42", level: "PASS", msg: "Uploaded build-snapshot-4812.tar.zst (18.4 MB)" },
    ],
    artifact: { name: "build-snapshot-4812.tar.zst", size: "18.4 MB", sha256: "e84b91d0...7f2a" },
  },
  {
    id: "tests",
    stepNo: "02",
    name: { zh: "并行单元与集成测试", en: "Parallel Unit & Integration Suite" },
    agent: "forge-macos-arm64-03",
    duration: "01m 18s",
    status: "passed",
    progress: 100,
    summary: {
      zh: "1,428 项测试通过，2 项已知波动用例已自动重跑通过",
      en: "1,428 tests passed; 2 muted flaky cases passed on retry",
    },
    logs: [
      {
        ts: "19:20:44",
        level: "INFO",
        msg: "Dispatching 8 test shards across macOS-arm64 worker pool",
      },
      {
        ts: "19:21:19",
        level: "WARN",
        msg: "Retry #1 SocketPoolTest#testReconnectWindow (flaky-tag)",
      },
      {
        ts: "19:21:24",
        level: "PASS",
        msg: "SocketPoolTest#testReconnectWindow recovered in 412ms",
      },
      {
        ts: "19:22:02",
        level: "PASS",
        msg: "Suite finished: 1,428 passed, 0 failed, coverage 89.4%",
      },
    ],
    artifact: { name: "junit-report-4812.xml", size: "2.1 MB", sha256: "9c10fe4a...11b8" },
  },
  {
    id: "inspect",
    stepNo: "03",
    name: { zh: "静态代码检查与许可证审计", en: "Static Inspection & License Gate" },
    agent: "forge-linux-x64-11",
    duration: "00m 29s",
    status: "failed",
    progress: 72,
    summary: {
      zh: "检测到 1 处未关闭文件流警告（KernelCache.kt:142），需确认修复或重跑",
      en: "Detected 1 unclosed stream inspection in KernelCache.kt:142",
    },
    logs: [
      {
        ts: "19:22:05",
        level: "INFO",
        msg: "Running Forgeline Qodana-compatible inspection profile: strict-26.2",
      },
      {
        ts: "19:22:18",
        level: "PASS",
        msg: "SPDX dependency verification clean (Apache-2.0 / MIT / OFL-1.1)",
      },
      {
        ts: "19:22:29",
        level: "ERR",
        msg: "KernelCache.kt:142 [ResourceLeak] InputStream not wrapped in use {}",
      },
      { ts: "19:22:34", level: "ERR", msg: "Inspection gate exited with code 2 (failThreshold=0)" },
    ],
    artifact: { name: "sarif-inspections-4812.json", size: "412 KB", sha256: "3d77a21c...c041" },
  },
  {
    id: "publish",
    stepNo: "04",
    name: { zh: "GPG 签名与制品库发布", en: "GPG Attestation & Feed Publish" },
    agent: "forge-signer-hsm-01",
    duration: "--",
    status: "queued",
    progress: 0,
    summary: {
      zh: "等待上游第 03 阶段静态检查通过后自动解锁签名发布",
      en: "Blocked until Stage 03 static inspection returns exit code 0",
    },
    logs: [
      {
        ts: "19:22:35",
        level: "INFO",
        msg: "Stage queued: waiting on dependency [03 Static Inspection]",
      },
      { ts: "19:22:35", level: "WARN", msg: "Promotion hold active for target feed release/26.2" },
    ],
    artifact: { name: "release-26.2-sbom.cdx.json", size: "pending", sha256: "pending-upstream" },
  },
];

const STATUS_META: Record<StageStatus, { tone: JbrTone; labelZh: string; labelEn: string }> = {
  passed: { tone: "success", labelZh: "通过", labelEn: "PASSED" },
  running: { tone: "primary", labelZh: "运行中", labelEn: "RUNNING" },
  failed: { tone: "danger", labelZh: "失败", labelEn: "FAILED" },
  queued: { tone: "warning", labelZh: "等待中", labelEn: "QUEUED" },
};

export default function JetBrainsRingBuildPipeline({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stages, setStages] = React.useState<PipelineStage[]>(INITIAL_STAGES);
  const [activeStageId, setActiveStageId] = React.useState<StageId>("inspect");
  const [logFilter, setLogFilter] = React.useState<"ALL" | "ISSUES">("ALL");
  const [rerunning, setRerunning] = React.useState(false);

  const activeStage = stages.find((s) => s.id === activeStageId) ?? stages[0];

  const visibleLogs = React.useMemo(() => {
    if (logFilter === "ALL") return activeStage.logs;
    return activeStage.logs.filter((l) => l.level === "WARN" || l.level === "ERR");
  }, [activeStage, logFilter]);

  const handleRerunFailed = () => {
    setRerunning(true);
    window.setTimeout(() => {
      setStages((prev) =>
        prev.map((st) => {
          if (st.id === "inspect") {
            return {
              ...st,
              status: "passed",
              progress: 100,
              duration: "00m 27s",
              summary: {
                zh: "补丁 4f88c21 已修复资源句柄泄漏，全部静态检查与 SPDX 审计通过",
                en: "Patch 4f88c21 closed stream safely; static inspections & SPDX audit passed",
              },
              logs: [
                ...st.logs.slice(0, 2),
                {
                  ts: "19:24:11",
                  level: "PASS",
                  msg: "KernelCache.kt:142 verified closed via use {} block",
                },
                {
                  ts: "19:24:14",
                  level: "PASS",
                  msg: "Inspection gate exited with code 0 (0 issues)",
                },
              ],
            };
          }
          if (st.id === "publish") {
            return {
              ...st,
              status: "passed",
              progress: 100,
              duration: "00m 19s",
              summary: {
                zh: "已完成 HSM GPG 签名并推送至内部 release/26.2 制品源",
                en: "Signed via HSM GPG key and promoted to release/26.2 artifact feed",
              },
              logs: [
                {
                  ts: "19:24:16",
                  level: "INFO",
                  msg: "Upstream dependency [03 Static Inspection] satisfied",
                },
                {
                  ts: "19:24:28",
                  level: "PASS",
                  msg: "HSM GPG signature verified for release/26.2",
                },
                {
                  ts: "19:24:35",
                  level: "PASS",
                  msg: "Published @forgeline/ring-tokens@26.2.1 & SBOM manifest",
                },
              ],
              artifact: {
                name: "release-26.2-sbom.cdx.json",
                size: "624 KB",
                sha256: "7b94e1c8...d402",
              },
            };
          }
          return st;
        })
      );
      setRerunning(false);
    }, 850);
  };

  const hasFailure = stages.some((s) => s.status === "failed");

  return (
    <div
      style={{
        backgroundColor: "var(--jbr-bg)",
        color: "var(--jbr-ink)",
        fontFamily: "var(--jbr-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-3">
        {/* Pipeline Header Strip */}
        <header
          style={{
            backgroundColor: "var(--jbr-surface)",
            borderColor: "var(--jbr-border)",
            borderRadius: "var(--jbr-radius-lg)",
            boxShadow: "var(--jbr-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <ForgelineMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-[14px] font-semibold">
                  {isZh ? "构建链 #4812 · release/26.2" : "Build Chain #4812 · release/26.2"}
                </h2>
                <JbrTag tone={hasFailure ? "danger" : "success"} dot>
                  {hasFailure
                    ? isZh
                      ? "1 阶段失败"
                      : "1 Stage Failed"
                    : isZh
                      ? "全链路通过"
                      : "All Stages Passed"}
                </JbrTag>
              </div>
              <div
                style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px]"
              >
                <span className="inline-flex items-center gap-1">
                  <JbrIcon icon={GitCommit} size="xs" />
                  9a4c1ef
                </span>
                <span>·</span>
                <span className="inline-flex items-center gap-1">
                  <JbrIcon icon={Clock} size="xs" />
                  02m 28s
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasFailure ? (
              <JbrButton
                variant="primary"
                size="md"
                loading={rerunning}
                onClick={handleRerunFailed}
              >
                {!rerunning ? <JbrIcon icon={RotateCw} size="sm" /> : null}
                {isZh ? "应用补丁并重跑失败阶段" : "Apply Fix & Rerun Failed"}
              </JbrButton>
            ) : (
              <JbrButton
                variant="default"
                size="md"
                onClick={() => {
                  setStages(INITIAL_STAGES);
                  setActiveStageId("inspect");
                }}
              >
                <JbrIcon icon={Play} size="sm" />
                {isZh ? "重置演示状态" : "Reset Demo"}
              </JbrButton>
            )}
          </div>
        </header>

        {/* Connected 4-Stage Build Pipeline Inspection Cards */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((st) => {
            const selected = st.id === activeStage.id;
            const meta = STATUS_META[st.status];
            const barColor =
              st.status === "passed"
                ? "var(--jbr-success)"
                : st.status === "failed"
                  ? "var(--jbr-danger)"
                  : st.status === "running"
                    ? "var(--jbr-brand-cobalt)"
                    : "var(--jbr-border-strong)";

            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setActiveStageId(st.id)}
                style={{
                  backgroundColor: selected ? "var(--jbr-surface-elevated)" : "var(--jbr-surface)",
                  borderColor: selected ? "var(--jbr-brand-cobalt)" : "var(--jbr-border)",
                  borderRadius: "var(--jbr-radius-lg)",
                  boxShadow: "var(--jbr-shadow-card)",
                }}
                className="jbr-btn-motion jbr-focus-ring flex min-w-0 cursor-pointer flex-col justify-between gap-2.5 border p-3 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                    className="jbr-tabular text-[11px] font-semibold"
                  >
                    STEP {st.stepNo}
                  </span>
                  <JbrTag tone={meta.tone} dot>
                    {isZh ? meta.labelZh : meta.labelEn}
                  </JbrTag>
                </div>

                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold">
                    {isZh ? st.name.zh : st.name.en}
                  </div>
                  <div
                    style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                    className="jbr-tabular mt-1 flex items-center justify-between text-[11px]"
                  >
                    <span className="truncate">{st.agent}</span>
                    <span className="shrink-0">{st.duration}</span>
                  </div>
                </div>

                {/* Deterministic Stage Progress Bar */}
                <div
                  style={{
                    backgroundColor: "var(--jbr-surface-inset)",
                    borderRadius: "var(--jbr-radius-pill)",
                  }}
                  className="h-1.5 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: `${st.progress}%`,
                      backgroundColor: barColor,
                      transition: "width var(--jbr-dur-build) var(--jbr-ease-snap)",
                    }}
                    className="h-full"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Console & Artifact Inspector */}
        <div className="grid gap-3 lg:grid-cols-12">
          <JbrIsland
            className="lg:col-span-8"
            activeAccent
            title={
              <span className="flex items-center gap-2">
                <JbrIcon icon={Terminal} size="sm" />
                <span>
                  {isZh
                    ? `阶段 ${activeStage.stepNo} 日志流 · ${activeStage.name.zh}`
                    : `Stage ${activeStage.stepNo} Build Log · ${activeStage.name.en}`}
                </span>
              </span>
            }
            headerRight={
              <JbrSegmentedTabs
                ariaLabel={isZh ? "日志级别筛选" : "Log level filter"}
                value={logFilter}
                onChange={setLogFilter}
                options={[
                  {
                    value: "ALL",
                    label: isZh ? "全部输出" : "All Lines",
                    badge: String(activeStage.logs.length),
                  },
                  {
                    value: "ISSUES",
                    label: isZh ? "仅告警/错误" : "Warn & Err",
                    badge: String(
                      activeStage.logs.filter((l) => l.level === "WARN" || l.level === "ERR").length
                    ),
                  },
                ]}
              />
            }
            bodyClassName="space-y-3 p-3.5"
          >
            <p
              style={{ color: "var(--jbr-ink-secondary)" }}
              className="text-[12px] leading-relaxed"
            >
              {isZh ? activeStage.summary.zh : activeStage.summary.en}
            </p>

            <div
              key={`${activeStage.id}-${logFilter}`}
              style={{
                backgroundColor: "var(--jbr-surface-code)",
                borderColor: "var(--jbr-border)",
                borderRadius: "var(--jbr-radius-md)",
                fontFamily: "var(--jbr-font-mono)",
              }}
              className="jbr-panel-in overflow-x-auto border p-3 text-[11px] leading-[1.65]"
            >
              {visibleLogs.length === 0 ? (
                <div style={{ color: "var(--jbr-success-ink)" }}>
                  {isZh
                    ? "✓ 当前阶段未记录任何警告或错误输出。"
                    : "✓ Zero warnings or errors recorded in this stage."}
                </div>
              ) : (
                <div className="min-w-[440px] space-y-1">
                  {visibleLogs.map((line, i) => {
                    const levelColor =
                      line.level === "ERR"
                        ? "var(--jbr-danger-ink)"
                        : line.level === "WARN"
                          ? "var(--jbr-warning-ink)"
                          : line.level === "PASS"
                            ? "var(--jbr-success-ink)"
                            : "var(--jbr-primary-ink)";
                    return (
                      <div key={`${line.ts}-${i}`} className="flex items-start gap-2.5">
                        <span
                          style={{ color: "var(--jbr-ink-muted)" }}
                          className="jbr-tabular shrink-0"
                        >
                          {line.ts}
                        </span>
                        <span
                          style={{ color: levelColor }}
                          className="w-[38px] shrink-0 font-semibold"
                        >
                          [{line.level}]
                        </span>
                        <span
                          style={{ color: "var(--jbr-ink)" }}
                          className="min-w-0 flex-1 break-words"
                        >
                          {line.msg}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </JbrIsland>

          {/* Right Artifact & Runner Diagnostics Island */}
          <JbrIsland
            className="lg:col-span-4"
            title={
              <span className="flex items-center gap-2">
                <JbrIcon icon={Cpu} size="sm" />
                <span>{isZh ? "构建产物与节点检视" : "Artifact & Runner Inspector"}</span>
              </span>
            }
            bodyClassName="space-y-3 p-3.5"
          >
            {activeStage.status === "failed" ? (
              <JbrAlert tone="danger" title={isZh ? "质量门禁阻断" : "Quality Gate Blocked"}>
                {isZh
                  ? "点击上方“应用补丁并重跑失败阶段”以模拟修复 KernelCache.kt 并自动解锁发布阶段。"
                  : "Click Apply Fix & Rerun Failed above to close the stream leak and unblock Stage 04."}
              </JbrAlert>
            ) : activeStage.status === "passed" ? (
              <JbrAlert tone="success" title={isZh ? "阶段校验一致" : "Stage Attested"}>
                {isZh
                  ? "构建输出与远程缓存签名一致，可直接供下游步骤消费。"
                  : "Outputs verified against remote cache digests and ready for downstream jobs."}
              </JbrAlert>
            ) : (
              <JbrAlert tone="warning" title={isZh ? "等待上游依赖" : "Waiting on Dependency"}>
                {isZh
                  ? "依赖链第 03 阶段通过后将立即分配 HSM 签名代理。"
                  : "HSM signing runner will trigger automatically once Stage 03 exits 0."}
              </JbrAlert>
            )}

            <dl
              style={{
                backgroundColor: "var(--jbr-surface-inset)",
                borderColor: "var(--jbr-border)",
                borderRadius: "var(--jbr-radius-md)",
              }}
              className="space-y-2 border p-3 text-[11px]"
            >
              <div className="flex items-center justify-between gap-2">
                <dt style={{ color: "var(--jbr-ink-muted)" }}>{isZh ? "执行代理" : "Agent"}</dt>
                <dd style={{ fontFamily: "var(--jbr-font-mono)" }} className="truncate font-medium">
                  {activeStage.agent}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt style={{ color: "var(--jbr-ink-muted)" }}>{isZh ? "产物文件" : "Artifact"}</dt>
                <dd
                  style={{ color: "var(--jbr-primary-ink)", fontFamily: "var(--jbr-font-mono)" }}
                  className="truncate font-medium"
                >
                  {activeStage.artifact.name}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt style={{ color: "var(--jbr-ink-muted)" }}>{isZh ? "体积" : "Size"}</dt>
                <dd
                  style={{ fontFamily: "var(--jbr-font-mono)" }}
                  className="jbr-tabular font-medium"
                >
                  {activeStage.artifact.size}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt style={{ color: "var(--jbr-ink-muted)" }}>SHA-256</dt>
                <dd style={{ fontFamily: "var(--jbr-font-mono)" }} className="truncate font-medium">
                  {activeStage.artifact.sha256}
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span
                style={{ color: "var(--jbr-ink-muted)" }}
                className="inline-flex items-center gap-1 text-[11px]"
              >
                {activeStage.status === "failed" ? (
                  <JbrIcon icon={XCircle} size="xs" />
                ) : activeStage.status === "passed" ? (
                  <JbrIcon icon={CheckCircle2} size="xs" />
                ) : (
                  <JbrIcon icon={AlertTriangle} size="xs" />
                )}
                {activeStage.duration}
              </span>
              <JbrButton variant="default" size="sm" disabled={activeStage.status === "queued"}>
                <JbrIcon icon={Download} size="xs" />
                {isZh ? "下载产物" : "Download"}
              </JbrButton>
            </div>
          </JbrIsland>
        </div>
      </div>
    </div>
  );
}
