import { KeyRound, Link2, ShieldCheck, UserCheck } from "lucide-react";
import * as React from "react";
import {
  AegisFacetMark,
  BlpButton,
  BlpCallout,
  BlpInputGroup,
  BlpPanel,
  BlpSwitch,
  BlpTag,
} from "../primitives";

export default function PalantirBlueprintAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [connectorId, setConnectorId] = React.useState("conn-npac-ais-primary");
  const [endpointUrl, setEndpointUrl] = React.useState(
    "https://ingest.aegis-ops.example/v2/stream"
  );
  const [markingCode, setMarkingCode] = React.useState("TIER-2-MARITIME");
  const [ownerEmail, setOwnerEmail] = React.useState("ops-clearance@aegis-ops.example");

  const [idErr, setIdErr] = React.useState<string | null>(null);
  const [urlErr, setUrlErr] = React.useState<string | null>(null);
  const [markingErr, setMarkingErr] = React.useState<string | null>(null);
  const [emailErr, setEmailErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedBanner, setSavedBanner] = React.useState<string | null>(null);
  const [tokenRevealed, setTokenRevealed] = React.useState(false);
  const [tokenCopied, setTokenCopied] = React.useState(false);

  const [policies, setPolicies] = React.useState({
    mtlsStrict: true,
    columnRedaction: true,
    shaDigestCheck: true,
    allowCrossRegion: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let failed = false;

    if (!/^[a-z0-9-]{4,}$/.test(connectorId.trim())) {
      setIdErr(
        isZh
          ? "连接器标识须为至少 4 位小写字母、数字或连字符。"
          : "Connector ID must be >= 4 lowercase alphanumeric or hyphen chars."
      );
      failed = true;
    } else {
      setIdErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(endpointUrl.trim())) {
      setUrlErr(
        isZh ? "接入端点必须为有效的 HTTPS 地址。" : "Ingest endpoint must be a valid HTTPS URL."
      );
      failed = true;
    } else {
      setUrlErr(null);
    }

    if (!/^TIER-[1-3]-[A-Z0-9-]+$/.test(markingCode.trim())) {
      setMarkingErr(
        isZh
          ? "安全标记格式须匹配 TIER-1/2/3-DOMAIN（全大写）。"
          : "Security marking must match TIER-1/2/3-DOMAIN in uppercase."
      );
      failed = true;
    } else {
      setMarkingErr(null);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail.trim())) {
      setEmailErr(
        isZh ? "请输入有效的责任审批人邮箱地址。" : "Enter a valid clearance owner email address."
      );
      failed = true;
    } else {
      setEmailErr(null);
    }

    if (failed) {
      setSavedBanner(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedBanner(
        isZh
          ? `连接器 ${connectorId} 密级策略 ${markingCode} 已签发并同步至所有边缘节点。`
          : `Connector ${connectorId} signed under ${markingCode} and synced across edge relays.`
      );
    }, 440);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--blp-bg)",
        color: "var(--blp-ink)",
        fontFamily: "var(--blp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-12">
        {/* Left: Validated Connector & Security Marking Form */}
        <BlpPanel
          title={isZh ? "数据连接器与安全密级配置" : "Data Connector & Security Marking Policy"}
          rightElement={
            <BlpTag intent={savedBanner ? "success" : "primary"} dot>
              {savedBanner ? (isZh ? "策略已生效" : "ENFORCED") : isZh ? "草稿待签发" : "DRAFT"}
            </BlpTag>
          }
          className="lg:col-span-7"
          bodyClassName="space-y-4 p-4"
        >
          <div className="flex items-center gap-2.5">
            <AegisFacetMark className="h-6 w-6" />
            <div className="min-w-0">
              <h1 className="text-sm font-semibold">
                {isZh ? "盾构接入治理 · Aegis Connector Registry" : "Aegis Connector Governance"}
              </h1>
              <p style={{ color: "var(--blp-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "所有接入配置均执行实时格式校验并绑定不可变审计记录。"
                  : "All connector policies enforce inline validation and bind to immutable lineage logs."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <BlpInputGroup
                label={isZh ? "连接器 ID" : "Connector ID"}
                leftIcon={KeyRound}
                mono
                value={connectorId}
                onChange={(e) => setConnectorId(e.target.value)}
                error={idErr}
              />
              <BlpInputGroup
                label={isZh ? "安全密级标记" : "Security Marking"}
                leftIcon={ShieldCheck}
                mono
                value={markingCode}
                onChange={(e) => setMarkingCode(e.target.value)}
                error={markingErr}
              />
            </div>

            <BlpInputGroup
              label={isZh ? "HTTPS 遥测接入端点" : "HTTPS Telemetry Endpoint"}
              leftIcon={Link2}
              mono
              value={endpointUrl}
              onChange={(e) => setEndpointUrl(e.target.value)}
              error={urlErr}
            />

            <BlpInputGroup
              label={isZh ? "密级责任审批人邮箱" : "Clearance Approver Email"}
              leftIcon={UserCheck}
              value={ownerEmail}
              onChange={(e) => setOwnerEmail(e.target.value)}
              error={emailErr}
            />

            {savedBanner && (
              <BlpCallout intent="success" title={isZh ? "配置签发成功" : "Policy Signed & Synced"}>
                {savedBanner}
              </BlpCallout>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <BlpButton type="submit" intent="primary" loading={saving}>
                {isZh ? "校验并签发策略" : "Validate & Sign Policy"}
              </BlpButton>
              <BlpButton
                intent="default"
                onClick={() => {
                  setEndpointUrl("http://insecure-feed");
                  setMarkingCode("bad-tier");
                }}
              >
                {isZh ? "填充错误样例" : "Test Invalid Input"}
              </BlpButton>
            </div>
          </form>
        </BlpPanel>

        {/* Right: Enforcement Switches & Scoped Service Token */}
        <div className="space-y-4 lg:col-span-5">
          <BlpPanel
            title={isZh ? "运行时安全边界开关" : "Runtime Security Guardrails"}
            bodyClassName="space-y-2.5 p-3.5"
          >
            <BlpSwitch
              checked={policies.mtlsStrict}
              onChange={(v) => setPolicies((p) => ({ ...p, mtlsStrict: v }))}
              label={isZh ? "强制双向 mTLS 证书握手" : "Require Mutual TLS (mTLS)"}
              description={
                isZh
                  ? "拒绝未持有客户端签名证书的连接器。"
                  : "Reject connectors lacking pinned client certs."
              }
            />
            <BlpSwitch
              checked={policies.columnRedaction}
              onChange={(v) => setPolicies((p) => ({ ...p, columnRedaction: v }))}
              label={isZh ? "自动应用 TIER-2 列级脱敏" : "Enforce TIER-2 Column Redaction"}
              description={
                isZh
                  ? "对无密级令牌隐藏船员与客户标识字段。"
                  : "Mask PII columns for lower-clearance queries."
              }
            />
            <BlpSwitch
              checked={policies.shaDigestCheck}
              onChange={(v) => setPolicies((p) => ({ ...p, shaDigestCheck: v }))}
              label={isZh ? "批处理 SHA-256 摘要校验" : "Verify Batch SHA-256 Digest"}
              description={
                isZh
                  ? "不匹配负载将自动进入隔离审阅队列。"
                  : "Route tampered payloads to quarantine queue."
              }
            />
            <BlpSwitch
              checked={policies.allowCrossRegion}
              onChange={(v) => setPolicies((p) => ({ ...p, allowCrossRegion: v }))}
              label={isZh ? "允许跨大区只读副本镜像" : "Allow Cross-Region Read Replica"}
              description={
                isZh
                  ? "需同步开启数据主权审计记录。"
                  : "Requires sovereign residency audit logging."
              }
            />
          </BlpPanel>

          <BlpPanel
            title={isZh ? "受限服务凭据作用域" : "Scoped Service Token"}
            rightElement={<BlpTag intent="warning">EXP 14D</BlpTag>}
            bodyClassName="space-y-2.5 p-3.5"
          >
            <div
              style={{
                backgroundColor: "var(--blp-surface-code)",
                borderColor: "var(--blp-border)",
                borderRadius: "var(--blp-radius-sm)",
                fontFamily: "var(--blp-font-mono)",
              }}
              className="blp-inset overflow-x-auto border px-2.5 py-2 text-[11px]"
            >
              {tokenRevealed
                ? "aegis_tok_live_98f2a9c401bd77e241c7"
                : "aegis_tok_live_98f2••••••••••••41c7"}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <BlpTag intent="primary">ontology:read</BlpTag>
                <BlpTag intent="success">lineage:verify</BlpTag>
                <BlpTag intent="indigo">marking:tier2</BlpTag>
              </div>
              <div className="flex items-center gap-1.5">
                <BlpButton intent="default" size="sm" onClick={() => setTokenRevealed((v) => !v)}>
                  {tokenRevealed ? (isZh ? "隐藏" : "Hide") : isZh ? "显示" : "Reveal"}
                </BlpButton>
                <BlpButton
                  intent="default"
                  size="sm"
                  onClick={() => {
                    setTokenCopied(true);
                    window.setTimeout(() => setTokenCopied(false), 1500);
                  }}
                >
                  {tokenCopied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                </BlpButton>
              </div>
            </div>
          </BlpPanel>
        </div>
      </div>
    </div>
  );
}
