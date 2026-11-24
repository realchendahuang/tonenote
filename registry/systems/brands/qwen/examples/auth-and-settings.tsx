import {
  Check,
  CheckCircle2,
  Cloud,
  Copy,
  Cpu,
  KeyRound,
  Lock,
  Plus,
  Server,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  QwBadge,
  QwButton,
  QwCard,
  QwIcon,
  QwSwitch,
  QwTextField,
  QwThinkingBudgetSlider,
  QwenPrismMark,
  type QwThinkingBudget,
} from "../primitives";

interface DashScopeKey {
  id: string;
  label: string;
  region: "cn-beijing" | "intl-sg";
  masked: string;
  createdAt: string;
}

type HostingMode = "dashscope" | "vllm" | "ollama";

const INITIAL_KEYS: DashScopeKey[] = [
  {
    id: "qw-k1",
    label: "prod-qwen3-artifacts",
    region: "cn-beijing",
    masked: "sk-7c92••••••••3e1b",
    createdAt: "2026-10-18",
  },
  {
    id: "qw-k2",
    label: "coder-ci-pipeline",
    region: "intl-sg",
    masked: "sk-4a1f••••••••9d04",
    createdAt: "2026-11-11",
  },
];

const ENDPOINT_OPTIONS: Array<{
  id: HostingMode;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  url: string;
  modelSlug: string;
  badge: string;
}> = [
  {
    id: "dashscope",
    title: { zh: "阿里云百炼 DashScope", en: "Alibaba Cloud DashScope" },
    subtitle: {
      zh: "全托管高并发集群，自动路由 Qwen3-Max 与上下文缓存",
      en: "Managed high-throughput serving with Qwen3-Max & prefix caching",
    },
    url: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    modelSlug: "qwen3-max-latest",
    badge: "Cloud",
  },
  {
    id: "vllm",
    title: { zh: "私有 vLLM 集群", en: "Local vLLM Cluster" },
    subtitle: {
      zh: "Apache-2.0 权重自托管，支持 FP8 量化与张量并行",
      en: "Self-hosted Apache-2.0 weights with FP8 quantization & tensor parallel",
    },
    url: "http://localhost:8000/v1",
    modelSlug: "Qwen/Qwen3-Coder-30B-A3B-Instruct",
    badge: "Apache-2.0",
  },
  {
    id: "ollama",
    title: { zh: "本机 Ollama 离线运行", en: "Local Ollama Runtime" },
    subtitle: {
      zh: "单机笔记本零外网依赖，快速验证 QwQ-32B 与 Qwen3",
      en: "Zero-egress workstation runtime for QwQ-32B & Qwen3 prototypes",
    },
    url: "http://localhost:11434/v1",
    modelSlug: "qwen3:32b",
    badge: "Offline",
  },
];

export default function QwenAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [surface, setSurface] = React.useState<"signin" | "dashscope">("signin");

  // Sign-In Form State (Alibaba Cloud / Qwen Chat)
  const [authTab, setAuthTab] = React.useState<"otp" | "ram">("otp");
  const [account, setAccount] = React.useState("");
  const [verifyCode, setVerifyCode] = React.useState("");
  const [ramTenant, setRamTenant] = React.useState("qwen-studio-corp");
  const [countdown, setCountdown] = React.useState(0);
  const [accountError, setAccountError] = React.useState<string | undefined>();
  const [codeError, setCodeError] = React.useState<string | undefined>();
  const [signedIn, setSignedIn] = React.useState(false);

  // DashScope Keys & Open-Weight Deployment State
  const [keys, setKeys] = React.useState<DashScopeKey[]>(INITIAL_KEYS);
  const [newKeyLabel, setNewKeyLabel] = React.useState("");
  const [newKeyRegion, setNewKeyRegion] = React.useState<"cn-beijing" | "intl-sg">("cn-beijing");
  const [keyError, setKeyError] = React.useState<string | undefined>();
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [hostingMode, setHostingMode] = React.useState<HostingMode>("dashscope");
  const [defaultBudget, setDefaultBudget] = React.useState<QwThinkingBudget>(16);

  // Apache-2.0 Privacy Controls
  const [preferLocalWeights, setPreferLocalWeights] = React.useState(false);
  const [zeroRetention, setZeroRetention] = React.useState(true);
  const [sandboxArtifacts, setSandboxArtifacts] = React.useState(true);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const activeEndpoint =
    ENDPOINT_OPTIONS.find((item) => item.id === hostingMode) ?? ENDPOINT_OPTIONS[0];

  const validateAccount = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return isZh ? "请输入手机号或阿里云账号邮箱" : "Enter your mobile number or Alibaba Cloud email";
    }
    const isPhone = /^\d{11}$/.test(trimmed);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isPhone && !isEmail) {
      return isZh
        ? "请输入 11 位手机号或有效邮箱地址"
        : "Enter a valid 11-digit mobile number or email address";
    }
    return undefined;
  };

  const handleSendCode = () => {
    const err = validateAccount(account);
    setAccountError(err);
    if (!err) setCountdown(60);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "ram") {
      if (ramTenant.trim().length < 3) {
        setAccountError(isZh ? "请输入企业 RAM 域名标识" : "Enter a valid enterprise RAM alias");
        return;
      }
      setAccountError(undefined);
      setSignedIn(true);
      return;
    }

    const err1 = validateAccount(account);
    const err2 = !/^\d{6}$/.test(verifyCode.trim())
      ? isZh
        ? "请输入 6 位短信或邮箱验证码"
        : "Enter the 6-digit verification code"
      : undefined;
    setAccountError(err1);
    setCodeError(err2);
    if (!err1 && !err2) setSignedIn(true);
  };

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newKeyLabel.trim();
    if (label.length < 3) {
      setKeyError(isZh ? "密钥备注至少需要 3 个字符" : "Key label must be at least 3 characters");
      return;
    }
    setKeyError(undefined);
    const suffix = Math.random().toString(16).slice(2, 6);
    setKeys((prev) => [
      {
        id: `qw-${Date.now()}`,
        label,
        region: newKeyRegion,
        masked: `sk-${suffix}••••••••f28a`,
        createdAt: "2026-11-24",
      },
      ...prev,
    ]);
    setNewKeyLabel("");
  };

  const copyValue = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1300);
  };

  const envSnippet = `export OPENAI_BASE_URL="${activeEndpoint.url}"\nexport QWEN_MODEL="${activeEndpoint.modelSlug}"\nexport QWEN_THINKING_BUDGET="${defaultBudget * 1024}"`;

  return (
    <div
      className="flex min-h-[700px] flex-col justify-between px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--qw-bg-canvas)",
        color: "var(--qw-ink)",
        fontFamily: "var(--qw-font-sans)",
      }}
    >
      {/* Top Surface Switcher */}
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span style={{ color: "var(--qw-primary)" }}>
            <QwenPrismMark className="h-5 w-5" />
          </span>
          <span
            className="text-[15px] font-semibold tracking-[-0.02em]"
            style={{ fontFamily: "var(--qw-font-display)" }}
          >
            {isZh ? "通义千问 · 账号与百炼偏好" : "Qwen · Account & DashScope"}
          </span>
        </div>

        <div
          className="inline-flex items-center p-0.5 text-[12.5px]"
          style={{
            borderRadius: "var(--qw-radius-pill)",
            backgroundColor: "var(--qw-bg-surface)",
            border: "1px solid var(--qw-border)",
          }}
        >
          {(
            [
              { id: "signin", zh: "账号登录", en: "Sign In" },
              { id: "dashscope", zh: "DashScope 与部署", en: "DashScope & Hosting" },
            ] as const
          ).map((item) => {
            const active = surface === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSurface(item.id)}
                className="qw-control cursor-pointer px-3.5 py-1 font-medium"
                style={{
                  borderRadius: "var(--qw-radius-pill)",
                  backgroundColor: active ? "var(--qw-bg-elevated)" : "transparent",
                  color: active ? "var(--qw-ink)" : "var(--qw-ink-muted)",
                  boxShadow: active ? "var(--qw-shadow-card)" : "none",
                }}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>
      </div>

      {surface === "signin" ? (
        /* Clean Alibaba Cloud / Qwen Chat Sign-In */
        <div className="mx-auto my-auto grid w-full max-w-4xl items-stretch gap-6 py-8 md:grid-cols-[1.15fr_0.85fr]">
          <QwCard elevated className="flex flex-col justify-between space-y-6 p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-9 w-9 items-center justify-center"
                    style={{
                      borderRadius: "var(--qw-radius-md)",
                      backgroundColor: "var(--qw-primary-soft)",
                      color: "var(--qw-primary-text)",
                      border: "1px solid var(--qw-primary-border)",
                    }}
                  >
                    <QwenPrismMark className="h-5 w-5" />
                  </div>
                  <div>
                    <h1
                      className="text-[19px] font-semibold tracking-[-0.02em]"
                      style={{ fontFamily: "var(--qw-font-display)" }}
                    >
                      {isZh ? "登录通义千问" : "Sign in to Qwen Chat"}
                    </h1>
                    <p className="text-[12.5px]" style={{ color: "var(--qw-ink-muted)" }}>
                      {isZh
                        ? "支持通义账号与阿里云百炼工作空间统一凭证"
                        : "Unified sign-in for Qwen Chat and Alibaba Cloud DashScope"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Auth Method Tabs */}
              <div
                className="grid grid-cols-2 gap-1 p-1 text-[12.5px]"
                style={{
                  borderRadius: "var(--qw-radius-sm)",
                  backgroundColor: "var(--qw-bg-surface)",
                }}
              >
                {(
                  [
                    { id: "otp", zh: "手机 / 邮箱验证码", en: "Mobile / Email OTP" },
                    { id: "ram", zh: "阿里云 RAM / SSO", en: "Alibaba Cloud RAM" },
                  ] as const
                ).map((tab) => {
                  const active = authTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setAuthTab(tab.id);
                        setAccountError(undefined);
                        setCodeError(undefined);
                      }}
                      className="qw-control cursor-pointer py-1.5 font-medium"
                      style={{
                        borderRadius: "6px",
                        backgroundColor: active ? "var(--qw-bg-elevated)" : "transparent",
                        color: active ? "var(--qw-ink)" : "var(--qw-ink-muted)",
                        boxShadow: active ? "var(--qw-shadow-card)" : "none",
                      }}
                    >
                      {isZh ? tab.zh : tab.en}
                    </button>
                  );
                })}
              </div>

              {signedIn ? (
                <div
                  className="qw-msg-in flex items-center gap-2.5 px-3.5 py-2.5 text-[13px]"
                  style={{
                    borderRadius: "var(--qw-radius-md)",
                    backgroundColor: "var(--qw-success-soft)",
                    color: "var(--qw-success-ink)",
                  }}
                >
                  <QwIcon icon={CheckCircle2} size="sm" />
                  <span>
                    {isZh
                      ? "认证成功，已同步 DashScope 配额与 Artifacts 历史。"
                      : "Authenticated — DashScope quota and Artifacts history synced."}
                  </span>
                </div>
              ) : null}

              <form onSubmit={handleSignIn} noValidate className="space-y-4">
                {authTab === "otp" ? (
                  <>
                    <QwTextField
                      id="qw-login-account"
                      label={isZh ? "手机号或邮箱" : "Mobile Number or Email"}
                      value={account}
                      onChange={(e) => {
                        setAccount(e.target.value);
                        if (accountError) setAccountError(undefined);
                      }}
                      placeholder={isZh ? "13800138000 或 dev@example.com" : "dev@example.com"}
                      error={accountError}
                    />
                    <QwTextField
                      id="qw-login-code"
                      label={isZh ? "验证码" : "Verification Code"}
                      inputMode="numeric"
                      maxLength={6}
                      value={verifyCode}
                      onChange={(e) => {
                        setVerifyCode(e.target.value);
                        if (codeError) setCodeError(undefined);
                      }}
                      placeholder={isZh ? "6 位数字验证码" : "6-digit code"}
                      error={codeError}
                      suffix={
                        <button
                          type="button"
                          disabled={countdown > 0}
                          onClick={handleSendCode}
                          className={`qw-control border-l pl-3 text-[12.5px] font-medium ${
                            countdown > 0
                              ? "cursor-not-allowed opacity-55"
                              : "cursor-pointer hover:opacity-80"
                          }`}
                          style={{
                            borderColor: "var(--qw-border)",
                            color: "var(--qw-primary-text)",
                          }}
                        >
                          {countdown > 0 ? `${countdown}s` : isZh ? "获取验证码" : "Send code"}
                        </button>
                      }
                    />
                  </>
                ) : (
                  <QwTextField
                    id="qw-login-ram"
                    label={isZh ? "阿里云企业 RAM 别名" : "Alibaba Cloud RAM Tenant Alias"}
                    value={ramTenant}
                    onChange={(e) => {
                      setRamTenant(e.target.value);
                      if (accountError) setAccountError(undefined);
                    }}
                    suffix={
                      <span
                        className="font-mono text-[12px]"
                        style={{ color: "var(--qw-ink-muted)" }}
                      >
                        .onaliyun.com
                      </span>
                    }
                    error={accountError}
                    hint={
                      isZh
                        ? "通过企业 SAML/OIDC 单点登录并继承百炼子账号权限"
                        : "Sign in via enterprise SAML/OIDC with scoped DashScope RAM policies"
                    }
                  />
                )}

                <QwButton type="submit" variant="primary" size="lg" className="w-full">
                  {authTab === "ram"
                    ? isZh
                      ? "前往阿里云企业认证"
                      : "Continue with Alibaba Cloud SSO"
                    : isZh
                      ? "登录通义千问"
                      : "Sign In"}
                </QwButton>
              </form>
            </div>

            <div
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[12px]"
              style={{ borderColor: "var(--qw-border)", color: "var(--qw-ink-muted)" }}
            >
              <span>
                {isZh ? "需要配置 API Key 或本地模型端点？" : "Configuring API keys or local weights?"}
              </span>
              <button
                type="button"
                onClick={() => setSurface("dashscope")}
                className="cursor-pointer font-medium underline underline-offset-4 hover:opacity-80"
                style={{ color: "var(--qw-primary-text)" }}
              >
                {isZh ? "打开百炼与部署偏好" : "Open DashScope Prefs"}
              </button>
            </div>
          </QwCard>

          {/* Right Column: Open-Weight & DashScope Context Card */}
          <QwCard className="flex flex-col justify-between space-y-5 p-6">
            <div className="space-y-3">
              <QwBadge tone="brand">Qwen3 · Apache-2.0</QwBadge>
              <h2
                className="text-[17px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--qw-font-display)", color: "var(--qw-ink)" }}
              >
                {isZh ? "云端百炼与本地开源无缝互通" : "Cloud DashScope & Local Weights"}
              </h2>
              <p className="text-[13px] leading-[1.65]" style={{ color: "var(--qw-ink-secondary)" }}>
                {isZh
                  ? "使用同一套 OpenAI 兼容协议与思考预算参数，随时在阿里云百炼与私有 vLLM / Ollama 节点之间切换。"
                  : "Keep one OpenAI-compatible SDK and thinking-budget schema whether targeting DashScope cloud or private vLLM/Ollama nodes."}
              </p>

              <div className="space-y-2.5 pt-1">
                {[
                  {
                    icon: Cloud,
                    zh: "百炼 DashScope 托管 Qwen3-Max / Qwen-VL",
                    en: "Managed Qwen3-Max & Qwen-VL on DashScope",
                  },
                  {
                    icon: Server,
                    zh: "兼容本地 vLLM 与 Ollama 私有化端点",
                    en: "Drop-in local vLLM & Ollama endpoints",
                  },
                  {
                    icon: Lock,
                    zh: "Apache-2.0 权重透明与零留存隐私开关",
                    en: "Apache-2.0 open weights & zero-retention switches",
                  },
                ].map((feature) => (
                  <div key={feature.en} className="flex items-start gap-2.5 text-[12.5px]">
                    <span className="mt-0.5" style={{ color: "var(--qw-primary-text)" }}>
                      <QwIcon icon={feature.icon} size="xs" />
                    </span>
                    <span style={{ color: "var(--qw-ink-body)" }}>
                      {isZh ? feature.zh : feature.en}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <QwButton variant="soft" className="w-full" onClick={() => setSignedIn(true)}>
              {isZh ? "演示一键授权进入工作台" : "Demo Quick Authorize"}
            </QwButton>
          </QwCard>
        </div>
      ) : (
        /* DashScope API Key & Open-Weight Deployment Preferences */
        <div className="mx-auto my-6 w-full max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1
                className="text-[22px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--qw-font-display)" }}
              >
                {isZh ? "DashScope 密钥与模型部署偏好" : "DashScope Keys & Deployment Preferences"}
              </h1>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--qw-ink-muted)" }}>
                {isZh
                  ? "管理阿里云百炼密钥、选择云端或本地推理端点，并配置默认思考预算与隐私边界。"
                  : "Manage DashScope API keys, choose cloud vs. local vLLM/Ollama endpoints, and configure thinking-budget defaults."}
              </p>
            </div>
            <QwBadge tone="success">
              <QwIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "OpenAI 兼容协议就绪" : "Compatible Mode Active"}</span>
            </QwBadge>
          </div>

          {/* 1. DashScope API Keys Card */}
          <QwCard elevated className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[14.5px] font-semibold">
                {isZh ? "DashScope API Key 管理" : "DashScope API Keys"}
              </h2>
              <div className="flex items-center gap-1.5 text-[12px]">
                {(
                  [
                    { id: "cn-beijing", zh: "北京 cn-beijing", en: "Beijing (cn-beijing)" },
                    { id: "intl-sg", zh: "新加坡 intl", en: "Singapore (intl)" },
                  ] as const
                ).map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() => setNewKeyRegion(reg.id)}
                    className="qw-control cursor-pointer px-2.5 py-1 font-mono text-[11px]"
                    style={{
                      borderRadius: "var(--qw-radius-pill)",
                      backgroundColor:
                        newKeyRegion === reg.id
                          ? "var(--qw-primary-soft)"
                          : "var(--qw-bg-surface)",
                      border: `1px solid ${
                        newKeyRegion === reg.id ? "var(--qw-primary-border)" : "var(--qw-border)"
                      }`,
                      color:
                        newKeyRegion === reg.id
                          ? "var(--qw-primary-text)"
                          : "var(--qw-ink-secondary)",
                    }}
                  >
                    {isZh ? reg.zh : reg.en}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleCreateKey} className="flex flex-wrap items-end gap-3">
              <div className="min-w-[220px] flex-1">
                <QwTextField
                  id="qw-new-key"
                  value={newKeyLabel}
                  onChange={(e) => {
                    setNewKeyLabel(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  label={isZh ? "签发新的百炼密钥" : "Issue New DashScope Key"}
                  placeholder={isZh ? "例如：staging-qwen3-coder" : "e.g. staging-qwen3-coder"}
                  error={keyError}
                />
              </div>
              <QwButton type="submit" variant="primary" className="h-10">
                <QwIcon icon={Plus} size="xs" />
                <span>{isZh ? "创建密钥" : "Create Key"}</span>
              </QwButton>
            </form>

            <div className="divide-y" style={{ borderColor: "var(--qw-border)" }}>
              {keys.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                  style={{ borderColor: "var(--qw-border)" }}
                >
                  <div className="flex items-center gap-3">
                    <span style={{ color: "var(--qw-primary-text)" }}>
                      <QwIcon icon={KeyRound} size="sm" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[13.5px] font-medium">{item.label}</span>
                        <QwBadge tone="neutral">{item.region}</QwBadge>
                      </div>
                      <div
                        className="qw-tabular font-mono text-[12px]"
                        style={{ color: "var(--qw-ink-muted)" }}
                      >
                        {item.masked} · {item.createdAt}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <QwButton
                      variant="outline"
                      size="sm"
                      onClick={() => copyValue(item.id, item.masked)}
                    >
                      <QwIcon icon={copiedId === item.id ? Check : Copy} size="xs" />
                      <span>
                        {copiedId === item.id
                          ? isZh
                            ? "已复制"
                            : "Copied"
                          : isZh
                            ? "复制"
                            : "Copy"}
                      </span>
                    </QwButton>
                    <QwButton
                      variant="danger"
                      size="sm"
                      aria-label={isZh ? "吊销密钥" : "Revoke key"}
                      onClick={() => setKeys((prev) => prev.filter((k) => k.id !== item.id))}
                    >
                      <QwIcon icon={Trash2} size="xs" />
                    </QwButton>
                  </div>
                </div>
              ))}
            </div>
          </QwCard>

          {/* 2. Open-Weight Hosting Endpoint Selector */}
          <QwCard elevated className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[14.5px] font-semibold">
                {isZh ? "模型推理托管端点" : "Model Hosting Endpoint"}
              </h2>
              <QwBadge tone="brand">
                <QwIcon icon={Cpu} size="xs" />
                <span>{activeEndpoint.badge}</span>
              </QwBadge>
            </div>

            <div className="grid gap-3 md:grid-cols-3" role="radiogroup">
              {ENDPOINT_OPTIONS.map((opt) => {
                const selected = hostingMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setHostingMode(opt.id)}
                    className="qw-control flex cursor-pointer flex-col justify-between space-y-2.5 p-3.5 text-left"
                    style={{
                      borderRadius: "var(--qw-radius-md)",
                      backgroundColor: selected ? "var(--qw-primary-soft)" : "var(--qw-bg-surface)",
                      border: `1px solid ${
                        selected ? "var(--qw-primary-border)" : "var(--qw-border)"
                      }`,
                    }}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[13.5px] font-semibold"
                          style={{
                            color: selected ? "var(--qw-primary-text)" : "var(--qw-ink)",
                          }}
                        >
                          {opt.title[locale]}
                        </span>
                      </div>
                      <p
                        className="text-[12px] leading-[1.55]"
                        style={{ color: "var(--qw-ink-secondary)" }}
                      >
                        {opt.subtitle[locale]}
                      </p>
                    </div>
                    <div
                      className="truncate font-mono text-[11px]"
                      style={{ color: "var(--qw-ink-muted)" }}
                    >
                      {opt.url}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Copyable Env Snippet */}
            <div
              className="overflow-hidden border"
              style={{
                borderRadius: "var(--qw-radius-md)",
                borderColor: "var(--qw-border)",
                backgroundColor: "var(--qw-bg-code)",
              }}
            >
              <div
                className="flex items-center justify-between border-b px-3.5 py-2 text-[12px]"
                style={{
                  borderColor: "var(--qw-border)",
                  backgroundColor: "var(--qw-bg-code-banner)",
                  color: "var(--qw-ink-secondary)",
                }}
              >
                <span className="font-mono">.env.local</span>
                <button
                  type="button"
                  onClick={() => copyValue("env", envSnippet)}
                  className="qw-control inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-medium"
                  style={{ color: "var(--qw-ink)" }}
                >
                  <QwIcon icon={copiedId === "env" ? Check : Copy} size="xs" />
                  <span>
                    {copiedId === "env" ? (isZh ? "已复制" : "Copied") : isZh ? "复制环境变量" : "Copy env"}
                  </span>
                </button>
              </div>
              <pre
                className="overflow-x-auto p-3.5 text-[12px] leading-[1.6]"
                style={{ fontFamily: "var(--qw-font-mono)", color: "var(--qw-ink)" }}
              >
                <code>{envSnippet}</code>
              </pre>
            </div>
          </QwCard>

          {/* 3. Default Thinking Budget & Apache-2.0 Privacy Controls */}
          <div className="grid gap-5 md:grid-cols-2">
            <QwCard elevated className="space-y-3">
              <h2 className="text-[14.5px] font-semibold">
                {isZh ? "默认思考预算" : "Default Thinking Budget"}
              </h2>
              <p className="text-[12.5px] leading-[1.55]" style={{ color: "var(--qw-ink-muted)" }}>
                {isZh
                  ? "应用于新建会话与 Qwen3-Coder 自动化任务，单次对话仍可随时覆盖。"
                  : "Applied to fresh threads and Qwen3-Coder sessions; overridable per prompt."}
              </p>
              <QwThinkingBudgetSlider
                locale={locale}
                value={defaultBudget}
                onChange={setDefaultBudget}
              />
            </QwCard>

            <QwCard elevated className="space-y-4">
              <h2 className="text-[14.5px] font-semibold">
                {isZh ? "Apache-2.0 隐私与沙箱边界" : "Apache-2.0 Privacy Controls"}
              </h2>
              <QwSwitch
                checked={zeroRetention}
                onChange={setZeroRetention}
                label={isZh ? "禁止会话数据进入云端训练" : "Exclude chats from model training"}
                description={
                  isZh
                    ? "对话与代码片段仅用于当前工作区同步，不参与后续语料微调"
                    : "Threads and code snippets stay scoped to your workspace only"
                }
              />
              <div className="border-t pt-3.5" style={{ borderColor: "var(--qw-border)" }}>
                <QwSwitch
                  checked={preferLocalWeights}
                  onChange={(next) => {
                    setPreferLocalWeights(next);
                    if (next && hostingMode === "dashscope") setHostingMode("vllm");
                  }}
                  label={isZh ? "敏感仓库优先路由至本地开源权重" : "Route private repos to local weights"}
                  description={
                    isZh
                      ? "检测到私有仓库上下文时自动切换至本地 vLLM / Ollama 节点"
                      : "Automatically switch to local vLLM/Ollama when private repo context is attached"
                  }
                />
              </div>
              <div className="border-t pt-3.5" style={{ borderColor: "var(--qw-border)" }}>
                <QwSwitch
                  checked={sandboxArtifacts}
                  onChange={setSandboxArtifacts}
                  label={isZh ? "Artifacts 渲染沙箱零外链策略" : "Strict zero-egress Artifacts sandbox"}
                  description={
                    isZh
                      ? "预览交互式 HTML 时拦截外部脚本与未授权网络请求"
                      : "Block external network requests inside live HTML Artifact previews"
                  }
                />
              </div>
            </QwCard>
          </div>
        </div>
      )}

      {/* Quiet Footer */}
      <footer className="pt-4 text-center text-[11.5px]" style={{ color: "var(--qw-ink-muted)" }}>
        {isZh
          ? "通义千问 Qwen · Apache-2.0 开源生态与百炼工作台"
          : "Qwen · Apache-2.0 Open Weights & DashScope Studio"}
      </footer>
    </div>
  );
}
