import { BookOpen, CheckCircle2, HelpCircle, Terminal, X } from "lucide-react";
import * as React from "react";
import {
  CldButton,
  CldContainer,
  CldIcon,
  CldStatusIndicator,
  StrataGridMark,
} from "../primitives";

const CLI_SNIPPETS = {
  cli: `stratagrid compute describe-health \\
  --region us-east-1 \\
  --instance-ids sg-07c2e19b \\
  --output table`,
  terraform: `resource "stratagrid_autoscaling_policy" "ledger_cpu" {
  group_name = "ledger-worker-prod"
  target_cpu = 65
  cooldown_s = 120
}`,
};

export default function CloudscapeContentOrChatExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [helpOpen, setHelpOpen] = React.useState(true);
  const [tab, setTab] = React.useState<"cli" | "terraform">("cli");
  const [checkedSteps, setCheckedSteps] = React.useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
  });

  const steps = [
    {
      title: isZh
        ? "1. 核验可用区健康探针与网络流日志"
        : "1. Verify AZ health probes and VPC flow logs",
      detail: isZh
        ? "确认 us-east-1b 内部 NAT 网关无丢包，排除上游路由抖动。"
        : "Confirm zero NAT gateway packet drops in us-east-1b before scaling out.",
    },
    {
      title: isZh
        ? "2. 触发弹性伸缩组灰度扩容 (+2 节点)"
        : "2. Trigger canary auto-scale (+2 nodes)",
      detail: isZh
        ? "保持现有连接优雅排空，新节点通过健康检查后再切入负载均衡池。"
        : "Drain existing workers gracefully and admit new instances after health verification.",
    },
    {
      title: isZh
        ? "3. 归档事件时间线并更新 SLO 报告"
        : "3. Archive incident timeline and SLO report",
      detail: isZh
        ? "将指标快照与根因摘要写入团队运维知识库。"
        : "Persist telemetry snapshot and root-cause summary into ops wiki.",
    },
  ];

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
        <div className="flex items-center gap-2">
          <StrataGridMark className="h-6 w-6" />
          <span className="text-xs font-bold">
            {isZh ? "运维排障手册与右侧帮助面板" : "Ops Runbook & Help Panel Drawer"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setHelpOpen((v) => !v)}
          style={{
            border: "1px solid var(--cld-nav-border)",
            borderRadius: "var(--cld-radius-pill)",
            color: "var(--cld-nav-ink)",
          }}
          className="cld-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold"
        >
          <CldIcon icon={HelpCircle} size="xs" />
          <span>
            {helpOpen
              ? isZh
                ? "隐藏帮助面板"
                : "Close Help"
              : isZh
                ? "打开帮助面板"
                : "Open Help"}
          </span>
        </button>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className={`min-w-0 space-y-4 ${helpOpen ? "lg:col-span-8" : "lg:col-span-12"}`}>
          <CldContainer
            title={
              isZh
                ? "Runbook-042 · 计算节点高负载零中断扩容 SOP"
                : "Runbook-042 · Zero-Downtime Compute Scale-Out SOP"
            }
            subtitle={
              isZh ? "适用环境: 生产集群 · 预计耗时 6 分钟" : "Scope: Production Fleet · Est. 6 min"
            }
            actions={
              <CldStatusIndicator
                status="running"
                label={`${Object.values(checkedSteps).filter(Boolean).length}/${steps.length} ${isZh ? "已完成" : "Done"}`}
              />
            }
          >
            <div className="space-y-4">
              <div className="space-y-2.5">
                {steps.map((s, idx) => {
                  const done = Boolean(checkedSteps[idx]);
                  return (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => setCheckedSteps((prev) => ({ ...prev, [idx]: !done }))}
                      style={{
                        backgroundColor: done ? "var(--cld-green-soft)" : "var(--cld-surface-alt)",
                        border: done ? "1px solid var(--cld-green)" : "1px solid var(--cld-border)",
                        borderRadius: "var(--cld-radius-md)",
                      }}
                      className="cld-btn-motion cld-focus-ring flex w-full cursor-pointer items-start gap-2.5 p-3 text-left"
                    >
                      <CldIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold">{s.title}</div>
                        <div
                          style={{ color: "var(--cld-ink-secondary)" }}
                          className="mt-0.5 text-xs"
                        >
                          {s.detail}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2 border-t border-[var(--cld-border)] pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold">
                    <CldIcon icon={Terminal} size="xs" />
                    <span>{isZh ? "标准诊断命令" : "Diagnostic Commands"}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    {(["cli", "terraform"] as const).map((t) => (
                      <CldButton
                        key={t}
                        variant={tab === t ? "primary" : "normal"}
                        size="sm"
                        onClick={() => setTab(t)}
                      >
                        {t === "cli" ? "CLI" : "Terraform"}
                      </CldButton>
                    ))}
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
                  <code>{CLI_SNIPPETS[tab]}</code>
                </pre>
              </div>
            </div>
          </CldContainer>
        </div>

        {helpOpen ? (
          <aside className="cld-drawer-in min-w-0 lg:col-span-4">
            <CldContainer
              title={
                <span className="flex items-center gap-1.5">
                  <CldIcon icon={BookOpen} size="sm" />
                  <span>{isZh ? "上下文帮助面板" : "Contextual Help Panel"}</span>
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
                    ? "Cloudscape 帮助抽屉（Help Panel）始终与当前表单或手册保持同屏，避免运维工程师跳离正在执行变更的控制台上下文。"
                    : "Cloudscape Help Panels render side-by-side with operational workflows so engineers inspect constraints without leaving an active console task."}
                </p>
                <div
                  style={{
                    backgroundColor: "var(--cld-surface-alt)",
                    border: "1px solid var(--cld-border)",
                    borderRadius: "var(--cld-radius-md)",
                  }}
                  className="space-y-1.5 p-3"
                >
                  <div className="font-bold">{isZh ? "关键安全护栏" : "Safety Guardrails"}</div>
                  <ul
                    style={{ color: "var(--cld-ink-secondary)" }}
                    className="list-disc space-y-1 pl-4"
                  >
                    <li>
                      {isZh
                        ? "单次扩容不超过当前配额上限的 25%"
                        : "Cap single scale-out steps at 25% of regional quota"}
                    </li>
                    <li>
                      {isZh
                        ? "跨可用区分布新实例确保单点故障容忍"
                        : "Distribute new nodes across >= 2 availability zones"}
                    </li>
                  </ul>
                </div>
              </div>
            </CldContainer>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
