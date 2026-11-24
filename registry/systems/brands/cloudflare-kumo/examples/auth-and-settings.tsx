import {
  Check,
  ChevronRight,
  Copy,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  EdgeLoomMark,
  KmoBadge,
  KmoBanner,
  KmoButton,
  KmoInput,
  KmoMeter,
  KmoPanel,
  KmoSwitch,
} from "../primitives";

const CIDR_RE = /^(\d{1,3}\.){3}\d{1,3}\/(\d|[12]\d|3[0-2])$/;

interface IssuedToken {
  id: string;
  name: string;
  scope: string;
  cidr: string;
  ttl: string;
  lastUsed: string;
  status: "active" | "rotated";
}

const INITIAL_TOKENS: IssuedToken[] = [
  {
    id: "tok_8f91a",
    name: "gh-actions-workers-deploy",
    scope: "Workers:Edit · R2:Write",
    cidr: "198.51.100.0/24",
    ttl: "90d",
    lastUsed: "4m ago · NRT",
    status: "active",
  },
  {
    id: "tok_4c12e",
    name: "terraform-dns-sync",
    scope: "Zone.DNS:Edit",
    cidr: "203.0.113.0/24",
    ttl: "30d",
    lastUsed: "2h ago · FRA",
    status: "active",
  },
];

export default function KumoAuthSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"tokens" | "origin">("tokens");
  const [tokens, setTokens] = React.useState<IssuedToken[]>(INITIAL_TOKENS);
  const [tokenName, setTokenName] = React.useState("ci-workers-deploy-prod");
  const [cidrAllow, setCidrAllow] = React.useState("203.0.113.0/24");
  const [scope, setScope] = React.useState<"Workers:Edit" | "Zone.DNS:Edit" | "R2:Read">(
    "Workers:Edit"
  );
  const [ttl, setTtl] = React.useState<"30d" | "90d" | "180d">("90d");
  const [dnssec, setDnssec] = React.useState(true);
  const [mtlsOrigin, setMtlsOrigin] = React.useState(true);
  const [botFight, setBotFight] = React.useState(true);
  const [alwaysHttps, setAlwaysHttps] = React.useState(true);
  const [issuedSecret, setIssuedSecret] = React.useState<string | null>(null);
  const [copiedSecret, setCopiedSecret] = React.useState(false);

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

  const hardeningScore =
    (dnssec ? 25 : 0) + (mtlsOrigin ? 30 : 0) + (botFight ? 25 : 0) + (alwaysHttps ? 20 : 0);

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameError || cidrError) {
      setIssuedSecret(null);
      return;
    }
    const newId = `tok_${(tokens.length + 11).toString(16)}f7b`;
    setTokens((prev) => [
      {
        id: newId,
        name: tokenName.trim(),
        scope,
        cidr: cidrAllow.trim(),
        ttl,
        lastUsed: isZh ? "刚刚签发" : "Just issued",
        status: "active",
      },
      ...prev,
    ]);
    setIssuedSecret(`edgl_${newId}_94c8f2a1d0b7e6`);
    setCopiedSecret(false);
  };

  const rotateToken = (id: string) => {
    setTokens((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: "rotated", lastUsed: isZh ? "密钥已轮换" : "Key rolled just now" }
          : t
      )
    );
  };

  const revokeToken = (id: string) => {
    setTokens((prev) => prev.filter((t) => t.id !== id));
  };

  const copySecret = () => {
    if (!issuedSecret) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(issuedSecret).catch(() => {});
    }
    setCopiedSecret(true);
    window.setTimeout(() => setCopiedSecret(false), 1500);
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
      {/* Account Security Console Header */}
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <EdgeLoomMark className="h-7 w-7" />
            <div className="min-w-0">
              <nav
                aria-label="Security Settings Navigation"
                style={{ fontFamily: "var(--kmo-font-mono)" }}
                className="flex items-center gap-1 text-[11px] text-[var(--kmo-ink-muted)]"
              >
                <span>edgeloom.dev</span>
                <ChevronRight size={11} />
                <span className="text-[var(--kmo-ink)]">security</span>
              </nav>
              <h1
                style={{ fontFamily: "var(--kmo-font-display)" }}
                className="text-sm font-bold tracking-[-0.015em] sm:text-base"
              >
                {isZh ? "API 作用域令牌与零信任源站防护" : "Scoped API Tokens & Zero-Trust Origin"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              style={{
                backgroundColor: "var(--kmo-recessed)",
                borderColor: "var(--kmo-hairline)",
                borderRadius: "var(--kmo-radius-sm)",
              }}
              className="inline-flex border p-0.5"
            >
              {(
                [
                  { id: "tokens", zh: "API 令牌", en: "API Tokens" },
                  { id: "origin", zh: "源站零信任", en: "Zero-Trust Origin" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSection(t.id)}
                  style={{
                    backgroundColor: section === t.id ? "var(--kmo-surface)" : "transparent",
                    color: section === t.id ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                    borderRadius: "var(--kmo-radius-xs)",
                  }}
                  className="kmo-ctrl kmo-focus cursor-pointer px-2.5 py-1 text-xs font-semibold"
                >
                  {isZh ? t.zh : t.en}
                </button>
              ))}
            </div>
            <KmoBadge tone="success" dot mono>
              mTLS · DNSSEC
            </KmoBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Scoped API Token Issuance + Active Inventory */}
          <div className="space-y-5 lg:col-span-7">
            <KmoPanel
              header={
                <span className="inline-flex items-center gap-2">
                  <KeyRound size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                  <span>{isZh ? "签发最小权限边缘 API Token" : "Issue Scoped Edge API Token"}</span>
                </span>
              }
              extra={
                <KmoBadge tone="neutral" mono>
                  edgeloom.dev
                </KmoBadge>
              }
            >
              <form onSubmit={handleIssue} className="space-y-4">
                {issuedSecret ? (
                  <div className="space-y-2">
                    <KmoBanner
                      tone="success"
                      title={
                        isZh
                          ? "作用域 API Token 已签发（仅展示一次）"
                          : "Scoped API token created (shown once)"
                      }
                      description={
                        isZh
                          ? `权限：${scope} · 出口网段：${cidrAllow} · 有效期：${ttl}`
                          : `Scope: ${scope} · Allowed CIDR: ${cidrAllow} · TTL: ${ttl}`
                      }
                    />
                    <div
                      style={{
                        backgroundColor: "var(--kmo-code)",
                        borderColor: "var(--kmo-success-border)",
                        borderRadius: "var(--kmo-radius-sm)",
                        fontFamily: "var(--kmo-font-mono)",
                      }}
                      className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
                    >
                      <span className="truncate font-semibold text-[var(--kmo-ink)]">
                        {issuedSecret}
                      </span>
                      <KmoButton variant="outline" size="sm" onClick={copySecret}>
                        {copiedSecret ? <Check size={12} /> : <Copy size={12} />}
                        <span>
                          {copiedSecret ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                        </span>
                      </KmoButton>
                    </div>
                  </div>
                ) : null}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <KmoInput
                    id="kmo-token-name"
                    mono
                    label={isZh ? "Token 标识名称" : "Token Identifier"}
                    value={tokenName}
                    onChange={(v) => {
                      setTokenName(v);
                      setIssuedSecret(null);
                    }}
                    error={nameError}
                    prefix={<Lock size={13} />}
                  />
                  <KmoInput
                    id="kmo-cidr-allow"
                    mono
                    label={isZh ? "允许来源 IPv4 CIDR" : "Client IPv4 CIDR Allowlist"}
                    value={cidrAllow}
                    onChange={(v) => {
                      setCidrAllow(v);
                      setIssuedSecret(null);
                    }}
                    error={cidrError}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                  <div className="space-y-1.5 sm:col-span-8">
                    <div className="text-xs font-medium text-[var(--kmo-ink)] sm:text-sm">
                      {isZh ? "最小权限作用域" : "Permission Scope"}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {(["Workers:Edit", "Zone.DNS:Edit", "R2:Read"] as const).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setScope(s);
                            setIssuedSecret(null);
                          }}
                          style={{
                            backgroundColor:
                              scope === s ? "var(--kmo-primary-soft)" : "var(--kmo-surface)",
                            color:
                              scope === s ? "var(--kmo-primary-ink)" : "var(--kmo-ink-secondary)",
                            borderColor:
                              scope === s ? "var(--kmo-primary-border)" : "var(--kmo-line)",
                            borderRadius: "var(--kmo-radius-sm)",
                            fontFamily: "var(--kmo-font-mono)",
                          }}
                          className="kmo-ctrl kmo-focus cursor-pointer border px-2 py-2 text-center text-xs font-medium"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5 sm:col-span-4">
                    <div className="text-xs font-medium text-[var(--kmo-ink)] sm:text-sm">
                      {isZh ? "过期周期" : "Expiration TTL"}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["30d", "90d", "180d"] as const).map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setTtl(val)}
                          style={{
                            backgroundColor:
                              ttl === val ? "var(--kmo-recessed)" : "var(--kmo-surface)",
                            color: ttl === val ? "var(--kmo-ink)" : "var(--kmo-ink-muted)",
                            borderColor: ttl === val ? "var(--kmo-line-strong)" : "var(--kmo-line)",
                            borderRadius: "var(--kmo-radius-sm)",
                            fontFamily: "var(--kmo-font-mono)",
                          }}
                          className="kmo-ctrl kmo-focus cursor-pointer border py-2 text-center text-xs font-semibold"
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <KmoButton type="submit" variant="primary">
                    {isZh ? "校验并签发 Token" : "Validate & Issue Token"}
                  </KmoButton>
                  <KmoButton
                    variant="outline"
                    onClick={() => {
                      setCidrAllow("203.0.113.999");
                      setIssuedSecret(null);
                    }}
                  >
                    {isZh ? "模拟无效 CIDR" : "Test Invalid CIDR"}
                  </KmoButton>
                </div>
              </form>
            </KmoPanel>

            {/* Active API Tokens Inventory */}
            <KmoPanel
              header={isZh ? "活跃 API 令牌列表" : "Active Scoped API Tokens"}
              extra={
                <KmoBadge tone="neutral" mono>
                  {tokens.length} active
                </KmoBadge>
              }
              bodyClassName="p-0"
            >
              <div className="divide-y divide-[var(--kmo-hairline)]">
                {tokens.map((tok) => (
                  <div
                    key={tok.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--kmo-font-mono)" }}
                          className="font-semibold text-[var(--kmo-ink)]"
                        >
                          {tok.name}
                        </span>
                        <KmoBadge tone={tok.status === "rotated" ? "info" : "success"} mono>
                          {tok.status.toUpperCase()}
                        </KmoBadge>
                      </div>
                      <div
                        style={{ fontFamily: "var(--kmo-font-mono)" }}
                        className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--kmo-ink-muted)]"
                      >
                        <span>{tok.scope}</span>
                        <span>·</span>
                        <span>{tok.cidr}</span>
                        <span>·</span>
                        <span>{tok.lastUsed}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <KmoButton variant="outline" size="sm" onClick={() => rotateToken(tok.id)}>
                        <RefreshCw size={11} />
                        <span>{isZh ? "轮换" : "Roll"}</span>
                      </KmoButton>
                      <KmoButton variant="ghost" size="sm" onClick={() => revokeToken(tok.id)}>
                        <Trash2 size={12} style={{ color: "var(--kmo-danger-ink)" }} />
                      </KmoButton>
                    </div>
                  </div>
                ))}
              </div>
            </KmoPanel>
          </div>

          {/* Right Zero-Trust Origin & Edge Hardening Controls */}
          <div className="space-y-5 lg:col-span-5">
            <KmoPanel
              header={
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                  <span>{isZh ? "零信任边缘防护策略" : "Zero-Trust Edge Hardening"}</span>
                </span>
              }
              extra={
                <KmoBadge tone={hardeningScore >= 80 ? "success" : "warning"} mono>
                  {hardeningScore}/100
                </KmoBadge>
              }
            >
              <div className="space-y-4">
                <KmoMeter
                  label={isZh ? "区域零信任加固评分" : "Zone Hardening Score"}
                  valueText={`${hardeningScore}%`}
                  percent={hardeningScore}
                  tone={hardeningScore >= 80 ? "success" : "warning"}
                />

                <div style={{ borderColor: "var(--kmo-hairline)" }} className="border-t pt-4">
                  <KmoSwitch
                    checked={dnssec}
                    onChange={setDnssec}
                    label={isZh ? "DNSSEC 权威记录签名" : "DNSSEC Authoritative Signing"}
                    description={
                      isZh
                        ? "使用 ECDSA P-256 为权威 DNS 响应附加加密完整性证明。"
                        : "Signs authoritative zone records using ECDSA P-256 cryptographic proofs."
                    }
                  />
                </div>

                <div style={{ borderColor: "var(--kmo-hairline)" }} className="border-t pt-4">
                  <KmoSwitch
                    checked={mtlsOrigin}
                    onChange={setMtlsOrigin}
                    label="Authenticated Origin Pulls (mTLS)"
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
                        ? "在边缘节点自动拦截凭证填充与无头爬虫流量。"
                        : "Challenges credential-stuffing bursts and automated scraping at ingress PoPs."
                    }
                  />
                </div>

                <div style={{ borderColor: "var(--kmo-hairline)" }} className="border-t pt-4">
                  <KmoSwitch
                    checked={alwaysHttps}
                    onChange={setAlwaysHttps}
                    label={isZh ? "强制 HTTPS 与 TLS 1.3" : "Always Use HTTPS & TLS 1.3"}
                    description={
                      isZh
                        ? "将全部明文 HTTP 流量在边缘 301 重定向至 HTTPS 并在握手层禁用旧协议。"
                        : "Redirects plaintext HTTP to HTTPS at the edge and enforces minimum TLS 1.3."
                    }
                  />
                </div>
              </div>
            </KmoPanel>

            <KmoPanel
              tier="recessed"
              header={isZh ? "近期安全审计事件" : "Recent Security Audit Events"}
            >
              <div className="space-y-2.5 font-mono text-xs">
                {[
                  {
                    ts: "11:18 UTC",
                    event: "mTLS client cert renewed (edgeloom-origin-ca)",
                    actor: "system",
                  },
                  {
                    ts: "09:42 UTC",
                    event: "DNSSEC DS record verified at registrar",
                    actor: "sec-ops@edgeloom.dev",
                  },
                  {
                    ts: "Yesterday",
                    event: "CIDR policy updated for terraform-dns-sync",
                    actor: "ci-bot",
                  },
                ].map((log) => (
                  <div
                    key={log.event}
                    style={{ borderColor: "var(--kmo-hairline)" }}
                    className="border-b pb-2 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[var(--kmo-ink-muted)]">
                      <span>{log.ts}</span>
                      <span>{log.actor}</span>
                    </div>
                    <div className="mt-0.5 text-[var(--kmo-ink)]">{log.event}</div>
                  </div>
                ))}
              </div>
            </KmoPanel>
          </div>
        </div>
      </main>
    </div>
  );
}
