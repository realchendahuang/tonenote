import {
  ArrowUpRight,
  Gauge,
  Globe,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CldBreadcrumbs,
  CldButton,
  CldContainer,
  CldFlashbar,
  type CldFlashTone,
  CldIcon,
  CldStatusIndicator,
  type CldStatusType,
  CldSwitch,
  CldTextField,
  StrataGridMark,
} from "../primitives";

interface QuotaRow {
  id: string;
  resource: string;
  service: string;
  used: number;
  limit: number;
  unit: string;
  status: CldStatusType;
  pendingTarget?: number;
}

const INITIAL_QUOTAS: QuotaRow[] = [
  {
    id: "q-vcpu",
    resource: "On-Demand vCPU (c7g)",
    service: "Compute",
    used: 148,
    limit: 256,
    unit: "vCPU",
    status: "running",
  },
  {
    id: "q-nvme",
    resource: "NVMe Block Storage",
    service: "BlockStore",
    used: 84,
    limit: 100,
    unit: "TiB",
    status: "warning",
  },
  {
    id: "q-nat",
    resource: "NAT Gateways / VPC",
    service: "VPC Mesh",
    used: 4,
    limit: 10,
    unit: "gw",
    status: "running",
  },
  {
    id: "q-roles",
    resource: "IAM Deploy Roles",
    service: "IAM",
    used: 42,
    limit: 100,
    unit: "roles",
    status: "running",
  },
];

function isValidIpv4Cidr(raw: string): boolean {
  const m = raw.trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(1[6-9]|2[0-8])$/);
  if (!m) return false;
  return [m[1], m[2], m[3], m[4]].every((o) => Number(o) >= 0 && Number(o) <= 255);
}

export default function CloudscapeAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<"all" | "vpc" | "resilience" | "quotas">("all");
  const [vpcCidr, setVpcCidr] = React.useState("10.24.0.0/16");
  const [iamArn, setIamArn] = React.useState("arn:stratagrid:iam::849201143902:role/deploy-prod");
  const [cidrErr, setCidrErr] = React.useState<string | null>(null);
  const [arnErr, setArnErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  const [flash, setFlash] = React.useState<{
    tone: CldFlashTone;
    title: string;
    message: string;
  } | null>(null);

  const [toggles, setToggles] = React.useState({
    multiAz: true,
    flowLogs: true,
    kmsRotate: true,
    crossRegionBackup: false,
  });

  const [quotas, setQuotas] = React.useState<QuotaRow[]>(INITIAL_QUOTAS);
  const [quotaQuery, setQuotaQuery] = React.useState("");
  const [requestingId, setRequestingId] = React.useState<string | null>(null);
  const [requestedLimit, setRequestedLimit] = React.useState("");
  const [quotaReqErr, setQuotaReqErr] = React.useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;

    if (!isValidIpv4Cidr(vpcCidr)) {
      setCidrErr(
        isZh
          ? "VPC CIDR 必须为合法 IPv4 网段（每段 0–255，掩码 /16 至 /28）。"
          : "VPC CIDR must be a valid IPv4 range (octets 0–255, mask /16 to /28)."
      );
      bad = true;
    } else {
      setCidrErr(null);
    }

    if (!/^arn:stratagrid:iam::\d{12}:role\/[a-z0-9-]{4,}$/.test(iamArn.trim())) {
      setArnErr(
        isZh
          ? "IAM Role ARN 格式须为 arn:stratagrid:iam::<12位账号>:role/<角色名>。"
          : "IAM Role ARN must match arn:stratagrid:iam::<12-digit-acct>:role/<role-name>."
      );
      bad = true;
    } else {
      setArnErr(null);
    }

    if (bad) {
      setFlash({
        tone: "error",
        title: isZh ? "策略校验未通过" : "Validation Failed",
        message: isZh
          ? "请修正下方标红的 VPC CIDR 或 IAM Role ARN 字段后重新提交。"
          : "Fix the highlighted VPC CIDR or IAM Role ARN errors before saving.",
      });
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setFlash({
        tone: "success",
        title: isZh ? "网络与 IAM 策略已生效" : "Network & IAM Policy Saved",
        message: isZh
          ? `VPC ${vpcCidr} 与部署角色 ${iamArn.split("/")[1]} 已同步至 us-east-1 控制面。`
          : `VPC ${vpcCidr} and role ${iamArn.split("/")[1]} synced to us-east-1 control plane.`,
      });
    }, 360);
  };

  const openQuotaRequest = (q: QuotaRow) => {
    setRequestingId(q.id);
    setRequestedLimit(String(Math.round(q.limit * 1.5)));
    setQuotaReqErr(null);
  };

  const submitQuotaIncrease = (e: React.FormEvent, q: QuotaRow) => {
    e.preventDefault();
    const target = Number(requestedLimit);
    if (!Number.isFinite(target) || target <= q.limit) {
      setQuotaReqErr(
        isZh
          ? `申请上限必须大于当前配额 ${q.limit} ${q.unit}。`
          : `Requested value must exceed current limit (${q.limit} ${q.unit}).`
      );
      return;
    }
    setQuotas((prev) =>
      prev.map((row) => (row.id === q.id ? { ...row, status: "info", pendingTarget: target } : row))
    );
    setRequestingId(null);
    setQuotaReqErr(null);
    setFlash({
      tone: "info",
      title: isZh ? "配额提升申请已提交" : "Quota Increase Requested",
      message: isZh
        ? `已提交 ${q.resource} 提额工单：${q.limit} → ${target} ${q.unit}（预计 15 分钟自动审批）。`
        : `Submitted quota ticket for ${q.resource}: ${q.limit} → ${target} ${q.unit}.`,
    });
  };

  const filteredQuotas = quotas.filter(
    (q) =>
      !quotaQuery.trim() ||
      q.resource.toLowerCase().includes(quotaQuery.toLowerCase()) ||
      q.service.toLowerCase().includes(quotaQuery.toLowerCase())
  );

  const enabledSwitches = Object.values(toggles).filter(Boolean).length;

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
            {isZh ? "VPC 网络、IAM 角色与服务配额" : "VPC Networking, IAM Roles & Service Quotas"}
          </span>
        </div>
        <span
          style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-nav-ink-muted)" }}
          className="text-[11px]"
        >
          us-east-1 · acct 8492-0114-3902
        </span>
      </nav>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-3.5 sm:px-6 lg:px-8">
        <CldBreadcrumbs
          items={[
            { id: "root", label: isZh ? "层格云" : "StrataGrid" },
            { id: "acct", label: isZh ? "账户与网络" : "Account & Network" },
            { id: "vpc", label: isZh ? "VPC 与服务配额" : "VPC & Service Quotas" },
          ]}
          onSelect={() => setActiveNav("all")}
        />

        {flash ? (
          <CldFlashbar
            tone={flash.tone}
            title={flash.title}
            message={flash.message}
            onDismiss={() => setFlash(null)}
          />
        ) : null}

        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Left Settings Navigation */}
          <aside
            style={{
              backgroundColor: "var(--cld-surface)",
              border: "1px solid var(--cld-border)",
              borderRadius: "var(--cld-radius-lg)",
              boxShadow: "var(--cld-shadow-card)",
            }}
            className="min-w-0 space-y-1 p-3 lg:col-span-3"
          >
            <div
              style={{ color: "var(--cld-ink-muted)" }}
              className="px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] uppercase"
            >
              {isZh ? "配置分类" : "Settings Navigation"}
            </div>
            {(
              [
                { id: "all", icon: Settings, label: isZh ? "全部配置概览" : "All Settings" },
                {
                  id: "vpc",
                  icon: ShieldCheck,
                  label: isZh ? "VPC 与 IAM 角色" : "VPC & IAM Roles",
                },
                {
                  id: "resilience",
                  icon: Globe,
                  label: isZh ? "高可用与流日志" : "Failover & Flow Logs",
                },
                { id: "quotas", icon: Gauge, label: isZh ? "区域服务配额" : "Service Quotas" },
              ] as const
            ).map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  style={{
                    backgroundColor: active ? "var(--cld-blue-soft)" : "transparent",
                    color: active ? "var(--cld-blue-ink)" : "var(--cld-ink-secondary)",
                    borderLeft: active ? "3px solid var(--cld-blue)" : "3px solid transparent",
                    borderRadius: "var(--cld-radius-sm)",
                  }}
                  className="cld-btn-motion cld-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-xs font-bold"
                >
                  <CldIcon icon={item.icon} size="xs" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </aside>

          {/* Main Settings Panels */}
          <div className="min-w-0 space-y-4 lg:col-span-9">
            <div className="grid items-start gap-4 xl:grid-cols-12">
              {activeNav === "all" || activeNav === "vpc" ? (
                <CldContainer
                  className={`min-w-0 ${activeNav === "vpc" ? "xl:col-span-12" : "xl:col-span-7"}`}
                  title={isZh ? "VPC 子网与 IAM Role ARN 校验" : "VPC CIDR & IAM Role ARN"}
                  subtitle={
                    isZh
                      ? "所有网络与权限变更将写入不可变审计日志"
                      : "Changes commit directly to the immutable audit trail"
                  }
                  actions={
                    <CldStatusIndicator
                      status={
                        cidrErr || arnErr ? "error" : flash?.tone === "success" ? "running" : "info"
                      }
                      label={
                        cidrErr || arnErr
                          ? isZh
                            ? "校验异常"
                            : "Invalid"
                          : flash?.tone === "success"
                            ? isZh
                              ? "已生效"
                              : "Active"
                            : isZh
                              ? "可编辑"
                              : "Editable"
                      }
                    />
                  }
                >
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <CldTextField
                      id="cld-vpc-cidr"
                      label={isZh ? "主 VPC IPv4 CIDR 网段" : "Primary VPC IPv4 CIDR"}
                      value={vpcCidr}
                      onChange={(e) => {
                        const val = e.target.value;
                        setVpcCidr(val);
                        if (cidrErr && isValidIpv4Cidr(val)) setCidrErr(null);
                      }}
                      mono
                      error={cidrErr}
                      hint={
                        isZh
                          ? "允许掩码范围 /16 至 /28，禁止与对等 VPC 重叠"
                          : "Allowed mask /16 to /28; must not overlap peered VPCs"
                      }
                    />

                    <CldTextField
                      id="cld-iam-arn"
                      label={isZh ? "最小权限部署 IAM Role ARN" : "Least-Privilege IAM Role ARN"}
                      value={iamArn}
                      onChange={(e) => {
                        setIamArn(e.target.value);
                        if (arnErr) setArnErr(null);
                      }}
                      mono
                      error={arnErr}
                      hint={
                        isZh
                          ? "示例: arn:stratagrid:iam::849201143902:role/deploy-prod"
                          : "Format: arn:stratagrid:iam::849201143902:role/deploy-prod"
                      }
                    />

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <CldButton type="submit" variant="primary" loading={saving}>
                        <CldIcon icon={ShieldCheck} size="xs" />
                        <span>
                          {saving
                            ? isZh
                              ? "应用变更中…"
                              : "Applying…"
                            : isZh
                              ? "保存网络策略"
                              : "Save Network Policy"}
                        </span>
                      </CldButton>
                      <CldButton
                        variant="normal"
                        onClick={() => {
                          setVpcCidr("999.0.0.0/8");
                          setIamArn("arn:invalid:role");
                        }}
                      >
                        {isZh ? "载入非法示例" : "Load Invalid Sample"}
                      </CldButton>
                      <CldButton
                        variant="link"
                        onClick={() => {
                          setVpcCidr("10.24.0.0/16");
                          setIamArn("arn:stratagrid:iam::849201143902:role/deploy-prod");
                          setCidrErr(null);
                          setArnErr(null);
                          setFlash(null);
                        }}
                      >
                        <CldIcon icon={RotateCcw} size="xs" />
                        <span>{isZh ? "恢复默认" : "Reset"}</span>
                      </CldButton>
                    </div>
                  </form>
                </CldContainer>
              ) : null}

              {activeNav === "all" || activeNav === "resilience" ? (
                <CldContainer
                  className={`min-w-0 ${activeNav === "resilience" ? "xl:col-span-12" : "xl:col-span-5"}`}
                  title={
                    <span className="flex items-center gap-1.5">
                      <CldIcon icon={Globe} size="sm" />
                      <span>{isZh ? "高可用与流量审计" : "Failover & Flow Logs"}</span>
                    </span>
                  }
                  actions={
                    <CldStatusIndicator
                      status={enabledSwitches >= 3 ? "running" : "warning"}
                      label={`${enabledSwitches}/4 ${isZh ? "已启用" : "On"}`}
                    />
                  }
                >
                  <div className="space-y-2.5">
                    <CldSwitch
                      checked={toggles.multiAz}
                      onChange={(v) => setToggles((p) => ({ ...p, multiAz: v }))}
                      label={isZh ? "多可用区自动故障转移" : "Multi-AZ Automatic Failover"}
                      description={
                        isZh ? "单区异常时 30 秒内切换主节点" : "Promote standby AZ within 30s"
                      }
                    />
                    <CldSwitch
                      checked={toggles.flowLogs}
                      onChange={(v) => setToggles((p) => ({ ...p, flowLogs: v }))}
                      label={isZh ? "开启 VPC 流量审计日志" : "Enable VPC Flow Logs"}
                      description={
                        isZh
                          ? "捕获全部子网放行与拒绝连接"
                          : "Capture ACCEPTED and REJECTED packets"
                      }
                    />
                    <CldSwitch
                      checked={toggles.kmsRotate}
                      onChange={(v) => setToggles((p) => ({ ...p, kmsRotate: v }))}
                      label={isZh ? "KMS 密钥每 90 天自动轮换" : "90-Day KMS Key Auto-Rotation"}
                    />
                    <CldSwitch
                      checked={toggles.crossRegionBackup}
                      onChange={(v) => setToggles((p) => ({ ...p, crossRegionBackup: v }))}
                      label={isZh ? "跨区异步快照复制" : "Cross-Region Snapshot Copy"}
                    />
                  </div>
                </CldContainer>
              ) : null}
            </div>

            {activeNav === "all" || activeNav === "quotas" ? (
              <CldContainer
                title={isZh ? "区域服务配额 (Service Quotas)" : "Regional Service Quotas"}
                subtitle={
                  isZh
                    ? "支持关键词筛选与在线提交配额提升申请"
                    : "Search quotas and request limit increases inline"
                }
                actions={
                  <div
                    style={{
                      backgroundColor: "var(--cld-surface)",
                      border: "1px solid var(--cld-border-strong)",
                      borderRadius: "var(--cld-radius-md)",
                    }}
                    className="cld-input-shell flex items-center gap-1.5 px-2.5 py-1"
                  >
                    <CldIcon icon={Search} size="xs" />
                    <input
                      type="text"
                      value={quotaQuery}
                      onChange={(e) => setQuotaQuery(e.target.value)}
                      placeholder={isZh ? "搜索配额或服务…" : "Search quota or service…"}
                      style={{ color: "var(--cld-ink)" }}
                      className="w-36 bg-transparent text-xs outline-none sm:w-44"
                    />
                  </div>
                }
              >
                <div className="space-y-3">
                  <div className="overflow-x-auto">
                    <table className="cld-tabular w-full min-w-[520px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            backgroundColor: "var(--cld-surface-alt)",
                            color: "var(--cld-ink-secondary)",
                            borderBottom: "1px solid var(--cld-border)",
                          }}
                        >
                          <th className="px-2.5 py-2 font-bold">
                            {isZh ? "资源配额项" : "Quota Name"}
                          </th>
                          <th className="px-2.5 py-2 font-bold">{isZh ? "服务" : "Service"}</th>
                          <th className="px-2.5 py-2 font-bold">
                            {isZh ? "已用 / 上限" : "Used / Limit"}
                          </th>
                          <th className="px-2.5 py-2 font-bold">{isZh ? "状态" : "State"}</th>
                          <th className="px-2.5 py-2 text-right font-bold">
                            {isZh ? "操作" : "Action"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredQuotas.map((q) => {
                          const pct = Math.round((q.used / q.limit) * 100);
                          return (
                            <tr key={q.id} className="border-t border-[var(--cld-border)]">
                              <td className="px-2.5 py-2.5 font-semibold">{q.resource}</td>
                              <td
                                style={{
                                  fontFamily: "var(--cld-font-mono)",
                                  color: "var(--cld-ink-muted)",
                                }}
                                className="px-2.5 py-2.5 text-[11px]"
                              >
                                {q.service}
                              </td>
                              <td
                                style={{ fontFamily: "var(--cld-font-mono)" }}
                                className="px-2.5 py-2.5 text-[11px]"
                              >
                                {q.used} / {q.limit} {q.unit}
                                {q.pendingTarget ? (
                                  <span
                                    style={{ color: "var(--cld-blue-ink)" }}
                                    className="ml-1 font-bold"
                                  >
                                    (→ {q.pendingTarget})
                                  </span>
                                ) : null}
                              </td>
                              <td className="px-2.5 py-2.5">
                                <CldStatusIndicator
                                  status={q.status}
                                  label={
                                    q.pendingTarget ? (isZh ? "审批中" : "Pending") : `${pct}%`
                                  }
                                />
                              </td>
                              <td className="px-2.5 py-2.5 text-right">
                                <CldButton
                                  variant="normal"
                                  size="sm"
                                  onClick={() => openQuotaRequest(q)}
                                >
                                  <span>{isZh ? "申请提额" : "Request Increase"}</span>
                                  <CldIcon icon={ArrowUpRight} size="xs" />
                                </CldButton>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Inline Quota Increase Request Form */}
                  {requestingId
                    ? (() => {
                        const targetQuota = quotas.find((q) => q.id === requestingId);
                        if (!targetQuota) return null;
                        return (
                          <form
                            onSubmit={(e) => submitQuotaIncrease(e, targetQuota)}
                            style={{
                              backgroundColor: "var(--cld-surface-alt)",
                              border: "1.5px solid var(--cld-blue)",
                              borderRadius: "var(--cld-radius-md)",
                            }}
                            className="cld-drawer-in space-y-3 p-3.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="text-xs font-bold">
                                {isZh ? "申请提升服务配额" : "Request Quota Increase"} ·{" "}
                                <span style={{ color: "var(--cld-blue-ink)" }}>
                                  {targetQuota.resource}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setRequestingId(null)}
                                aria-label="Cancel quota request"
                                style={{ color: "var(--cld-ink-muted)" }}
                                className="cursor-pointer rounded-[4px] p-1"
                              >
                                <CldIcon icon={X} size="xs" />
                              </button>
                            </div>
                            <div className="flex flex-wrap items-end gap-3">
                              <div className="min-w-0 flex-1 sm:max-w-xs">
                                <CldTextField
                                  id="cld-quota-req-val"
                                  label={
                                    isZh
                                      ? `目标上限 (${targetQuota.unit}，当前 ${targetQuota.limit})`
                                      : `Desired Limit (${targetQuota.unit}, current ${targetQuota.limit})`
                                  }
                                  value={requestedLimit}
                                  onChange={(e) => {
                                    setRequestedLimit(e.target.value);
                                    if (quotaReqErr) setQuotaReqErr(null);
                                  }}
                                  mono
                                  error={quotaReqErr}
                                />
                              </div>
                              <CldButton type="submit" variant="primary" size="md">
                                {isZh ? "提交提额申请" : "Submit Request"}
                              </CldButton>
                            </div>
                          </form>
                        );
                      })()
                    : null}
                </div>
              </CldContainer>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
