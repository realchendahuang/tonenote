import * as React from "react";
import {
  HlsAlert,
  HlsBadge,
  HlsButton,
  HlsCard,
  HlsField,
  HlsToggle,
  StrataPrismMark,
} from "../primitives";

export default function HashiCorpHeliosAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [issuerUrl, setIssuerUrl] = React.useState("https://oidc.stratagrid.example/org-eu");
  const [audience, setAudience] = React.useState("strata-prod-workload");
  const [leaseTtl, setLeaseTtl] = React.useState("900");
  const [webhookUrl, setWebhookUrl] = React.useState("https://audit.stratagrid.example/hooks/iac");

  const [issuerErr, setIssuerErr] = React.useState<string | null>(null);
  const [audErr, setAudErr] = React.useState<string | null>(null);
  const [ttlErr, setTtlErr] = React.useState<string | null>(null);
  const [hookErr, setHookErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedText, setSavedText] = React.useState<string | null>(null);

  const [guards, setGuards] = React.useState({
    requireHardPolicy: true,
    autoDriftCheck: true,
    blockStaticKeys: true,
    requireDualApproval: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(issuerUrl.trim())) {
      setIssuerErr(
        isZh ? "OIDC Issuer 必须为合法的 HTTPS 地址。" : "OIDC Issuer must be a valid HTTPS URL."
      );
      hasError = true;
    } else {
      setIssuerErr(null);
    }

    if (!/^[a-z0-9._-]{4,}$/i.test(audience.trim())) {
      setAudErr(
        isZh ? "Audience 标识长度不得少于 4 位。" : "Audience claim must be at least 4 characters."
      );
      hasError = true;
    } else {
      setAudErr(null);
    }

    const ttl = Number.parseInt(leaseTtl, 10);
    if (Number.isNaN(ttl) || ttl < 60 || ttl > 3600) {
      setTtlErr(
        isZh
          ? "动态凭据 TTL 须在 60s 至 3600s 之间。"
          : "Dynamic lease TTL must be between 60s and 3600s."
      );
      hasError = true;
    } else {
      setTtlErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(webhookUrl.trim())) {
      setHookErr(
        isZh
          ? "审计 Webhook 必须使用 HTTPS 端点。"
          : "Audit webhook must use a valid HTTPS endpoint."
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
          ? `OIDC 信任关系（aud=${audience} · TTL=${ttl}s）校验通过，策略配置已生效。`
          : `OIDC trust verified (aud=${audience}, TTL=${ttl}s); workspace policy saved.`
      );
    }, 450);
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
      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-12">
        <HlsCard
          title={
            isZh ? "OIDC 工作负载联合身份与租约设置" : "OIDC Workload Identity & Lease Settings"
          }
          right={
            <HlsBadge tone={savedText ? "success" : "secrets"} dot>
              {savedText ? (isZh ? "已验签同步" : "Synced") : "KeyKeep"}
            </HlsBadge>
          }
          elevated
          className="lg:col-span-7"
          bodyClassName="space-y-4 p-4 sm:p-5"
        >
          <div className="flex items-center gap-2.5">
            <StrataPrismMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="text-xs font-semibold">
                {isZh ? "岩层云工作区安全治理" : "StrataGrid Workspace Security"}
              </div>
              <p style={{ color: "var(--hls-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "使用短时 OIDC 令牌替代长期静态云密钥，并配置实时审计回调。"
                  : "Replace static cloud credentials with short-lived OIDC tokens and audit hooks."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <HlsField
              label={isZh ? "OIDC 签发者地址 (Issuer URL)" : "OIDC Issuer URL"}
              mono
              value={issuerUrl}
              onChange={(e) => setIssuerUrl(e.target.value)}
              error={issuerErr}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <HlsField
                label={isZh ? "绑定受众 (Audience)" : "Bound Audience"}
                mono
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                error={audErr}
              />
              <HlsField
                label={isZh ? "最大租约周期 (秒)" : "Max Lease TTL (seconds)"}
                mono
                value={leaseTtl}
                onChange={(e) => setLeaseTtl(e.target.value)}
                error={ttlErr}
              />
            </div>

            <HlsField
              label={isZh ? "策略审计 Webhook 地址" : "Policy Audit Webhook URL"}
              mono
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              error={hookErr}
            />

            {savedText && (
              <HlsAlert tone="success" title={isZh ? "身份与策略已更新" : "Identity Policy Saved"}>
                {savedText}
              </HlsAlert>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <HlsButton type="submit" variant="primary" loading={saving}>
                {isZh ? "验证并保存信任策略" : "Verify & Save Trust Policy"}
              </HlsButton>
              <HlsButton
                variant="secondary"
                onClick={() => {
                  setIssuerUrl("http://insecure-issuer");
                  setLeaseTtl("99999");
                }}
              >
                {isZh ? "触发校验演示" : "Test Validation Errors"}
              </HlsButton>
            </div>
          </form>
        </HlsCard>

        <div className="space-y-4 lg:col-span-5">
          <HlsCard
            title={isZh ? "工作区治理强制开关" : "Workspace Enforcement Controls"}
            bodyClassName="space-y-3 p-4"
          >
            <HlsToggle
              checked={guards.requireHardPolicy}
              onChange={(v) => setGuards((g) => ({ ...g, requireHardPolicy: v }))}
              label={isZh ? "启用 Hard-Mandatory 策略阻断" : "Require Hard-Mandatory Policy Pass"}
              description={
                isZh
                  ? "任意强制规则失败时禁止执行 Apply。"
                  : "Block applies if any mandatory check fails."
              }
            />
            <HlsToggle
              checked={guards.autoDriftCheck}
              onChange={(v) => setGuards((g) => ({ ...g, autoDriftCheck: v }))}
              label={isZh ? "每日定时基础设施漂移巡检" : "Scheduled Daily Drift Detection"}
              description={
                isZh
                  ? "自动比对远程状态与云端真实拓扑。"
                  : "Compare remote state against live cloud topology."
              }
            />
            <HlsToggle
              checked={guards.blockStaticKeys}
              onChange={(v) => setGuards((g) => ({ ...g, blockStaticKeys: v }))}
              label={isZh ? "禁止注入长期静态环境变量" : "Disallow Static Cloud Access Keys"}
              description={
                isZh
                  ? "仅允许 OIDC 联合身份动态签发凭据。"
                  : "Require ephemeral OIDC credential exchange."
              }
            />
            <HlsToggle
              checked={guards.requireDualApproval}
              onChange={(v) => setGuards((g) => ({ ...g, requireDualApproval: v }))}
              label={isZh ? "生产销毁操作双人复核" : "Dual-Custody Production Destroy"}
              description={
                isZh
                  ? "包含 - destroy 资源的计划须两位负责人签批。"
                  : "Require two approvers for any destroy diff."
              }
            />
          </HlsCard>

          <HlsCard
            title={isZh ? "OIDC Subject 绑定预览" : "OIDC Subject Claim Preview"}
            right={<HlsBadge tone="iac">RS256</HlsBadge>}
            bodyClassName="space-y-2.5 p-4"
          >
            <div
              style={{
                backgroundColor: "var(--hls-surface-code)",
                borderColor: "var(--hls-border)",
                borderRadius: "var(--hls-radius-sm)",
                fontFamily: "var(--hls-font-mono)",
              }}
              className="overflow-x-auto border px-3 py-2 text-[11px]"
            >
              sub: org:stratagrid:ws:prod-eu-core:run_phase:apply
            </div>
            <div className="flex flex-wrap gap-1.5">
              <HlsBadge tone="iac">StrataPlan</HlsBadge>
              <HlsBadge tone="secrets">TTL {leaseTtl}s</HlsBadge>
              <HlsBadge tone="success">Zero Static Keys</HlsBadge>
            </div>
          </HlsCard>
        </div>
      </div>
    </div>
  );
}
