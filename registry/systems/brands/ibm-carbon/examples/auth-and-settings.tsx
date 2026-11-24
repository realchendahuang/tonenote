import {
  ArrowRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  CarbonButton,
  CarbonGridMark,
  CarbonIcon,
  CarbonInput,
  CarbonNotification,
  CarbonTabs,
  CarbonTag,
  CarbonToggle,
  type CarbonLocale,
  type CarbonTagTone,
} from "../primitives";

type PageView = "iam" | "sso";
type IamTab = "rbac" | "keys" | "audit";
type AuditCategory = "all" | "IAM" | "KMS" | "AI";

interface RolePolicy {
  id: string;
  zhName: string;
  enName: string;
  members: number;
  clusterWrite: boolean;
  kmsRotate: boolean;
  aiApprove: boolean;
}

interface ApiKeyEntry {
  id: string;
  name: string;
  scope: string;
  secret: string;
  lastUsed: string;
  status: "active" | "expiring";
}

interface AuditEvent {
  id: string;
  ts: string;
  category: Exclude<AuditCategory, "all">;
  actor: string;
  zhAction: string;
  enAction: string;
  sha: string;
  outcome: "allow" | "deny";
}

const INITIAL_ROLES: RolePolicy[] = [
  {
    id: "r1",
    zhName: "平台首席架构师",
    enName: "Platform Architect",
    members: 4,
    clusterWrite: true,
    kmsRotate: true,
    aiApprove: true,
  },
  {
    id: "r2",
    zhName: "SRE 生产运维官",
    enName: "Production SRE",
    members: 18,
    clusterWrite: true,
    kmsRotate: false,
    aiApprove: false,
  },
  {
    id: "r3",
    zhName: "AI 合规治理审计员",
    enName: "AI Governance Auditor",
    members: 6,
    clusterWrite: false,
    kmsRotate: false,
    aiApprove: true,
  },
  {
    id: "r4",
    zhName: "财务只读分析师",
    enName: "Read-Only Analyst",
    members: 32,
    clusterWrite: false,
    kmsRotate: false,
    aiApprove: false,
  },
];

const INITIAL_KEYS: ApiKeyEntry[] = [
  {
    id: "k1",
    name: "ci-terraform-prod-east",
    scope: "mesh:write · audit:read",
    secret: "cbn_live_9f41c8a204e71b67f902d",
    lastUsed: "2m ago",
    status: "active",
  },
  {
    id: "k2",
    name: "granite-rag-indexer",
    scope: "ai:explain · docs:read",
    secret: "cbn_live_4e19b0388d12a55e011c",
    lastUsed: "14m ago",
    status: "active",
  },
  {
    id: "k3",
    name: "legacy-siem-exporter",
    scope: "audit:export",
    secret: "cbn_live_7a88d1209c31f44b902a",
    lastUsed: "6d ago",
    status: "expiring",
  },
];

const INITIAL_AUDIT: AuditEvent[] = [
  {
    id: "a1",
    ts: "2026-11-21 19:08:14",
    category: "AI",
    actor: "auditor@corp.internal",
    zhAction: "批准 Granite-3.2 生产容量预测策略（置信度 94%）",
    enAction: "Approved Granite-3.2 capacity forecast policy (94% confidence)",
    sha: "e3b0c442",
    outcome: "allow",
  },
  {
    id: "a2",
    ts: "2026-11-21 18:54:02",
    category: "KMS",
    actor: "kms-rotator-bot",
    zhAction: "完成 eu-central-02 HSM 根证书零停机轮换",
    enAction: "Completed zero-downtime HSM root cert rotation on eu-central-02",
    sha: "9f86d081",
    outcome: "allow",
  },
  {
    id: "a3",
    ts: "2026-11-21 18:41:39",
    category: "IAM",
    actor: "svc-ci-runner-09",
    zhAction: "尝试写入未签名镜像 sha256:88a1（策略阻断）",
    enAction: "Attempted deploy of unsigned artifact sha256:88a1 (blocked)",
    sha: "4b227777",
    outcome: "deny",
  },
  {
    id: "a4",
    ts: "2026-11-21 18:19:55",
    category: "IAM",
    actor: "architect@corp.internal",
    zhAction: "将 RBAC 策略快照发布至所有 28 个主权区域",
    enAction: "Published RBAC policy snapshot across 28 sovereign regions",
    sha: "7902699b",
    outcome: "allow",
  },
];

export default function IbmCarbonAuthSettingsExample({ locale = "zh" }: { locale?: CarbonLocale }) {
  const isZh = locale === "zh";

  const [view, setView] = React.useState<PageView>("iam");
  const [iamTab, setIamTab] = React.useState<IamTab>("rbac");
  const [roles, setRoles] = React.useState<RolePolicy[]>(INITIAL_ROLES);
  const [keys, setKeys] = React.useState<ApiKeyEntry[]>(INITIAL_KEYS);
  const [revealedKeyId, setRevealedKeyId] = React.useState<string | null>(null);
  const [copiedKeyId, setCopiedKeyId] = React.useState<string | null>(null);
  const [auditEvents, setAuditEvents] = React.useState<AuditEvent[]>(INITIAL_AUDIT);
  const [auditFilter, setAuditFilter] = React.useState<AuditCategory>("all");
  const [policyNotice, setPolicyNotice] = React.useState<string | null>(null);

  // Enterprise SSO Sign-in state
  const [authMethod, setAuthMethod] = React.useState<"sso" | "fido">("sso");
  const [enterpriseEmail, setEnterpriseEmail] = React.useState("lin.chen@enterprise.io");
  const [tenantId, setTenantId] = React.useState("CORP-APAC-009");
  const [ssoSubmitted, setSsoSubmitted] = React.useState(false);
  const [ssoLoading, setSsoLoading] = React.useState(false);
  const [ssoError, setSsoError] = React.useState<string | null>(null);
  const [ssoResult, setSsoResult] = React.useState<string | null>(null);

  const togglePermission = (roleId: string, field: "clusterWrite" | "kmsRotate" | "aiApprove") => {
    setRoles((prev) => prev.map((r) => (r.id === roleId ? { ...r, [field]: !r[field] } : r)));
  };

  const commitPolicy = () => {
    const newSha = Math.random().toString(16).slice(2, 10);
    setPolicyNotice(
      isZh
        ? `RBAC 权限快照已加密落盘（SHA: ${newSha}），28 个主权区域将在 15 秒内完成同步。`
        : `RBAC policy snapshot committed (SHA: ${newSha}); propagating across 28 regions within 15s.`
    );
    setAuditEvents((prev) => [
      {
        id: `a-${Date.now()}`,
        ts: "2026-11-21 19:18:04",
        category: "IAM",
        actor: enterpriseEmail,
        zhAction: "提交新的企业级 RBAC 权限矩阵策略快照",
        enAction: "Committed updated enterprise RBAC permission matrix snapshot",
        sha: newSha,
        outcome: "allow",
      },
      ...prev,
    ]);
  };

  const rotateKey = (keyId: string) => {
    const tokenSuffix = Math.random().toString(16).slice(2, 14);
    const target = keys.find((k) => k.id === keyId);
    setKeys((prev) =>
      prev.map((k) =>
        k.id === keyId
          ? {
              ...k,
              secret: `cbn_live_${tokenSuffix}9f4a`,
              lastUsed: "Just rotated",
              status: "active",
            }
          : k
      )
    );
    if (target) {
      setPolicyNotice(
        isZh
          ? `已轮换服务令牌 ${target.name}，旧凭证将在 5 分钟宽限期后失效。`
          : `Rotated service token ${target.name}; previous credential expires after 5m grace period.`
      );
      setAuditEvents((prev) => [
        {
          id: `a-${Date.now()}`,
          ts: "2026-11-21 19:19:12",
          category: "KMS",
          actor: enterpriseEmail,
          zhAction: `执行服务令牌 ${target.name} 热轮换`,
          enAction: `Rotated service API token ${target.name}`,
          sha: tokenSuffix.slice(0, 8),
          outcome: "allow",
        },
        ...prev,
      ]);
    }
  };

  const copyKey = (keyId: string) => {
    setCopiedKeyId(keyId);
    setTimeout(() => setCopiedKeyId(null), 1500);
  };

  const visibleAudit = auditEvents.filter((ev) =>
    auditFilter === "all" ? true : ev.category === auditFilter
  );

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enterpriseEmail.trim());
  const tenantValid = /^[A-Za-z0-9-]{4,}$/.test(tenantId.trim());

  const handleSsoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSsoSubmitted(true);
    setSsoResult(null);
    if (!emailValid || !tenantValid) {
      setSsoError(
        isZh
          ? "请修正表单校验错误：需提供有效的企业域邮箱及至少 4 位主权租户标识符。"
          : "Resolve validation errors: provide a valid corporate email and a tenant ID of at least 4 characters."
      );
      return;
    }
    setSsoError(null);
    setSsoLoading(true);
    setTimeout(() => {
      setSsoLoading(false);
      setSsoResult(
        authMethod === "sso"
          ? isZh
            ? `已通过 SAML 2.0 联邦身份校验（租户 ${tenantId.trim()}），正在签发 15 分钟短期硬件凭证。`
            : `Verified SAML 2.0 federated identity for ${tenantId.trim()}; issuing 15-minute short-lived session credential.`
          : isZh
            ? `FIDO2 硬件安全密钥触摸握手成功（租户 ${tenantId.trim()}），已开启零信任特权会话。`
            : `FIDO2 hardware security key attestation verified (${tenantId.trim()}); zero-trust privileged session active.`
      );
    }, 450);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cbn-bg)",
        color: "var(--cbn-ink)",
        fontFamily: "var(--cbn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* 48px Dark Carbon UI Shell */}
      <header
        style={{
          backgroundColor: "var(--cbn-shell-bg)",
          borderBottomColor: "var(--cbn-shell-border)",
          color: "var(--cbn-shell-ink)",
        }}
        className="flex h-12 items-center justify-between border-b px-4"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <CarbonGridMark className="h-5 w-5 text-[var(--cbn-shell-ink)]" />
          <span className="truncate text-sm">
            <span className="text-[var(--cbn-shell-ink-muted)]">Meridian</span>{" "}
            <span className="font-semibold text-[var(--cbn-shell-ink)]">
              {isZh ? "IAM 权限控制与审计设置" : "IAM Access & Audit Control"}
            </span>
          </span>
        </div>

        <div className="flex h-full items-center border-l border-[var(--cbn-shell-border)]">
          {(
            [
              { id: "iam", zh: "IAM 策略", en: "IAM Policy" },
              { id: "sso", zh: "SSO 登录", en: "SSO Sign-In" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`cbn-btn-motion cbn-focus flex h-full cursor-pointer items-center px-3 text-xs sm:px-4 ${
                view === tab.id
                  ? "bg-[var(--cbn-blue-60)] font-semibold text-[var(--cbn-ink-on-color)]"
                  : "text-[var(--cbn-shell-ink-muted)] hover:bg-[var(--cbn-shell-hover)] hover:text-[var(--cbn-shell-ink)]"
              }`}
            >
              {isZh ? tab.zh : tab.en}
            </button>
          ))}
        </div>
      </header>

      {view === "iam" ? (
        <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[var(--cbn-border-subtle)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-xs uppercase tracking-wider text-[var(--cbn-link)]"
              >
                ZERO-TRUST GOVERNANCE · TENANT {tenantId}
              </div>
              <h1 className="text-2xl font-light text-[var(--cbn-ink)] sm:text-3xl">
                {isZh
                  ? "企业访问控制、密钥轮换与不可变审计"
                  : "Enterprise Access Control, Key Rotation & Audit"}
              </h1>
            </div>
            <CarbonButton
              variant="primary"
              size="md"
              asymmetric
              onClick={commitPolicy}
              trailingIcon={<CarbonIcon icon={ShieldCheck} size="sm" />}
            >
              {isZh ? "提交策略快照" : "Commit policy snapshot"}
            </CarbonButton>
          </div>

          {policyNotice ? (
            <CarbonNotification
              kind="success"
              title={isZh ? "治理变更已记录：" : "Governance change recorded:"}
              subtitle={policyNotice}
              onClose={() => setPolicyNotice(null)}
            />
          ) : null}

          <div className="border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)]">
            <CarbonTabs
              value={iamTab}
              onChange={setIamTab}
              items={[
                {
                  value: "rbac",
                  label: isZh ? "RBAC 角色矩阵" : "RBAC Role Matrix",
                  count: roles.length,
                },
                {
                  value: "keys",
                  label: isZh ? "API 服务令牌" : "API Service Tokens",
                  count: keys.length,
                },
                {
                  value: "audit",
                  label: isZh ? "不可变审计流" : "Immutable Audit Stream",
                  count: auditEvents.length,
                },
              ]}
            />

            <div className="p-4 sm:p-6">
              {iamTab === "rbac" ? (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-[var(--cbn-ink-secondary)]">
                    {isZh
                      ? "调整角色权限开关后点击右上角「提交策略快照」，系统将生成加密 SHA 摘要并自动写入不可变审计日志。"
                      : "Toggle granular permissions below and commit a snapshot to append a cryptographic entry to the immutable audit stream."}
                  </p>
                  <div className="w-full overflow-x-auto border border-[var(--cbn-border-subtle)]">
                    <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-accent-01)]">
                          <th className="px-4 py-3 font-semibold">{isZh ? "角色定义" : "Role"}</th>
                          <th className="px-4 py-3 font-semibold">
                            {isZh ? "成员数" : "Principals"}
                          </th>
                          <th className="px-4 py-3 font-semibold">
                            {isZh ? "集群写入" : "Cluster Write"}
                          </th>
                          <th className="px-4 py-3 font-semibold">
                            {isZh ? "KMS 轮换" : "KMS Rotate"}
                          </th>
                          <th className="px-4 py-3 font-semibold">
                            {isZh ? "AI 模型审批" : "AI Governance"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)]">
                        {roles.map((role) => (
                          <tr
                            key={role.id}
                            className="cbn-row-motion hover:bg-[var(--cbn-layer-hover-02)]"
                          >
                            <td className="px-4 py-3 font-medium text-[var(--cbn-ink)]">
                              {isZh ? role.zhName : role.enName}
                            </td>
                            <td
                              style={{ fontFamily: "var(--cbn-font-mono)" }}
                              className="px-4 py-3 tabular-nums text-[var(--cbn-ink-secondary)]"
                            >
                              {role.members}
                            </td>
                            <td className="px-4 py-3">
                              <CarbonToggle
                                size="sm"
                                checked={role.clusterWrite}
                                onChange={() => togglePermission(role.id, "clusterWrite")}
                                onLabel={isZh ? "允许" : "Allow"}
                                offLabel={isZh ? "拒绝" : "Deny"}
                              />
                            </td>
                            <td className="px-4 py-3">
                              <CarbonToggle
                                size="sm"
                                checked={role.kmsRotate}
                                onChange={() => togglePermission(role.id, "kmsRotate")}
                                onLabel={isZh ? "允许" : "Allow"}
                                offLabel={isZh ? "拒绝" : "Deny"}
                              />
                            </td>
                            <td className="px-4 py-3">
                              <CarbonToggle
                                size="sm"
                                checked={role.aiApprove}
                                onChange={() => togglePermission(role.id, "aiApprove")}
                                onLabel={isZh ? "允许" : "Allow"}
                                offLabel={isZh ? "拒绝" : "Deny"}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {iamTab === "keys" ? (
                <div className="space-y-3">
                  {keys.map((k) => {
                    const revealed = revealedKeyId === k.id;
                    const displaySecret = revealed
                      ? k.secret
                      : `${k.secret.slice(0, 11)}••••••••••••${k.secret.slice(-4)}`;
                    return (
                      <div
                        key={k.id}
                        className="flex flex-col gap-4 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              style={{ fontFamily: "var(--cbn-font-mono)" }}
                              className="text-sm font-semibold text-[var(--cbn-ink)]"
                            >
                              {k.name}
                            </span>
                            <CarbonTag tone={k.status === "active" ? "green" : "yellow"}>
                              {k.status === "active"
                                ? isZh
                                  ? "活跃"
                                  : "Active"
                                : isZh
                                  ? "即将过期"
                                  : "Expiring"}
                            </CarbonTag>
                          </div>
                          <div
                            style={{ fontFamily: "var(--cbn-font-mono)" }}
                            className="break-all text-xs text-[var(--cbn-ink-secondary)]"
                          >
                            {displaySecret}
                          </div>
                          <div
                            style={{ fontFamily: "var(--cbn-font-mono)" }}
                            className="text-[11px] text-[var(--cbn-ink-helper)]"
                          >
                            SCOPE: {k.scope} · {k.lastUsed}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <CarbonButton
                            size="sm"
                            variant="ghost"
                            onClick={() => setRevealedKeyId(revealed ? null : k.id)}
                          >
                            <CarbonIcon icon={revealed ? EyeOff : Eye} size="sm" />
                          </CarbonButton>
                          <CarbonButton size="sm" variant="ghost" onClick={() => copyKey(k.id)}>
                            <CarbonIcon icon={copiedKeyId === k.id ? Check : Copy} size="sm" />
                          </CarbonButton>
                          <CarbonButton
                            size="sm"
                            variant="tertiary"
                            onClick={() => rotateKey(k.id)}
                            trailingIcon={<CarbonIcon icon={RefreshCw} size="sm" />}
                          >
                            {isZh ? "立即轮换" : "Rotate"}
                          </CarbonButton>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {iamTab === "audit" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(["all", "IAM", "KMS", "AI"] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setAuditFilter(cat)}
                        style={{ fontFamily: "var(--cbn-font-mono)" }}
                        className={`cbn-btn-motion cbn-focus cursor-pointer px-3 py-1.5 text-xs uppercase ${
                          auditFilter === cat
                            ? "bg-[var(--cbn-blue-60)] text-white"
                            : "bg-[var(--cbn-layer-02)] text-[var(--cbn-ink-secondary)] hover:bg-[var(--cbn-layer-hover-01)]"
                        }`}
                      >
                        {cat === "all" ? (isZh ? "全部事件" : "ALL") : cat}
                      </button>
                    ))}
                  </div>

                  <div className="w-full overflow-x-auto border border-[var(--cbn-border-subtle)]">
                    <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-accent-01)]">
                          <th className="px-3 py-2.5 font-semibold">
                            {isZh ? "UTC 时间戳" : "Timestamp"}
                          </th>
                          <th className="px-3 py-2.5 font-semibold">{isZh ? "域" : "Domain"}</th>
                          <th className="px-3 py-2.5 font-semibold">
                            {isZh ? "操作主体" : "Principal"}
                          </th>
                          <th className="px-3 py-2.5 font-semibold">
                            {isZh ? "审计事件" : "Event"}
                          </th>
                          <th className="px-3 py-2.5 font-semibold">SHA</th>
                          <th className="px-3 py-2.5 font-semibold">{isZh ? "裁决" : "Result"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)]">
                        {visibleAudit.map((ev) => {
                          const catTone: CarbonTagTone =
                            ev.category === "AI"
                              ? "purple"
                              : ev.category === "KMS"
                                ? "teal"
                                : "blue";
                          return (
                            <tr
                              key={ev.id}
                              className="cbn-row-motion hover:bg-[var(--cbn-layer-hover-02)]"
                            >
                              <td
                                style={{ fontFamily: "var(--cbn-font-mono)" }}
                                className="whitespace-nowrap px-3 py-2.5 tabular-nums text-[var(--cbn-ink-helper)]"
                              >
                                {ev.ts}
                              </td>
                              <td className="px-3 py-2.5">
                                <CarbonTag tone={catTone}>{ev.category}</CarbonTag>
                              </td>
                              <td
                                style={{ fontFamily: "var(--cbn-font-mono)" }}
                                className="px-3 py-2.5 text-[var(--cbn-ink)]"
                              >
                                {ev.actor}
                              </td>
                              <td className="px-3 py-2.5 text-[var(--cbn-ink-secondary)]">
                                {isZh ? ev.zhAction : ev.enAction}
                              </td>
                              <td
                                style={{ fontFamily: "var(--cbn-font-mono)" }}
                                className="px-3 py-2.5 text-[var(--cbn-ink-helper)]"
                              >
                                {ev.sha}
                              </td>
                              <td className="px-3 py-2.5">
                                <CarbonTag tone={ev.outcome === "allow" ? "green" : "red"}>
                                  {ev.outcome === "allow"
                                    ? isZh
                                      ? "放行"
                                      : "ALLOW"
                                    : isZh
                                      ? "阻断"
                                      : "DENY"}
                                </CarbonTag>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : (
        /* Split Enterprise SSO Sign-In View */
        <div className="mx-auto grid min-h-[600px] max-w-6xl lg:grid-cols-12">
          {/* Left Dark Architectural Manifesto Panel */}
          <div className="cbn-2x-grid-bg flex flex-col justify-between bg-[var(--cbn-shell-bg)] p-6 text-[var(--cbn-shell-ink)] sm:p-10 lg:col-span-5">
            <div className="space-y-4">
              <div
                className="flex items-center gap-2 text-xs text-[var(--cbn-blue-40)]"
                style={{ fontFamily: "var(--cbn-font-mono)" }}
              >
                <CarbonIcon icon={Lock} size="sm" />
                <span>ZERO-TRUST FEDERATED ACCESS</span>
              </div>
              <h1 className="text-3xl font-light leading-tight text-[var(--cbn-shell-ink)]">
                {isZh
                  ? "企业主权云单点登录与硬件密钥鉴权"
                  : "Sovereign Enterprise SSO & Hardware Attestation"}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--cbn-shell-ink-muted)]">
                {isZh
                  ? "所有特权控制台会话均受 15 分钟短期证书与不可变审计链保护，严格符合金融级安全基线。"
                  : "Every privileged session is protected by 15-minute rotating certificates and cryptographically chained audit logs."}
              </p>
            </div>

            <div
              className="mt-8 grid grid-cols-3 gap-px border border-[var(--cbn-shell-border)] bg-[var(--cbn-shell-border)] text-center text-[11px]"
              style={{ fontFamily: "var(--cbn-font-mono)" }}
            >
              <div className="bg-[var(--cbn-shell-surface)] px-2 py-2.5 text-[var(--cbn-shell-ink)]">
                SOC 2 II
              </div>
              <div className="bg-[var(--cbn-shell-surface)] px-2 py-2.5 text-[var(--cbn-shell-ink)]">
                ISO 27001
              </div>
              <div className="bg-[var(--cbn-shell-surface)] px-2 py-2.5 text-[var(--cbn-shell-ink)]">
                FIPS 140-3
              </div>
            </div>
          </div>

          {/* Right Crisp Sign-In Form */}
          <div className="flex items-center justify-center bg-[var(--cbn-bg)] p-6 sm:p-10 lg:col-span-7">
            <form onSubmit={handleSsoSubmit} noValidate className="w-full max-w-md space-y-6">
              <div className="space-y-1">
                <h2 className="text-2xl font-normal text-[var(--cbn-ink)]">
                  {isZh ? "登录 Meridian 企业控制台" : "Log in to Meridian Console"}
                </h2>
                <p className="text-xs text-[var(--cbn-ink-secondary)]">
                  {isZh
                    ? "请选择联邦单点登录（SAML/OIDC）或 FIDO2 物理硬件安全密钥。"
                    : "Authenticate via federated corporate SSO or physical FIDO2 security key."}
                </p>
              </div>

              <CarbonTabs
                value={authMethod}
                onChange={(v) => {
                  setAuthMethod(v);
                  setSsoResult(null);
                  setSsoError(null);
                }}
                items={[
                  { value: "sso", label: isZh ? "联邦 SSO 身份" : "Federated SSO" },
                  { value: "fido", label: isZh ? "FIDO2 硬件密钥" : "FIDO2 Hardware Key" },
                ]}
              />

              <div className="space-y-4">
                <CarbonInput
                  id="cbn-sso-email"
                  type="email"
                  label={isZh ? "企业工作邮箱" : "Enterprise email ID"}
                  value={enterpriseEmail}
                  onChange={(e) => {
                    setEnterpriseEmail(e.target.value);
                    setSsoError(null);
                  }}
                  errorText={
                    (ssoSubmitted || enterpriseEmail.length > 0) && !emailValid
                      ? isZh
                        ? "请输入有效的企业域邮箱地址（如 name@corp.io）"
                        : "Enter a valid corporate email address (e.g. name@corp.io)"
                      : undefined
                  }
                />
                <CarbonInput
                  id="cbn-sso-tenant"
                  label={isZh ? "主权租户标识符" : "Sovereign tenant ID"}
                  value={tenantId}
                  onChange={(e) => {
                    setTenantId(e.target.value);
                    setSsoError(null);
                  }}
                  errorText={
                    (ssoSubmitted || tenantId.length > 0) && !tenantValid
                      ? isZh
                        ? "租户 ID 需为至少 4 位字母、数字或连字符"
                        : "Tenant ID must be at least 4 alphanumeric or hyphen characters"
                      : undefined
                  }
                  helperText={
                    authMethod === "fido"
                      ? isZh
                        ? "点击下方按钮后轻触 USB-C / NFC 硬件密钥完成零信任握手。"
                        : "Touch your USB-C or NFC hardware key after clicking continue."
                      : isZh
                        ? "将重定向至企业 IdP 签发 15 分钟短期令牌。"
                        : "Redirects to corporate IdP to mint a 15-minute short-lived token."
                  }
                />
              </div>

              {ssoError ? (
                <CarbonNotification
                  kind="error"
                  title={isZh ? "校验未通过：" : "Validation failed:"}
                  subtitle={ssoError}
                />
              ) : null}

              {ssoResult ? (
                <CarbonNotification
                  kind="success"
                  title={isZh ? "鉴权通过：" : "Verified:"}
                  subtitle={ssoResult}
                />
              ) : null}

              <div className="flex flex-col gap-2 pt-1">
                <CarbonButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  asymmetric
                  loading={ssoLoading}
                  className="w-full"
                  trailingIcon={
                    <CarbonIcon icon={authMethod === "fido" ? KeyRound : ArrowRight} size="sm" />
                  }
                >
                  {ssoLoading
                    ? isZh
                      ? "正在校验联邦凭证…"
                      : "Verifying credentials…"
                    : authMethod === "fido"
                      ? isZh
                        ? "触碰 FIDO2 密钥验证"
                        : "Verify with FIDO2 key"
                      : isZh
                        ? "继续联邦单点登录"
                        : "Continue with SSO"}
                </CarbonButton>
                <CarbonButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setView("iam")}
                  className="self-start"
                >
                  <CarbonIcon icon={UserCheck} size="sm" />
                  <span>{isZh ? "返回 IAM 策略控制台" : "Return to IAM policy console"}</span>
                </CarbonButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
