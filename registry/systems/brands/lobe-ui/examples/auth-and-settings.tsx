import {
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  KeyRound,
  Server,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import * as React from "react";
import {
  LobeBadge,
  LobeButton,
  LobeCard,
  LobeIcon,
  LobeSwitch,
  LobeTextField,
  PRISM_MODELS,
  PrismChatMark,
} from "../primitives";

interface ProviderSpec {
  id: "prism" | "anthropic" | "gemini" | "ollama";
  name: string;
  keyPrefix: string;
  defaultKey: string;
  defaultEndpoint: string;
  latencyMs: number;
  models: string[];
  local?: boolean;
}

const PROVIDERS: ProviderSpec[] = [
  {
    id: "prism",
    name: "Prism Gateway",
    keyPrefix: "sk-prism-",
    defaultKey: "sk-prism-live-94f2a81c0e",
    defaultEndpoint: "https://api.prismchat.example/v1",
    latencyMs: 142,
    models: ["prism-4.5-pro", "prism-reason-r2", "prism-flash-mini"],
  },
  {
    id: "anthropic",
    name: "Claude Relay",
    keyPrefix: "sk-ant-",
    defaultKey: "sk-ant-api03-8812d9e410",
    defaultEndpoint: "https://relay.prismchat.example/anthropic",
    latencyMs: 196,
    models: ["claude-sonnet-4", "claude-opus-4", "claude-haiku"],
  },
  {
    id: "gemini",
    name: "Gemini Vertex",
    keyPrefix: "AIza",
    defaultKey: "AIzaSyD4PrismEdge99201a",
    defaultEndpoint: "https://generativelanguage.example/v1beta",
    latencyMs: 168,
    models: ["gemini-2.5-pro", "gemini-2.5-flash"],
  },
  {
    id: "ollama",
    name: "Ollama Local",
    keyPrefix: "local-",
    defaultKey: "local-ollama-no-key-needed",
    defaultEndpoint: "https://ollama.local.prismchat.example",
    latencyMs: 24,
    models: ["qwen3:32b", "deepseek-r1:14b", "llama3.3:70b"],
    local: true,
  },
];

export default function LobeAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [providerId, setProviderId] = React.useState<ProviderSpec["id"]>("prism");
  const activeProvider = PROVIDERS.find((p) => p.id === providerId) ?? PROVIDERS[0];

  const [apiKey, setApiKey] = React.useState(PROVIDERS[0].defaultKey);
  const [endpoint, setEndpoint] = React.useState(PROVIDERS[0].defaultEndpoint);
  const [showKey, setShowKey] = React.useState(false);
  const [apiKeyError, setApiKeyError] = React.useState<string | null>(null);
  const [endpointError, setEndpointError] = React.useState<string | null>(null);
  const [verifying, setVerifying] = React.useState(false);
  const [verifiedProviders, setVerifiedProviders] = React.useState<Record<string, string>>({
    ollama: isZh ? "本地回环在线 (24ms)" : "Local loopback online (24ms)",
  });

  const [fallbackModel, setFallbackModel] = React.useState(PRISM_MODELS[2].id);
  const [prefs, setPrefs] = React.useState({
    streamMarkdown: true,
    localEncrypt: true,
    autoTitle: true,
    zeroRetention: false,
  });

  const selectProvider = (next: ProviderSpec) => {
    setProviderId(next.id);
    setApiKey(next.defaultKey);
    setEndpoint(next.defaultEndpoint);
    setApiKeyError(null);
    setEndpointError(null);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!apiKey.trim().startsWith(activeProvider.keyPrefix) || apiKey.trim().length < 16) {
      setApiKeyError(
        isZh
          ? `密钥格式无效：必须以 ${activeProvider.keyPrefix} 开头且长度不少于 16 位。`
          : `Invalid key format: must begin with ${activeProvider.keyPrefix} and contain at least 16 characters.`
      );
      hasErr = true;
    } else {
      setApiKeyError(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(endpoint.trim())) {
      setEndpointError(
        isZh
          ? "请输入有效的 HTTPS 网关地址（例如 https://api.prismchat.example/v1）。"
          : "Enter a valid HTTPS gateway URL (e.g. https://api.prismchat.example/v1)."
      );
      hasErr = true;
    } else {
      setEndpointError(null);
    }

    if (hasErr) {
      setVerifiedProviders((prev) => {
        const next = { ...prev };
        delete next[activeProvider.id];
        return next;
      });
      return;
    }

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setVerifiedProviders((prev) => ({
        ...prev,
        [activeProvider.id]: isZh
          ? `刚刚通过握手测试 (${activeProvider.latencyMs}ms)`
          : `Handshake verified (${activeProvider.latencyMs}ms)`,
      }));
    }, 380);
  };

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const verifiedAt = verifiedProviders[activeProvider.id] ?? null;

  return (
    <div
      style={{
        backgroundColor: "var(--lbe-bg-canvas)",
        color: "var(--lbe-ink)",
        fontFamily: "var(--lbe-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Multi-Provider Service Rail */}
        <LobeCard surface="panel" className="min-w-0 space-y-3 p-4 lg:col-span-3">
          <div className="flex items-center gap-2 px-1">
            <PrismChatMark className="h-5 w-5" />
            <span
              style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
              className="text-[11px] uppercase tracking-[0.08em]"
            >
              {isZh ? "模型服务商" : "PROVIDERS"}
            </span>
          </div>
          <div className="space-y-1.5">
            {PROVIDERS.map((prov) => {
              const active = prov.id === activeProvider.id;
              const isReady = Boolean(verifiedProviders[prov.id]);
              return (
                <button
                  key={prov.id}
                  type="button"
                  onClick={() => selectProvider(prov)}
                  style={{
                    backgroundColor: active ? "var(--lbe-bg-card)" : "transparent",
                    border: active ? "1px solid var(--lbe-border-strong)" : "1px solid transparent",
                    borderRadius: "var(--lbe-radius-sm)",
                  }}
                  className="lbe-btn-motion lbe-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-semibold">
                      <LobeIcon icon={prov.local ? Server : Cpu} size="xs" />
                      <span className="truncate">{prov.name}</span>
                    </div>
                    <div
                      style={{ color: "var(--lbe-ink-muted)", fontFamily: "var(--lbe-font-mono)" }}
                      className="lbe-tabular mt-0.5 text-[10px]"
                    >
                      {prov.models.length} {isZh ? "个模型" : "models"} · {prov.latencyMs}ms
                    </div>
                  </div>
                  <span
                    style={{
                      backgroundColor: isReady ? "var(--lbe-positive)" : "var(--lbe-border-strong)",
                    }}
                    className="h-2 w-2 shrink-0 rounded-full"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </LobeCard>

        {/* Center: Provider API Key Vault with real validation */}
        <LobeCard surface="card" elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div
                style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                className="text-[11px] uppercase tracking-[0.1em]"
              >
                {activeProvider.name}
              </div>
              <h1
                style={{ fontFamily: "var(--lbe-font-display)" }}
                className="text-lg font-semibold tracking-[-0.025em]"
              >
                {isZh ? "模型网关鉴权与连通测试" : "Gateway Credentials & Health Check"}
              </h1>
            </div>
            <LobeBadge tone={verifiedAt ? "positive" : "neutral"} dot>
              {verifiedAt ? (isZh ? "已鉴权" : "Verified") : isZh ? "待验证" : "Pending"}
            </LobeBadge>
          </div>

          <form onSubmit={handleVerify} noValidate className="space-y-4">
            <LobeTextField
              id="lbe-api-key"
              label={`${activeProvider.name} API Key`}
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                if (apiKeyError) setApiKeyError(null);
              }}
              mono
              placeholder={`${activeProvider.keyPrefix}...`}
              error={apiKeyError}
              hint={
                isZh
                  ? `密钥仅保存在本地加密区，需以 ${activeProvider.keyPrefix} 开头。`
                  : `Encrypted locally in browser storage; prefix must match ${activeProvider.keyPrefix}.`
              }
              trailing={
                <button
                  type="button"
                  onClick={() => setShowKey((s) => !s)}
                  aria-label={
                    showKey ? (isZh ? "隐藏密钥" : "Hide key") : isZh ? "显示密钥" : "Show key"
                  }
                  style={{ color: "var(--lbe-ink-muted)" }}
                  className="lbe-focus-ring cursor-pointer rounded p-1"
                >
                  <LobeIcon icon={showKey ? EyeOff : Eye} size="xs" />
                </button>
              }
            />

            <LobeTextField
              id="lbe-gateway-url"
              label={isZh ? "自定义代理网关 URL" : "Custom Gateway Base URL"}
              type="url"
              value={endpoint}
              onChange={(e) => {
                setEndpoint(e.target.value);
                if (endpointError) setEndpointError(null);
              }}
              mono
              placeholder={activeProvider.defaultEndpoint}
              error={endpointError}
            />

            {/* Enabled Model Chips for Active Provider */}
            <div className="space-y-1.5">
              <div style={{ color: "var(--lbe-ink-secondary)" }} className="text-xs font-medium">
                {isZh ? "已启用模型路由" : "Enabled Model Routes"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeProvider.models.map((slug) => (
                  <span
                    key={slug}
                    style={{
                      backgroundColor: "var(--lbe-bg-subtle)",
                      border: "1px solid var(--lbe-border)",
                      fontFamily: "var(--lbe-font-mono)",
                      borderRadius: "var(--lbe-radius-xs)",
                    }}
                    className="px-2 py-1 text-[11px]"
                  >
                    {slug}
                  </span>
                ))}
              </div>
            </div>

            {verifiedAt ? (
              <div
                style={{
                  backgroundColor: "var(--lbe-positive-soft)",
                  border: "1px solid var(--lbe-border)",
                  color: "var(--lbe-positive-ink)",
                  borderRadius: "var(--lbe-radius-sm)",
                }}
                className="flex items-center gap-2 px-3 py-2.5 text-xs font-medium"
              >
                <LobeIcon icon={CheckCircle2} size="sm" />
                <span>{verifiedAt}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <LobeButton type="submit" variant="primary" loading={verifying}>
                <LobeIcon icon={KeyRound} size="xs" />
                <span>
                  {verifying
                    ? isZh
                      ? "校验握手中…"
                      : "Verifying…"
                    : isZh
                      ? "保存并测试连通"
                      : "Save & Check"}
                </span>
              </LobeButton>
              <LobeButton
                variant="secondary"
                onClick={() => {
                  setApiKey("invalid-token");
                  setEndpoint("http://insecure-local");
                }}
              >
                <span>{isZh ? "测试错误态" : "Test Invalid"}</span>
              </LobeButton>
            </div>
          </form>
        </LobeCard>

        {/* Right: Routing & Privacy Settings */}
        <LobeCard surface="panel" className="min-w-0 space-y-4 p-5 lg:col-span-4">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <LobeIcon icon={Sliders} size="sm" />
              <span>{isZh ? "路由与隐私偏好" : "Routing & Privacy"}</span>
            </div>
            <LobeIcon icon={ShieldCheck} size="sm" className="text-[var(--lbe-positive)]" />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="lbe-fallback-model"
              style={{ color: "var(--lbe-ink-secondary)" }}
              className="block text-xs font-medium"
            >
              {isZh ? "限流自动回退模型" : "Rate-Limit Fallback Model"}
            </label>
            <select
              id="lbe-fallback-model"
              value={fallbackModel}
              onChange={(e) => setFallbackModel(e.target.value)}
              style={{
                backgroundColor: "var(--lbe-bg-card)",
                border: "1px solid var(--lbe-border-strong)",
                color: "var(--lbe-ink)",
                borderRadius: "var(--lbe-radius-sm)",
              }}
              className="lbe-focus-ring w-full px-3 py-2 text-xs outline-none"
            >
              {PRISM_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label} ({m.latencyMs}ms)
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  key: "streamMarkdown",
                  title: { zh: "增量 Markdown 渲染", en: "Incremental Markdown" },
                  desc: {
                    zh: "逐词节流输出代码块与公式，减少版面跳动。",
                    en: "Throttle code fences and math blocks cleanly.",
                  },
                },
                {
                  key: "localEncrypt",
                  title: { zh: "本地 IndexedDB 静态加密", en: "Local IndexedDB Encryption" },
                  desc: {
                    zh: "使用设备派生密钥加密历史会话与工具轨迹。",
                    en: "Encrypt session histories with a device-bound key.",
                  },
                },
                {
                  key: "autoTitle",
                  title: { zh: "首轮自动生成会话标题", en: "Auto-Summarize Titles" },
                  desc: {
                    zh: "调用轻量模型提炼简洁侧栏会话标题。",
                    en: "Use the low-latency tier to name threads.",
                  },
                },
                {
                  key: "zeroRetention",
                  title: { zh: "零留存无痕模式", en: "Zero-Retention Ephemeral" },
                  desc: {
                    zh: "关闭页面后自动销毁上下文，不写入缓存。",
                    en: "Purge conversation state on tab close.",
                  },
                },
              ] as const
            ).map((item) => (
              <div
                key={item.key}
                style={{
                  backgroundColor: "var(--lbe-bg-card)",
                  border: "1px solid var(--lbe-border)",
                  borderRadius: "var(--lbe-radius-sm)",
                }}
                className="flex items-start justify-between gap-3 p-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-medium">{item.title[locale]}</div>
                  <div style={{ color: "var(--lbe-ink-muted)" }} className="text-[11px]">
                    {item.desc[locale]}
                  </div>
                </div>
                <LobeSwitch
                  checked={prefs[item.key]}
                  onCheckedChange={() => togglePref(item.key)}
                  label={item.title[locale]}
                />
              </div>
            ))}
          </div>
        </LobeCard>
      </div>
    </div>
  );
}
