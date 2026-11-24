import {
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Plus,
  QrCode,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  DeepCompassMark,
  DsBadge,
  DsButton,
  DsCard,
  DsIcon,
  DsSwitch,
  DsTextField,
} from "../primitives";

interface ApiKeyEntry {
  id: string;
  name: string;
  masked: string;
  createdAt: string;
}

const INITIAL_KEYS: ApiKeyEntry[] = [
  { id: "ds-k1", name: "prod-agent-gateway", masked: "sk-9a4e••••••••71c2", createdAt: "2026-10-12" },
  { id: "ds-k2", name: "local-eval-cli", masked: "sk-3f08••••••••d94b", createdAt: "2026-11-04" },
];

export default function DeepSeekAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [surface, setSurface] = React.useState<"signin" | "keys">("signin");

  // Sign-In Form State (aligned with chat.deepseek.com/sign_in)
  const [authMethod, setAuthMethod] = React.useState<"phone" | "email">("phone");
  const [identifier, setIdentifier] = React.useState("");
  const [code, setCode] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [idError, setIdError] = React.useState<string | undefined>();
  const [codeError, setCodeError] = React.useState<string | undefined>();
  const [signedIn, setSignedIn] = React.useState(false);

  // Keys & Preferences State
  const [keys, setKeys] = React.useState<ApiKeyEntry[]>(INITIAL_KEYS);
  const [newKeyName, setNewKeyName] = React.useState("");
  const [keyError, setKeyError] = React.useState<string | undefined>();
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [defaultDeepThink, setDefaultDeepThink] = React.useState(true);
  const [diskCache, setDiskCache] = React.useState(true);
  const [improveModel, setImproveModel] = React.useState(false);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const validateIdentifier = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) {
      return authMethod === "phone"
        ? isZh
          ? "请输入手机号"
          : "Enter your mobile number"
        : isZh
          ? "请输入邮箱地址"
          : "Enter your email address";
    }
    if (authMethod === "phone" && !/^\d{11}$/.test(trimmed)) {
      return isZh ? "请输入 11 位有效手机号" : "Enter a valid 11-digit mobile number";
    }
    if (authMethod === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return isZh ? "请输入有效的邮箱格式" : "Enter a valid email address";
    }
    return undefined;
  };

  const handleSendCode = () => {
    const err = validateIdentifier(identifier);
    setIdError(err);
    if (!err) {
      setCountdown(60);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = validateIdentifier(identifier);
    const err2 =
      !/^\d{6}$/.test(code.trim())
        ? isZh
          ? "请输入 6 位数字验证码"
          : "Enter the 6-digit verification code"
        : undefined;
    setIdError(err1);
    setCodeError(err2);
    if (!err1 && !err2) {
      setSignedIn(true);
    }
  };

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newKeyName.trim();
    if (label.length < 3) {
      setKeyError(isZh ? "密钥名称至少需要 3 个字符" : "Key name must be at least 3 characters");
      return;
    }
    setKeyError(undefined);
    const suffix = Math.random().toString(16).slice(2, 6);
    setKeys((prev) => [
      {
        id: `ds-${Date.now()}`,
        name: label,
        masked: `sk-${suffix}••••••••a8f1`,
        createdAt: "2026-11-24",
      },
      ...prev,
    ]);
    setNewKeyName("");
  };

  const copyMasked = (id: string, val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1200);
  };

  return (
    <div
      className="flex min-h-[680px] flex-col justify-between px-4 py-8 sm:px-8"
      style={{
        backgroundColor: "var(--ds-bg-canvas)",
        color: "var(--ds-ink)",
        fontFamily: "var(--ds-font-sans)",
      }}
    >
      {/* Quiet View Switcher */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-end">
        <div
          className="inline-flex items-center p-0.5 text-[12.5px]"
          style={{
            borderRadius: "var(--ds-radius-pill)",
            backgroundColor: "var(--ds-bg-surface)",
            border: "1px solid var(--ds-border)",
          }}
        >
          {(
            [
              { id: "signin", zh: "账号登录", en: "Sign In" },
              { id: "keys", zh: "密钥与偏好", en: "API Keys & Prefs" },
            ] as const
          ).map((item) => {
            const active = surface === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSurface(item.id)}
                className="ds-control cursor-pointer px-3.5 py-1 font-medium"
                style={{
                  borderRadius: "var(--ds-radius-pill)",
                  backgroundColor: active ? "var(--ds-bg-elevated)" : "transparent",
                  color: active ? "var(--ds-ink)" : "var(--ds-ink-muted)",
                  boxShadow: active ? "var(--ds-shadow-card)" : "none",
                }}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>
      </div>

      {surface === "signin" ? (
        /* Iconic DeepSeek Dual-Column Full-Pill Sign-In (chat.deepseek.com/sign_in) */
        <div className="mx-auto my-auto flex w-full max-w-[740px] flex-col items-center py-8">
          <div className="mb-10 flex items-center gap-2.5">
            <span style={{ color: "var(--ds-whale-blue)" }}>
              <DeepCompassMark className="h-8 w-8" />
            </span>
            <span
              className="text-[28px] font-semibold tracking-[-0.03em]"
              style={{ fontFamily: "var(--ds-font-display)", color: "var(--ds-whale-blue)" }}
            >
              deepseek
            </span>
          </div>

          <div className="grid w-full items-start gap-8 md:grid-cols-[1.25fr_0.95fr]">
            {/* Left Column: Full-Pill Inputs + Electric Blue Pill Submit */}
            <form onSubmit={handleLogin} noValidate className="space-y-4">
              {signedIn ? (
                <div
                  className="ds-msg-in flex items-center gap-2.5 px-4 py-3 text-[13.5px]"
                  style={{
                    borderRadius: "var(--ds-radius-md)",
                    backgroundColor: "var(--ds-success-soft)",
                    color: "var(--ds-success-ink)",
                  }}
                >
                  <DsIcon icon={CheckCircle2} size="sm" />
                  <span>
                    {isZh ? "验证通过，已进入 DeepSeek 工作台。" : "Verified — welcome to DeepSeek."}
                  </span>
                </div>
              ) : null}

              <DsTextField
                id="ds-auth-id"
                pill
                prefix={authMethod === "phone" ? "+86" : undefined}
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (idError) setIdError(undefined);
                }}
                placeholder={
                  authMethod === "phone"
                    ? isZh
                      ? "请输入手机号"
                      : "Enter mobile number"
                    : isZh
                      ? "请输入邮箱地址"
                      : "Enter email address"
                }
                error={idError}
              />

              <DsTextField
                id="ds-auth-code"
                pill
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (codeError) setCodeError(undefined);
                }}
                placeholder={isZh ? "请输入验证码" : "Verification code"}
                error={codeError}
                suffix={
                  <button
                    type="button"
                    disabled={countdown > 0}
                    onClick={handleSendCode}
                    className={`ds-control border-l pl-3 text-[13px] font-medium ${
                      countdown > 0 ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-80"
                    }`}
                    style={{
                      borderColor: "var(--ds-border)",
                      color: "var(--ds-primary-text)",
                    }}
                  >
                    {countdown > 0
                      ? `${countdown}s`
                      : isZh
                        ? "发送验证码"
                        : "Send code"}
                  </button>
                }
              />

              <p className="px-1 text-[12px] leading-[1.6]" style={{ color: "var(--ds-ink-muted)" }}>
                {isZh
                  ? "注册登录即代表已阅读并同意用户协议与隐私政策，未注册账号将自动创建。"
                  : "By signing in you agree to the Terms of Service and Privacy Policy."}
              </p>

              <DsButton type="submit" variant="primary" size="lg" pill className="w-full">
                {isZh ? "登录" : "Sign in"}
              </DsButton>

              <div
                className="flex items-center justify-center gap-3 pt-1 text-[12.5px]"
                style={{ color: "var(--ds-ink-muted)" }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setAuthMethod((m) => (m === "phone" ? "email" : "phone"));
                    setIdError(undefined);
                  }}
                  className="cursor-pointer underline underline-offset-4 hover:opacity-80"
                >
                  {authMethod === "phone"
                    ? isZh
                      ? "邮箱登录"
                      : "Use email"
                    : isZh
                      ? "手机号登录"
                      : "Use phone"}
                </button>
                <span aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => setSurface("keys")}
                  className="cursor-pointer underline underline-offset-4 hover:opacity-80"
                >
                  {isZh ? "开发者密钥管理" : "Developer API keys"}
                </button>
              </div>
            </form>

            {/* Right Column: Hairline 16px Quick-Scan Card */}
            <DsCard elevated className="flex flex-col items-center space-y-4 py-6 text-center">
              <div className="flex items-center gap-1.5 text-[14px] font-medium">
                <span style={{ color: "var(--ds-success)" }}>
                  <DsIcon icon={QrCode} size="sm" />
                </span>
                <span>{isZh ? "扫码快捷登录" : "Quick Scan Sign-In"}</span>
              </div>

              <div
                className="flex h-28 w-28 items-center justify-center border p-3"
                style={{
                  borderRadius: "var(--ds-radius-md)",
                  borderColor: "var(--ds-border)",
                  backgroundColor: "var(--ds-bg-surface)",
                }}
              >
                {/* Clean geometric QR preview grid */}
                <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                  <rect x="4" y="4" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="10" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="42" y="4" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="48" y="10" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="4" y="42" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="48" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="28" y="28" width="8" height="8" rx="2" fill="var(--ds-primary)" />
                  <rect x="42" y="28" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="28" y="44" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="42" y="42" width="14" height="6" rx="1" fill="currentColor" />
                  <rect x="48" y="52" width="8" height="8" rx="1" fill="currentColor" />
                </svg>
              </div>

              <DsButton
                variant="soft"
                size="sm"
                className="w-full"
                onClick={() => setSignedIn(true)}
              >
                {isZh ? "模拟一键授权登录" : "One-Tap Authorize"}
              </DsButton>
              <p className="text-[12px]" style={{ color: "var(--ds-ink-muted)" }}>
                {isZh ? "打开 App 扫一扫即刻同步会话" : "Scan with mobile app to sync threads"}
              </p>
            </DsCard>
          </div>
        </div>
      ) : (
        /* API Keys & Reasoning Privacy Settings */
        <div className="mx-auto my-6 w-full max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-[22px] font-semibold tracking-[-0.02em]">
                {isZh ? "API 密钥与推理偏好" : "API Keys & Reasoning Preferences"}
              </h1>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--ds-ink-muted)" }}>
                {isZh
                  ? "管理开放平台密钥、默认深度思考行为与上下文硬盘缓存策略。"
                  : "Manage platform keys, default DeepThink behavior, and context caching."}
              </p>
            </div>
            <DsBadge tone="success">
              <DsIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "隔离密钥生效中" : "Scoped Keys Active"}</span>
            </DsBadge>
          </div>

          <DsCard elevated className="space-y-4">
            <form onSubmit={handleCreateKey} className="flex flex-wrap items-end gap-3">
              <div className="min-w-[220px] flex-1">
                <DsTextField
                  id="ds-new-key"
                  value={newKeyName}
                  onChange={(e) => {
                    setNewKeyName(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  label={isZh ? "新建 API Key" : "Create New API Key"}
                  placeholder={isZh ? "例如：ci-code-review" : "e.g. ci-code-review"}
                  error={keyError}
                />
              </div>
              <DsButton type="submit" variant="primary" pill={false} className="h-10">
                <DsIcon icon={Plus} size="xs" />
                <span>{isZh ? "签发密钥" : "Create Key"}</span>
              </DsButton>
            </form>

            <div className="divide-y" style={{ borderColor: "var(--ds-border)" }}>
              {keys.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                  style={{ borderColor: "var(--ds-border)" }}
                >
                  <div className="flex items-center gap-3">
                    <span style={{ color: "var(--ds-primary-text)" }}>
                      <DsIcon icon={KeyRound} size="sm" />
                    </span>
                    <div>
                      <div className="text-[13.5px] font-medium">{item.name}</div>
                      <div
                        className="ds-tabular font-mono text-[12px]"
                        style={{ color: "var(--ds-ink-muted)" }}
                      >
                        {item.masked} · {item.createdAt}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DsButton
                      variant="outline"
                      size="sm"
                      onClick={() => copyMasked(item.id, item.masked)}
                    >
                      <DsIcon icon={copiedId === item.id ? Check : Copy} size="xs" />
                      <span>{copiedId === item.id ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                    </DsButton>
                    <DsButton
                      variant="danger"
                      size="sm"
                      aria-label={isZh ? "吊销密钥" : "Revoke key"}
                      onClick={() => setKeys((prev) => prev.filter((k) => k.id !== item.id))}
                    >
                      <DsIcon icon={Trash2} size="xs" />
                    </DsButton>
                  </div>
                </div>
              ))}
            </div>
          </DsCard>

          <DsCard elevated className="space-y-5">
            <DsSwitch
              checked={defaultDeepThink}
              onChange={setDefaultDeepThink}
              label={isZh ? "新对话默认开启深度思考（R1）" : "Enable DeepThink (R1) by default"}
              description={
                isZh
                  ? "复杂问答自动展开可折叠思维链轨道"
                  : "Automatically attach collapsible chain-of-thought reasoning on new chats"
              }
            />
            <div className="border-t pt-4" style={{ borderColor: "var(--ds-border)" }}>
              <DsSwitch
                checked={diskCache}
                onChange={setDiskCache}
                label={isZh ? "自动上下文硬盘缓存" : "Automatic Context Disk Caching"}
                description={
                  isZh
                    ? "复用相同系统提示词前缀，降低多轮对话与 Agent 输入成本"
                    : "Reuse stable prompt prefixes automatically to reduce multi-turn input cost"
                }
              />
            </div>
            <div className="border-t pt-4" style={{ borderColor: "var(--ds-border)" }}>
              <DsSwitch
                checked={improveModel}
                onChange={setImproveModel}
                label={isZh ? "允许匿名对话用于模型改进" : "Allow anonymized chats to improve models"}
                description={
                  isZh
                    ? "关闭后仅保留本地会话同步，不进入训练语料管线"
                    : "When off, threads stay isolated for workspace sync only"
                }
              />
            </div>
          </DsCard>
        </div>
      )}

      {/* Quiet Footer */}
      <footer className="pt-4 text-center text-[11.5px]" style={{ color: "var(--ds-ink-muted)" }}>
        {isZh ? "DeepSeek · 探索未至之境" : "DeepSeek · Into the Unknown"}
      </footer>
    </div>
  );
}
