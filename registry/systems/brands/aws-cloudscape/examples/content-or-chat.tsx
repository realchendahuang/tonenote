import {
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  HelpCircle,
  Play,
  RotateCcw,
  Shield,
  Terminal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CldBreadcrumbs,
  CldButton,
  CldContainer,
  CldFlashbar,
  CldIcon,
  CldStatusIndicator,
  StrataGridMark,
} from "../primitives";

const CODE_SNIPPETS = {
  cli: `stratagrid compute describe-health \\
  --region us-east-1 \\
  --instance-ids sg-07c2e19b \\
  --include-flow-metrics \\
  --output table`,
  terraform: `resource "stratagrid_autoscaling_policy" "ledger_cpu" {
  group_name           = "ledger-worker-prod"
  target_cpu_percent   = 65
  scale_out_step       = 2
  cooldown_seconds     = 120
  distribute_across_az = true
}`,
  sdk: `import { ComputeClient, ScaleGroupCommand } from "@stratagrid/sdk-compute";

const client = new ComputeClient({ region: "us-east-1" });
const res = await client.send(new ScaleGroupCommand({
  groupName: "ledger-worker-prod",
  desiredCapacity: 6,
  gracefulDrainSeconds: 90,
}));`,
};

const IAM_POLICY_SNIPPET = `{
  "Version": "2026-01-01",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "compute:DescribeInstances",
        "autoscaling:SetDesiredCapacity"
      ],
      "Resource": "arn:stratagrid:compute:us-east-1:849201143902:group/ledger-*"
    }
  ]
}`;

interface LogLine {
  id: string;
  ts: string;
  level: "INFO" | "WARN";
  msg: { zh: string; en: string };
}

const INITIAL_LOGS: LogLine[] = [
  {
    id: "l1",
    ts: "14:22:04",
    level: "WARN",
    msg: {
      zh: "us-east-1b ledger-worker-prod-02 5m CPU 均值达 84.2% (阈值 75%)",
      en: "us-east-1b ledger-worker-prod-02 5m CPU avg reached 84.2% (threshold 75%)",
    },
  },
  {
    id: "l2",
    ts: "14:22:18",
    level: "INFO",
    msg: {
      zh: "VPC NAT 网关 nat-08fa2c 丢包率 0.00%，排除上游网络抖动",
      en: "VPC NAT gateway nat-08fa2c packet drop 0.00%; upstream routing clear",
    },
  },
  {
    id: "l3",
    ts: "14:22:41",
    level: "INFO",
    msg: {
      zh: "预热池已就绪：2 台 c7g.2xlarge 实例等待切入目标负载均衡组",
      en: "Warm pool ready: 2 × c7g.2xlarge nodes staged for target group admission",
    },
  },
];

export default function CloudscapeContentOrChatExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [helpOpen, setHelpOpen] = React.useState(true);
  const [helpTopic, setHelpTopic] = React.useState<"guardrails" | "drain" | "iam">("guardrails");
  const [tab, setTab] = React.useState<"cli" | "terraform" | "sdk">("cli");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [logFilter, setLogFilter] = React.useState<"ALL" | "INFO" | "WARN">("ALL");
  const [logs, setLogs] = React.useState<LogLine[]>(INITIAL_LOGS);
  const [runningProbe, setRunningProbe] = React.useState(false);

  const [checkedSteps, setCheckedSteps] = React.useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
  });

  const steps = [
    {
      title: isZh
        ? "1. 核验可用区健康探针与 VPC 流日志"
        : "1. Verify AZ health probes and VPC flow logs",
      detail: isZh
        ? "确认 us-east-1b 内部 NAT 网关无丢包，排除上游路由抖动后再执行扩容。"
        : "Confirm zero NAT gateway packet drops in us-east-1b before triggering scale-out.",
      cmd: "stratagrid vpc flow-check --az us-east-1b",
    },
    {
      title: isZh
        ? "2. 校验目标伸缩组剩余区域配额 (>= 25% 余量)"
        : "2. Confirm target Auto Scaling quota headroom (>= 25%)",
      detail: isZh
        ? "确保 c7g.2xlarge 按需配额与子网可用 IPv4 地址满足本次扩容。"
        : "Ensure On-Demand c7g.2xlarge quota and subnet IPv4 pool cover +2 nodes.",
      cmd: "stratagrid quotas describe --service compute",
    },
    {
      title: isZh
        ? "3. 触发弹性伸缩组灰度扩容 (+2 节点)"
        : "3. Trigger canary Auto Scaling expansion (+2 nodes)",
      detail: isZh
        ? "保持现有连接 90s 优雅排空，新节点通过健康检查后再切入负载均衡池。"
        : "Maintain 90s connection draining and admit new instances after health probes pass.",
      cmd: "stratagrid compute scale-group --group ledger-worker-prod --desired 6",
    },
    {
      title: isZh
        ? "4. 归档事件时间线并确认 CPU 回落至 65% 以下"
        : "4. Archive incident timeline and confirm CPU < 65%",
      detail: isZh
        ? "观察 5 分钟 P95 延迟与错误率，确认恢复后写入团队运维复盘记录。"
        : "Observe 5m P95 latency and error rate before closing INC-8841.",
      cmd: "stratagrid ops close-incident --id INC-8841",
    },
  ];

  const completedCount = Object.values(checkedSteps).filter(Boolean).length;
  const progressPct = Math.round((completedCount / steps.length) * 100);

  const handleCopy = (key: string, text: string) => {
    try {
      void navigator.clipboard?.writeText(text);
    } catch {
      // Clipboard API may be unavailable in restricted frames
    }
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const runDryCheck = () => {
    setRunningProbe(true);
    window.setTimeout(() => {
      setRunningProbe(false);
      const now = new Date();
      const ts = now.toTimeString().slice(0, 8);
      setLogs((prev) => [
        {
          id: `l-${Date.now()}`,
          ts,
          level: "INFO",
          msg: {
            zh: `[${tab.toUpperCase()} 预检通过] 伸缩组 ledger-worker-prod 配额充足，预计 38 秒完成 +2 节点就绪`,
            en: `[${tab.toUpperCase()} dry-run OK] ledger-worker-prod quota verified; +2 nodes ready in ~38s`,
          },
        },
        ...prev,
      ]);
    }, 450);
  };

  const filteredLogs = logs.filter((l) => logFilter === "ALL" || l.level === logFilter);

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
        <div className="flex items-center gap-2">
          <StrataGridMark className="h-6 w-6" />
          <span className="text-xs font-bold">
            {isZh ? "运维排障手册与右侧帮助面板" : "Operational Runbook & Help Panel"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setHelpOpen((v) => !v)}
          style={{
            backgroundColor: helpOpen ? "var(--cld-orange)" : "transparent",
            color: helpOpen ? "#000716" : "var(--cld-nav-ink)",
            border: "1px solid var(--cld-nav-border)",
            borderRadius: "var(--cld-radius-pill)",
          }}
          className="cld-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold"
        >
          <CldIcon icon={HelpCircle} size="xs" />
          <span>
            {helpOpen
              ? isZh
                ? "隐藏帮助面板"
                : "Hide Help Tools"
              : isZh
                ? "打开帮助面板"
                : "Open Help Tools"}
          </span>
        </button>
      </nav>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-3.5 sm:px-6 lg:px-8">
        {/* BreadcrumbGroup */}
        <CldBreadcrumbs
          items={[
            { id: "root", label: isZh ? "层格云" : "StrataGrid" },
            { id: "ops", label: isZh ? "系统运维中心" : "Systems Ops" },
            { id: "runbooks", label: isZh ? "排障手册" : "Runbooks" },
            { id: "rb042", label: "RB-042" },
          ]}
          onSelect={() => setHelpOpen(true)}
        />

        {completedCount === steps.length ? (
          <CldFlashbar
            tone="success"
            title={isZh ? "SOP 核验全部通过" : "All Verification Steps Complete"}
            message={
              isZh
                ? "INC-8841 扩容核查清单已 100% 完成，可安全关闭生产告警。"
                : "INC-8841 scale-out verification checklist is 100% complete; incident ready to close."
            }
          />
        ) : null}

        <div className="grid items-start gap-4 lg:grid-cols-12">
          <div className={`min-w-0 space-y-4 ${helpOpen ? "lg:col-span-8" : "lg:col-span-12"}`}>
            {/* Runbook Checklist Container */}
            <CldContainer
              title={
                isZh
                  ? "RB-042 · 计算节点高负载零中断扩容 SOP"
                  : "RB-042 · Zero-Downtime Compute Scale-Out Runbook"
              }
              subtitle={
                isZh
                  ? "关联告警: INC-8841 · us-east-1b · 预计耗时 6 分钟"
                  : "Incident: INC-8841 · us-east-1b · Est. 6 min"
              }
              actions={
                <div className="flex flex-wrap items-center gap-1.5">
                  <CldStatusIndicator
                    status={completedCount === steps.length ? "running" : "info"}
                    label={`${completedCount}/${steps.length} (${progressPct}%)`}
                  />
                  <CldButton
                    variant="link"
                    size="sm"
                    onClick={() => setCheckedSteps({ 0: false, 1: false, 2: false, 3: false })}
                  >
                    <CldIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置" : "Reset"}</span>
                  </CldButton>
                </div>
              }
            >
              <div className="space-y-4">
                {/* Live Progress Bar */}
                <div className="space-y-1">
                  <div className="cld-tabular flex items-center justify-between text-[11px] font-bold">
                    <span style={{ color: "var(--cld-ink-secondary)" }}>
                      {isZh ? "执行核验进度" : "Verification Progress"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-blue-ink)" }}
                    >
                      {progressPct}%
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--cld-surface-alt)" }}
                    className="h-2 w-full overflow-hidden rounded-full border border-[var(--cld-border)]"
                  >
                    <div
                      style={{
                        width: `${progressPct}%`,
                        backgroundColor:
                          completedCount === steps.length ? "var(--cld-green)" : "var(--cld-blue)",
                        transition: "width 180ms cubic-bezier(0.2, 0, 0, 1)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>

                {/* Checkable Steps */}
                <div className="space-y-2.5">
                  {steps.map((s, idx) => {
                    const done = Boolean(checkedSteps[idx]);
                    return (
                      <button
                        key={s.title}
                        type="button"
                        onClick={() => setCheckedSteps((prev) => ({ ...prev, [idx]: !done }))}
                        style={{
                          backgroundColor: done
                            ? "var(--cld-green-soft)"
                            : "var(--cld-surface-alt)",
                          border: done
                            ? "1px solid var(--cld-green)"
                            : "1px solid var(--cld-border)",
                          borderRadius: "var(--cld-radius-md)",
                        }}
                        className="cld-btn-motion cld-focus-ring flex w-full cursor-pointer items-start gap-2.5 p-3 text-left"
                      >
                        <span
                          style={{
                            color: done ? "var(--cld-green-ink)" : "var(--cld-ink-muted)",
                          }}
                          className="mt-0.5"
                        >
                          <CldIcon icon={CheckCircle2} size="sm" />
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-xs font-bold">{s.title}</div>
                          <div style={{ color: "var(--cld-ink-secondary)" }} className="text-xs">
                            {s.detail}
                          </div>
                          <div
                            style={{
                              fontFamily: "var(--cld-font-mono)",
                              color: "var(--cld-ink-muted)",
                            }}
                            className="truncate text-[10.5px]"
                          >
                            $ {s.cmd}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Tabbed CLI / Terraform / SDK Snippets */}
                <div className="space-y-2.5 border-t border-[var(--cld-border)] pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold">
                      <CldIcon icon={Terminal} size="xs" />
                      <span>{isZh ? "标准诊断与编排命令" : "Diagnostic & IaC Snippets"}</span>
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(
                        [
                          { id: "cli", label: "CLI" },
                          { id: "terraform", label: "Terraform" },
                          { id: "sdk", label: "SDK" },
                        ] as const
                      ).map((t) => (
                        <CldButton
                          key={t.id}
                          variant={tab === t.id ? "primary" : "normal"}
                          size="sm"
                          onClick={() => setTab(t.id)}
                        >
                          {t.label}
                        </CldButton>
                      ))}
                      <CldButton
                        variant="normal"
                        size="sm"
                        onClick={() => handleCopy(`snippet-${tab}`, CODE_SNIPPETS[tab])}
                      >
                        <CldIcon icon={copiedKey === `snippet-${tab}` ? Check : Copy} size="xs" />
                        <span>
                          {copiedKey === `snippet-${tab}`
                            ? isZh
                              ? "已复制"
                              : "Copied"
                            : isZh
                              ? "复制"
                              : "Copy"}
                        </span>
                      </CldButton>
                      <CldButton
                        variant="primary"
                        size="sm"
                        loading={runningProbe}
                        onClick={runDryCheck}
                      >
                        <CldIcon icon={Play} size="xs" />
                        <span>{isZh ? "运行预检" : "Dry-Run"}</span>
                      </CldButton>
                    </div>
                  </div>
                  <pre
                    style={{
                      backgroundColor: "var(--cld-bg-code)",
                      border: "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-md)",
                      fontFamily: "var(--cld-font-mono)",
                      color: "var(--cld-ink)",
                    }}
                    className="overflow-x-auto p-3 text-[11px] leading-relaxed"
                  >
                    <code>{CODE_SNIPPETS[tab]}</code>
                  </pre>
                </div>
              </div>
            </CldContainer>

            {/* Live Diagnostic Output Log Viewer */}
            <CldContainer
              title={isZh ? "实时诊断输出日志" : "Live Diagnostic Output Log"}
              subtitle={
                isZh
                  ? "点击上方「运行预检」将实时追加遥测输出"
                  : "Click Dry-Run above to stream fresh probe entries"
              }
              actions={
                <div className="flex items-center gap-1">
                  {(["ALL", "INFO", "WARN"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setLogFilter(lvl)}
                      style={{
                        backgroundColor:
                          logFilter === lvl ? "var(--cld-blue)" : "var(--cld-surface)",
                        color:
                          logFilter === lvl ? "var(--cld-ink-on-blue)" : "var(--cld-ink-secondary)",
                        border: "1px solid var(--cld-border)",
                        borderRadius: "var(--cld-radius-pill)",
                        fontFamily: "var(--cld-font-mono)",
                      }}
                      className="cld-focus-ring cursor-pointer px-2 py-0.5 text-[10px] font-bold"
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              }
            >
              <div
                style={{
                  backgroundColor: "var(--cld-bg-code)",
                  border: "1px solid var(--cld-border)",
                  borderRadius: "var(--cld-radius-md)",
                  fontFamily: "var(--cld-font-mono)",
                }}
                className="cld-tabular space-y-1.5 p-3 text-[11px]"
              >
                {filteredLogs.map((line) => (
                  <div key={line.id} className="flex items-start gap-2">
                    <span style={{ color: "var(--cld-ink-muted)" }} className="shrink-0">
                      [{line.ts}]
                    </span>
                    <span
                      style={{
                        color:
                          line.level === "WARN" ? "var(--cld-orange-ink)" : "var(--cld-green-ink)",
                      }}
                      className="shrink-0 font-bold"
                    >
                      {line.level}
                    </span>
                    <span style={{ color: "var(--cld-ink)" }} className="min-w-0 break-words">
                      {line.msg[locale]}
                    </span>
                  </div>
                ))}
              </div>
            </CldContainer>
          </div>

          {/* Toggleable Right Help Tools Drawer */}
          {helpOpen ? (
            <aside className="cld-drawer-in min-w-0 lg:col-span-4">
              <CldContainer
                title={
                  <span className="flex items-center gap-1.5">
                    <CldIcon icon={BookOpen} size="sm" />
                    <span>{isZh ? "上下文帮助面板" : "Contextual Help Tools"}</span>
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
                <div className="space-y-3.5 text-xs leading-relaxed">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: "guardrails", label: isZh ? "安全护栏" : "Guardrails" },
                        { id: "drain", label: isZh ? "连接排空" : "Drain Policy" },
                        { id: "iam", label: isZh ? "IAM 策略" : "IAM Policy" },
                      ] as const
                    ).map((topic) => (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setHelpTopic(topic.id)}
                        style={{
                          backgroundColor:
                            helpTopic === topic.id
                              ? "var(--cld-blue-soft)"
                              : "var(--cld-surface-alt)",
                          color:
                            helpTopic === topic.id
                              ? "var(--cld-blue-ink)"
                              : "var(--cld-ink-secondary)",
                          border:
                            helpTopic === topic.id
                              ? "1px solid var(--cld-blue)"
                              : "1px solid var(--cld-border)",
                          borderRadius: "var(--cld-radius-sm)",
                        }}
                        className="cld-focus-ring cursor-pointer px-2 py-1 text-[11px] font-bold"
                      >
                        {topic.label}
                      </button>
                    ))}
                  </div>

                  {helpTopic === "guardrails" ? (
                    <div
                      style={{
                        backgroundColor: "var(--cld-surface-alt)",
                        border: "1px solid var(--cld-border)",
                        borderRadius: "var(--cld-radius-md)",
                      }}
                      className="space-y-2 p-3"
                    >
                      <div className="font-bold">
                        {isZh ? "关键安全护栏" : "Scale-Out Safety Guardrails"}
                      </div>
                      <ul
                        style={{ color: "var(--cld-ink-secondary)" }}
                        className="list-disc space-y-1.5 pl-4"
                      >
                        <li>
                          {isZh
                            ? "单次扩容不超过当前区域配额上限的 25%"
                            : "Cap single scale-out increments at 25% of regional quota"}
                        </li>
                        <li>
                          {isZh
                            ? "新实例强制均匀分布至至少 2 个可用区"
                            : "Spread new nodes across at least 2 availability zones"}
                        </li>
                        <li>
                          {isZh
                            ? "健康检查连续 3 次返回 200 OK 后才允许承接生产流量"
                            : "Require 3 consecutive 200 OK health probes before routing traffic"}
                        </li>
                      </ul>
                    </div>
                  ) : helpTopic === "drain" ? (
                    <div
                      style={{
                        backgroundColor: "var(--cld-surface-alt)",
                        border: "1px solid var(--cld-border)",
                        borderRadius: "var(--cld-radius-md)",
                      }}
                      className="space-y-2 p-3"
                    >
                      <div className="font-bold">
                        {isZh ? "连接优雅排空规范" : "Graceful Connection Draining"}
                      </div>
                      <p style={{ color: "var(--cld-ink-secondary)" }}>
                        {isZh
                          ? "账务节点承载长事务 RPC，切勿将排空超时设为低于 90 秒；建议先开启预热池，待新实例健康后再逐步下调旧节点权重。"
                          : "Ledger workers handle stateful RPCs; keep drain timeout >= 90s and verify warm-pool readiness before lowering old target weights."}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 font-bold">
                          <CldIcon icon={Shield} size="xs" />
                          <span>{isZh ? "所需最小 IAM 权限" : "Required IAM Policy"}</span>
                        </span>
                        <CldButton
                          variant="link"
                          size="sm"
                          onClick={() => handleCopy("iam-policy", IAM_POLICY_SNIPPET)}
                        >
                          <CldIcon icon={copiedKey === "iam-policy" ? Check : Copy} size="xs" />
                          <span>
                            {copiedKey === "iam-policy"
                              ? isZh
                                ? "已复制"
                                : "Copied"
                              : isZh
                                ? "复制 JSON"
                                : "Copy JSON"}
                          </span>
                        </CldButton>
                      </div>
                      <pre
                        style={{
                          backgroundColor: "var(--cld-bg-code)",
                          border: "1px solid var(--cld-border)",
                          borderRadius: "var(--cld-radius-md)",
                          fontFamily: "var(--cld-font-mono)",
                          color: "var(--cld-ink)",
                        }}
                        className="overflow-x-auto p-2.5 text-[10.5px] leading-relaxed"
                      >
                        <code>{IAM_POLICY_SNIPPET}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </CldContainer>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
