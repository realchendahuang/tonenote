import * as React from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Fingerprint,
  GitBranch,
  KeyRound,
  Lock,
  Plus,
  Trash2,
} from "lucide-react";
import {
  ApexApertureMark,
  GeistButton,
  GeistCrosshairFrame,
  GeistIcon,
  GeistInput,
  GeistStatusPill,
} from "../primitives";

type EnvScope = "Production" | "Preview" | "Development";

interface EnvVar {
  id: string;
  key: string;
  value: string;
  scopes: EnvScope[];
  updated: { zh: string; en: string };
}

const INITIAL_ENVS: EnvVar[] = [
  {
    id: "e1",
    key: "DATABASE_URL",
    value: "postgres://apex_ro:9xK2mP7@db.internal:5432/prod",
    scopes: ["Production", "Preview"],
    updated: { zh: "2 天前", en: "2d ago" },
  },
  {
    id: "e2",
    key: "EDGE_SIGNING_SECRET",
    value: "whsec_live_49a8d20f91c4e6b2a17f",
    scopes: ["Production"],
    updated: { zh: "5 小时前", en: "5h ago" },
  },
  {
    id: "e3",
    key: "NEXT_PUBLIC_REGION_HINT",
    value: "hnd1,fra1,iad1",
    scopes: ["Production", "Preview", "Development"],
    updated: { zh: "1 周前", en: "1w ago" },
  },
];

export default function GeistAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  // Env Manager state
  const [envs, setEnvs] = React.useState<EnvVar[]>(INITIAL_ENVS);
  const [revealedIds, setRevealedIds] = React.useState<Record<string, boolean>>({});
  const [newKey, setNewKey] = React.useState("");
  const [newVal, setNewVal] = React.useState("");
  const [newScopes, setNewScopes] = React.useState<EnvScope[]>(["Production", "Preview"]);
  const [envKeyError, setEnvKeyError] = React.useState<string | undefined>();
  const [envValError, setEnvValError] = React.useState<string | undefined>();

  // Passkey Auth state
  const [email, setEmail] = React.useState("dev@apex-labs.dev");
  const [emailError, setEmailError] = React.useState<string | undefined>();
  const [authState, setAuthState] = React.useState<"idle" | "verifying" | "authenticated">("idle");
  const [authMethod, setAuthMethod] = React.useState<"passkey" | "git">("passkey");

  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const toggleScope = (scope: EnvScope) => {
    setNewScopes((prev) =>
      prev.includes(scope)
        ? prev.length > 1
          ? prev.filter((s) => s !== scope)
          : prev
        : [...prev, scope]
    );
  };

  const handleAddEnv = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKey = newKey.trim().toUpperCase().replace(/[^A-Z0-9_]/g, "_");
    let hasErr = false;
    if (!cleanKey) {
      setEnvKeyError(isZh ? "请输入环境变量名（仅限大写字母、数字与下划线）" : "Enter a valid variable key");
      hasErr = true;
    } else if (envs.some((item) => item.key === cleanKey)) {
      setEnvKeyError(isZh ? `变量 ${cleanKey} 已存在，请勿重复添加` : `Key ${cleanKey} already exists`);
      hasErr = true;
    } else {
      setEnvKeyError(undefined);
    }

    if (!newVal.trim()) {
      setEnvValError(isZh ? "密钥值不能为空" : "Secret value is required");
      hasErr = true;
    } else {
      setEnvValError(undefined);
    }
    if (hasErr) return;

    setEnvs((prev) => [
      {
        id: `e_${Date.now()}`,
        key: cleanKey,
        value: newVal.trim(),
        scopes: newScopes,
        updated: { zh: "刚刚", en: "Just now" },
      },
      ...prev,
    ]);
    setNewKey("");
    setNewVal("");
  };

  const handleDeleteEnv = (id: string) => {
    setEnvs((prev) => prev.filter((item) => item.id !== id));
  };

  const startAuth = (method: "passkey" | "git") => {
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError(
        isZh ? "请输入有效的工作邮箱后再发起认证" : "Enter a valid work email before authenticating"
      );
      return;
    }
    setEmailError(undefined);
    setAuthMethod(method);
    setAuthState("verifying");
    window.setTimeout(() => setAuthState("authenticated"), 600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gst-bg-200)",
        color: "var(--gst-gray-1000)",
        fontFamily: "var(--gst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12">
        {/* LEFT: TEAM & SCOPED ENVIRONMENT VARIABLES MANAGER */}
        <div className="min-w-0 space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--gst-gray-700)]">
                <GeistIcon icon={KeyRound} size="xs" />
                <span style={{ fontFamily: "var(--gst-font-mono)" }}>PROJECT SETTINGS // ENV</span>
              </div>
              <h1 className="mt-1 text-xl font-semibold tracking-[-0.04em]">
                {isZh ? "环境变量与加密密钥" : "Environment Variables"}
              </h1>
            </div>
            <GeistStatusPill tone="ready">AES-256-GCM</GeistStatusPill>
          </div>

          <GeistCrosshairFrame className="bg-[var(--gst-bg-100)]">
            {/* Add New Env Inline Form */}
            <form
              onSubmit={handleAddEnv}
              noValidate
              style={{ borderColor: "var(--gst-guide-color)" }}
              className="space-y-3 border-b p-4 sm:p-5"
            >
              <div className="grid gap-2.5 sm:grid-cols-2">
                <GeistInput
                  type="text"
                  value={newKey}
                  onChange={(e) => {
                    setNewKey(e.target.value);
                    if (envKeyError) setEnvKeyError(undefined);
                  }}
                  placeholder={isZh ? "KEY_NAME（例如 API_TOKEN）" : "KEY_NAME (e.g. API_TOKEN)"}
                  mono
                  error={envKeyError}
                />
                <GeistInput
                  type="text"
                  value={newVal}
                  onChange={(e) => {
                    setNewVal(e.target.value);
                    if (envValError) setEnvValError(undefined);
                  }}
                  placeholder={isZh ? "输入密钥值…" : "Secret value…"}
                  mono
                  error={envValError}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["Production", "Preview", "Development"] as EnvScope[]).map((sc) => {
                    const active = newScopes.includes(sc);
                    return (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => toggleScope(sc)}
                        style={{
                          backgroundColor: active ? "var(--gst-gray-200)" : "transparent",
                          color: active ? "var(--gst-gray-1000)" : "var(--gst-gray-700)",
                          boxShadow: "var(--gst-shadow-ring)",
                        }}
                        className="gst-btn-snap gst-focus cursor-pointer rounded-[5px] px-2.5 py-1 text-[11px] font-medium"
                      >
                        {active ? "✓ " : ""}
                        {sc}
                      </button>
                    );
                  })}
                </div>
                <GeistButton type="submit" variant="primary" size="sm">
                  <Plus size={13} />
                  <span>{isZh ? "添加变量" : "Add Variable"}</span>
                </GeistButton>
              </div>
            </form>

            {/* Encrypted Env List */}
            <div className="divide-y divide-[var(--gst-guide-color)]">
              {envs.map((item) => {
                const revealed = Boolean(revealedIds[item.id]);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <code
                          style={{ fontFamily: "var(--gst-font-mono)" }}
                          className="text-xs font-semibold text-[var(--gst-gray-1000)]"
                        >
                          {item.key}
                        </code>
                        <span className="text-[11px] text-[var(--gst-gray-700)]">
                          · {item.updated[locale]}
                        </span>
                      </div>
                      <div
                        style={{ fontFamily: "var(--gst-font-mono)" }}
                        className="truncate text-[11px] text-[var(--gst-gray-900)]"
                      >
                        {revealed ? item.value : "••••••••••••••••••••••••••••"}
                      </div>
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {item.scopes.map((sc) => (
                          <GeistStatusPill
                            key={sc}
                            tone={
                              sc === "Production"
                                ? "ready"
                                : sc === "Preview"
                                  ? "preview"
                                  : "neutral"
                            }
                          >
                            {sc}
                          </GeistStatusPill>
                        ))}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <GeistButton
                        variant="secondary"
                        size="sm"
                        onClick={() => toggleReveal(item.id)}
                        aria-label={revealed ? "Hide" : "Reveal"}
                      >
                        {revealed ? <EyeOff size={13} /> : <Eye size={13} />}
                      </GeistButton>
                      <GeistButton
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteEnv(item.id)}
                        aria-label="Delete"
                      >
                        <Trash2 size={13} />
                      </GeistButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </GeistCrosshairFrame>
        </div>

        {/* RIGHT: MONOCHROME PASSKEY & GIT SSO AUTH */}
        <div className="min-w-0 lg:col-span-5">
          <GeistCrosshairFrame className="bg-[var(--gst-bg-100)] p-6">
            <div className="space-y-5">
              <div className="space-y-2 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-[8px] bg-[var(--gst-bg-200)] shadow-[var(--gst-shadow-ring)]">
                  <ApexApertureMark className="h-5 w-5 text-[var(--gst-gray-1000)]" />
                </div>
                <h2 className="text-lg font-semibold tracking-[-0.03em]">
                  {isZh ? "登录 Apex Edge 团队空间" : "Log in to Apex Edge"}
                </h2>
                <p className="text-xs text-[var(--gst-gray-900)]">
                  {isZh
                    ? "支持硬件 Passkey 生物认证、SAML SSO 与 Git 托管账号"
                    : "Authenticate via hardware Passkey, SAML SSO, or Git provider"}
                </p>
              </div>

              {authState === "authenticated" ? (
                <div
                  style={{
                    backgroundColor: "var(--gst-green-bg)",
                    borderColor: "var(--gst-green-border)",
                  }}
                  className="gst-panel-in space-y-3 rounded-[8px] border p-4 text-center"
                >
                  <CheckCircle2 size={22} className="mx-auto text-[var(--gst-green-ink)]" />
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-[var(--gst-gray-1000)]">
                      {authMethod === "passkey"
                        ? isZh
                          ? "Passkey 硬件签名验证通过"
                          : "Hardware Passkey Verified"
                        : isZh
                          ? "Git OAuth 令牌签发成功"
                          : "Git SSO Session Granted"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--gst-font-mono)" }}
                      className="text-[11px] text-[var(--gst-gray-900)]"
                    >
                      {email} · team_apex_prod
                    </div>
                  </div>
                  <GeistButton
                    variant="secondary"
                    size="sm"
                    onClick={() => setAuthState("idle")}
                  >
                    {isZh ? "切换账号" : "Switch Account"}
                  </GeistButton>
                </div>
              ) : (
                <div className="space-y-3">
                  <GeistInput
                    label={isZh ? "工作邮箱" : "Work Email"}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(undefined);
                    }}
                    error={emailError}
                    className="h-9.5"
                  />

                  <GeistButton
                    variant="primary"
                    size="lg"
                    className="w-full"
                    loading={authState === "verifying" && authMethod === "passkey"}
                    disabled={authState === "verifying"}
                    onClick={() => startAuth("passkey")}
                  >
                    {!(authState === "verifying" && authMethod === "passkey") ? (
                      <Fingerprint size={15} />
                    ) : null}
                    <span>
                      {authState === "verifying" && authMethod === "passkey"
                        ? isZh
                          ? "等待生物识别签名…"
                          : "Waiting for Passkey…"
                        : isZh
                          ? "使用 Passkey 零密码登录"
                          : "Continue with Passkey"}
                    </span>
                  </GeistButton>

                  <div className="flex items-center gap-3 py-1">
                    <div className="h-px flex-1 bg-[var(--gst-guide-color)]" />
                    <span className="text-[11px] text-[var(--gst-gray-700)]">
                      {isZh ? "或使用 Git 身份" : "OR"}
                    </span>
                    <div className="h-px flex-1 bg-[var(--gst-guide-color)]" />
                  </div>

                  <GeistButton
                    variant="secondary"
                    size="md"
                    className="w-full"
                    loading={authState === "verifying" && authMethod === "git"}
                    disabled={authState === "verifying"}
                    onClick={() => startAuth("git")}
                  >
                    {!(authState === "verifying" && authMethod === "git") ? (
                      <GitBranch size={14} />
                    ) : null}
                    <span>
                      {authState === "verifying" && authMethod === "git"
                        ? isZh
                          ? "正在校验 OAuth 会话…"
                          : "Verifying Git OAuth…"
                        : isZh
                          ? "通过 Git 组织 SSO 登录"
                          : "Continue with Git SSO"}
                    </span>
                  </GeistButton>
                </div>
              )}

              <div
                style={{ borderColor: "var(--gst-guide-color)" }}
                className="flex items-center justify-between border-t pt-3.5 text-[11px] text-[var(--gst-gray-700)]"
              >
                <span className="inline-flex items-center gap-1">
                  <Lock size={11} />
                  WebAuthn / FIDO2
                </span>
                <span style={{ fontFamily: "var(--gst-font-mono)" }}>
                  ISO-27001
                </span>
              </div>
            </div>
          </GeistCrosshairFrame>
        </div>
      </div>
    </div>
  );
}
