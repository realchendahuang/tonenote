import { KeyRound, Lock, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  ChakraAlert,
  ChakraBadge,
  ChakraButton,
  ChakraCard,
  ChakraInput,
  ChakraSegmented,
  ChakraSwitch,
  KinetixMark,
} from "../primitives";

export default function ChakraAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<"email" | "token">("email");
  const [identity, setIdentity] = React.useState("sora@kinetix.dev");
  const [secret, setSecret] = React.useState("••••••••••••");
  const [err, setErr] = React.useState<string | null>(null);
  const [authed, setAuthed] = React.useState(false);

  const [defaultPalette, setDefaultPalette] = React.useState<"teal" | "cyan" | "purple">("teal");
  const [snippetDir, setSnippetDir] = React.useState("src/components/ui");
  const [prefs, setPrefs] = React.useState({
    strictTypes: true,
    autoPortal: true,
    canaryFeed: false,
    auditLog: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = identity.trim();
    if (authTab === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setErr(isZh ? "请输入有效的团队开发者邮箱。" : "Enter a valid developer email address.");
      setAuthed(false);
      return;
    }
    if (authTab === "token" && val.length < 12) {
      setErr(
        isZh
          ? "CLI 访问令牌至少需要 12 个字符。"
          : "CLI access token must be at least 12 characters."
      );
      setAuthed(false);
      return;
    }
    setErr(null);
    setAuthed(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header
          style={{ borderColor: "var(--chk-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-2.5">
            <KinetixMark className="h-7 w-7" />
            <div>
              <h1 className="text-lg font-bold tracking-[-0.025em]">
                {isZh ? "开发者账户登录与 CLI 配置" : "Developer Account & CLI Settings"}
              </h1>
              <p style={{ color: "var(--chk-ink-muted)" }} className="text-xs">
                {isZh
                  ? "验证团队发布权限并管理 Kinetix CLI 代码片段目录与默认配色。"
                  : "Authenticate team registry access and configure CLI snippet output defaults."}
              </p>
            </div>
          </div>
          <ChakraBadge variant="subtle" tone={authed ? "success" : "teal"} dot>
            {authed ? (isZh ? "已登录" : "Authenticated") : "Registry v3"}
          </ChakraBadge>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ChakraCard
            title={isZh ? "工作区登录" : "Sign In"}
            subtitle={
              isZh
                ? "使用团队邮箱或个人 CLI 令牌登录私有组件仓库"
                : "Authenticate to publish or sync private team component snippets"
            }
            action={<Lock size={14} style={{ color: "var(--chk-ink-muted)" }} />}
            className="lg:col-span-6"
          >
            <div className="space-y-4 p-5">
              <ChakraSegmented
                ariaLabel={isZh ? "登录方式" : "Auth method"}
                value={authTab}
                onChange={(t) => {
                  setAuthTab(t);
                  setErr(null);
                  setAuthed(false);
                  setIdentity(t === "email" ? "sora@kinetix.dev" : "knx_pat_98a4f21c09e2");
                }}
                options={[
                  { value: "email", label: isZh ? "团队邮箱" : "Team Email" },
                  { value: "token", label: isZh ? "CLI 令牌" : "CLI Token" },
                ]}
              />

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <ChakraInput
                  label={
                    authTab === "email"
                      ? isZh
                        ? "开发者邮箱"
                        : "Developer Email"
                      : "CLI Access Token"
                  }
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  error={err ?? undefined}
                  hint={
                    authTab === "email"
                      ? isZh
                        ? "支持 GitHub / Google 企业单点登录。"
                        : "Supports GitHub and Google workspace SSO."
                      : isZh
                        ? "令牌作用域需包含 snippets:write。"
                        : "Requires snippets:write registry scope."
                  }
                />

                {authTab === "email" && (
                  <ChakraInput
                    label={isZh ? "密码" : "Password"}
                    type="password"
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                  />
                )}

                {authed && (
                  <ChakraAlert tone="success" title={isZh ? "鉴权通过" : "Signed in"}>
                    {isZh
                      ? `已连接私有组件仓库，默认输出路径为 ${snippetDir}。`
                      : `Connected to private registry targeting ${snippetDir}.`}
                  </ChakraAlert>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <ChakraButton type="submit" variant="solid" size="md">
                    <ShieldCheck size={14} />
                    <span>{isZh ? "登录仓库" : "Sign In"}</span>
                  </ChakraButton>
                  <ChakraButton
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setIdentity("bad");
                      setAuthed(false);
                    }}
                  >
                    <KeyRound size={14} />
                    <span>{isZh ? "测试校验错误" : "Test Invalid Input"}</span>
                  </ChakraButton>
                </div>
              </form>
            </div>
          </ChakraCard>

          <ChakraCard
            title={isZh ? "项目 Provider 与 CLI 默认配置" : "Provider & CLI Defaults"}
            action={<Sliders size={14} style={{ color: "var(--chk-primary-ink)" }} />}
            className="lg:col-span-6"
          >
            <div className="space-y-4 p-5">
              <ChakraInput
                label={isZh ? "代码片段输出目录" : "Snippet Output Directory"}
                value={snippetDir}
                onChange={(e) => setSnippetDir(e.target.value)}
                hint={
                  isZh
                    ? "执行 snippet add 时自动写入此路径。"
                    : "Target path when running snippet add."
                }
              />

              <div className="space-y-1.5">
                <div className="text-xs font-semibold">
                  {isZh ? "默认 colorPalette" : "Default colorPalette"}
                </div>
                <ChakraSegmented
                  ariaLabel="Default color palette"
                  value={defaultPalette}
                  onChange={setDefaultPalette}
                  options={[
                    { value: "teal", label: "teal" },
                    { value: "cyan", label: "cyan" },
                    { value: "purple", label: "purple" },
                  ]}
                />
              </div>

              <div style={{ borderColor: "var(--chk-border)" }} className="space-y-3 border-t pt-4">
                <ChakraSwitch
                  checked={prefs.strictTypes}
                  onChange={(v) => setPrefs((p) => ({ ...p, strictTypes: v }))}
                  label={
                    isZh ? "生成严格 TypeScript 泛型类型" : "Emit strict TypeScript prop types"
                  }
                />
                <ChakraSwitch
                  checked={prefs.autoPortal}
                  onChange={(v) => setPrefs((p) => ({ ...p, autoPortal: v }))}
                  label={isZh ? "浮层默认挂载至顶层 Portal" : "Mount Drawer & Popover in Portal"}
                />
                <ChakraSwitch
                  checked={prefs.canaryFeed}
                  onChange={(v) => setPrefs((p) => ({ ...p, canaryFeed: v }))}
                  label={isZh ? "订阅 Canary 预发布通道" : "Subscribe to canary component feed"}
                />
                <ChakraSwitch
                  checked={prefs.auditLog}
                  onChange={(v) => setPrefs((p) => ({ ...p, auditLog: v }))}
                  label={isZh ? "记录团队 CLI 拉取审计日志" : "Log team CLI pulls to audit stream"}
                />
              </div>
            </div>
          </ChakraCard>
        </div>
      </div>
    </div>
  );
}
