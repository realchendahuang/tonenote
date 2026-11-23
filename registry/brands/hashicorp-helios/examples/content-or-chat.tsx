import { CheckCircle2, ChevronDown, ChevronRight, Play, ShieldAlert } from "lucide-react";
import * as React from "react";
import {
  HlsAlert,
  HlsBadge,
  HlsButton,
  HlsCard,
  HlsIcon,
  StrataPrismMark,
  type HlsBadgeTone,
} from "../primitives";

type DiffAction = "create" | "update" | "destroy";

interface DiffResource {
  id: string;
  address: string;
  action: DiffAction;
  product: "iac" | "secrets" | "mesh";
  lines: { prefix: "+" | "~" | "-"; text: string }[];
}

const PLAN_RESOURCES: DiffResource[] = [
  {
    id: "res-1",
    address: "module.edge_vpc.subnet.private[0]",
    action: "create",
    product: "iac",
    lines: [
      { prefix: "+", text: 'cidr_block              = "10.42.16.0/20"' },
      { prefix: "+", text: 'availability_zone       = "eu-central-1a"' },
      { prefix: "+", text: "map_public_ip_on_launch = false" },
    ],
  },
  {
    id: "res-2",
    address: "keykeep_oidc_role.prod_deploy",
    action: "update",
    product: "secrets",
    lines: [
      { prefix: "~", text: 'token_max_ttl           = "3600s" -> "900s"' },
      { prefix: "~", text: 'bound_audiences         = ["strata-ci"] -> ["strata-prod-oidc"]' },
    ],
  },
  {
    id: "res-3",
    address: "meshlink_intention.legacy_admin",
    action: "destroy",
    product: "mesh",
    lines: [
      { prefix: "-", text: 'source_service          = "bastion-legacy"' },
      { prefix: "-", text: 'action                  = "allow"' },
    ],
  },
];

interface PolicyRule {
  id: string;
  name: string;
  level: "hard-mandatory" | "advisory";
  passed: boolean;
  message: { zh: string; en: string };
}

const POLICY_RULES: PolicyRule[] = [
  {
    id: "pol-1",
    name: "require-private-subnets",
    level: "hard-mandatory",
    passed: true,
    message: {
      zh: "新建子网已关闭公网 IP 自动分配（map_public_ip_on_launch = false）。",
      en: "New subnets disable automatic public IP mapping (map_public_ip_on_launch = false).",
    },
  },
  {
    id: "pol-2",
    name: "oidc-short-ttl-ceiling",
    level: "hard-mandatory",
    passed: true,
    message: {
      zh: "动态凭据租约上限已收敛至 900s（符合 <= 1800s 基线）。",
      en: "Dynamic credential lease ceiling tightened to 900s (satisfies <= 1800s baseline).",
    },
  },
  {
    id: "pol-3",
    name: "cost-delta-advisory",
    level: "advisory",
    passed: false,
    message: {
      zh: "本次变更预计增加月度跨区流量费用 +$18.40，需人工确认放行。",
      en: "Projected cross-AZ NAT transfer delta +$18.40/mo; operator acknowledgement required.",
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
  const [expandedIds, setExpandedIds] = React.useState<string[]>(["res-1", "res-2", "res-3"]);
  const [advisoryAck, setAdvisoryAck] = React.useState(false);
  const [applying, setApplying] = React.useState(false);
  const [applied, setApplied] = React.useState(false);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmApply = () => {
    setApplying(true);
    window.setTimeout(() => {
      setApplying(false);
      setApplied(true);
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Run Header */}
        <header
          style={{
            backgroundColor: "var(--hls-surface)",
            borderColor: "var(--hls-border)",
            borderRadius: "var(--hls-radius-lg)",
            boxShadow: "var(--hls-shadow-low)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <StrataPrismMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ fontFamily: "var(--hls-font-mono)" }}
                  className="text-sm font-semibold"
                >
                  run-8f92c1a
                </span>
                <HlsBadge tone="iac">StrataPlan</HlsBadge>
                <HlsBadge tone={applied ? "success" : "warning"} dot>
                  {applied
                    ? isZh
                      ? "已应用"
                      : "Applied"
                    : isZh
                      ? "待确认应用"
                      : "Awaiting Confirmation"}
                </HlsBadge>
              </div>
              <p style={{ color: "var(--hls-ink-muted)" }} className="text-xs">
                prod-eu-core-vpc · +1 create · ~1 update · -1 destroy
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HlsButton
              variant="secondary"
              size="sm"
              onClick={() =>
                setExpandedIds((prev) =>
                  prev.length === PLAN_RESOURCES.length ? [] : PLAN_RESOURCES.map((r) => r.id)
                )
              }
            >
              {expandedIds.length === PLAN_RESOURCES.length
                ? isZh
                  ? "全部折叠"
                  : "Collapse All"
                : isZh
                  ? "全部展开"
                  : "Expand All"}
            </HlsButton>
            <HlsButton
              variant="primary"
              size="sm"
              disabled={!advisoryAck || applied}
              loading={applying}
              onClick={handleConfirmApply}
            >
              {!applying && <HlsIcon icon={Play} size="xs" />}
              {applied
                ? isZh
                  ? "变更已完成"
                  : "Apply Complete"
                : isZh
                  ? "确认执行 Apply"
                  : "Confirm & Apply"}
            </HlsButton>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Structured +/-/~ HCL Resource Plan Diff */}
          <HlsCard
            title={isZh ? "基础设施变更计划 Diff" : "Infrastructure Plan Diff"}
            right={
              <div className="flex items-center gap-1">
                <HlsBadge tone="success">+1</HlsBadge>
                <HlsBadge tone="warning">~1</HlsBadge>
                <HlsBadge tone="critical">-1</HlsBadge>
              </div>
            }
            className="lg:col-span-7"
            bodyClassName="space-y-3 p-4"
          >
            {PLAN_RESOURCES.map((res) => {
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
                      <span
                        style={{ fontFamily: "var(--hls-font-mono)" }}
                        className="truncate text-xs font-semibold"
                      >
                        {res.address}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <HlsBadge tone={res.product}>{res.product.toUpperCase()}</HlsBadge>
                      <HlsBadge tone={actionTone(res.action)}>{res.action.toUpperCase()}</HlsBadge>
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
          </HlsCard>

          {/* Right: Policy-as-Code Gate Evaluation */}
          <HlsCard
            title={isZh ? "策略门禁评估 (Policy Gate)" : "Policy-as-Code Evaluation"}
            right={
              <HlsBadge tone={advisoryAck ? "success" : "warning"} dot>
                {advisoryAck ? "3/3 CLEARED" : "2 PASS · 1 ADV"}
              </HlsBadge>
            }
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-4"
          >
            <div className="space-y-2.5">
              {POLICY_RULES.map((rule) => {
                const cleared = rule.passed || advisoryAck;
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
                        <HlsBadge tone={rule.level === "hard-mandatory" ? "iac" : "neutral"}>
                          {rule.level === "hard-mandatory" ? "Hard-Mandatory" : "Advisory"}
                        </HlsBadge>
                        <HlsBadge tone={cleared ? "success" : "warning"}>
                          {cleared ? "PASS" : "WARN"}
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
                title={isZh ? "基础设施变更已提交" : "Infrastructure Applied"}
              >
                {isZh
                  ? "状态版本 #419 已加密落盘并释放分布式状态锁。"
                  : "State serial #419 encrypted and committed; remote lock released."}
              </HlsAlert>
            ) : (
              <div
                style={{ borderColor: "var(--hls-divider)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
              >
                <span
                  style={{ color: "var(--hls-ink-muted)" }}
                  className="inline-flex items-center gap-1.5 text-xs"
                >
                  <HlsIcon icon={advisoryAck ? CheckCircle2 : ShieldAlert} size="sm" />
                  {advisoryAck
                    ? isZh
                      ? "Advisory 成本告警已确认"
                      : "Advisory cost warning acknowledged"
                    : isZh
                      ? "请先确认 Advisory 项再执行 Apply"
                      : "Acknowledge advisory check to unlock Apply"}
                </span>
                <HlsButton variant="secondary" size="sm" onClick={() => setAdvisoryAck((v) => !v)}>
                  {advisoryAck
                    ? isZh
                      ? "撤销确认"
                      : "Revoke Ack"
                    : isZh
                      ? "确认 Advisory"
                      : "Acknowledge Advisory"}
                </HlsButton>
              </div>
            )}
          </HlsCard>
        </div>
      </div>
    </div>
  );
}
