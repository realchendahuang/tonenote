import * as React from "react";
import {
  CheckCircle2,
  Fingerprint,
  GitBranch,
  KeyRound,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  PrimerButton,
  PrimerForgeMark,
  PrimerIcon,
  PrimerInput,
  PrimerLabel,
  PrimerThemeWrapper,
  PrimerToggle,
} from "../primitives";

interface SshKeyRecord {
  id: string;
  title: string;
  kind: "SSH" | "GPG";
  fingerprint: string;
  lastUsedZh: string;
  lastUsedEn: string;
}

const INITIAL_KEYS: SshKeyRecord[] = [
  {
    id: "k1",
    title: "MacBook Pro M4 (Workstation)",
    kind: "SSH",
    fingerprint: "SHA256:8xK9vP2mR7nQ4zL1tW5bJ0cF3hY6dE9sA2uG4vN",
    lastUsedZh: "最近使用：12 分钟前",
    lastUsedEn: "Last used 12 minutes ago",
  },
  {
    id: "k2",
    title: "YubiKey 5C NFC · Commit Signing",
    kind: "GPG",
    fingerprint: "4F92 A10C 88E3 D41B · Ed25519",
    lastUsedZh: "最近签名：2 小时前",
    lastUsedEn: "Last signed 2 hours ago",
  },
];

export default function GitHubPrimerAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [keys, setKeys] = React.useState<SshKeyRecord[]>(INITIAL_KEYS);
  const [newKeyTitle, setNewKeyTitle] = React.useState("");
  const [keyError, setKeyError] = React.useState<string | null>(null);
  const [showAddForm, setShowAddForm] = React.useState(false);

  // Branch protection rules
  const [reqReviews, setReqReviews] = React.useState(true);
  const [reqChecks, setReqChecks] = React.useState(true);
  const [reqSigned, setReqSigned] = React.useState(true);
  const [enforceAdmins, setEnforceAdmins] = React.useState(false);

  // Sign-in state with validation & loading feedback
  const [username, setUsername] = React.useState("maya-chen");
  const [password, setPassword] = React.useState("forge-dev-2026");
  const [authSubmitted, setAuthSubmitted] = React.useState(false);
  const [authLoading, setAuthLoading] = React.useState<"password" | "passkey" | null>(null);
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [passkeyVerified, setPasskeyVerified] = React.useState(false);

  const addSshKey = () => {
    const title = newKeyTitle.trim();
    if (title.length < 3) {
      setKeyError(
        isZh
          ? "密钥名称不得少于 3 个字符，例如 Linux Build Server"
          : "Key title must be at least 3 characters (e.g. Linux Build Server)"
      );
      return;
    }
    setKeyError(null);
    setKeys((prev) => [
      {
        id: `k-${Date.now()}`,
        title,
        kind: "SSH",
        fingerprint: "SHA256:pQ7mX1zB9cV4kL2wR8nT6yH3jD5sF0aE1uM9gK",
        lastUsedZh: "刚刚添加 · 从未使用",
        lastUsedEn: "Added just now · Never used",
      },
      ...prev,
    ]);
    setNewKeyTitle("");
    setShowAddForm(false);
  };

  const handleSignIn = (mode: "password" | "passkey") => {
    setAuthSubmitted(true);
    setPasskeyVerified(false);
    const trimmedUser = username.trim();
    if (trimmedUser.length < 2) {
      setAuthError(
        isZh
          ? "请输入有效的开发者用户名或工作邮箱"
          : "Enter a valid developer username or work email"
      );
      return;
    }
    if (mode === "password" && password.length < 8) {
      setAuthError(
        isZh
          ? "账号密码长度不得少于 8 位字符"
          : "Password must be at least 8 characters"
      );
      return;
    }
    setAuthError(null);
    setAuthLoading(mode);
    window.setTimeout(() => {
      setAuthLoading(null);
      setPasskeyVerified(true);
    }, 450);
  };

  const revokeKey = (id: string) => {
    setKeys((prev) => prev.filter((k) => k.id !== id));
  };

  const protectionRules = [
    {
      id: "reviews",
      title: isZh ? "合并前必须至少获得 2 位代码所有者批准" : "Require pull request reviews (2 approvals)",
      desc: isZh
        ? "推送新提交时自动作废旧批准，强制重新代码评审"
        : "Dismiss stale approvals automatically when new commits are pushed",
      checked: reqReviews,
      onChange: setReqReviews,
    },
    {
      id: "checks",
      title: isZh ? "要求所有必选 CI 状态检查绿灯通过" : "Require status checks to pass before merging",
      desc: isZh
        ? "分支必须基于最新 main 同步并通过 Merge Queue 验证"
        : "Branches must be up to date with main and pass Merge Queue checks",
      checked: reqChecks,
      onChange: setReqChecks,
    },
    {
      id: "signed",
      title: isZh ? "强制要求 SSH / GPG 签名提交 (Verified)" : "Require signed commits (SSH / GPG)",
      desc: isZh
        ? "拒绝推送任何未经加密签名的未验证提交记录"
        : "Reject pushes containing unsigned or unverified commit objects",
      checked: reqSigned,
      onChange: setReqSigned,
    },
    {
      id: "admins",
      title: isZh ? "对仓库管理员同样强制生效" : "Do not allow bypassing the above settings",
      desc: isZh
        ? "管理员亦不可强推或跳过保护规则直接合入 main"
        : "Enforce branch protection policies equally for repository administrators",
      checked: enforceAdmins,
      onChange: setEnforceAdmins,
    },
  ];

  return (
    <PrimerThemeWrapper className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Page Header */}
        <div
          style={{ borderColor: "var(--prm-border)" }}
          className="flex flex-col justify-between gap-3 border-b pb-4 lg:flex-row lg:items-center"
        >
          <div className="min-w-0 space-y-1">
            <h1
              style={{ fontFamily: "var(--prm-font-display)" }}
              className="text-xl font-semibold tracking-[-0.015em] text-[var(--prm-fg-strong)]"
            >
              {isZh
                ? "SSH/GPG 密钥、分支保护与 Passkey 安全设置"
                : "SSH & GPG Keys, Branch Protection & Passkey Security"}
            </h1>
            <p className="text-xs text-[var(--prm-fg-muted)]">
              {isZh
                ? "管理代码签名凭证、main 分支治理策略与双因素硬件认证"
                : "Manage cryptographic signing keys, main branch guardrails, and WebAuthn 2FA"}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <PrimerLabel tone="green">
              {isZh ? "安全基线已通过" : "Security Baseline Active"}
            </PrimerLabel>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Settings Column */}
          <main className="min-w-0 space-y-5 lg:col-span-8">
            {/* SSH & GPG Keys Card */}
            <section
              style={{
                backgroundColor: "var(--prm-bg)",
                borderColor: "var(--prm-border)",
              }}
              className="min-w-0 overflow-hidden rounded-[6px] border"
            >
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <PrimerIcon icon={KeyRound} size="sm" className="text-[var(--prm-fg-muted)]" />
                  <h2 className="text-sm font-semibold text-[var(--prm-fg-strong)]">
                    {isZh ? "SSH 与 GPG 密钥" : "SSH and GPG keys"} ({keys.length})
                  </h2>
                </div>
                <PrimerButton
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setShowAddForm((v) => !v);
                    setKeyError(null);
                  }}
                >
                  <PrimerIcon icon={Plus} size="xs" />
                  <span>{isZh ? "新增 SSH 密钥" : "New SSH key"}</span>
                </PrimerButton>
              </div>

              {showAddForm ? (
                <div
                  style={{
                    backgroundColor: "var(--prm-bg-subtle)",
                    borderColor: "var(--prm-border)",
                  }}
                  className="prm-reveal space-y-2 border-b px-4 py-3"
                >
                  <div className="flex flex-wrap items-start gap-2">
                    <div className="min-w-0 flex-1">
                      <PrimerInput
                        id="prm-ssh-key-title"
                        value={newKeyTitle}
                        onChange={(e) => {
                          setNewKeyTitle(e.target.value);
                          setKeyError(null);
                        }}
                        placeholder={
                          isZh
                            ? "输入密钥名称，例如 Linux Build Server"
                            : "Key title, e.g. Linux Build Server"
                        }
                        error={keyError ?? undefined}
                        className="h-8 text-xs"
                      />
                    </div>
                    <PrimerButton variant="primary" size="sm" onClick={addSshKey} className="mt-0.5">
                      {isZh ? "确认添加" : "Add key"}
                    </PrimerButton>
                  </div>
                </div>
              ) : null}

              <div className="divide-y divide-[var(--prm-border-muted)]">
                {keys.map((key) => (
                  <div
                    key={key.id}
                    className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13.5px] font-semibold text-[var(--prm-fg-strong)]">
                          {key.title}
                        </span>
                        <PrimerLabel tone={key.kind === "GPG" ? "green" : "blue"}>
                          {key.kind}
                        </PrimerLabel>
                      </div>
                      <div
                        style={{ fontFamily: "var(--prm-font-mono)" }}
                        className="truncate text-[11.5px] text-[var(--prm-fg-muted)]"
                      >
                        {key.fingerprint}
                      </div>
                      <div className="text-[11px] text-[var(--prm-fg-muted)]">
                        {isZh ? key.lastUsedZh : key.lastUsedEn}
                      </div>
                    </div>

                    <PrimerButton
                      variant="danger"
                      size="sm"
                      onClick={() => revokeKey(key.id)}
                    >
                      <PrimerIcon icon={Trash2} size="xs" />
                      <span>{isZh ? "吊销" : "Delete"}</span>
                    </PrimerButton>
                  </div>
                ))}
              </div>
            </section>

            {/* Branch Protection Rules */}
            <section
              style={{
                backgroundColor: "var(--prm-bg)",
                borderColor: "var(--prm-border)",
              }}
              className="min-w-0 overflow-hidden rounded-[6px] border"
            >
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
              >
                <div className="flex items-center gap-2">
                  <PrimerIcon icon={GitBranch} size="sm" className="text-[var(--prm-fg-muted)]" />
                  <h2 className="text-sm font-semibold text-[var(--prm-fg-strong)]">
                    {isZh ? "分支保护规则" : "Branch protection rules"}
                  </h2>
                  <code
                    style={{
                      backgroundColor: "var(--prm-blue-muted)",
                      color: "var(--prm-blue-fg)",
                      fontFamily: "var(--prm-font-mono)",
                    }}
                    className="rounded-[4px] px-1.5 py-0.5 text-[11px] font-semibold"
                  >
                    main
                  </code>
                </div>
                <PrimerLabel tone="green">
                  {isZh ? "保护生效中" : "Active"}
                </PrimerLabel>
              </div>

              <div className="divide-y divide-[var(--prm-border-muted)]">
                {protectionRules.map((rule) => (
                  <label
                    key={rule.id}
                    className="flex cursor-pointer items-start justify-between gap-4 px-4 py-3.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-[13px] font-medium text-[var(--prm-fg-strong)]">
                        {rule.title}
                      </div>
                      <div className="text-xs text-[var(--prm-fg-muted)]">
                        {rule.desc}
                      </div>
                    </div>
                    <PrimerToggle
                      checked={rule.checked}
                      onChange={rule.onChange}
                      ariaLabel={rule.title}
                    />
                  </label>
                ))}
              </div>
            </section>
          </main>

          {/* Right Column: Passkey / 2FA & GitHub-Style Developer Sign-In */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Developer Sign-In Card */}
            <div
              style={{
                backgroundColor: "var(--prm-bg-subtle)",
                borderColor: "var(--prm-border)",
              }}
              className="space-y-4 rounded-[6px] border p-5"
            >
              <div className="flex flex-col items-center gap-2 text-center">
                <PrimerForgeMark className="h-9 w-9" />
                <h2 className="text-base font-semibold text-[var(--prm-fg-strong)]">
                  {isZh ? "登录 ForgeHub 开发者账号" : "Sign in to ForgeHub"}
                </h2>
              </div>

              {passkeyVerified ? (
                <div
                  style={{
                    backgroundColor: "var(--prm-green-muted)",
                    borderColor: "var(--prm-green-border)",
                    color: "var(--prm-green-fg)",
                  }}
                  className="prm-reveal flex items-center gap-2 rounded-[6px] border px-3 py-2 text-xs font-semibold"
                >
                  <PrimerIcon icon={CheckCircle2} size="sm" />
                  <span>
                    {isZh
                      ? "Passkey 硬件凭证已验证通过"
                      : "Passkey WebAuthn challenge verified"}
                  </span>
                </div>
              ) : null}

              {authError ? (
                <div
                  role="alert"
                  style={{
                    backgroundColor: "var(--prm-red-muted)",
                    borderColor: "var(--prm-red-border)",
                    color: "var(--prm-red-fg)",
                  }}
                  className="prm-reveal rounded-[6px] border px-3 py-2 text-xs font-medium"
                >
                  {authError}
                </div>
              ) : null}

              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSignIn("password");
                }}
                className="space-y-3"
              >
                <PrimerInput
                  id="prm-login-user"
                  type="text"
                  label={isZh ? "用户名或工作邮箱" : "Username or email address"}
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setAuthError(null);
                  }}
                  error={
                    authSubmitted && username.trim().length < 2
                      ? isZh
                        ? "请填写用户名或邮箱"
                        : "Username or email is required"
                      : undefined
                  }
                />

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="prm-login-pwd" className="font-medium text-[var(--prm-fg)]">
                      {isZh ? "密码" : "Password"}
                    </label>
                    <span className="text-[var(--prm-blue-fg)]">
                      {isZh ? "忘记密码？" : "Forgot password?"}
                    </span>
                  </div>
                  <PrimerInput
                    id="prm-login-pwd"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setAuthError(null);
                    }}
                    error={
                      authSubmitted && password.length < 8
                        ? isZh
                          ? "密码至少需要 8 位字符"
                          : "Minimum 8 characters required"
                        : undefined
                    }
                  />
                </div>

                <PrimerButton
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={authLoading === "password"}
                  className="w-full"
                >
                  <span>
                    {authLoading === "password"
                      ? isZh
                        ? "正在验证…"
                        : "Signing in…"
                      : isZh
                        ? "登录账号"
                        : "Sign in"}
                  </span>
                </PrimerButton>

                <PrimerButton
                  variant="default"
                  size="md"
                  loading={authLoading === "passkey"}
                  className="w-full"
                  onClick={() => handleSignIn("passkey")}
                >
                  <PrimerIcon icon={Fingerprint} size="sm" className="text-[var(--prm-blue-fg)]" />
                  <span>
                    {authLoading === "passkey"
                      ? isZh
                        ? "等待硬件密钥触控…"
                        : "Waiting for Passkey…"
                      : isZh
                        ? "使用 Passkey 通行密钥登录"
                        : "Sign in with a passkey"}
                  </span>
                </PrimerButton>
              </form>
            </div>

            {/* 2FA Hardware Security Status */}
            <div
              style={{
                backgroundColor: "var(--prm-bg)",
                borderColor: "var(--prm-border)",
              }}
              className="space-y-3 rounded-[6px] border p-4 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--prm-fg-strong)]">
                  <PrimerIcon
                    icon={ShieldCheck}
                    size="sm"
                    className="text-[var(--prm-green-fg)]"
                  />
                  <span>{isZh ? "双因素认证 (2FA)" : "Two-factor auth"}</span>
                </div>
                <PrimerLabel tone="green">{isZh ? "已启用" : "Enabled"}</PrimerLabel>
              </div>
              <p className="leading-relaxed text-[var(--prm-fg-muted)]">
                {isZh
                  ? "已绑定 2 枚 FIDO2 Passkey 安全密钥与 TOTP 验证器，Sudo 高危操作自动要求二次触控确认。"
                  : "2 FIDO2 security keys and TOTP app configured. Sudo mode enforces hardware touch confirmation."}
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--prm-fg-muted)]">
                <PrimerIcon icon={Lock} size="xs" />
                <span style={{ fontFamily: "var(--prm-font-mono)" }}>
                  WebAuthn · Ed25519 · FIPS 140-3
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PrimerThemeWrapper>
  );
}
