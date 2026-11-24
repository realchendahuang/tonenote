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
  KimiCrescentMark,
  KmBadge,
  KmButton,
  KmCard,
  KmIcon,
  KmSwitch,
  KmTextField,
} from "../primitives";

interface MoonshotKeyEntry {
  id: string;
  name: string;
  scope: string;
  masked: string;
  createdAt: string;
}

const INITIAL_KEYS: MoonshotKeyEntry[] = [
  {
    id: "km-k1",
    name: "research-corpus-pipeline",
    scope: "moonshot-v1-128k",
    masked: "sk-kimi-8c2f••••••••91e4",
    createdAt: "2026-10-18",
  },
  {
    id: "km-k2",
    name: "annual-report-extractor",
    scope: "kimi-k2-long",
    masked: "sk-kimi-4a19••••••••d03b",
    createdAt: "2026-11-09",
  },
];

export default function KimiAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [surface, setSurface] = React.useState<"signin" | "settings">("signin");

  // Phone / Email Verification Auth State
  const [authMethod, setAuthMethod] = React.useState<"phone" | "email">("phone");
  const [identifier, setIdentifier] = React.useState("");
  const [code, setCode] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [idError, setIdError] = React.useState<string | undefined>();
  const [codeError, setCodeError] = React.useState<string | undefined>();
  const [signedIn, setSignedIn] = React.useState(false);

  // Moonshot API Keys & Long-Context Settings State
  const [keys, setKeys] = React.useState<MoonshotKeyEntry[]>(INITIAL_KEYS);
  const [newKeyName, setNewKeyName] = React.useState("");
  const [keyError, setKeyError] = React.useState<string | undefined>();
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [autoCite, setAutoCite] = React.useState(true);
  const [contextCache, setContextCache] = React.useState(true);
  const [privateFiles, setPrivateFiles] = React.useState(true);
  const [ocrMode, setOcrMode] = React.useState<"layout" | "fast">("layout");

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
    if (!err) setCountdown(60);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = validateIdentifier(identifier);
    const err2 = !/^\d{6}$/.test(code.trim())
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
      setKeyError(isZh ? "密钥名称至少包含 3 个字符" : "Key label must be at least 3 characters");
      return;
    }
    setKeyError(undefined);
    const suffix = Math.random().toString(16).slice(2, 6);
    setKeys((prev) => [
      {
        id: `km-${Date.now()}`,
        name: label,
        scope: "kimi-k2-long",
        masked: `sk-kimi-${suffix}••••••••f20a`,
        createdAt: "2026-11-24",
      },
      ...prev,
    ]);
    setNewKeyName("");
  };

  const copyMasked = (id: string, val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1200);
  };

  return (
    <div
      className="km-paper-canvas flex min-h-[700px] flex-col justify-between px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--km-ink)",
        fontFamily: "var(--km-font-sans)",
      }}
    >
      {/* Top Quiet Mode Switcher */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <KimiCrescentMark className="h-5 w-5" />
          <span
            className="text-[16px] font-semibold tracking-[-0.025em]"
            style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
          >
            Kimi
          </span>
        </div>

        <div
          className="inline-flex items-center p-0.5 text-[12.5px]"
          style={{
            borderRadius: "var(--km-radius-btn)",
            backgroundColor: "var(--km-bg-surface)",
            border: "1px solid var(--km-border)",
          }}
        >
          {(
            [
              { id: "signin", zh: "账号登录", en: "Sign In" },
              { id: "settings", zh: "API 密钥与偏好", en: "API & Context Prefs" },
            ] as const
          ).map((item) => {
            const active = surface === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSurface(item.id)}
                className="km-control cursor-pointer px-3.5 py-1 font-medium"
                style={{
                  borderRadius: "var(--km-radius-sm)",
                  backgroundColor: active ? "var(--km-bg-elevated)" : "transparent",
                  color: active ? "var(--km-ink)" : "var(--km-ink-muted)",
                  boxShadow: active ? "var(--km-shadow-card)" : "none",
                }}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>
      </div>

      {surface === "signin" ? (
        /* Stark Monochrome #141414 + Kimi Blue #1783ff Phone & QR Sign-In */
        <div className="mx-auto my-auto w-full max-w-[760px] py-8">
          <div className="mb-8 text-center">
            <h1
              className="text-[24px] font-semibold tracking-[-0.025em]"
              style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
            >
              {isZh ? "登录 Kimi，同步你的 200 万字书库" : "Sign in to sync your 2M-char workspace"}
            </h1>
            <p className="mt-1.5 text-[13.5px]" style={{ color: "var(--km-ink-muted)" }}>
              {isZh
                ? "多端无缝延续文档对话、研究矩阵与原文引用记录"
                : "Keep document threads, research tables, and verified citations in sync"}
            </p>
          </div>

          <div className="grid items-start gap-6 md:grid-cols-[1.25fr_0.95fr]">
            {/* Left Card: 10px Crisp Form Inputs + Stark Monochrome CTA */}
            <KmCard elevated className="p-6">
              <form onSubmit={handleSignIn} noValidate className="space-y-4">
                {signedIn ? (
                  <div
                    className="km-msg-in flex items-center gap-2.5 px-3.5 py-2.5 text-[13px]"
                    style={{
                      borderRadius: "var(--km-radius-btn)",
                      backgroundColor: "var(--km-success-soft)",
                      color: "var(--km-success-ink)",
                    }}
                  >
                    <KmIcon icon={CheckCircle2} size="sm" />
                    <span>
                      {isZh
                        ? "登录验证已通过，欢迎回到 Kimi 工作台。"
                        : "Signed in — your document library is ready."}
                    </span>
                  </div>
                ) : null}

                <KmTextField
                  id="km-auth-identifier"
                  label={
                    authMethod === "phone"
                      ? isZh
                        ? "手机号"
                        : "Mobile Number"
                      : isZh
                        ? "工作邮箱"
                        : "Work Email"
                  }
                  prefix={authMethod === "phone" ? "+86" : undefined}
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (idError) setIdError(undefined);
                  }}
                  placeholder={
                    authMethod === "phone"
                      ? isZh
                        ? "请输入 11 位手机号"
                        : "11-digit mobile number"
                      : isZh
                        ? "name@company.com"
                        : "name@company.com"
                  }
                  error={idError}
                />

                <KmTextField
                  id="km-auth-code"
                  label={isZh ? "验证码" : "Verification Code"}
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (codeError) setCodeError(undefined);
                  }}
                  placeholder={isZh ? "输入 6 位验证码" : "6-digit code"}
                  error={codeError}
                  suffix={
                    <button
                      type="button"
                      disabled={countdown > 0}
                      onClick={handleSendCode}
                      className={`km-control border-l pl-3 text-[13px] font-medium ${
                        countdown > 0
                          ? "cursor-not-allowed opacity-55"
                          : "cursor-pointer hover:opacity-80"
                      }`}
                      style={{
                        borderColor: "var(--km-border)",
                        color: "var(--km-primary-text)",
                      }}
                    >
                      {countdown > 0
                        ? `${countdown}s`
                        : isZh
                          ? "获取验证码"
                          : "Send code"}
                    </button>
                  }
                />

                <p className="text-[12px] leading-[1.6]" style={{ color: "var(--km-ink-muted)" }}>
                  {isZh
                    ? "登录即代表已阅读并同意用户服务协议与隐私保护指引，未注册手机号将自动创建账号。"
                    : "By continuing you accept the Terms of Service and Privacy Policy."}
                </p>

                <KmButton type="submit" variant="cta" size="lg" className="w-full">
                  {isZh ? "立即登录" : "Sign In"}
                </KmButton>

                <div
                  className="flex items-center justify-center gap-3 pt-1 text-[12.5px]"
                  style={{ color: "var(--km-ink-muted)" }}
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
                        ? "改用邮箱登录"
                        : "Sign in with email"
                      : isZh
                        ? "改用手机号登录"
                        : "Sign in with phone"}
                  </button>
                  <span aria-hidden="true">|</span>
                  <button
                    type="button"
                    onClick={() => setSurface("settings")}
                    className="cursor-pointer underline underline-offset-4 hover:opacity-80"
                  >
                    {isZh ? "Moonshot API 密钥" : "Moonshot API Keys"}
                  </button>
                </div>
              </form>
            </KmCard>

            {/* Right Card: Clean QR Quick-Scan Login */}
            <KmCard elevated className="flex flex-col items-center space-y-4 p-6 text-center">
              <div className="flex items-center gap-1.5 text-[14px] font-semibold">
                <span style={{ color: "var(--km-primary-text)" }}>
                  <KmIcon icon={QrCode} size="sm" />
                </span>
                <span>{isZh ? "Kimi App 扫码登录" : "Scan with Kimi App"}</span>
              </div>

              <div
                className="flex h-32 w-32 items-center justify-center border p-3"
                style={{
                  borderRadius: "var(--km-radius-md)",
                  borderColor: "var(--km-border)",
                  backgroundColor: "var(--km-bg-canvas)",
                }}
              >
                <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                  <rect
                    x="4"
                    y="4"
                    width="18"
                    height="18"
                    rx="3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <rect x="10" y="10" width="6" height="6" rx="1" fill="currentColor" />
                  <rect
                    x="42"
                    y="4"
                    width="18"
                    height="18"
                    rx="3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <rect x="48" y="10" width="6" height="6" rx="1" fill="currentColor" />
                  <rect
                    x="4"
                    y="42"
                    width="18"
                    height="18"
                    rx="3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <rect x="10" y="48" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="27" y="27" width="10" height="10" rx="3" fill="var(--km-primary)" />
                  <rect x="42" y="28" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="28" y="44" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="42" y="42" width="14" height="6" rx="1" fill="currentColor" />
                  <rect x="48" y="52" width="8" height="8" rx="1" fill="currentColor" />
                </svg>
              </div>

              <KmButton
                variant="soft"
                size="sm"
                className="w-full"
                onClick={() => setSignedIn(true)}
              >
                {isZh ? "模拟一键确认登录" : "Simulate Quick Confirm"}
              </KmButton>
              <p className="text-[12px]" style={{ color: "var(--km-ink-muted)" }}>
                {isZh ? "移动端扫一扫即刻同步长文会话" : "Sync multi-file threads instantaneously"}
              </p>
            </KmCard>
          </div>
        </div>
      ) : (
        /* Moonshot / Kimi API Keys & Long-Context Preference Panel */
        <div className="mx-auto my-6 w-full max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1
                className="text-[22px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--km-font-display)", color: "var(--km-ink)" }}
              >
                {isZh ? "Moonshot API 密钥与长文偏好" : "Moonshot API Keys & Long-Context Prefs"}
              </h1>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--km-ink-muted)" }}>
                {isZh
                  ? "管理开放平台 API 密钥、文件解析引擎与默认原文引用行为。"
                  : "Manage Moonshot API keys, document parsing modes, and citation defaults."}
              </p>
            </div>
            <KmBadge tone="success">
              <KmIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "私有语料隔离已开启" : "Workspace Isolated"}</span>
            </KmBadge>
          </div>

          <KmCard elevated className="space-y-4">
            <form onSubmit={handleCreateKey} className="flex flex-wrap items-end gap-3">
              <div className="min-w-[220px] flex-1">
                <KmTextField
                  id="km-new-key"
                  value={newKeyName}
                  onChange={(e) => {
                    setNewKeyName(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  label={isZh ? "签发新 Moonshot API 密钥" : "Issue Moonshot API Key"}
                  placeholder={isZh ? "例如：fin-report-batch" : "e.g. fin-report-batch"}
                  error={keyError}
                />
              </div>
              <KmButton type="submit" variant="cta" className="h-10">
                <KmIcon icon={Plus} size="xs" />
                <span>{isZh ? "签发密钥" : "Create Key"}</span>
              </KmButton>
            </form>

            <div className="divide-y" style={{ borderColor: "var(--km-border)" }}>
              {keys.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                  style={{ borderColor: "var(--km-border)" }}
                >
                  <div className="flex items-center gap-3">
                    <span style={{ color: "var(--km-primary-text)" }}>
                      <KmIcon icon={KeyRound} size="sm" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[13.5px] font-medium">{item.name}</span>
                        <KmBadge tone="neutral">{item.scope}</KmBadge>
                      </div>
                      <div
                        className="km-tabular font-mono text-[12px]"
                        style={{ color: "var(--km-ink-muted)" }}
                      >
                        {item.masked} · {item.createdAt}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <KmButton
                      variant="outline"
                      size="sm"
                      onClick={() => copyMasked(item.id, item.masked)}
                    >
                      <KmIcon icon={copiedId === item.id ? Check : Copy} size="xs" />
                      <span>
                        {copiedId === item.id
                          ? isZh
                            ? "已复制"
                            : "Copied"
                          : isZh
                            ? "复制"
                            : "Copy"}
                      </span>
                    </KmButton>
                    <KmButton
                      variant="danger"
                      size="sm"
                      aria-label={isZh ? "吊销密钥" : "Revoke key"}
                      onClick={() => setKeys((prev) => prev.filter((k) => k.id !== item.id))}
                    >
                      <KmIcon icon={Trash2} size="xs" />
                    </KmButton>
                  </div>
                </div>
              ))}
            </div>
          </KmCard>

          <KmCard elevated className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[13.5px] font-medium" style={{ color: "var(--km-ink)" }}>
                  {isZh ? "PDF 与表格解析引擎" : "PDF & Table Parsing Engine"}
                </div>
                <div className="text-[12.5px]" style={{ color: "var(--km-ink-muted)" }}>
                  {isZh
                    ? "针对财报与论文选择高精度版面还原或极速文本通道"
                    : "Choose high-fidelity layout OCR for filings or fast text extraction"}
                </div>
              </div>
              <div
                className="inline-flex items-center p-0.5 text-[12px]"
                style={{
                  borderRadius: "var(--km-radius-btn)",
                  backgroundColor: "var(--km-bg-surface)",
                  border: "1px solid var(--km-border)",
                }}
              >
                {(
                  [
                    { id: "layout", zh: "高精度版面 OCR", en: "Layout OCR" },
                    { id: "fast", zh: "极速文本抽取", en: "Fast Extract" },
                  ] as const
                ).map((mode) => {
                  const selected = ocrMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setOcrMode(mode.id)}
                      className="km-control cursor-pointer px-3 py-1 font-medium"
                      style={{
                        borderRadius: "var(--km-radius-sm)",
                        backgroundColor: selected ? "var(--km-bg-elevated)" : "transparent",
                        color: selected ? "var(--km-ink)" : "var(--km-ink-muted)",
                        boxShadow: selected ? "var(--km-shadow-card)" : "none",
                      }}
                    >
                      {isZh ? mode.zh : mode.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t pt-4" style={{ borderColor: "var(--km-border)" }}>
              <KmSwitch
                checked={autoCite}
                onChange={setAutoCite}
                label={isZh ? "回答默认开启原文页码角标" : "Attach Page Footnotes by Default"}
                description={
                  isZh
                    ? "在每句文档综合结论后标注 [1][2] 来源编号并联动右侧溯源抽屉"
                    : "Append inline [1][2] footnotes linked to the Source Drawer on every reply"
                }
              />
            </div>
            <div className="border-t pt-4" style={{ borderColor: "var(--km-border)" }}>
              <KmSwitch
                checked={contextCache}
                onChange={setContextCache}
                label={isZh ? "自动复用多文档前缀缓存" : "Automatic Multi-Doc Context Caching"}
                description={
                  isZh
                    ? "对同一批挂载文档的连续追问自动命中 KV 缓存，显著降低延迟与输入成本"
                    : "Reuse cached KV prefixes across repeated follow-ups on the same corpus"
                }
              />
            </div>
            <div className="border-t pt-4" style={{ borderColor: "var(--km-border)" }}>
              <KmSwitch
                checked={privateFiles}
                onChange={setPrivateFiles}
                label={isZh ? "上传文档仅保留于当前私有工作区" : "Keep Uploaded Docs Isolated"}
                description={
                  isZh
                    ? "开启后文档解析索引不用于外部模型训练，会话删除时同步清除缓存"
                    : "Uploaded documents stay workspace-scoped and are purged on thread deletion"
                }
              />
            </div>
          </KmCard>
        </div>
      )}

      {/* Quiet Footer */}
      <footer className="pt-6 text-center text-[11.5px]" style={{ color: "var(--km-ink-muted)" }}>
        {isZh ? "Kimi · Moonshot AI · 200 万字无损长文阅读" : "Kimi · Moonshot AI · 2M-Character Context"}
      </footer>
    </div>
  );
}
