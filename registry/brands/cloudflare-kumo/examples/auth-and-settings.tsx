import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  EdgeLoomMark,
  KmoBadge,
  KmoBanner,
  KmoButton,
  KmoInput,
  KmoPanel,
  KmoSwitch,
} from "../primitives";

const CIDR_RE = /^(\d{1,3}\.){3}\d{1,3}\/(\d|[12]\d|3[0-2])$/;

export default function KumoAuthSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tokenName, setTokenName] = React.useState("ci-workers-deploy-prod");
  const [cidrAllow, setCidrAllow] = React.useState("203.0.113.0/24");
  const [scope, setScope] = React.useState<"workers-write" | "dns-edit" | "read-only">(
    "workers-write"
  );
  const [dnssec, setDnssec] = React.useState(true);
  const [mtlsOrigin, setMtlsOrigin] = React.useState(true);
  const [botFight, setBotFight] = React.useState(true);
  const [issued, setIssued] = React.useState(false);

  const nameError =
    tokenName.trim().length < 4
      ? isZh
        ? "Token 名称至少需要 4 个字符。"
        : "Token label must be at least 4 characters."
      : undefined;

  const cidrError = !CIDR_RE.test(cidrAllow.trim())
    ? isZh
      ? "请输入合法 IPv4 CIDR 网段（例如 203.0.113.0/24）。"
      : "Enter a valid IPv4 CIDR block (e.g. 203.0.113.0/24)."
    : undefined;

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameError || cidrError) {
      setIssued(false);
      return;
    }
    setIssued(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--kmo-bg)",
        color: "var(--kmo-ink)",
        fontFamily: "var(--kmo-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <EdgeLoomMark className="h-6 w-6" />
            <h1 className="text-sm font-bold sm:text-base">
              {isZh ? "作用域 API Token 与零信任源站设置" : "Scoped API Tokens & Zero-Trust Origin"}
            </h1>
          </div>
          <KmoBadge tone="success" dot mono>
            mTLS · DNSSEC
          </KmoBadge>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-12">
        {/* Left Validated Scoped API Token Form */}
        <KmoPanel
          className="lg:col-span-7"
          header={
            <span className="inline-flex items-center gap-2">
              <KeyRound size={15} style={{ color: "var(--kmo-primary-ink)" }} />
              <span>{isZh ? "签发最小权限边缘 API Token" : "Issue Scoped Edge API Token"}</span>
            </span>
          }
        >
          <form onSubmit={handleIssue} className="space-y-4">
            {issued ? (
              <KmoBanner
                tone="success"
                title={isZh ? "作用域 API Token 校验通过并已签发" : "Scoped API token issued"}
                description={
                  isZh
                    ? `权限范围：${scope} · 允许来源网段：${cidrAllow} · 仅对 edgeloom.dev 生效。`
                    : `Scope: ${scope} · Allowed CIDR: ${cidrAllow} · Bound strictly to edgeloom.dev.`
                }
              />
            ) : null}

            <KmoInput
              id="kmo-token-name"
              mono
              label={isZh ? "Token 标识名称" : "Token Identifier"}
              value={tokenName}
              onChange={(v) => {
                setTokenName(v);
                setIssued(false);
              }}
              error={nameError}
              prefix={<Lock size={13} />}
            />

            <KmoInput
              id="kmo-cidr-allow"
              mono
              label={isZh ? "允许调用 IPv4 CIDR 白名单" : "Client IPv4 CIDR Allowlist"}
              hint={
                isZh
                  ? "限制 CI/CD 发布 Runner 出口网段，拒绝公网任意 IP 调用。"
                  : "Restricts token usage strictly to your CI runner egress CIDR."
              }
              value={cidrAllow}
              onChange={(v) => {
                setCidrAllow(v);
                setIssued(false);
              }}
              error={cidrError}
            />

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--kmo-ink)] sm:text-sm">
                {isZh ? "最小权限作用域" : "Permission Scope"}
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(
                  [
                    { id: "workers-write", label: "Workers:Edit" },
                    { id: "dns-edit", label: "Zone.DNS:Edit" },
                    { id: "read-only", label: "Telemetry:Read" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setScope(s.id);
                      setIssued(false);
                    }}
                    style={{
                      backgroundColor:
                        scope === s.id ? "var(--kmo-primary-soft)" : "var(--kmo-surface)",
                      color: scope === s.id ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                      borderColor: scope === s.id ? "var(--kmo-primary-border)" : "var(--kmo-line)",
                      borderRadius: "var(--kmo-radius-sm)",
                      fontFamily: "var(--kmo-font-mono)",
                    }}
                    className="kmo-ctrl kmo-focus cursor-pointer border px-2.5 py-2 text-center text-xs font-medium"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <KmoButton type="submit" variant="primary">
                {isZh ? "校验并签发 Token" : "Validate & Issue Token"}
              </KmoButton>
              <KmoButton
                variant="outline"
                onClick={() => {
                  setCidrAllow("203.0.113.999");
                  setIssued(false);
                }}
              >
                {isZh ? "模拟无效 CIDR 报错" : "Test Invalid CIDR"}
              </KmoButton>
            </div>
          </form>
        </KmoPanel>

        {/* Right Zero-Trust Origin Security Switches */}
        <KmoPanel
          className="lg:col-span-5"
          header={
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={15} style={{ color: "var(--kmo-primary-ink)" }} />
              <span>{isZh ? "零信任边缘防护开关" : "Zero-Trust Edge Controls"}</span>
            </span>
          }
        >
          <div className="space-y-4">
            <KmoSwitch
              checked={dnssec}
              onChange={setDnssec}
              label={isZh ? "DNSSEC 权威记录签名" : "DNSSEC Authoritative Signing"}
              description={
                isZh
                  ? "使用 ECDSA P-256 为区域 DNS 响应附加加密完整性证明。"
                  : "Signs authoritative zone records using ECDSA P-256 cryptographic proofs."
              }
            />
            <div style={{ borderColor: "var(--kmo-hairline)" }} className="border-t pt-4">
              <KmoSwitch
                checked={mtlsOrigin}
                onChange={setMtlsOrigin}
                label={
                  isZh ? "Authenticated Origin Pulls (mTLS)" : "Authenticated Origin Pulls (mTLS)"
                }
                description={
                  isZh
                    ? "强制源站校验边缘客户端证书，阻断绕过边缘层的直接扫描。"
                    : "Requires edge client certificates on origin connections to block direct bypasses."
                }
              />
            </div>
            <div style={{ borderColor: "var(--kmo-hairline)" }} className="border-t pt-4">
              <KmoSwitch
                checked={botFight}
                onChange={setBotFight}
                label={isZh ? "自动化 Bot 启发式清洗" : "Automated Bot Mitigation"}
                description={
                  isZh
                    ? "在边缘节点拦截已知凭证填充与无头爬虫流量。"
                    : "Challenges credential-stuffing bursts and automated scraping at edge."
                }
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--kmo-recessed)",
                borderColor: "var(--kmo-hairline)",
                borderRadius: "var(--kmo-radius-sm)",
              }}
              className="border p-3 text-xs text-[var(--kmo-ink-secondary)]"
            >
              <span style={{ fontFamily: "var(--kmo-font-mono)" }} className="font-semibold">
                WCAG 2.1 AA ·{" "}
              </span>
              {isZh
                ? "所有暖石白与曜石黑模式下的错误提示、开关与徽章均通过 >= 5.18:1 对比校验。"
                : "All Light warm-stone and Dark obsidian error alerts, switches, and badges clear >= 5.18:1 contrast."}
            </div>
          </div>
        </KmoPanel>
      </main>
    </div>
  );
}
