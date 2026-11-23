import {
  Check,
  CheckCircle2,
  Copy,
  Database,
  KeyRound,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  OaiBadge,
  OaiButton,
  OaiCard,
  OaiHealthDot,
  OaiIcon,
  OaiSwitch,
  OaiTextField,
  VeritasMark,
} from "../primitives";

interface ApiKeyItem {
  id: string;
  name: string;
  masked: string;
  scope: "all" | "read-only";
  lastUsed: { zh: string; en: string };
}

const INITIAL_KEYS: ApiKeyItem[] = [
  {
    id: "k-1",
    name: "prod-responses-gateway",
    masked: "sk-vr-••••94a2",
    scope: "all",
    lastUsed: { zh: "2 分钟前", en: "2m ago" },
  },
  {
    id: "k-2",
    name: "ci-evals-readonly",
    masked: "sk-vr-••••31f8",
    scope: "read-only",
    lastUsed: { zh: "昨天", en: "Yesterday" },
  },
];

export default function OpenAIAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [keys, setKeys] = React.useState<ApiKeyItem[]>(INITIAL_KEYS);
  const [keyName, setKeyName] = React.useState("");
  const [orgEmail, setOrgEmail] = React.useState("ops@veritas-labs.dev");
  const [keyNameError, setKeyNameError] = React.useState<string | null>(null);
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [issuing, setIssuing] = React.useState(false);
  const [freshKey, setFreshKey] = React.useState<string | null>(null);
  const [copiedFresh, setCopiedFresh] = React.useState(false);

  const [privacy, setPrivacy] = React.useState({
    optOutTraining: true,
    zeroRetention: true,
    enforceSso: true,
    auditWebhook: false,
  });

  const togglePrivacy = (key: keyof typeof privacy) => {
    setPrivacy((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleIssueKey = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;
    const trimmedName = keyName.trim();
    const trimmedEmail = orgEmail.trim();

    if (trimmedName.length < 3) {
      setKeyNameError(
        isZh
          ? "请输入至少 3 个字符的密钥标识名（例如 staging-worker）。"
          : "Enter a descriptive key label of at least 3 characters (e.g. staging-worker)."
      );
      invalid = true;
    } else if (!/^[a-zA-Z0-9_-]+$/.test(trimmedName)) {
      setKeyNameError(
        isZh
          ? "密钥名称仅支持字母、数字、短横线与下划线。"
          : "Key labels may only contain letters, digits, hyphens, and underscores."
      );
      invalid = true;
    } else {
      setKeyNameError(null);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError(
        isZh
          ? "请输入有效的组织审批邮箱以记录安全审计轨迹。"
          : "Enter a valid organization owner email for security audit logging."
      );
      invalid = true;
    } else {
      setEmailError(null);
    }

    if (invalid) return;

    setIssuing(true);
    window.setTimeout(() => {
      const suffix = Math.random().toString(36).slice(2, 6);
      const token = `sk-vr-${trimmedName.slice(0, 4)}882a${suffix}91c0`;
      setKeys((prev) => [
        {
          id: `k-${Date.now()}`,
          name: trimmedName,
          masked: `sk-vr-••••${suffix}`,
          scope: "all",
          lastUsed: { zh: "刚刚签发", en: "Just issued" },
        },
        ...prev,
      ]);
      setFreshKey(token);
      setKeyName("");
      setIssuing(false);
    }, 450);
  };

  const privacyRows: {
    key: keyof typeof privacy;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }[] = [
    {
      key: "optOutTraining",
      title: { zh: "禁止使用组织对话改进基础模型", en: "Opt out of model training" },
      desc: {
        zh: "所有 API 与工作空间会话严格隔离，不纳入模型微调语料。",
        en: "Exclude all API and workspace prompts from foundation model training.",
      },
    },
    {
      key: "zeroRetention",
      title: { zh: "零数据留存（Zero Data Retention）", en: "Zero Data Retention (ZDR)" },
      desc: {
        zh: "推理完成后即刻在内存中销毁输入输出，不写入持久化磁盘日志。",
        en: "Purge prompts and completions from memory immediately after response delivery.",
      },
    },
    {
      key: "enforceSso",
      title: { zh: "强制 SAML 2.0 单点登录", en: "Enforce SAML 2.0 SSO" },
      desc: {
        zh: "团队成员必须通过企业身份提供商完成登录方可访问密钥控制台。",
        en: "Require identity provider authentication before managing workspace keys.",
      },
    },
    {
      key: "auditWebhook",
      title: { zh: "密钥变更实时 Webhook 推送", en: "Real-time audit webhooks" },
      desc: {
        zh: "每次签发或吊销 API 密钥时自动向 SIEM 端点推送签名事件。",
        en: "Stream signed JSON events to your SIEM endpoint on every key mutation.",
      },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--oai-bg-canvas)",
        color: "var(--oai-ink)",
        fontFamily: "var(--oai-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--oai-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <VeritasMark className="h-6 w-6 text-[var(--oai-ink)]" />
            <div>
              <h1 className="text-lg font-semibold tracking-[-0.02em]">
                {isZh ? "API 密钥签发与数据隐私控制" : "API Keys & Data Privacy"}
              </h1>
              <p className="text-xs text-[var(--oai-ink-secondary)]">
                {isZh
                  ? "组织 org_veritas_core · 严格表单校验与零留存隐私策略"
                  : "Organization org_veritas_core · Validated key issuance & zero-retention privacy"}
              </p>
            </div>
          </div>
          <OaiHealthDot status="healthy" label={isZh ? "密钥网关健康" : "Key Vault Operational"} />
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Validated API Key Issuance Form & Active Keys */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <OaiCard className="min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <OaiIcon icon={KeyRound} size="sm" />
                  <span>{isZh ? "签发新的服务密钥" : "Create New Secret Key"}</span>
                </h2>
                <OaiBadge tone="neutral">TLS 1.3</OaiBadge>
              </div>

              <form noValidate onSubmit={handleIssueKey} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <OaiTextField
                    id="oai-key-name"
                    label={isZh ? "密钥标识名" : "Key label"}
                    value={keyName}
                    onChange={(e) => {
                      setKeyName(e.target.value);
                      if (keyNameError) setKeyNameError(null);
                    }}
                    error={keyNameError}
                    placeholder="edge-stream-prod"
                    hint={isZh ? "仅字母、数字与短横线" : "Letters, numbers, and hyphens only"}
                  />
                  <OaiTextField
                    id="oai-org-email"
                    type="email"
                    label={isZh ? "安全责任人邮箱" : "Security owner email"}
                    value={orgEmail}
                    onChange={(e) => {
                      setOrgEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    error={emailError}
                    placeholder="ops@company.com"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] text-[var(--oai-ink-muted)]">
                    {isZh
                      ? "明文密钥仅在签发后展示一次，请妥善保存。"
                      : "Secret values are displayed only once after issuance."}
                  </span>
                  <OaiButton type="submit" variant="primary" loading={issuing}>
                    <OaiIcon icon={Plus} size="xs" />
                    <span>{isZh ? "生成 API 密钥" : "Create secret key"}</span>
                  </OaiButton>
                </div>
              </form>

              {freshKey ? (
                <div
                  style={{
                    backgroundColor: "var(--oai-health-soft)",
                    borderRadius: "var(--oai-radius-md)",
                  }}
                  className="oai-msg-in flex flex-wrap items-center justify-between gap-2 p-3.5 text-xs"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--oai-health-ink)]">
                      <OaiIcon icon={CheckCircle2} size="xs" />
                      <span>
                        {isZh ? "新密钥已签发（请立即复制）" : "Secret key issued — copy now"}
                      </span>
                    </div>
                    <div
                      style={{ fontFamily: "var(--oai-font-mono)" }}
                      className="truncate text-[11px] text-[var(--oai-ink)]"
                    >
                      {freshKey}
                    </div>
                  </div>
                  <OaiButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setCopiedFresh(true);
                      window.setTimeout(() => setCopiedFresh(false), 1500);
                    }}
                  >
                    <OaiIcon icon={copiedFresh ? Check : Copy} size="xs" />
                    <span>
                      {copiedFresh ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                    </span>
                  </OaiButton>
                </div>
              ) : null}
            </OaiCard>

            {/* Active API Keys List */}
            <OaiCard className="min-w-0 p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">
                  {isZh ? "已生效 API 密钥" : "Active Secret Keys"}
                </h2>
                <span className="oai-tabular text-xs text-[var(--oai-ink-muted)]">
                  {keys.length} {isZh ? "个" : "active"}
                </span>
              </div>
              <div className="divide-y divide-[var(--oai-border)]">
                {keys.map((k) => (
                  <div
                    key={k.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate text-xs font-semibold text-[var(--oai-ink)]">
                          {k.name}
                        </span>
                        <OaiBadge tone="neutral">{k.scope}</OaiBadge>
                      </div>
                      <div
                        style={{ fontFamily: "var(--oai-font-mono)" }}
                        className="mt-0.5 text-[11px] text-[var(--oai-ink-muted)]"
                      >
                        {k.masked} · {k.lastUsed[locale]}
                      </div>
                    </div>
                    <OaiButton
                      variant="danger"
                      size="sm"
                      onClick={() => setKeys((prev) => prev.filter((item) => item.id !== k.id))}
                    >
                      <OaiIcon icon={Trash2} size="xs" />
                      <span>{isZh ? "吊销" : "Revoke"}</span>
                    </OaiButton>
                  </div>
                ))}
              </div>
            </OaiCard>
          </div>

          {/* Right: Data Privacy & Zero Retention Controls */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <OaiCard subtle className="min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <OaiIcon icon={ShieldCheck} size="sm" />
                  <span>{isZh ? "数据留存与隐私开关" : "Data Controls & Privacy"}</span>
                </h2>
                <OaiBadge tone="health" dot>
                  SOC2 Type II
                </OaiBadge>
              </div>

              <div className="divide-y divide-[var(--oai-border)]">
                {privacyRows.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-start justify-between gap-3 py-3.5 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-xs font-semibold text-[var(--oai-ink)]">
                        {row.title[locale]}
                      </div>
                      <p className="text-[11px] leading-relaxed text-[var(--oai-ink-secondary)]">
                        {row.desc[locale]}
                      </p>
                    </div>
                    <OaiSwitch
                      checked={privacy[row.key]}
                      onChange={() => togglePrivacy(row.key)}
                      ariaLabel={row.title[locale]}
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--oai-border)] pt-4 text-[11px] text-[var(--oai-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <OaiIcon icon={Database} size="xs" />
                  <span>{isZh ? "加密标准 AES-256-GCM" : "Encrypted with AES-256-GCM"}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--oai-ink-secondary)]">
                  <OaiIcon icon={Lock} size="xs" />
                  <span>{privacy.zeroRetention ? "ZDR ON" : "30d Logs"}</span>
                </span>
              </div>
            </OaiCard>
          </div>
        </div>
      </div>
    </div>
  );
}
