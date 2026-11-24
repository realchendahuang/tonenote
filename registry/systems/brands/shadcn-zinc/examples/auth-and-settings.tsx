import { Check, KeyRound, Mail, Settings2, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  RegistryKitMark,
  ShadcnAlert,
  ShadcnBadge,
  ShadcnButton,
  ShadcnCard,
  ShadcnInput,
  ShadcnSeparator,
  ShadcnSwitch,
  ShadcnTabs,
} from "../primitives";

export default function ShadcnAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authMode, setAuthMode] = React.useState<"email" | "passkey">("email");
  const [email, setEmail] = React.useState("engineer@registrykit.demo");
  const [passkeyCode, setPasskeyCode] = React.useState("rk_zinc_8842");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [signedIn, setSignedIn] = React.useState(false);

  const [stylePreset, setStylePreset] = React.useState<"new-york" | "default">("new-york");
  const [radiusRem, setRadiusRem] = React.useState<"0.375rem" | "0.5rem">("0.5rem");
  const [cssVars, setCssVars] = React.useState(true);
  const [rsc, setRsc] = React.useState(true);
  const [saved, setSaved] = React.useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === "email" && !email.includes("@")) {
      setErrorMsg(
        isZh ? "请输入有效的工作邮箱地址（包含 @）。" : "Enter a valid work email address."
      );
      setSignedIn(false);
      return;
    }
    if (authMode === "passkey" && !passkeyCode.startsWith("rk_")) {
      setErrorMsg(
        isZh
          ? "Registry 密钥须以 rk_ 开头（例如 rk_zinc_8842）。"
          : "Registry passkeys must start with rk_ (e.g. rk_zinc_8842)."
      );
      setSignedIn(false);
      return;
    }
    setErrorMsg(null);
    setSignedIn(true);
  };

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1400);
  };

  const configJson = JSON.stringify(
    {
      style: stylePreset,
      rsc,
      tailwind: {
        baseColor: "zinc",
        cssVariables: cssVars,
        radius: radiusRem,
      },
    },
    null,
    2
  );

  return (
    <div
      style={{
        backgroundColor: "var(--shd-bg-subtle)",
        color: "var(--shd-ink)",
        fontFamily: "var(--shd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{ backgroundColor: "var(--shd-bg)", borderColor: "var(--shd-border)" }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <RegistryKitMark className="h-6 w-6" />
            <span className="text-sm font-semibold">
              {isZh ? "极简登录与 components.json 配置" : "Minimal Auth & components.json"}
            </span>
          </div>
          <ShadcnBadge variant="secondary">baseColor: zinc</ShadcnBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Minimalist Zinc Auth Card */}
          <ShadcnCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="inline-flex items-center gap-1.5 text-base font-semibold tracking-[-0.02em]">
                <ShieldCheck size={16} style={{ color: "var(--shd-ink)" }} />
                <span>{isZh ? "登录组件仓库" : "Sign in to Registry"}</span>
              </h1>
              <ShadcnTabs
                ariaLabel="Auth method"
                value={authMode}
                onChange={(next) => {
                  setAuthMode(next);
                  setErrorMsg(null);
                  setSignedIn(false);
                }}
                options={[
                  { value: "email", label: isZh ? "邮箱" : "Email" },
                  { value: "passkey", label: isZh ? "密钥" : "Passkey" },
                ]}
              />
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              {authMode === "email" ? (
                <ShadcnInput
                  label={isZh ? "团队工作邮箱" : "Work Email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? "我们将向该地址发送一次性无密码登录链接。"
                      : "We will send a single-use magic sign-in link."
                  }
                />
              ) : (
                <ShadcnInput
                  label={isZh ? "CLI 访问密钥" : "CLI Passkey Token"}
                  value={passkeyCode}
                  onChange={(e) => setPasskeyCode(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? "以 rk_ 开头，用于私有 Registry 积木拉取。"
                      : "Prefixed with rk_ for private registry installs."
                  }
                />
              )}

              <ShadcnButton type="submit" variant="default" size="md" className="w-full">
                {authMode === "email" ? <Mail size={14} /> : <KeyRound size={14} />}
                <span>{isZh ? "继续登录" : "Continue"}</span>
              </ShadcnButton>
            </form>

            {signedIn && (
              <ShadcnAlert tone="success" title={isZh ? "身份校验通过" : "Session Authenticated"}>
                {isZh
                  ? `已以 ${authMode === "email" ? email : passkeyCode} 接入 Zinc 私有积木源。`
                  : `Connected to private Zinc block registry as ${authMode === "email" ? email : passkeyCode}.`}
              </ShadcnAlert>
            )}
          </ShadcnCard>

          {/* Right: Live components.json Configurator */}
          <ShadcnCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold tracking-[-0.02em]">
                <Settings2 size={16} style={{ color: "var(--shd-ink)" }} />
                <span>components.json</span>
              </h2>
              <ShadcnButton variant="outline" size="xs" onClick={handleSave}>
                {saved ? <Check size={12} /> : null}
                <span>
                  {saved ? (isZh ? "已保存" : "Saved") : isZh ? "保存配置" : "Save Config"}
                </span>
              </ShadcnButton>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium">{isZh ? "组件风格" : "Style Preset"}</span>
              <ShadcnTabs
                ariaLabel="Style preset"
                value={stylePreset}
                onChange={setStylePreset}
                options={[
                  { value: "new-york", label: "new-york" },
                  { value: "default", label: "default" },
                ]}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium">{isZh ? "圆角基准" : "Base Radius"}</span>
              <ShadcnTabs
                ariaLabel="Radius rem"
                value={radiusRem}
                onChange={setRadiusRem}
                options={[
                  { value: "0.375rem", label: "0.375rem (6px)" },
                  { value: "0.5rem", label: "0.5rem (8px)" },
                ]}
              />
            </div>

            <ShadcnSeparator />

            <ShadcnSwitch
              checked={cssVars}
              onChange={setCssVars}
              label={isZh ? "使用语义 CSS 变量（cssVariables）" : "Semantic CSS Variables"}
              description={
                isZh
                  ? "推荐开启以支持浅色与深色模式无缝切换。"
                  : "Recommended for seamless Light/Dark polarity flips."
              }
            />

            <ShadcnSwitch
              checked={rsc}
              onChange={setRsc}
              label={isZh ? "React Server Components (RSC)" : "React Server Components (RSC)"}
            />

            <pre
              style={{
                backgroundColor: "var(--shd-bg-muted)",
                borderColor: "var(--shd-border)",
                borderRadius: "var(--shd-radius-md)",
                fontFamily: "var(--shd-font-mono)",
              }}
              className="overflow-x-auto border p-3 text-[11.5px] leading-relaxed"
            >
              <code>{configJson}</code>
            </pre>
          </ShadcnCard>
        </div>
      </main>
    </div>
  );
}
