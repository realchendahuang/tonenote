import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  DollarSign,
  FileDiff,
  Play,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  HeliosPrismMark,
  HlsAlert,
  HlsBadge,
  HlsBadgeCount,
  HlsButton,
  HlsCard,
  HlsCopySnippet,
  HlsField,
  HlsIcon,
  HlsPageHeader,
  type HlsBadgeTone,
} from "../primitives";

type DiffAction = "create" | "update" | "destroy";
type WorkbenchTab = "diff" | "hcl" | "metadata";

interface DiffResource {
  id: string;
  address: string;
  modulePath: string;
  action: DiffAction;
  product: "terraform" | "vault" | "consul";
  costDelta: string;
  lines: { prefix: "+" | "~" | "-"; text: string }[];
  hclBlock: string;
}

const PLAN_RESOURCES: DiffResource[] = [
  {
    id: "res-subnet",
    address: "module.edge_vpc.aws_subnet.private[0]",
    modulePath: "modules/edge_vpc/subnets.tf:18",
    action: "create",
    product: "terraform",
    costDelta: "+$0.00/mo",
    lines: [
      { prefix: "+", text: 'cidr_block              = "10.42.16.0/20"' },
      { prefix: "+", text: 'availability_zone       = "eu-central-1a"' },
      { prefix: "+", text: "map_public_ip_on_launch = false" },
      { prefix: "+", text: 'tags                    = { "tier" = "private-core" }' },
    ],
    hclBlock: `resource "aws_subnet" "private" {
  count                   = length(var.private_cidrs)
  vpc_id                  = aws_vpc.core.id
  cidr_block              = var.private_cidrs[count.index]
  availability_zone       = var.azs[count.index]
  map_public_ip_on_launch = false
}`,
  },
  {
    id: "res-vault",
    address: "vault_jwt_auth_backend_role.prod_deploy",
    modulePath: "modules/identity/vault_oidc.tf:42",
    action: "update",
    product: "vault",
    costDelta: "$0.00/mo",
    lines: [
      { prefix: "~", text: "token_max_ttl           = 3600 -> 900" },
      { prefix: "~", text: 'bound_audiences         = ["hcp-ci"] -> ["hcp-prod-oidc"]' },
      { prefix: "+", text: 'token_policies          = ["aws-prod-readonly", "kms-sign"]' },
    ],
    hclBlock: `resource "vault_jwt_auth_backend_role" "prod_deploy" {
  backend         = vault_jwt_auth_backend.hcp.path
  role_name       = "prod-eu-deployer"
  bound_audiences = ["hcp-prod-oidc"]
  token_max_ttl   = 900
  token_policies  = ["aws-prod-readonly", "kms-sign"]
}`,
  },
  {
    id: "res-consul",
    address: "consul_config_entry.checkout_intentions",
    modulePath: "modules/mesh/intentions.tf:11",
    action: "update",
    product: "consul",
    costDelta: "+$18.40/mo",
    lines: [
      { prefix: "~", text: 'default_action          = "allow" -> "deny"' },
      { prefix: "+", text: 'source_service          = "checkout-api" (mTLS SPIFFE)' },
    ],
    hclBlock: `resource "consul_config_entry" "checkout_intentions" {
  name = "ledger-writer"
  kind = "service-intentions"
  config_json = jsonencode({
    Sources = [{ Name = "checkout-api", Action = "allow" }]
  })
}`,
  },
  {
    id: "res-bastion",
    address: "aws_security_group_rule.legacy_bastion_ssh",
    modulePath: "modules/edge_vpc/legacy_sg.tf:7",
    action: "destroy",
    product: "terraform",
    costDelta: "-$4.20/mo",
    lines: [
      { prefix: "-", text: 'type                    = "ingress"' },
      { prefix: "-", text: "from_port               = 22" },
      { prefix: "-", text: 'cidr_blocks             = ["198.51.100.0/24"]' },
    ],
    hclBlock: `# Removed legacy SSH bastion ingress rule
# Replaced by HCP Boundary zero-trust session targets`,
  },
];

interface SentinelRule {
  id: string;
  name: string;
  level: "hard-mandatory" | "soft-mandatory";
  passed: boolean;
  message: { zh: string; en: string };
}

const SENTINEL_RULES: SentinelRule[] = [
  {
    id: "pol-subnet",
    name: "aws-require-private-subnets",
    level: "hard-mandatory",
    passed: true,
    message: {
      zh: "新建 VPC 子网已强制关闭公网 IP 自动分配（map_public_ip_on_launch = false）。",
      en: "All created VPC subnets enforce map_public_ip_on_launch = false.",
    },
  },
  {
    id: "pol-ttl",
    name: "vault-oidc-max-ttl-1800s",
    level: "hard-mandatory",
    passed: true,
    message: {
      zh: "Vault JWT 角色最大租约已收敛至 900s，满足生产安全基线（<= 1800s）。",
      en: "Vault JWT role max TTL reduced to 900s, satisfying <= 1800s production ceiling.",
    },
  },
  {
    id: "pol-cost",
    name: "aws-cross-az-cost-delta",
    level: "soft-mandatory",
    passed: false,
    message: {
      zh: "预估月度跨可用区流量成本增加 +$14.20，超出自动放行阈值，需填写覆盖说明。",
      en: "Projected cross-AZ transfer delta +$14.20/mo exceeds auto-pass threshold; override reason required.",
    },
  },
];

function actionTone(a: DiffAction): HlsBadgeTone {
  if (a === "create") return "success";
  if (a === "update") return "warning";
  return "critical";
}

export default function HashiCorpHeliosContentOrChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<WorkbenchTab>("diff");
  const [actionFilter, setActionFilter] = React.useState<"all" | DiffAction>("all");
  const [expandedIds, setExpandedIds] = React.useState<string[]>([
    "res-subnet",
    "res-vault",
    "res-bastion",
  ]);
  const [overrideReason, setOverrideReason] = React.useState(
    "Approved for EU multi-AZ failover rollout"
  );
  const [overrideErr, setOverrideErr] = React.useState<string | null>(null);
  const [softOverridden, setSoftOverridden] = React.useState(false);
  const [applying, setApplying] = React.useState(false);
  const [applied, setApplied] = React.useState(false);

  const visibleResources =
    actionFilter === "all"
      ? PLAN_RESOURCES
      : PLAN_RESOURCES.filter((r) => r.action === actionFilter);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOverridePolicy = () => {
    if (overrideReason.trim().length < 10) {
      setOverrideErr(
        isZh
          ? "请提供至少 10 个字符的审计覆写原因。"
          : "Provide an audit justification of at least 10 characters."
      );
      return;
    }
    setOverrideErr(null);
    setSoftOverridden(true);
  };

  const handleConfirmApply = () => {
    if (!softOverridden || applied) return;
    setApplying(true);
    window.setTimeout(() => {
      setApplying(false);
      setApplied(true);
    }, 540);
  };

  const stages = [
    {
      id: "plan",
      label: isZh ? "1. Terraform Plan" : "1. Plan Finished",
      meta: "+1 ~2 -1 · 12s",
      done: true,
      active: false,
    },
    {
      id: "cost",
      label: isZh ? "2. 成本估算" : "2. Cost Estimation",
      meta: "+$14.20/mo",
      done: true,
      active: false,
    },
    {
      id: "sentinel",
      label: isZh ? "3. Sentinel 策略门禁" : "3. Sentinel Policy",
      meta: softOverridden
        ? isZh
          ? "2 通过 · 1 覆写"
          : "2 Pass · 1 Overridden"
        : isZh
          ? "待 Soft-Mandatory 覆写"
          : "Soft-Mandatory Hold",
      done: softOverridden,
      active: !softOverridden,
    },
    {
      id: "apply",
      label: isZh ? "4. Confirm & Apply" : "4. Confirm & Apply",
      meta: applied
        ? isZh
          ? "已落盘 #419"
          : "Applied #419"
        : applying
          ? isZh
            ? "执行中…"
            : "Applying…"
          : isZh
            ? "等待确认"
            : "Pending",
      done: applied,
      active: softOverridden && !applied,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Stark #000000 HCP Run Utility Chrome */}
      <div
        style={{
          backgroundColor: "var(--hls-chrome-bg)",
          color: "var(--hls-chrome-ink)",
          borderColor: "var(--hls-chrome-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2">
          <HeliosPrismMark className="h-5 w-5" inverted />
          <span
            style={{ fontFamily: "var(--hls-font-mono)" }}
            className="truncate text-xs text-[#a8b0be]"
          >
            acme-platform / prod-eu-core-vpc / Runs /{" "}
            <strong className="text-[#ffffff]">run-8f92c1a</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <HlsBadge tone="terraform" solid>
            Terraform 1.9.8
          </HlsBadge>
          <span
            style={{ color: "var(--hls-chrome-muted)", fontFamily: "var(--hls-font-mono)" }}
            className="hidden text-[11px] sm:inline"
          >
            commit a4f92c1
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        <HlsPageHeader
          breadcrumbs={["prod-eu-core-vpc", "Runs", "run-8f92c1a"]}
          title={
            <h1
              style={{ fontFamily: "var(--hls-font-display)" }}
              className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
            >
              {isZh
                ? "变更计划 Diff 与 Sentinel 策略门禁"
                : "Terraform Plan Diff & Sentinel Policy Gate"}
            </h1>
          }
          subtitle={
            isZh
              ? "分支 main · 触发者 lin.chen@acme.io · 预计新增 1 项、变更 2 项、销毁 1 项资源"
              : "Branch main · Triggered by lin.chen@acme.io · Plan proposes 1 to add, 2 to change, 1 to destroy"
          }
          badge={
            <HlsBadge tone={applied ? "success" : softOverridden ? "action" : "warning"} dot>
              {applied
                ? isZh
                  ? "已应用"
                  : "Applied"
                : softOverridden
                  ? isZh
                    ? "待确认应用"
                    : "Ready to Apply"
                  : isZh
                    ? "策略待覆写"
                    : "Policy Soft-Fail"}
            </HlsBadge>
          }
          actions={
            <HlsButton
              variant="primary"
              size="sm"
              disabled={!softOverridden || applied}
              loading={applying}
              onClick={handleConfirmApply}
            >
              {!applying && <HlsIcon icon={Play} size="xs" />}
              <span>
                {applied
                  ? isZh
                    ? "Apply 已完成"
                    : "Apply Complete"
                  : isZh
                    ? "Confirm & Apply"
                    : "Confirm & Apply"}
              </span>
            </HlsButton>
          }
        />

        {/* Interactive 4-Stage Run Timeline */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((st) => (
            <div
              key={st.id}
              style={{
                backgroundColor: "var(--hls-surface)",
                borderColor: st.active
                  ? "var(--hls-action)"
                  : st.done
                    ? "var(--hls-success)"
                    : "var(--hls-border)",
                borderTopWidth: "3px",
                borderRadius: "var(--hls-radius-md)",
                boxShadow: "var(--hls-shadow-low)",
              }}
              className="flex items-start justify-between gap-2 border p-3"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold">{st.label}</div>
                <div
                  style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                  className="hls-tabular mt-0.5 text-[11px]"
                >
                  {st.meta}
                </div>
              </div>
              <span
                style={{
                  color: st.done
                    ? "var(--hls-success-ink)"
                    : st.active
                      ? "var(--hls-action-ink)"
                      : "var(--hls-ink-muted)",
                }}
              >
                <HlsIcon icon={st.done ? CheckCircle2 : ShieldAlert} size="sm" />
              </span>
            </div>
          ))}
        </div>

        {/* Main Split: Plan Diff / HCL Inspector (Left) + Sentinel Policy Override (Right) */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          <HlsCard
            className="lg:col-span-7"
            bodyClassName="space-y-3.5 p-4"
            title={isZh ? "基础设施变更工作台" : "Execution Plan Workbench"}
            right={
              <div className="flex items-center gap-1">
                <HlsBadge tone="success">+1</HlsBadge>
                <HlsBadge tone="warning">~2</HlsBadge>
                <HlsBadge tone="critical">-1</HlsBadge>
              </div>
            }
          >
            {/* Workbench View Switcher & Diff Action Filters */}
            <div
              style={{ borderColor: "var(--hls-divider)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: "diff", label: isZh ? "Plan 差异树" : "Plan Diff", icon: FileDiff },
                    { id: "hcl", label: isZh ? "HCL 模块源码" : "HCL Source", icon: Code2 },
                    { id: "metadata", label: isZh ? "运行日志" : "Run Output", icon: Terminal },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    style={{
                      backgroundColor: tab === t.id ? "var(--hls-action-soft)" : "transparent",
                      color: tab === t.id ? "var(--hls-action-ink)" : "var(--hls-ink-secondary)",
                      borderRadius: "var(--hls-radius-sm)",
                    }}
                    className="hls-btn-motion hls-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <HlsIcon icon={t.icon} size="xs" />
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>

              {tab === "diff" && (
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: "all", label: isZh ? "全部" : "All", tone: "neutral" },
                      { id: "create", label: "+ Create", tone: "success" },
                      { id: "update", label: "~ Update", tone: "warning" },
                      { id: "destroy", label: "- Destroy", tone: "critical" },
                    ] as const
                  ).map((f) => (
                    <HlsBadge
                      key={f.id}
                      tone={f.tone}
                      interactive
                      selected={actionFilter === f.id}
                      onClick={() => setActionFilter(f.id)}
                    >
                      {f.label}
                    </HlsBadge>
                  ))}
                </div>
              )}
            </div>

            {tab === "diff" && (
              <div className="space-y-2.5">
                {visibleResources.map((res) => {
                  const isOpen = expandedIds.includes(res.id);
                  return (
                    <div
                      key={res.id}
                      style={{
                        borderColor: "var(--hls-border)",
                        borderRadius: "var(--hls-radius-md)",
                      }}
                      className="overflow-hidden border"
                    >
                      <button
                        type="button"
                        onClick={() => toggleExpand(res.id)}
                        aria-expanded={isOpen}
                        style={{ backgroundColor: "var(--hls-surface-subtle)" }}
                        className="hls-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left"
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <HlsIcon icon={isOpen ? ChevronDown : ChevronRight} size="sm" />
                          <div className="min-w-0">
                            <div
                              style={{ fontFamily: "var(--hls-font-mono)" }}
                              className="truncate text-xs font-semibold"
                            >
                              {res.address}
                            </div>
                            <div
                              style={{
                                color: "var(--hls-ink-muted)",
                                fontFamily: "var(--hls-font-mono)",
                              }}
                              className="text-[10px]"
                            >
                              {res.modulePath} · {res.costDelta}
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <HlsBadge tone={res.product}>{res.product}</HlsBadge>
                          <HlsBadge tone={actionTone(res.action)}>
                            {res.action.toUpperCase()}
                          </HlsBadge>
                        </div>
                      </button>

                      {isOpen && (
                        <div
                          style={{
                            backgroundColor: "var(--hls-surface-code)",
                            fontFamily: "var(--hls-font-mono)",
                          }}
                          className="overflow-x-auto p-3 text-xs leading-6"
                        >
                          {res.lines.map((line) => {
                            const colorVar =
                              line.prefix === "+"
                                ? "var(--hls-success-ink)"
                                : line.prefix === "~"
                                  ? "var(--hls-warning-ink)"
                                  : "var(--hls-critical-ink)";
                            return (
                              <div
                                key={line.text}
                                style={{ color: colorVar }}
                                className="whitespace-pre"
                              >
                                <span className="mr-2 font-bold">{line.prefix}</span>
                                {line.text}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "hcl" && (
              <div className="space-y-3">
                {PLAN_RESOURCES.map((res) => (
                  <div key={res.id} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        style={{
                          fontFamily: "var(--hls-font-mono)",
                          color: "var(--hls-ink-muted)",
                        }}
                      >
                        {res.modulePath}
                      </span>
                      <HlsBadge tone={res.product}>{res.product}</HlsBadge>
                    </div>
                    <pre
                      style={{
                        backgroundColor: "var(--hls-surface-code)",
                        borderColor: "var(--hls-border)",
                        borderRadius: "var(--hls-radius-md)",
                        fontFamily: "var(--hls-font-mono)",
                      }}
                      className="overflow-x-auto border p-3 text-xs leading-relaxed"
                    >
                      {res.hclBlock}
                    </pre>
                  </div>
                ))}
              </div>
            )}

            {tab === "metadata" && (
              <div className="space-y-3">
                <HlsCopySnippet
                  code="terraform show -json tfplan-run-8f92c1a.bin | jq '.resource_changes'"
                  copyLabel={isZh ? "复制" : "Copy"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                />
                <pre
                  style={{
                    backgroundColor: "var(--hls-surface-code)",
                    borderColor: "var(--hls-border)",
                    borderRadius: "var(--hls-radius-md)",
                    fontFamily: "var(--hls-font-mono)",
                    color: "var(--hls-ink-secondary)",
                  }}
                  className="overflow-x-auto border p-3 text-[11px] leading-6"
                >{`[14:08:11] Acquiring remote state lock (serial #418)... ok
[14:08:14] Refreshing 184 resources across aws, vault, consul... ok
[14:08:23] Plan: 1 to add, 2 to change, 1 to destroy.
[14:08:25] Sentinel Policy Set "prod-eu-guardrails" evaluated (2 passed, 1 soft-mandatory).${
                  applied
                    ? "\n[14:11:02] Soft-mandatory override recorded.\n[14:11:09] Apply complete! Resources: 1 added, 2 changed, 1 destroyed.\n[14:11:10] Remote state serial #419 committed; lock released."
                    : ""
                }`}</pre>
              </div>
            )}
          </HlsCard>

          {/* Right: Sentinel Policy Gate & Soft-Mandatory Override */}
          <div className="space-y-4 lg:col-span-5">
            <HlsCard
              title={isZh ? "Sentinel 策略门禁评估" : "Sentinel Policy Evaluation"}
              right={
                <HlsBadge tone={softOverridden ? "success" : "warning"} dot>
                  {softOverridden ? "3/3 CLEARED" : "2 PASS · 1 SOFT"}
                </HlsBadge>
              }
              bodyClassName="space-y-3 p-4"
            >
              <div className="space-y-2.5">
                {SENTINEL_RULES.map((rule) => {
                  const cleared = rule.passed || softOverridden;
                  return (
                    <div
                      key={rule.id}
                      style={{
                        backgroundColor: "var(--hls-surface-code)",
                        borderColor: "var(--hls-border)",
                        borderRadius: "var(--hls-radius-md)",
                      }}
                      className="space-y-1.5 border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          style={{ fontFamily: "var(--hls-font-mono)" }}
                          className="text-xs font-semibold"
                        >
                          {rule.name}
                        </span>
                        <div className="flex items-center gap-1">
                          <HlsBadge tone={rule.level === "hard-mandatory" ? "terraform" : "vault"}>
                            {rule.level === "hard-mandatory" ? "Hard-Mandatory" : "Soft-Mandatory"}
                          </HlsBadge>
                          <HlsBadge tone={cleared ? "success" : "warning"}>
                            {rule.passed ? "PASS" : softOverridden ? "OVERRIDDEN" : "SOFT FAIL"}
                          </HlsBadge>
                        </div>
                      </div>
                      <p
                        style={{ color: "var(--hls-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {rule.message[isZh ? "zh" : "en"]}
                      </p>
                    </div>
                  );
                })}
              </div>

              {applied ? (
                <HlsAlert
                  tone="success"
                  title={isZh ? "变更已应用并提交状态 #419" : "Apply Complete — State #419"}
                >
                  {isZh
                    ? "1 项新增、2 项更新、1 项销毁已执行完毕，分布式状态锁自动释放。"
                    : "1 added, 2 changed, 1 destroyed; encrypted state #419 committed and lock released."}
                </HlsAlert>
              ) : softOverridden ? (
                <HlsAlert
                  tone="action"
                  title={isZh ? "Soft-Mandatory 已覆写" : "Soft-Mandatory Overridden"}
                  action={
                    <HlsButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setSoftOverridden(false)}
                    >
                      {isZh ? "撤销" : "Revoke"}
                    </HlsButton>
                  }
                >
                  {overrideReason}
                </HlsAlert>
              ) : (
                <div
                  style={{ borderColor: "var(--hls-divider)" }}
                  className="space-y-2.5 border-t pt-3"
                >
                  <HlsField
                    label={
                      isZh ? "Soft-Mandatory 覆写审计原因" : "Soft-Mandatory Override Justification"
                    }
                    value={overrideReason}
                    onChange={(e) => {
                      setOverrideReason(e.target.value);
                      if (overrideErr) setOverrideErr(null);
                    }}
                    error={overrideErr}
                  />
                  <HlsButton variant="secondary" size="sm" onClick={handleOverridePolicy}>
                    <HlsIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "覆写并解锁 Confirm & Apply" : "Override & Unlock Apply"}</span>
                  </HlsButton>
                </div>
              )}
            </HlsCard>

            {/* Cost Estimation Summary Card */}
            <HlsCard
              title={isZh ? "月度云成本增量估算" : "Monthly Cost Estimation"}
              right={<HlsBadgeCount count="+$14.20" tone="action" />}
              bodyClassName="space-y-2.5 p-4"
            >
              <div className="hls-tabular grid grid-cols-3 gap-2 text-xs">
                {[
                  { label: isZh ? "当前月费" : "Prior", val: "$1,420.00" },
                  { label: isZh ? "变更后" : "Proposed", val: "$1,434.20" },
                  { label: isZh ? "净增量" : "Delta", val: "+$14.20" },
                ].map((c) => (
                  <div
                    key={c.label}
                    style={{
                      backgroundColor: "var(--hls-surface-subtle)",
                      borderColor: "var(--hls-border)",
                      borderRadius: "var(--hls-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                      {c.label}
                    </div>
                    <div
                      style={{ fontFamily: "var(--hls-font-mono)" }}
                      className="mt-0.5 font-semibold"
                    >
                      {c.val}
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{ color: "var(--hls-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px]"
              >
                <HlsIcon icon={DollarSign} size="xs" />
                <span>
                  {isZh
                    ? "移除旧堡垒机规则节省 -$4.20/mo，跨 AZ 网格代理增加 +$18.40/mo。"
                    : "Removing legacy bastion saves -$4.20/mo; cross-AZ mesh proxy adds +$18.40/mo."}
                </span>
              </div>
            </HlsCard>
          </div>
        </div>
      </div>
    </div>
  );
}
