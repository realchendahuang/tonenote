import { CheckCircle2, Eye, EyeOff, KeyRound, ShieldCheck, Sliders } from "lucide-react";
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

export default function LobeAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [apiKey, setApiKey] = React.useState("sk-prism-live-94f2a81c0e");
  const [endpoint, setEndpoint] = React.useState("https://api.prismchat.example/v1");
  const [showKey, setShowKey] = React.useState(false);
  const [apiKeyError, setApiKeyError] = React.useState<string | null>(null);
  const [endpointError, setEndpointError] = React.useState<string | null>(null);
  const [verifying, setVerifying] = React.useState(false);
  const [verifiedAt, setVerifiedAt] = React.useState<string | null>(null);

  const [fallbackModel, setFallbackModel] = React.useState(PRISM_MODELS[2].id);
  const [prefs, setPrefs] = React.useState({
    streamMarkdown: true,
    localEncrypt: true,
    autoTitle: true,
    zeroRetention: false,
  });

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    let hasErr = false;

    if (!apiKey.trim().startsWith("sk-prism-") || apiKey.trim().length < 18) {
      setApiKeyError(
        isZh
          ? "密钥格式无效：必须以 sk-prism- 开头且长度不少于 18 位。"
          : "Invalid key format: must begin with sk-prism- and contain at least 18 characters."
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
      setVerifiedAt(null);
      return;
    }

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setVerifiedAt(isZh ? "刚刚通过握手测试 (142ms)" : "Handshake verified (142ms)");
    }, 420);
  };

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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
        {/* Left: Provider API Key Vault with real validation */}
        <LobeCard surface="card" elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <PrismChatMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                  className="text-[11px] uppercase tracking-[0.1em]"
                >
                  {isZh ? "本地密钥托管" : "PROVIDER KEY VAULT"}
                </span>
              </div>
              <h1 className="text-xl font-semibold tracking-[-0.025em]">
                {isZh ? "模型网关鉴权与密钥校验" : "Gateway Credentials & Key Verification"}
              </h1>
            </div>
            <LobeBadge tone={verifiedAt ? "positive" : "neutral"} dot>
              {verifiedAt ? (isZh ? "已鉴权" : "Verified") : isZh ? "待验证" : "Pending"}
            </LobeBadge>
          </div>

          <form onSubmit={handleVerify} noValidate className="space-y-4">
            <LobeTextField
              id="lbe-api-key"
              label={isZh ? "Prism Gateway API 密钥" : "Prism Gateway API Key"}
              type={showKey ? "text" : "password"}
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                if (apiKeyError) setApiKeyError(null);
              }}
              mono
              placeholder="sk-prism-live-..."
              error={apiKeyError}
              hint={
                isZh
                  ? "密钥仅保存在浏览器本地加密区，可尝试清空或修改前缀触发报错。"
                  : "Stored locally in encrypted browser storage; clear or alter prefix to test error state."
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
              placeholder="https://api.prismchat.example/v1"
              error={endpointError}
            />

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

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <LobeButton type="submit" variant="primary" loading={verifying}>
                <LobeIcon icon={KeyRound} size="xs" />
                <span>
                  {verifying
                    ? isZh
                      ? "校验握手中…"
                      : "Verifying…"
                    : isZh
                      ? "保存并校验连通性"
                      : "Save & Verify Key"}
                </span>
              </LobeButton>
              <LobeButton
                variant="secondary"
                onClick={() => {
                  setApiKey("invalid-token");
                  setEndpoint("http://insecure-local");
                }}
              >
                <span>{isZh ? "填入错误样例" : "Test Invalid Input"}</span>
              </LobeButton>
            </div>
          </form>
        </LobeCard>

        {/* Right: Routing & Privacy Settings */}
        <LobeCard surface="panel" className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <LobeIcon icon={Sliders} size="sm" />
              <span>{isZh ? "推理路由与隐私偏好" : "Routing & Privacy Preferences"}</span>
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
                  title: { zh: "增量 Markdown 渲染", en: "Incremental Markdown Streaming" },
                  desc: {
                    zh: "逐词节流输出代码块与公式，减少版面跳动。",
                    en: "Throttle code fences and LaTeX blocks to eliminate layout jitter.",
                  },
                },
                {
                  key: "localEncrypt",
                  title: { zh: "本地 IndexedDB 静态加密", en: "Local IndexedDB Encryption" },
                  desc: {
                    zh: "使用设备派生密钥加密历史会话与工具轨迹。",
                    en: "Encrypt session histories and tool traces with a device-bound key.",
                  },
                },
                {
                  key: "autoTitle",
                  title: { zh: "首轮自动生成会话标题", en: "Auto-Summarize Session Titles" },
                  desc: {
                    zh: "调用轻量模型提炼 8 字以内侧栏会话标题。",
                    en: "Use the low-latency tier to name threads automatically.",
                  },
                },
                {
                  key: "zeroRetention",
                  title: { zh: "零留存无痕模式", en: "Zero-Retention Ephemeral Mode" },
                  desc: {
                    zh: "关闭页面后自动销毁上下文，不写入本地缓存。",
                    en: "Purge conversation state on tab close without local caching.",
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
