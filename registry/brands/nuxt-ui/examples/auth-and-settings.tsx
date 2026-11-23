import { KeyRound, Lock, ShieldCheck, Trash2 } from "lucide-react";
import * as React from "react";
import {
  NuxtAlert,
  NuxtBadge,
  NuxtButton,
  NuxtCard,
  NuxtInput,
  NuxtSwitch,
  NuxtTabs,
  VervePrismMark,
} from "../primitives";

type AuthTab = "token" | "email";

interface ApiKeyRow {
  id: string;
  name: string;
  prefix: string;
  scope: string;
  lastUsed: { zh: string; en: string };
  revoked: boolean;
}

const INITIAL_KEYS: ApiKeyRow[] = [
  {
    id: "k-ci",
    name: "GitHub Actions · Nitro CI",
    prefix: "vk_live_94f2…",
    scope: "edge:publish",
    lastUsed: { zh: "8 分钟前", en: "8m ago" },
    revoked: false,
  },
  {
    id: "k-preview",
    name: "PR Preview Bot",
    prefix: "vk_prev_31c8…",
    scope: "preview:write",
    lastUsed: { zh: "2 小时前", en: "2h ago" },
    revoked: false,
  },
  {
    id: "k-cli",
    name: "Local Dev CLI · MacBook",
    prefix: "vk_dev_7e10…",
    scope: "tokens:read",
    lastUsed: { zh: "昨天", en: "Yesterday" },
    revoked: false,
  },
];

export default function NuxtUiAuthSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<AuthTab>("token");
  const [tokenInput, setTokenInput] = React.useState("vk_live_aurora_2026");
  const [emailInput, setEmailInput] = React.useState("lin.chen@vervekit.example");
  const [fieldError, setFieldError] = React.useState<string | undefined>(undefined);
  const [signedInUser, setSignedInUser] = React.useState<string | null>(null);
  const [darkDefault, setDarkDefault] = React.useState(true);
  const [auroraGlow, setAuroraGlow] = React.useState(true);
  const [focusTrap, setFocusTrap] = React.useState(true);
  const [keys, setKeys] = React.useState<ApiKeyRow[]>(INITIAL_KEYS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "token") {
      if (!tokenInput.trim().startsWith("vk_")) {
        setFieldError(
          isZh
            ? "Deploy Token 必须以 vk_ 前缀开头（例如 vk_live_...）。"
            : "Deploy Token must start with the vk_ prefix (e.g. vk_live_...)."
        );
        return;
      }
      setFieldError(undefined);
      setSignedInUser(tokenInput.trim());
    } else {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim())) {
        setFieldError(
          isZh ? "请输入有效的团队工作邮箱地址。" : "Enter a valid workspace email address."
        );
        return;
      }
      setFieldError(undefined);
      setSignedInUser(emailInput.trim());
    }
  };

  const toggleRevoke = (id: string) => {
    setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, revoked: !k.revoked } : k)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nux-bg-canvas)",
        color: "var(--nux-ink)",
        fontFamily: "var(--nux-font-sans)",
      }}
      className={`min-h-full w-full overflow-x-hidden ${auroraGlow ? "nux-aurora-hero" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <VervePrismMark className="h-8 w-8" />
            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight sm:text-xl">
                {isZh ? "工作区鉴权与极光主题策略" : "Workspace Auth & Theme Governance"}
              </h1>
              <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs sm:text-sm">
                {isZh
                  ? "支持 Deploy Token / 工作邮箱双模鉴权、全局极光策略开关与 API 密钥即时吊销。"
                  : "Dual-mode Deploy Token and email auth paired with aurora theme policies and key revocation."}
              </p>
            </div>
          </div>
          <NuxtBadge tone="emerald" variant="subtle">
            <ShieldCheck size={12} />
            {isZh ? "Zero-Trust 边缘密钥" : "Zero-Trust Edge Keys"}
          </NuxtBadge>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Dual-Mode Sign-In Card */}
          <NuxtCard variant="spotlight" className="space-y-4 p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Lock size={15} style={{ color: "var(--nux-primary-ink)" }} />
                <h2 className="text-base font-bold">
                  {isZh ? "登录 VerveKit 控制台" : "Sign In to VerveKit"}
                </h2>
              </div>
              <NuxtTabs
                ariaLabel={isZh ? "登录方式" : "Sign-in method"}
                value={authTab}
                onChange={(next) => {
                  setAuthTab(next);
                  setFieldError(undefined);
                }}
                options={[
                  { value: "token", label: isZh ? "部署令牌" : "Deploy Token" },
                  { value: "email", label: isZh ? "工作邮箱" : "Work Email" },
                ]}
              />
            </div>

            {signedInUser && (
              <NuxtAlert
                tone="success"
                title={isZh ? "会话校验已通过" : "Session Verified"}
                description={
                  isZh
                    ? `已签发短期边缘凭证：${signedInUser}（作用域 edge:publish）。`
                    : `Short-lived edge session issued for ${signedInUser} (scope: edge:publish).`
                }
              />
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {authTab === "token" ? (
                <NuxtInput
                  label={isZh ? "Deploy Token (需以 vk_ 开头)" : "Deploy Token (vk_ prefix)"}
                  value={tokenInput}
                  onChange={(e) => setTokenInput(e.target.value)}
                  error={fieldError}
                  hint={
                    isZh
                      ? "清空前缀 vk_ 后提交可预览高对比 aria-invalid 表单错误反馈。"
                      : "Remove the vk_ prefix and submit to preview accessible aria-invalid validation."
                  }
                />
              ) : (
                <NuxtInput
                  label={isZh ? "团队工作邮箱" : "Team Work Email"}
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  error={fieldError}
                  hint={
                    isZh
                      ? "我们将向该地址发送一次性 Magic Link 校验码。"
                      : "We will dispatch a single-use Magic Link verification code."
                  }
                />
              )}

              <div className="flex flex-wrap items-center gap-2">
                <NuxtButton type="submit" variant="solid" size="md">
                  <KeyRound size={14} />
                  {isZh ? "验证并签发凭证" : "Verify & Sign In"}
                </NuxtButton>
                <NuxtButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => {
                    setSignedInUser(null);
                    setFieldError(undefined);
                  }}
                >
                  {isZh ? "重置状态" : "Reset"}
                </NuxtButton>
              </div>
            </form>
          </NuxtCard>

          {/* Right: Theme Policy & API Key Audit Table */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <NuxtCard variant="surface" className="space-y-4 p-5">
              <h2 className="text-base font-bold">
                {isZh ? "全局主题与无障碍策略 (app.config)" : "Global Theme & A11y Policy"}
              </h2>
              <div className="space-y-3.5">
                <NuxtSwitch
                  checked={darkDefault}
                  onChange={setDarkDefault}
                  label={isZh ? "默认午夜蓝板岩暗色模式" : "Default Midnight Slate Dark Mode"}
                  description={
                    isZh
                      ? "新成员首次进入文档与控制台时优先采用 #020420 暗夜主题。"
                      : "Serve #020420 midnight dark mode first to newly onboarded developers."
                  }
                />
                <NuxtSwitch
                  checked={auroraGlow}
                  onChange={setAuroraGlow}
                  label={isZh ? "顶部翡翠径向极光层" : "Luminous Emerald Top-Glow"}
                  description={
                    isZh
                      ? "在主视觉顶部渲染克制低透明翡翠光晕，关闭后切换为纯平发丝线模式。"
                      : "Render subtle emerald top-glow on headers; disable for flat hairline mode."
                  }
                />
                <NuxtSwitch
                  checked={focusTrap}
                  onChange={setFocusTrap}
                  label={isZh ? "Reka UI 模态焦点锁定" : "Reka UI Dialog Focus Trap"}
                  description={
                    isZh
                      ? "打开 ⌘K 命令面板时强制锁定 Tab 焦点循环并显示双偏移翡翠焦点环。"
                      : "Enforce Tab focus containment and dual-offset emerald focus rings inside modals."
                  }
                />
              </div>
            </NuxtCard>

            <NuxtCard variant="surface" className="overflow-hidden">
              <div
                style={{ borderColor: "var(--nux-border)" }}
                className="flex items-center justify-between border-b px-4 py-3"
              >
                <h2 className="text-sm font-bold">
                  {isZh ? "团队 API 密钥审计" : "Team API Key Audit"}
                </h2>
                <NuxtBadge tone="neutral" variant="subtle">
                  {keys.filter((k) => !k.revoked).length} {isZh ? "活跃" : "Active"}
                </NuxtBadge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--nux-bg-subtle)",
                        borderColor: "var(--nux-border)",
                        color: "var(--nux-ink-muted)",
                      }}
                      className="border-b"
                    >
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "密钥名称" : "Key Name"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "作用域" : "Scope"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "状态" : "State"}
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">
                        {isZh ? "操作" : "Action"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {keys.map((item) => (
                      <tr
                        key={item.id}
                        style={{ borderColor: "var(--nux-border)" }}
                        className="border-b last:border-b-0"
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="font-semibold">{item.name}</div>
                          <div
                            style={{
                              color: "var(--nux-ink-muted)",
                              fontFamily: "var(--nux-font-mono)",
                            }}
                            className="text-[11px]"
                          >
                            {item.prefix} · {isZh ? item.lastUsed.zh : item.lastUsed.en}
                          </div>
                        </td>
                        <td
                          style={{ fontFamily: "var(--nux-font-mono)" }}
                          className="px-4 py-3 text-xs whitespace-nowrap"
                        >
                          {item.scope}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          {item.revoked ? (
                            <NuxtBadge tone="danger" variant="subtle">
                              {isZh ? "已吊销" : "Revoked"}
                            </NuxtBadge>
                          ) : (
                            <NuxtBadge tone="emerald" variant="subtle">
                              {isZh ? "生效中" : "Active"}
                            </NuxtBadge>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <NuxtButton
                            variant={item.revoked ? "subtle" : "danger"}
                            size="xs"
                            onClick={() => toggleRevoke(item.id)}
                          >
                            {!item.revoked && <Trash2 size={12} />}
                            {item.revoked ? (isZh ? "恢复" : "Restore") : isZh ? "吊销" : "Revoke"}
                          </NuxtButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </NuxtCard>
          </div>
        </div>
      </div>
    </div>
  );
}
