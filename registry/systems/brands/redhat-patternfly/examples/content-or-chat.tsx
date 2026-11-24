import {
  AlertCircle,
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Info,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  PfyAlert,
  PfyButton,
  PfyIcon,
  PfyLabel,
  PfyMasthead,
  type PfyLabelTone,
  type PfyLocale,
} from "../primitives";

type EventSeverity = "all" | "danger" | "warning" | "info";

interface ClusterEvent {
  id: string;
  severity: Exclude<EventSeverity, "all">;
  timestamp: string;
  pod: string;
  reason: string;
  message: { zh: string; en: string };
}

const EVENTS: ClusterEvent[] = [
  {
    id: "ev-1",
    severity: "danger",
    timestamp: "14:22:08 UTC",
    pod: "settlement-worker-7c9f",
    reason: "ProbeTimeout",
    message: {
      zh: "Liveness HTTP 探针 /healthz 超过 3000ms 未响应，容器已安排重启。",
      en: "Liveness HTTP probe /healthz exceeded 3000ms deadline; container restart scheduled.",
    },
  },
  {
    id: "ev-2",
    severity: "warning",
    timestamp: "14:19:41 UTC",
    pod: "edge-ingress-gw-2b4a",
    reason: "HighConnectionRate",
    message: {
      zh: "入口并发 TLS 握手接近 85% 软上限，自动扩缩器已进入冷却评估。",
      en: "Ingress concurrent TLS handshakes reached 85% soft threshold; HPA evaluating scale-out.",
    },
  },
  {
    id: "ev-3",
    severity: "info",
    timestamp: "14:14:12 UTC",
    pod: "ledger-core-api-9d1e",
    reason: "SuccessfulRollout",
    message: {
      zh: "ReplicaSet ledger-core-api-67f8 已完成 3/3 副本流量切换。",
      en: "ReplicaSet ledger-core-api-67f8 completed 3/3 pod traffic shift.",
    },
  },
  {
    id: "ev-4",
    severity: "warning",
    timestamp: "14:07:55 UTC",
    pod: "ledger-pg-cluster-2",
    reason: "WalArchiveLag",
    message: {
      zh: "跨区对象存储归档延迟短暂升至 1.8s，现已自动回落。",
      en: "Cross-region WAL archive latency spiked to 1.8s before auto-recovering.",
    },
  },
];

const RUNBOOK_STEPS = [
  {
    id: "rb-1",
    title: { zh: "1. 核查工作负载探针与内存限制", en: "1. Inspect Pod Probes & Memory Limits" },
    body: {
      zh: "确认 settlement-worker 容器未因 OOMKilled 退出；若常驻内存持续高于 85%，请将 memory.limit 调整至 2.5Gi。",
      en: "Verify settlement-worker has no OOMKilled exit codes; if RSS stays above 85%, bump memory.limit to 2.5Gi.",
    },
    cmd: "kubectl describe pod settlement-worker-7c9f -n prod-payments",
  },
  {
    id: "rb-2",
    title: { zh: "2. 拉取前序崩溃容器标准输出日志", en: "2. Stream Previous Container Logs" },
    body: {
      zh: "使用 --previous 标记读取重启前的堆栈信息，检查上游 PostgreSQL 连接池是否出现排队阻塞。",
      en: "Use --previous to capture stack traces before restart and inspect upstream PostgreSQL pool saturation.",
    },
    cmd: "kubectl logs settlement-worker-7c9f -n prod-payments --previous --tail=80",
  },
  {
    id: "rb-3",
    title: {
      zh: "3. 触发安全扩容并验证服务网格熔断",
      en: "3. Scale Replicas & Verify Mesh Circuit Breaker",
    },
    body: {
      zh: "临时将副本数增至 3 个以消化队列积压，同时确认 Istio DestinationRule 熔断指标恢复零丢包。",
      en: "Scale to 3 replicas to drain queue backlog and verify zero circuit-breaker ejections on DestinationRule.",
    },
    cmd: "kubectl scale deployment/settlement-worker -n prod-payments --replicas=3",
  },
];

export default function RedHatPatternflyContentExample({ locale = "zh" }: { locale?: PfyLocale }) {
  const isZh = locale === "zh";
  const [severity, setSeverity] = React.useState<EventSeverity>("all");
  const [openStep, setOpenStep] = React.useState<string>("rb-1");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [livePaused, setLivePaused] = React.useState(false);

  const filteredEvents = React.useMemo(
    () => EVENTS.filter((ev) => severity === "all" || ev.severity === severity),
    [severity]
  );

  const handleCopy = (id: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1200);
  };

  const severityTone = (s: Exclude<EventSeverity, "all">): PfyLabelTone =>
    s === "danger" ? "red" : s === "warning" ? "gold" : "blue";

  return (
    <div
      style={{
        backgroundColor: "var(--pfy-bg)",
        color: "var(--pfy-ink)",
        fontFamily: "var(--pfy-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <PfyMasthead
        locale={locale}
        section={isZh ? "集群事件与诊断手册" : "Diagnostics & Event Stream"}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <PfyAlert
          tone="danger"
          title={
            isZh
              ? "活动告警：settlement-worker-7c9f 发生探针超时"
              : "Active Incident: settlement-worker-7c9f Probe Timeout"
          }
          description={
            isZh
              ? "已关联 Runbook RB-402，建议按下方排查步骤采集前序日志并扩容副本。"
              : "Linked to Runbook RB-402; follow the diagnostic steps below to capture prior logs and scale pods."
          }
          action={
            <PfyButton size="sm" variant="secondary" onClick={() => setLivePaused((p) => !p)}>
              {livePaused
                ? isZh
                  ? "恢复实时事件流"
                  : "Resume Live Stream"
                : isZh
                  ? "暂停事件流刷新"
                  : "Pause Live Stream"}
            </PfyButton>
          }
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 7 cols: Filterable Cluster Event Stream */}
          <section className="pfy-card min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1
                  style={{ fontFamily: "var(--pfy-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "命名空间实时事件流" : "Namespace Event Stream"}
                </h1>
                <p style={{ color: "var(--pfy-ink-muted)" }} className="text-xs">
                  {livePaused
                    ? isZh
                      ? "事件流已暂停便于排查日志"
                      : "Stream paused for forensic inspection"
                    : isZh
                      ? "正在监听 prod-payments Kubernetes API 事件"
                      : "Watching prod-payments Kubernetes API events"}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", label: isZh ? "全部" : "All" },
                    { id: "danger", label: isZh ? "严重" : "Critical" },
                    { id: "warning", label: isZh ? "警告" : "Warning" },
                    { id: "info", label: isZh ? "信息" : "Info" },
                  ] as const
                ).map((f) => {
                  const active = severity === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSeverity(f.id)}
                      style={{
                        backgroundColor: active ? "var(--pfy-blue)" : "var(--pfy-surface-alt)",
                        color: active ? "var(--pfy-ink-on-blue)" : "var(--pfy-ink-secondary)",
                        borderColor: active ? "var(--pfy-blue)" : "var(--pfy-border)",
                        borderRadius: "var(--pfy-radius-sm)",
                      }}
                      className="pfy-focus border px-2.5 py-1 text-xs font-semibold"
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {filteredEvents.map((ev) => {
                const Icon =
                  ev.severity === "danger"
                    ? AlertCircle
                    : ev.severity === "warning"
                      ? AlertTriangle
                      : Info;
                return (
                  <div
                    key={ev.id}
                    style={{
                      backgroundColor: "var(--pfy-surface-alt)",
                      borderColor: "var(--pfy-border)",
                      borderRadius: "var(--pfy-radius-md)",
                    }}
                    className="space-y-2 border p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <PfyLabel tone={severityTone(ev.severity)} compact>
                          <PfyIcon icon={Icon} size="xs" />
                          <span>{ev.reason}</span>
                        </PfyLabel>
                        <span className="font-mono text-xs font-semibold">{ev.pod}</span>
                      </div>
                      <span
                        style={{ color: "var(--pfy-ink-muted)" }}
                        className="pfy-tabular font-mono text-[11px]"
                      >
                        {ev.timestamp}
                      </span>
                    </div>
                    <p
                      style={{ color: "var(--pfy-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? ev.message.zh : ev.message.en}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Right 5 cols: Expandable Operator Runbook & CLI Snippets */}
          <section className="pfy-card min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <PfyIcon icon={Terminal} size="md" />
              <h2 style={{ fontFamily: "var(--pfy-font-display)" }} className="text-base font-bold">
                {isZh ? "Operator 排障手册 (RB-402)" : "Operator Runbook (RB-402)"}
              </h2>
            </div>

            <div className="space-y-2.5">
              {RUNBOOK_STEPS.map((step) => {
                const expanded = openStep === step.id;
                const copied = copiedId === step.id;
                return (
                  <div
                    key={step.id}
                    style={{
                      borderColor: expanded ? "var(--pfy-blue)" : "var(--pfy-border)",
                      backgroundColor: "var(--pfy-surface-alt)",
                      borderRadius: "var(--pfy-radius-md)",
                    }}
                    className="overflow-hidden border"
                  >
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setOpenStep(expanded ? "" : step.id)}
                      className="pfy-focus flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-xs font-bold"
                    >
                      <span>{isZh ? step.title.zh : step.title.en}</span>
                      <PfyIcon icon={expanded ? ChevronDown : ChevronRight} size="xs" />
                    </button>
                    {expanded ? (
                      <div
                        style={{ borderColor: "var(--pfy-border-subtle)" }}
                        className="space-y-3 border-t px-3.5 py-3"
                      >
                        <p
                          style={{ color: "var(--pfy-ink-secondary)" }}
                          className="text-xs leading-relaxed"
                        >
                          {isZh ? step.body.zh : step.body.en}
                        </p>
                        <div
                          style={{
                            backgroundColor: "var(--pfy-surface-inset)",
                            borderColor: "var(--pfy-border)",
                            borderRadius: "var(--pfy-radius-sm)",
                          }}
                          className="flex items-start justify-between gap-2 border p-2.5"
                        >
                          <code
                            style={{ fontFamily: "var(--pfy-font-mono)", color: "var(--pfy-ink)" }}
                            className="text-[11px] break-all"
                          >
                            {step.cmd}
                          </code>
                          <button
                            type="button"
                            onClick={() => handleCopy(step.id, step.cmd)}
                            aria-label={isZh ? "复制命令" : "Copy command"}
                            style={{ color: "var(--pfy-blue-ink)" }}
                            className="pfy-focus shrink-0 rounded p-1"
                          >
                            <PfyIcon icon={copied ? Check : Copy} size="xs" />
                          </button>
                        </div>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
