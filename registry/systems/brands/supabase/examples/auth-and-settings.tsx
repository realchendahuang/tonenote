import {
  Check,
  Copy,
  Database,
  Eye,
  EyeOff,
  GitBranch,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  SupabaseBoltMark,
  SupabaseButton,
  SupabaseCodeBlock,
  SupabaseIcon,
  SupabaseInput,
  SupabaseRlsBadge,
  SupabaseSegmentedControl,
  SupabaseSwitch,
  type SupabaseLocale,
} from "../primitives";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SupabaseAuthAndSettings({ locale = "zh" }: { locale?: SupabaseLocale }) {
  const isZh = locale === "zh";

  const [revealSecret, setRevealSecret] = React.useState(false);
  const [copiedField, setCopiedField] = React.useState<string | null>(null);
  const [poolMode, setPoolMode] = React.useState<"transaction" | "session">("transaction");

  // Auth providers toggles
  const [magicLink, setMagicLink] = React.useState(true);
  const [githubOauth, setGithubOauth] = React.useState(true);
  const [passkeys, setPasskeys] = React.useState(true);
  const [strictRls, setStrictRls] = React.useState(true);

  // Studio sign-in state (validated)
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | undefined>(undefined);
  const [submitting, setSubmitting] = React.useState(false);
  const [authNotice, setAuthNotice] = React.useState<string | null>(null);

  const handleMagicLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) {
      setEmailError(isZh ? "请输入工作邮箱地址。" : "Enter your work email address.");
      setAuthNotice(null);
      return;
    }
    if (!EMAIL_RE.test(cleaned)) {
      setEmailError(
        isZh
          ? "请输入有效的邮箱格式（例如 engineer@supaforge.dev）。"
          : "Enter a valid email address (e.g. engineer@supaforge.dev)."
      );
      setAuthNotice(null);
      return;
    }

    setEmailError(undefined);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthNotice(
        isZh
          ? `魔法链接已发送至 ${cleaned}（15 分钟内有效）`
          : `Magic link dispatched to ${cleaned} (expires in 15 min)`
      );
    }, 650);
  };

  const projectUrl = "https://xkq9m2prod.supaforge.co";
  const anonKey = "sb_publishable_9a2f8c4e71b0d5a3f6e1c2b9";
  const secretKey = "sb_secret_live_7d1a55b2e6f94d0c88a31f49";

  const poolUri =
    poolMode === "transaction"
      ? `postgres://postgres.xkq9m2prod:[YOUR-PASSWORD]@aws-0-ap-southeast-1.pooler.supaforge.co:6543/postgres?pgbouncer=true`
      : `postgres://postgres.xkq9m2prod:[YOUR-PASSWORD]@aws-0-ap-southeast-1.pooler.supaforge.co:5432/postgres`;

  const copyValue = (key: string, val: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(val).catch(() => {});
    }
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(null), 1600);
  };

  return (
    <div
      style={{ backgroundColor: "var(--sup-bg)", color: "var(--sup-ink)" }}
      className="sup-root min-h-full p-4 sm:p-8"
    >
      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)]">
        {/* Left: Project API Keys, Auth Providers & Connection Pooler */}
        <section className="min-w-0 space-y-5">
          <div className="space-y-1">
            <span
              style={{ color: "var(--sup-brand-text)" }}
              className="sup-mono text-[11px] font-semibold uppercase tracking-wider"
            >
              {isZh ? "项目凭据与鉴权安全配置" : "Project Credentials & Security Settings"}
            </span>
            <h1 className="sup-display text-2xl font-semibold sm:text-3xl">
              {isZh ? "API 密钥、Auth 登录源与连接池" : "API Keys, Auth Providers & Pooler"}
            </h1>
          </div>

          {/* API Credentials Card */}
          <div className="sup-panel min-w-0 space-y-4 rounded-[10px] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <SupabaseIcon icon={KeyRound} size="sm" className="text-[var(--sup-brand-text)]" />
                <span>{isZh ? "Project API 密钥" : "Project API Keys"}</span>
              </span>
              <SupabaseRlsBadge tone={strictRls ? "protected" : "warning"}>
                {strictRls
                  ? isZh
                    ? "anon 受 RLS 约束"
                    : "anon Guarded by RLS"
                  : isZh
                    ? "请检查 RLS 策略"
                    : "Audit RLS Policies"}
              </SupabaseRlsBadge>
            </div>

            {/* Project URL */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">{isZh ? "项目接口 URL" : "Project URL"}</span>
                <span style={{ color: "var(--sup-ink-muted)" }} className="sup-mono text-[11px]">
                  REST / GraphQL
                </span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--sup-bg-code)",
                  borderColor: "var(--sup-border)",
                }}
                className="flex min-w-0 items-center justify-between gap-2 rounded-[7px] border px-3 py-2"
              >
                <span className="sup-mono min-w-0 truncate text-xs text-[var(--sup-ink-secondary)]">
                  {projectUrl}
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("url", projectUrl)}
                  style={{
                    color: copiedField === "url" ? "var(--sup-brand-text)" : "var(--sup-ink-muted)",
                  }}
                  className="sup-interactive inline-flex shrink-0 items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] font-medium hover:bg-[var(--sup-bg-hover)]"
                >
                  <SupabaseIcon icon={copiedField === "url" ? Check : Copy} size="xs" />
                  <span>
                    {copiedField === "url" ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                  </span>
                </button>
              </div>
            </div>

            {/* Publishable / anon Key */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">anon / publishable</span>
                <span style={{ color: "var(--sup-brand-text)" }} className="sup-mono text-[11px]">
                  {isZh ? "可安全用于浏览器端" : "Browser-safe with RLS"}
                </span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--sup-bg-code)",
                  borderColor: "var(--sup-border)",
                }}
                className="flex min-w-0 items-center justify-between gap-2 rounded-[7px] border px-3 py-2"
              >
                <span className="sup-mono min-w-0 truncate text-xs text-[var(--sup-ink-secondary)]">
                  {anonKey}
                </span>
                <button
                  type="button"
                  onClick={() => copyValue("anon", anonKey)}
                  style={{
                    color:
                      copiedField === "anon" ? "var(--sup-brand-text)" : "var(--sup-ink-muted)",
                  }}
                  className="sup-interactive inline-flex shrink-0 items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] font-medium hover:bg-[var(--sup-bg-hover)]"
                >
                  <SupabaseIcon icon={copiedField === "anon" ? Check : Copy} size="xs" />
                  <span>
                    {copiedField === "anon" ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                  </span>
                </button>
              </div>
            </div>

            {/* Secret / service_role Key */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium">service_role / secret</span>
                <span style={{ color: "var(--sup-amber)" }} className="sup-mono text-[11px]">
                  {isZh ? "仅限服务端 · 绕过 RLS" : "Server-only · Bypasses RLS"}
                </span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--sup-bg-code)",
                  borderColor: "var(--sup-border)",
                }}
                className="flex min-w-0 items-center justify-between gap-2 rounded-[7px] border px-3 py-2"
              >
                <span className="sup-mono min-w-0 truncate text-xs text-[var(--sup-ink-secondary)]">
                  {revealSecret ? secretKey : "sb_secret_live_••••••••••••••••••••••••"}
                </span>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setRevealSecret((v) => !v)}
                    style={{ color: "var(--sup-ink-muted)" }}
                    className="sup-interactive inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] font-medium hover:bg-[var(--sup-bg-hover)] hover:text-[var(--sup-ink)]"
                  >
                    <SupabaseIcon icon={revealSecret ? EyeOff : Eye} size="xs" />
                    <span>
                      {revealSecret ? (isZh ? "隐藏" : "Hide") : isZh ? "显示" : "Reveal"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => copyValue("secret", secretKey)}
                    style={{
                      color:
                        copiedField === "secret" ? "var(--sup-brand-text)" : "var(--sup-ink-muted)",
                    }}
                    className="sup-interactive inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] font-medium hover:bg-[var(--sup-bg-hover)]"
                  >
                    <SupabaseIcon icon={copiedField === "secret" ? Check : Copy} size="xs" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Postgres Connection Pooler Card */}
          <div className="sup-panel min-w-0 space-y-3.5 rounded-[10px] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <SupabaseIcon icon={Database} size="sm" className="text-[var(--sup-brand-text)]" />
                <span>{isZh ? "Supavisor 连接池 URI" : "Supavisor Connection Pooler"}</span>
              </span>
              <SupabaseSegmentedControl
                value={poolMode}
                onChange={setPoolMode}
                options={[
                  { value: "transaction", label: "Transaction :6543" },
                  { value: "session", label: "Session :5432" },
                ]}
              />
            </div>

            <SupabaseCodeBlock
              title={
                poolMode === "transaction"
                  ? "Serverless / Edge Pooler"
                  : "Long-lived Session Pooler"
              }
              badge={poolMode === "transaction" ? "PORT 6543" : "PORT 5432"}
              copyLabel={isZh ? "复制 URI" : "Copy URI"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              code={poolUri}
            />
          </div>

          {/* Auth Providers & RLS Guard Switches */}
          <div className="sup-panel min-w-0 space-y-3 rounded-[10px] p-5">
            <div className="text-sm font-semibold">
              {isZh ? "鉴权登录源与安全护栏" : "Auth Providers & Security Guardrails"}
            </div>
            {[
              {
                id: "magic",
                titleZh: "Email 魔法链接登录",
                titleEn: "Email Magic Link",
                descZh: "免密码一次性安全邮件登录，默认 15 分钟失效",
                descEn: "Passwordless one-time sign-in link expiring in 15 minutes",
                checked: magicLink,
                onChange: setMagicLink,
              },
              {
                id: "gh",
                titleZh: "GitHub OAuth 开发者登录",
                titleEn: "GitHub OAuth Provider",
                descZh: "同步仓库组织成员角色至 auth.users 元数据",
                descEn: "Sync organization membership into auth.users metadata",
                checked: githubOauth,
                onChange: setGithubOauth,
              },
              {
                id: "passkey",
                titleZh: "WebAuthn / Passkey 通行密钥",
                titleEn: "WebAuthn Passkeys",
                descZh: "硬件级抗钓鱼生物识别登录支持",
                descEn: "Phishing-resistant hardware biometric sign-in",
                checked: passkeys,
                onChange: setPasskeys,
              },
              {
                id: "rls",
                titleZh: "新表默认强制开启 RLS",
                titleEn: "Enforce RLS on New Tables",
                descZh: "阻止未声明行级安全策略的 public 数据表暴露至 Data API",
                descEn: "Block public tables without policies from Data API exposure",
                checked: strictRls,
                onChange: setStrictRls,
              },
            ].map((row) => (
              <div
                key={row.id}
                style={{ borderColor: "var(--sup-border-subtle)" }}
                className="flex items-center justify-between gap-3 border-t pt-3 first:border-t-0 first:pt-0"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{isZh ? row.titleZh : row.titleEn}</div>
                  <div style={{ color: "var(--sup-ink-muted)" }} className="text-[11px]">
                    {isZh ? row.descZh : row.descEn}
                  </div>
                </div>
                <SupabaseSwitch
                  checked={row.checked}
                  onChange={row.onChange}
                  ariaLabel={isZh ? row.titleZh : row.titleEn}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Right: Studio Obsidian Sign-In Panel */}
        <aside className="min-w-0 space-y-5">
          <div className="sup-panel sup-dot-grid min-w-0 space-y-5 rounded-[12px] p-6">
            <div className="space-y-2">
              <SupabaseBoltMark className="h-8 w-8" />
              <h2 className="sup-display text-xl font-semibold">
                {isZh ? "登录 SupaForge Studio" : "Sign in to Studio"}
              </h2>
              <p style={{ color: "var(--sup-ink-muted)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "管理你的 Postgres 实例、行级安全策略、Edge Functions 与分支预览环境。"
                  : "Manage your Postgres databases, RLS policies, Edge Functions, and preview branches."}
              </p>
            </div>

            <div className="space-y-2">
              <SupabaseButton
                variant="surface"
                size="md"
                className="w-full"
                onClick={() => {
                  setEmailError(undefined);
                  setAuthNotice(
                    isZh
                      ? "已发起 GitHub OAuth 授权，正在校验组织成员身份。"
                      : "GitHub OAuth handshake initiated; verifying org membership."
                  );
                }}
              >
                <SupabaseIcon icon={GitBranch} size="sm" />
                <span>{isZh ? "使用 GitHub 登录" : "Continue with GitHub"}</span>
              </SupabaseButton>
              <SupabaseButton
                variant="surface"
                size="md"
                className="w-full"
                onClick={() => {
                  setEmailError(undefined);
                  setAuthNotice(
                    isZh
                      ? "已转向企业 SAML 2.0 身份提供商，会话将绑定短期 JWT。"
                      : "Redirected to Enterprise SAML 2.0 IdP with short-lived JWT binding."
                  );
                }}
              >
                <SupabaseIcon icon={Lock} size="sm" />
                <span>{isZh ? "使用企业 SAML SSO" : "Continue with Enterprise SSO"}</span>
              </SupabaseButton>
            </div>

            <div className="flex items-center gap-3">
              <span style={{ backgroundColor: "var(--sup-border)" }} className="h-px flex-1" />
              <span style={{ color: "var(--sup-ink-muted)" }} className="sup-mono text-[10.5px]">
                {isZh ? "或邮箱" : "OR EMAIL"}
              </span>
              <span style={{ backgroundColor: "var(--sup-border)" }} className="h-px flex-1" />
            </div>

            <form noValidate onSubmit={handleMagicLinkSubmit} className="space-y-3">
              <SupabaseInput
                id="sup-email-input"
                type="email"
                label={isZh ? "工作邮箱" : "Work email"}
                prefixIcon={Mail}
                value={email}
                placeholder="engineer@supaforge.dev"
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(undefined);
                }}
                error={emailError}
                autoComplete="email"
              />

              <SupabaseButton
                type="submit"
                variant="emerald"
                size="md"
                loading={submitting}
                className="w-full"
              >
                <span>
                  {submitting
                    ? isZh
                      ? "正在发送…"
                      : "Sending..."
                    : isZh
                      ? "发送登录魔法链接"
                      : "Sign In with Magic Link"}
                </span>
              </SupabaseButton>
            </form>

            {authNotice ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--sup-brand-soft)",
                  borderColor: "var(--sup-brand-border)",
                  color: "var(--sup-brand-text)",
                }}
                className="flex items-center gap-2 rounded-[7px] border px-3 py-2 text-xs font-medium"
              >
                <SupabaseIcon icon={ShieldCheck} size="xs" />
                <span className="min-w-0 break-words">{authNotice}</span>
              </div>
            ) : null}
          </div>

          <div className="sup-panel min-w-0 space-y-2 rounded-[10px] p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold">
                {isZh ? "SOC 2 Type II · HIPAA 就绪" : "SOC 2 Type II · HIPAA Ready"}
              </span>
              <span style={{ color: "var(--sup-brand-text)" }} className="sup-mono text-[11px]">
                TLS 1.3
              </span>
            </div>
            <p style={{ color: "var(--sup-ink-muted)" }} className="leading-relaxed">
              {isZh
                ? "所有数据库连接均默认强制 SSL 加密与静态 AES-256 加密存储。"
                : "All database connections enforce SSL encryption with AES-256 encryption at rest."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
