import {
  Activity,
  KeyRound,
  Plus,
  RefreshCw,
  Shield,
  ShieldCheck,
  Trash2,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  HeliosPrismMark,
  HlsAlert,
  HlsBadge,
  HlsBadgeCount,
  HlsButton,
  HlsCard,
  HlsField,
  HlsIcon,
  HlsPageHeader,
  HlsSelect,
  HlsToggle,
} from "../primitives";

type SettingsSection = "oidc" | "vault" | "principals" | "audit";
type CloudProvider = "aws" | "gcp" | "azure";

interface ServiceKey {
  id: string;
  name: string;
  clientId: string;
  role: string;
  created: string;
  active: boolean;
}

const INITIAL_KEYS: ServiceKey[] = [
  {
    id: "sp-1",
    name: "github-actions-prod-deploy",
    clientId: "hcp_sp_92f8a4c1e0",
    role: "Contributor",
    created: "14d ago",
    active: true,
  },
  {
    id: "sp-2",
    name: "vault-secret-sync-operator",
    clientId: "hcp_sp_41b7d9e3a2",
    role: "Secrets Reader",
    created: "42d ago",
    active: true,
  },
];

const LEASE_ENGINES = [
  { mount: "aws/sts/prod-deploy", leases: 142, defaultTtl: "15m", maxTtl: "1h" },
  { mount: "database/creds/ledger-ro", leases: 89, defaultTtl: "15m", maxTtl: "30m" },
  { mount: "pki_int/issue/mesh-mtls", leases: 3140, defaultTtl: "72h", maxTtl: "168h" },
];

export default function HashiCorpHeliosAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [section, setSection] = React.useState<SettingsSection>("oidc");
  const [provider, setProvider] = React.useState<CloudProvider>("aws");
  const [issuerUrl, setIssuerUrl] = React.useState("https://app.terraform.io");
  const [audience, setAudience] = React.useState("aws.workload.identity");
  const [roleTarget, setRoleTarget] = React.useState(
    "arn:aws:iam::482910442190:role/hcp-terraform-prod"
  );
  const [leaseTtl, setLeaseTtl] = React.useState("900");
  const [auditSink, setAuditSink] = React.useState("splunk-hec");
  const [webhookUrl, setWebhookUrl] = React.useState("https://audit.acme-infra.example/hcp/events");

  const [issuerErr, setIssuerErr] = React.useState<string | null>(null);
  const [audErr, setAudErr] = React.useState<string | null>(null);
  const [ttlErr, setTtlErr] = React.useState<string | null>(null);
  const [hookErr, setHookErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedText, setSavedText] = React.useState<string | null>(null);
  const [rotatingMount, setRotatingMount] = React.useState<string | null>(null);
  const [rotatedMount, setRotatedMount] = React.useState<string | null>(null);
  const [keys, setKeys] = React.useState<ServiceKey[]>(INITIAL_KEYS);

  const [guards, setGuards] = React.useState({
    requireHardSentinel: true,
    autoDriftCheck: true,
    blockStaticKeys: true,
    streamVaultAudit: true,
  });

  const switchProvider = (next: CloudProvider) => {
    setProvider(next);
    if (next === "aws") {
      setAudience("aws.workload.identity");
      setRoleTarget("arn:aws:iam::482910442190:role/hcp-terraform-prod");
    } else if (next === "gcp") {
      setAudience("gcp.workload.identity");
      setRoleTarget("projects/8912401/locations/global/workloadIdentityPools/hcp-pool");
    } else {
      setAudience("api://AzureADTokenExchange");
      setRoleTarget("subscriptions/7d21f09a/resourceGroups/core-eu-rg");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(issuerUrl.trim())) {
      setIssuerErr(
        isZh ? "OIDC Issuer 必须为合法 HTTPS 地址。" : "OIDC Issuer must be a valid HTTPS URL."
      );
      hasError = true;
    } else {
      setIssuerErr(null);
    }

    if (!/^[a-z0-9.:/_-]{4,}$/i.test(audience.trim())) {
      setAudErr(
        isZh ? "Audience 标识长度不得少于 4 位。" : "Audience claim must be at least 4 characters."
      );
      hasError = true;
    } else {
      setAudErr(null);
    }

    const ttl = Number.parseInt(leaseTtl, 10);
    if (Number.isNaN(ttl) || ttl < 60 || ttl > 14400) {
      setTtlErr(
        isZh
          ? "Vault 动态租约 TTL 须在 60s 至 14400s 之间。"
          : "Vault dynamic lease TTL must be between 60s and 14400s."
      );
      hasError = true;
    } else {
      setTtlErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(webhookUrl.trim())) {
      setHookErr(
        isZh
          ? "审计流 Webhook 必须使用 HTTPS 端点。"
          : "Audit stream endpoint must use a valid HTTPS URL."
      );
      hasError = true;
    } else {
      setHookErr(null);
    }

    if (hasError) {
      setSavedText(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedText(
        isZh
          ? `${provider.toUpperCase()} OIDC 信任策略已签发（aud=${audience} · TTL=${ttl}s），审计流已同步。`
          : `${provider.toUpperCase()} OIDC trust verified (aud=${audience}, TTL=${ttl}s) and synced to Vault.`
      );
    }, 440);
  };

  const rotateEngine = (mount: string) => {
    setRotatingMount(mount);
    window.setTimeout(() => {
      setRotatingMount(null);
      setRotatedMount(mount);
    }, 450);
  };

  const addServiceKey = () => {
    const id = `sp-${Date.now()}`;
    setKeys((prev) => [
      {
        id,
        name: `hcp-ci-runner-${prev.length + 1}`,
        clientId: `hcp_sp_${Math.random().toString(16).slice(2, 12)}`,
        role: "Runner Agent",
        created: "just now",
        active: true,
      },
      ...prev,
    ]);
  };

  const revokeServiceKey = (id: string) => {
    setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, active: false } : k)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Stark #000000 HCP Top Utility Bar */}
      <header
        style={{
          backgroundColor: "var(--hls-chrome-bg)",
          color: "var(--hls-chrome-ink)",
          borderColor: "var(--hls-chrome-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <HeliosPrismMark className="h-6 w-6" inverted />
          <span style={{ fontFamily: "var(--hls-font-mono)" }} className="text-xs text-[#a8b0be]">
            HCP / acme-platform / <strong className="text-[#ffffff]">Vault &amp; Identity</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <HlsBadge tone="vault" solid>
            HCP Vault Dedicated
          </HlsBadge>
          <span
            style={{ color: "var(--hls-chrome-muted)", fontFamily: "var(--hls-font-mono)" }}
            className="hidden text-[11px] sm:inline"
          >
            HSM Unsealed
          </span>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-5 sm:px-6 lg:flex-row lg:px-8">
        {/* Left HCP Settings Sidebar */}
        <aside className="shrink-0 lg:w-56">
          <div
            style={{
              backgroundColor: "var(--hls-surface)",
              borderColor: "var(--hls-border)",
              borderRadius: "var(--hls-radius-lg)",
              boxShadow: "var(--hls-shadow-low)",
            }}
            className="space-y-1 border p-2.5"
          >
            <div
              style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
              className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em]"
            >
              {isZh ? "安全与访问管理" : "Access & Secrets"}
            </div>
            {(
              [
                {
                  id: "oidc",
                  label: isZh ? "OIDC 工作负载身份" : "OIDC Trust Policy",
                  icon: UserCheck,
                },
                {
                  id: "vault",
                  label: isZh ? "Vault 动态租约" : "Vault Lease Engines",
                  icon: KeyRound,
                },
                {
                  id: "principals",
                  label: isZh ? "服务主体密钥" : "Service Principals",
                  icon: Shield,
                },
                { id: "audit", label: isZh ? "审计流与治理" : "Audit Streams", icon: Activity },
              ] as const
            ).map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  style={{
                    backgroundColor: active ? "var(--hls-action-soft)" : "transparent",
                    color: active ? "var(--hls-action-ink)" : "var(--hls-ink-secondary)",
                    borderRadius: "var(--hls-radius-sm)",
                  }}
                  className="hls-btn-motion hls-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-xs font-semibold"
                >
                  <HlsIcon icon={item.icon} size="sm" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Settings Content */}
        <main className="min-w-0 flex-1 space-y-5">
          <HlsPageHeader
            breadcrumbs={["acme-platform", "Access Control", "Vault & OIDC"]}
            title={
              <h1
                style={{ fontFamily: "var(--hls-font-display)" }}
                className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
              >
                {isZh
                  ? "HCP Vault 动态密钥与 OIDC 工作负载身份"
                  : "HCP Vault Secrets & OIDC Workload Identity"}
              </h1>
            }
            subtitle={
              isZh
                ? "配置短时动态凭据 TTL、AWS/GCP OIDC 联合信任关系、服务主体 API 密钥与审计日志投递。"
                : "Configure dynamic Vault lease TTLs, AWS/GCP OIDC federation policies, service principal credentials, and audit streams."
            }
            badge={
              <HlsBadge tone={savedText ? "success" : "vault"} solid={!savedText}>
                {savedText ? (isZh ? "已验签同步" : "Policy Synced") : "Vault Active"}
              </HlsBadge>
            }
          />

          {/* Section A: Vault Dynamic Lease TTL Controls */}
          <HlsCard
            title={isZh ? "Vault 动态密钥引擎与租约 TTL" : "Vault Dynamic Secret Engines & Leases"}
            accentColor="var(--hls-prod-vault)"
            right={<HlsBadgeCount count="3,371 active" tone="action" />}
            bodyClassName="space-y-3 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span style={{ color: "var(--hls-ink-secondary)" }} className="text-xs">
                {isZh ? "快速设置默认动态租约上限：" : "Quick default lease TTL preset:"}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { label: "5m (300s)", val: "300" },
                  { label: "15m (900s)", val: "900" },
                  { label: "1h (3600s)", val: "3600" },
                  { label: "4h (14400s)", val: "14400" },
                ].map((preset) => (
                  <HlsBadge
                    key={preset.val}
                    tone={leaseTtl === preset.val ? "vault" : "neutral"}
                    solid={leaseTtl === preset.val}
                    interactive
                    selected={leaseTtl === preset.val}
                    onClick={() => setLeaseTtl(preset.val)}
                  >
                    {preset.label}
                  </HlsBadge>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--hls-surface-subtle)",
                      borderColor: "var(--hls-divider)",
                      color: "var(--hls-ink-muted)",
                    }}
                    className="border-b text-[10px] font-semibold uppercase tracking-wider"
                  >
                    <th className="px-3 py-2">{isZh ? "密钥引擎挂载路径" : "Mount Path"}</th>
                    <th className="px-3 py-2">{isZh ? "活跃租约" : "Active Leases"}</th>
                    <th className="px-3 py-2">Default / Max TTL</th>
                    <th className="px-3 py-2 text-right">{isZh ? "操作" : "Action"}</th>
                  </tr>
                </thead>
                <tbody>
                  {LEASE_ENGINES.map((eng) => (
                    <tr
                      key={eng.mount}
                      style={{ borderColor: "var(--hls-divider)" }}
                      className="border-b last:border-b-0"
                    >
                      <td
                        style={{ fontFamily: "var(--hls-font-mono)" }}
                        className="px-3 py-2 font-semibold"
                      >
                        {eng.mount}
                      </td>
                      <td
                        style={{ fontFamily: "var(--hls-font-mono)" }}
                        className="hls-tabular px-3 py-2"
                      >
                        {eng.leases.toLocaleString()}
                      </td>
                      <td
                        style={{
                          fontFamily: "var(--hls-font-mono)",
                          color: "var(--hls-ink-secondary)",
                        }}
                        className="px-3 py-2"
                      >
                        {eng.defaultTtl} / {eng.maxTtl}
                      </td>
                      <td className="px-3 py-2 text-right">
                        <HlsButton
                          variant="secondary"
                          size="sm"
                          loading={rotatingMount === eng.mount}
                          onClick={() => rotateEngine(eng.mount)}
                        >
                          <HlsIcon icon={RefreshCw} size="xs" />
                          <span>
                            {rotatedMount === eng.mount
                              ? isZh
                                ? "已轮换"
                                : "Rotated"
                              : isZh
                                ? "轮换根密钥"
                                : "Rotate"}
                          </span>
                        </HlsButton>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </HlsCard>

          {/* Section B: AWS / GCP / Azure OIDC Trust Policy Editor */}
          <div className="grid items-start gap-4 xl:grid-cols-12">
            <HlsCard
              title={isZh ? "云工作负载 OIDC 信任策略编辑器" : "Cloud OIDC Trust Policy Editor"}
              right={
                <div className="flex items-center gap-1">
                  {(["aws", "gcp", "azure"] as const).map((p) => (
                    <HlsBadge
                      key={p}
                      tone={provider === p ? "action" : "neutral"}
                      interactive
                      selected={provider === p}
                      onClick={() => switchProvider(p)}
                    >
                      {p.toUpperCase()}
                    </HlsBadge>
                  ))}
                </div>
              }
              elevated
              className="xl:col-span-7"
              bodyClassName="space-y-4 p-4"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <HlsField
                  label={isZh ? "OIDC 签发者地址 (Issuer URL)" : "OIDC Issuer URL"}
                  mono
                  value={issuerUrl}
                  onChange={(e) => {
                    setIssuerUrl(e.target.value);
                    if (issuerErr) setIssuerErr(null);
                  }}
                  error={issuerErr}
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <HlsField
                    label={isZh ? "绑定受众 (Bound Audience)" : "Bound Audience"}
                    mono
                    value={audience}
                    onChange={(e) => {
                      setAudience(e.target.value);
                      if (audErr) setAudErr(null);
                    }}
                    error={audErr}
                  />
                  <HlsField
                    label={isZh ? "最大租约 TTL (秒)" : "Max Lease TTL (seconds)"}
                    mono
                    value={leaseTtl}
                    onChange={(e) => {
                      setLeaseTtl(e.target.value);
                      if (ttlErr) setTtlErr(null);
                    }}
                    error={ttlErr}
                  />
                </div>

                <HlsField
                  label={
                    provider === "aws"
                      ? "AWS IAM Role ARN"
                      : provider === "gcp"
                        ? "GCP Workload Identity Pool"
                        : "Azure Federated Scope"
                  }
                  mono
                  value={roleTarget}
                  onChange={(e) => setRoleTarget(e.target.value)}
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <HlsSelect
                    label={isZh ? "审计日志流目标" : "Audit Stream Sink"}
                    value={auditSink}
                    onChange={(e) => setAuditSink(e.target.value)}
                    options={[
                      { value: "splunk-hec", label: "Splunk HEC (EU-Central)" },
                      { value: "datadog-logs", label: "Datadog Security Logs" },
                      { value: "s3-immutable", label: "AWS S3 Object Lock Archive" },
                    ]}
                  />
                  <HlsField
                    label={isZh ? "审计 Webhook 地址" : "Audit Webhook URL"}
                    mono
                    value={webhookUrl}
                    onChange={(e) => {
                      setWebhookUrl(e.target.value);
                      if (hookErr) setHookErr(null);
                    }}
                    error={hookErr}
                  />
                </div>

                {savedText && (
                  <HlsAlert
                    tone="success"
                    title={isZh ? "OIDC 与审计策略已生效" : "Trust Policy Synced"}
                  >
                    {savedText}
                  </HlsAlert>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <HlsButton type="submit" variant="primary" loading={saving}>
                    <HlsIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "校验并保存策略" : "Verify & Save Policy"}</span>
                  </HlsButton>
                  <HlsButton
                    variant="secondary"
                    onClick={() => {
                      setIssuerUrl("http://unverified-issuer");
                      setLeaseTtl("99999");
                      setWebhookUrl("http://plain-http-hook");
                    }}
                  >
                    {isZh ? "演示校验拦截" : "Test Validation"}
                  </HlsButton>
                </div>
              </form>
            </HlsCard>

            {/* Right: Service Principals + Audit & Governance Toggles */}
            <div className="space-y-4 xl:col-span-5">
              <HlsCard
                title={isZh ? "API 服务主体密钥" : "Service Principal Keys"}
                right={
                  <HlsButton variant="secondary" size="sm" onClick={addServiceKey}>
                    <HlsIcon icon={Plus} size="xs" />
                    <span>{isZh ? "签发密钥" : "New Key"}</span>
                  </HlsButton>
                }
                bodyClassName="space-y-2.5 p-4"
              >
                {keys.map((k) => (
                  <div
                    key={k.id}
                    style={{
                      backgroundColor: "var(--hls-surface-code)",
                      borderColor: "var(--hls-border)",
                      borderRadius: "var(--hls-radius-md)",
                    }}
                    className="flex items-start justify-between gap-2 border p-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          style={{ fontFamily: "var(--hls-font-mono)" }}
                          className="truncate text-xs font-semibold"
                        >
                          {k.name}
                        </span>
                        <HlsBadge tone={k.active ? "success" : "critical"}>
                          {k.active ? "Active" : "Revoked"}
                        </HlsBadge>
                      </div>
                      <div
                        style={{
                          color: "var(--hls-ink-muted)",
                          fontFamily: "var(--hls-font-mono)",
                        }}
                        className="mt-0.5 text-[10px]"
                      >
                        {k.clientId} · {k.role} · {k.created}
                      </div>
                    </div>
                    {k.active && (
                      <button
                        type="button"
                        onClick={() => revokeServiceKey(k.id)}
                        aria-label={`Revoke ${k.name}`}
                        style={{ color: "var(--hls-critical-ink)" }}
                        className="hls-focus-ring cursor-pointer rounded p-1 hover:opacity-80"
                      >
                        <HlsIcon icon={Trash2} size="xs" />
                      </button>
                    )}
                  </div>
                ))}
              </HlsCard>

              <HlsCard
                title={isZh ? "审计流与合规开关" : "Audit & Governance Controls"}
                bodyClassName="space-y-3 p-4"
              >
                <HlsToggle
                  checked={guards.requireHardSentinel}
                  onChange={(v) => setGuards((g) => ({ ...g, requireHardSentinel: v }))}
                  label={
                    isZh ? "强制 Sentinel Hard-Mandatory 拦截" : "Enforce Sentinel Hard-Mandatory"
                  }
                  description={
                    isZh
                      ? "任一强策略失败自动阻断 Terraform Apply。"
                      : "Block any Terraform apply failing mandatory checks."
                  }
                />
                <HlsToggle
                  checked={guards.blockStaticKeys}
                  onChange={(v) => setGuards((g) => ({ ...g, blockStaticKeys: v }))}
                  label={isZh ? "禁止静态云访问密钥变量" : "Block Static Cloud Credentials"}
                  description={
                    isZh
                      ? "仅允许通过 OIDC 动态签发短时工作负载令牌。"
                      : "Require ephemeral OIDC credential federation."
                  }
                />
                <HlsToggle
                  checked={guards.autoDriftCheck}
                  onChange={(v) => setGuards((g) => ({ ...g, autoDriftCheck: v }))}
                  label={isZh ? "每日定时云端漂移巡检" : "Scheduled Drift Detection"}
                  description={
                    isZh
                      ? "每 24 小时比对云端拓扑与远程状态。"
                      : "Compare live cloud resources against remote state daily."
                  }
                />
                <HlsToggle
                  checked={guards.streamVaultAudit}
                  onChange={(v) => setGuards((g) => ({ ...g, streamVaultAudit: v }))}
                  label={isZh ? "实时投递 Vault 审计日志流" : "Stream Vault Audit Logs"}
                  description={
                    isZh
                      ? `推送加密审计记录至 ${auditSink}。`
                      : `Forward signed audit records to ${auditSink}.`
                  }
                />
              </HlsCard>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
