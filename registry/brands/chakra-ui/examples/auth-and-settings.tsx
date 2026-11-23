import { Check, KeyRound, Mail, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  ChakraAlert,
  ChakraBadge,
  ChakraButton,
  type ChakraButtonVariant,
  ChakraCard,
  ChakraInput,
  ChakraSegmented,
  ChakraSwitch,
  KinetixMark,
} from "../primitives";

export default function ChakraAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<"token" | "email">("token");
  const [workspaceToken, setWorkspaceToken] = React.useState("kx_live_teal_84f2a9");
  const [email, setEmail] = React.useState("a11y@kinetix-ui.demo");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [signedIn, setSignedIn] = React.useState(false);

  const [defaultRecipe, setDefaultRecipe] = React.useState<
    "solid" | "subtle" | "surface" | "outline"
  >("surface");
  const [dualFocusRing, setDualFocusRing] = React.useState(true);
  const [drawerFocusTrap, setDrawerFocusTrap] = React.useState(true);
  const [reducedMotionGuard, setReducedMotionGuard] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "token" && !workspaceToken.startsWith("kx_")) {
      setErrorMsg(
        isZh
          ? "工作区令牌必须以 kx_ 前缀开头（例如 kx_live_...）。"
          : "Workspace tokens must start with the kx_ prefix (e.g. kx_live_...)."
      );
      setSignedIn(false);
      return;
    }
    if (authTab === "email" && !email.includes("@")) {
      setErrorMsg(
        isZh ? "请输入合法的开发者工作邮箱地址。" : "Enter a valid developer email address."
      );
      setSignedIn(false);
      return;
    }
    setErrorMsg(null);
    setSignedIn(true);
  };

  const handleSave = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--chk-bg-surface)",
          borderColor: "var(--chk-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KinetixMark className="h-6 w-6" />
            <span className="text-sm font-bold">
              {isZh ? "Kinetix · 鉴权与 ChakraProvider 策略" : "Kinetix · Auth & Provider Policy"}
            </span>
          </div>
          <ChakraBadge tone="teal" variant="surface">
            ChakraProvider v3
          </ChakraBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Accessible Auth Panel */}
          <ChakraCard variant="elevated" className="space-y-4 p-5 lg:col-span-6">
            <div
              style={{ borderColor: "var(--chk-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <h1 className="inline-flex items-center gap-1.5 text-base font-bold">
                <ShieldCheck size={16} style={{ color: "var(--chk-primary-ink)" }} />
                <span>{isZh ? "开发者工作区登录" : "Workspace Authentication"}</span>
              </h1>
              <ChakraSegmented
                ariaLabel="Sign-in mode"
                value={authTab}
                onChange={(next) => {
                  setAuthTab(next);
                  setErrorMsg(null);
                  setSignedIn(false);
                }}
                options={[
                  { value: "token", label: isZh ? "API 令牌" : "CLI Token" },
                  { value: "email", label: isZh ? "工作邮箱" : "Email" },
                ]}
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {authTab === "token" ? (
                <ChakraInput
                  label={isZh ? "Kinetix CLI 令牌" : "Kinetix CLI Token"}
                  value={workspaceToken}
                  onChange={(e) => setWorkspaceToken(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? '尝试清除 kx_ 前缀点击登录，体验无障碍 role="alert" 校验状态。'
                      : 'Remove the kx_ prefix and submit to verify accessible role="alert" error state.'
                  }
                />
              ) : (
                <ChakraInput
                  type="email"
                  label={isZh ? "工程团队邮箱" : "Engineering Email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? "将发送一次性魔法链接，支持 Passkey 与 SSO 单点登录。"
                      : "Sends a one-time magic link compatible with Passkey and SSO."
                  }
                />
              )}

              <div className="flex flex-wrap items-center gap-2">
                <ChakraButton type="submit" variant="solid" size="sm">
                  {authTab === "token" ? <KeyRound size={14} /> : <Mail size={14} />}
                  <span>{isZh ? "验证并进入工作区" : "Verify & Sign In"}</span>
                </ChakraButton>
                <ChakraButton
                  type="button"
                  variant="subtle"
                  size="sm"
                  onClick={() => {
                    if (authTab === "token") setWorkspaceToken("invalid_token");
                    else setEmail("not-an-email");
                    setSignedIn(false);
                  }}
                >
                  <span>{isZh ? "填入非法样例" : "Fill Invalid Sample"}</span>
                </ChakraButton>
              </div>
            </form>

            {signedIn && (
              <ChakraAlert
                tone="success"
                title={isZh ? "工作区会话已建立" : "Workspace Session Active"}
              >
                {isZh
                  ? "已按 ChakraProvider v3 语义策略加载松石绿令牌与 Ark 无障碍焦点管理。"
                  : "Loaded Chakra Teal semantic tokens and Ark UI focus management policies."}
              </ChakraAlert>
            )}
          </ChakraCard>

          {/* Right: ChakraProvider Policy & Recipe Defaults */}
          <ChakraCard variant="elevated" className="space-y-4 p-5 lg:col-span-6">
            <div
              style={{ borderColor: "var(--chk-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <h2 className="inline-flex items-center gap-1.5 text-base font-bold">
                <Sliders size={16} style={{ color: "var(--chk-primary-ink)" }} />
                <span>{isZh ? "全局 Recipe 与无障碍偏好" : "Provider Recipe & A11y Policy"}</span>
              </h2>
              <ChakraBadge tone="teal" variant="outline">
                colorPalette=&quot;teal&quot;
              </ChakraBadge>
            </div>

            <div className="space-y-2">
              <div style={{ color: "var(--chk-ink-secondary)" }} className="text-xs font-semibold">
                {isZh ? "默认次级按钮 Recipe" : "Default Secondary Recipe"}
              </div>
              <ChakraSegmented
                ariaLabel="Default button recipe"
                value={defaultRecipe}
                onChange={setDefaultRecipe}
                options={[
                  { value: "solid", label: "solid" },
                  { value: "subtle", label: "subtle" },
                  { value: "surface", label: "surface" },
                  { value: "outline", label: "outline" },
                ]}
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--chk-bg-subtle)",
                borderColor: "var(--chk-border)",
                borderRadius: "var(--chk-radius-md)",
              }}
              className="space-y-3 border p-3.5"
            >
              <ChakraSwitch
                checked={dualFocusRing}
                onChange={setDualFocusRing}
                label={isZh ? "双偏移松石绿焦点环" : "Dual-Offset Teal Focus Ring"}
                description={
                  isZh
                    ? "在亮暗模式均保持 2px 表面隔断 + 2px 高亮松石绿外环。"
                    : "Draws a 2px surface gap + 2px teal ring in both Light and Dark."
                }
              />
              <ChakraSwitch
                checked={drawerFocusTrap}
                onChange={setDrawerFocusTrap}
                label={isZh ? "抽屉与浮层焦点锁定" : "Drawer & Popover Focus Trap"}
                description={
                  isZh
                    ? "由 Ark UI 状态机自动处理 Tab 循环与 Esc 归还焦点。"
                    : "Ark state machines trap Tab cycling and restore focus on Escape."
                }
              />
              <ChakraSwitch
                checked={reducedMotionGuard}
                onChange={setReducedMotionGuard}
                label={isZh ? "遵循 prefers-reduced-motion" : "Honor prefers-reduced-motion"}
                description={
                  isZh
                    ? "系统开启减弱动态效果时，抽屉与浮层动效立即收敛至 0.01ms。"
                    : "Collapses drawer and popover durations to 0.01ms when requested."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <ChakraButton
                variant={defaultRecipe as ChakraButtonVariant}
                size="sm"
                onClick={handleSave}
              >
                <Check size={14} />
                <span>{isZh ? "保存 Provider 配置" : "Save Provider Policy"}</span>
              </ChakraButton>
              {savedNotice && (
                <ChakraBadge tone="success" variant="surface">
                  {isZh ? "已同步到 createSystem" : "Synced to createSystem"}
                </ChakraBadge>
              )}
            </div>
          </ChakraCard>
        </div>
      </main>
    </div>
  );
}
