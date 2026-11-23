import * as React from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import {
  HogStackMark,
  PostHogBadge,
  PostHogButton,
  PostHogIcon,
  PostHogSwitch,
  PostHogWindow,
} from "../primitives";

export default function PostHogAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  // Live Telemetry & Privacy Masking Settings
  const [maskInputs, setMaskInputs] = React.useState(true);
  const [cookieless, setCookieless] = React.useState(true);
  const [autocapture, setAutocapture] = React.useState(true);
  const [euResidency, setEuResidency] = React.useState(true);

  // Project Token state
  const [keyGen, setKeyGen] = React.useState(1);
  const [copiedKey, setCopiedKey] = React.useState(false);

  // Developer Sign-In state
  const [email, setEmail] = React.useState("dev@acme-telemetry.io");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError(
        isZh
          ? "请输入有效的工程师工作邮箱（例如 dev@company.io）。"
          : "Enter a valid work email address (e.g. dev@company.io)."
      );
      return;
    }
    setEmailError(null);
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSignedIn(true);
    }, 450);
  };

  const projectKey =
    keyGen === 1
      ? "phc_live_9kL2mN8xQp4R7vW1"
      : `phc_live_${keyGen}xQ9mK2pR4zT8vL`;

  const liveJsonConfig = JSON.stringify(
    {
      api_host: euResidency ? "https://eu.i.hogstack.dev" : "https://us.i.hogstack.dev",
      persistence: cookieless ? "memory" : "localStorage+cookie",
      autocapture,
      session_recording: {
        maskAllInputs: maskInputs,
        blockClass: "ph-no-capture",
      },
    },
    null,
    2
  );

  const handleCopyKey = () => {
    setCopiedKey(true);
    window.setTimeout(() => setCopiedKey(false), 1500);
  };

  const privacyRows = [
    {
      id: "mask",
      checked: maskInputs,
      onChange: setMaskInputs,
      title: { zh: "自动脱敏所有表单输入框", en: "Mask all form inputs in Replay" },
      desc: {
        zh: "在浏览器端本地替换密码、邮箱与信用卡输入为星号，绝不上传原文。",
        en: "Replaces passwords, emails, and card inputs client-side before bytes leave the browser.",
      },
    },
    {
      id: "cookie",
      checked: cookieless,
      onChange: setCookieless,
      title: { zh: "无 Cookie 隐私内存模式", en: "Cookieless memory persistence" },
      desc: {
        zh: "仅在内存维护会话上下文，无需弹出烦人的 Cookie 同意横幅。",
        en: "Keeps session identity in memory only — no intrusive cookie consent banners required.",
      },
    },
    {
      id: "eu",
      checked: euResidency,
      onChange: setEuResidency,
      title: { zh: "EU 法兰克福数据驻留集群", en: "EU Cloud Frankfurt data residency" },
      desc: {
        zh: "全部 ClickHouse 分片与会话录像严格落盘于欧盟境内。",
        en: "Pins all ClickHouse shards and session recordings strictly inside EU Frankfurt.",
      },
    },
    {
      id: "auto",
      checked: autocapture,
      onChange: setAutocapture,
      title: { zh: "启用无埋点点击捕获 ($autocapture)", en: "Enable DOM $autocapture" },
      desc: {
        zh: "自动记录按钮点击与死链挫折点击，随时可事后追溯漏斗。",
        en: "Captures button clicks and rage-clicks automatically for retroactive funnels.",
      },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--phg-bg)",
        color: "var(--phg-ink)",
        fontFamily: "var(--phg-font-sans)",
      }}
      className="phg-paper-grid min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12">
        {/* LEFT: PRIVACY SETTINGS + LIVE SDK JSON CONFIG */}
        <PostHogWindow
          title="settings / ingestion-privacy.json"
          className="lg:col-span-7"
          rightSlot={
            <PostHogBadge tone={euResidency ? "green" : "blue"} dot>
              {euResidency ? "EU · Frankfurt" : "US · Virginia"}
            </PostHogBadge>
          }
        >
          <div className="space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.05em] text-[var(--phg-orange-ink)]">
                <PostHogIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "采集脱敏与项目密钥" : "TELEMETRY PRIVACY & PROJECT KEYS"}</span>
              </div>
              <h1
                style={{ fontFamily: "var(--phg-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "隐私优先的 SDK 采集配置" : "Privacy-First SDK Ingestion Controls"}
              </h1>
            </div>

            {/* Project Key Box */}
            <div
              style={{
                backgroundColor: "var(--phg-bg)",
                borderColor: "var(--phg-border)",
                borderRadius: "var(--phg-radius-sm)",
              }}
              className="space-y-2 border p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--phg-ink)]">
                  {isZh ? "公开项目采集令牌 (Write-Only)" : "Project API Key (Write-Only)"}
                </span>
                <PostHogBadge tone="neutral">v{keyGen}</PostHogBadge>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <code
                  style={{
                    backgroundColor: "var(--phg-bg-card)",
                    borderColor: "var(--phg-border)",
                    fontFamily: "var(--phg-font-mono)",
                    borderRadius: "var(--phg-radius-xs)",
                  }}
                  className="min-w-0 flex-1 truncate border px-3 py-1.5 text-xs font-bold text-[var(--phg-ink)]"
                >
                  {projectKey}
                </code>
                <PostHogButton variant="paper" size="sm" onClick={handleCopyKey}>
                  <PostHogIcon icon={copiedKey ? Check : Copy} size="xs" />
                  <span>{copiedKey ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                </PostHogButton>
                <PostHogButton
                  variant="danger"
                  size="sm"
                  onClick={() => setKeyGen((g) => g + 1)}
                >
                  <PostHogIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "轮换密钥" : "Rotate key"}</span>
                </PostHogButton>
              </div>
            </div>

            {/* Privacy Toggle List */}
            <div className="divide-y divide-[var(--phg-border-subtle)] border-t border-b border-[var(--phg-border-subtle)]">
              {privacyRows.map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--phg-ink)]">
                      {row.title[locale]}
                    </div>
                    <div className="text-[11px] leading-snug text-[var(--phg-ink-muted)]">
                      {row.desc[locale]}
                    </div>
                  </div>
                  <PostHogSwitch
                    checked={row.checked}
                    onChange={row.onChange}
                    ariaLabel={row.title[locale]}
                  />
                </div>
              ))}
            </div>

            {/* Live Generated SDK Config */}
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--phg-ink)]">
                <PostHogIcon icon={Terminal} size="xs" className="text-[var(--phg-orange-ink)]" />
                <span>{isZh ? "实时生成的 SDK 配置快照" : "Live Generated SDK Config"}</span>
              </div>
              <pre
                style={{
                  backgroundColor: "var(--phg-code-bg)",
                  color: "var(--phg-code-ink)",
                  fontFamily: "var(--phg-font-mono)",
                  borderRadius: "var(--phg-radius-xs)",
                }}
                className="max-w-full overflow-x-auto p-3.5 text-xs leading-relaxed"
              >
                <code>{`hogstack.init("${projectKey}", ${liveJsonConfig});`}</code>
              </pre>
            </div>
          </div>
        </PostHogWindow>

        {/* RIGHT: PLAYFUL OS-WINDOW DEVELOPER SIGN-IN */}
        <PostHogWindow
          title="auth / login.hog — SAML · GitHub · Passkey"
          className="lg:col-span-5"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <HogStackMark className="h-7 w-7" />
                <span
                  style={{ fontFamily: "var(--phg-font-display)" }}
                  className="text-base font-extrabold"
                >
                  HogStack OS
                </span>
              </div>
              <PostHogBadge tone="yellow">SOC 2 Type II</PostHogBadge>
            </div>

            {signedIn ? (
              <div className="phg-panel-pop space-y-4">
                <div
                  style={{
                    backgroundColor: "var(--phg-green-soft)",
                    borderColor: "var(--phg-green-border)",
                    borderRadius: "var(--phg-radius-sm)",
                  }}
                  className="space-y-1.5 border p-4 text-xs"
                >
                  <div className="inline-flex items-center gap-1.5 font-extrabold text-[var(--phg-green-ink)]">
                    <PostHogIcon icon={CheckCircle2} size="sm" />
                    <span>{isZh ? "开发者工作区已认证" : "Developer Session Authenticated"}</span>
                  </div>
                  <p className="text-[var(--phg-ink-secondary)]">
                    {isZh
                      ? `已登录账户 ${email} · 已自动绑定 EU-1 生产集群与本地 CLI 凭证。`
                      : `Signed in as ${email} · Connected to EU-1 production cluster and local CLI session.`}
                  </p>
                </div>
                <PostHogButton
                  variant="paper"
                  className="w-full"
                  onClick={() => setSignedIn(false)}
                >
                  <PostHogIcon icon={Lock} size="xs" />
                  <span>{isZh ? "退出当前演示会话" : "Sign out of demo session"}</span>
                </PostHogButton>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSignInSubmit}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h2
                    style={{ fontFamily: "var(--phg-font-display)" }}
                    className="text-xl font-extrabold"
                  >
                    {isZh ? "登录产品分析 OS" : "Log in to Product OS"}
                  </h2>
                  <p className="text-xs text-[var(--phg-ink-secondary)]">
                    {isZh
                      ? "支持 GitHub、GitLab、硬件 Passkey 或企业 SAML SSO。"
                      : "Use GitHub, GitLab, Passkey, or enterprise SAML SSO — zero spam emails."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <PostHogButton
                    variant="paper"
                    className="w-full"
                    onClick={() => setSignedIn(true)}
                  >
                    <span>GitHub</span>
                  </PostHogButton>
                  <PostHogButton
                    variant="paper"
                    className="w-full"
                    onClick={() => setSignedIn(true)}
                  >
                    <span>GitLab</span>
                  </PostHogButton>
                </div>

                <div className="relative flex items-center py-1">
                  <div className="flex-1 border-t border-[var(--phg-border)]" />
                  <span className="px-2.5 text-[11px] font-bold text-[var(--phg-ink-muted)]">
                    {isZh ? "或使用工作邮箱" : "or work email"}
                  </span>
                  <div className="flex-1 border-t border-[var(--phg-border)]" />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="phg-auth-email"
                    className="block text-xs font-bold text-[var(--phg-ink)]"
                  >
                    {isZh ? "工程师邮箱" : "Engineer email"}
                  </label>
                  <input
                    id="phg-auth-email"
                    type="email"
                    value={email}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "phg-auth-email-error" : undefined}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    style={{
                      backgroundColor: "var(--phg-bg)",
                      borderColor: emailError
                        ? "var(--phg-red)"
                        : "var(--phg-border-strong)",
                      color: "var(--phg-ink)",
                      borderRadius: "var(--phg-radius-xs)",
                    }}
                    className="w-full border px-3 py-2 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-[var(--phg-blue)] focus-visible:ring-offset-1"
                  />
                  {emailError ? (
                    <div
                      id="phg-auth-email-error"
                      role="alert"
                      style={{
                        backgroundColor: "var(--phg-red-soft)",
                        borderColor: "var(--phg-red)",
                        color: "var(--phg-red-ink)",
                        borderRadius: "var(--phg-radius-xs)",
                      }}
                      className="border px-2.5 py-1.5 text-xs font-semibold"
                    >
                      {emailError}
                    </div>
                  ) : null}
                </div>

                <PostHogButton
                  type="submit"
                  variant="yellow"
                  size="lg"
                  loading={isSubmitting}
                  className="w-full"
                >
                  {!isSubmitting ? <PostHogIcon icon={KeyRound} size="sm" /> : null}
                  <span>
                    {isSubmitting
                      ? isZh
                        ? "正在验证 Passkey…"
                        : "Verifying Passkey..."
                      : isZh
                        ? "使用 Passkey / 魔法链接登录"
                        : "Continue with Passkey"}
                  </span>
                </PostHogButton>
              </form>
            )}

            <div className="border-t border-[var(--phg-border-subtle)] pt-3.5 text-[11px] leading-relaxed text-[var(--phg-ink-muted)]">
              {isZh
                ? "我们不会把您的邮箱卖给第三方，也不会安排销售电话催单——除非您主动点击预约工程师演示。"
                : "We never sell your email or ambush you with SDR cold calls — talk to an engineer only when you ask."}
            </div>
          </div>
        </PostHogWindow>
      </div>
    </div>
  );
}
