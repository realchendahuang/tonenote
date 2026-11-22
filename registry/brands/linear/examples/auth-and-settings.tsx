import * as React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Command,
  KeyRound,
  Keyboard,
  Shield,
  SlidersHorizontal,
} from "lucide-react";
import {
  LinearApertureMark,
  LinearButton,
  LinearIcon,
  LinearKbd,
  LinearSegmentedControl,
  LinearSwitch,
  LinearTag,
  type LinearLocale,
} from "../primitives";

const COPY = {
  zh: {
    settingsTitle: "工作区与快捷键偏好",
    signInTitle: "登录 Orbit 工作区",
    tabSettings: "工程偏好",
    tabSignIn: "黑曜石登录",
    workspaceSection: "工作区标识与同步",
    workspaceName: "工作区名称",
    workspaceUrl: "团队前缀",
    togglesSection: "键盘与自动化",
    toggles: [
      {
        id: "instantHover",
        title: "0ms 行悬停即时高亮",
        desc: "移入任务行零延迟响应，移出按 140ms ease-out-quad 柔和消退",
      },
      {
        id: "gitSync",
        title: "GitHub PR 状态双向同步",
        desc: "创建分支自动切换为 In Progress，合并 PR 自动标记为 Done",
      },
      {
        id: "autoArchive",
        title: "自动归档已关闭周期",
        desc: "Cycle 结束 14 天后将已完成任务整理至归档索引",
      },
    ],
    keymapTitle: "核心快捷键映射（点击任意行测试触发）",
    shortcuts: [
      { id: "cmd", label: "唤起全局命令面板", keys: ["⌘", "K"] },
      { id: "create", label: "快速新建任务", keys: ["C"] },
      { id: "label", label: "编辑当前任务标签", keys: ["L"] },
      { id: "priority", label: "设定任务优先级", keys: ["⇧", "P"] },
    ],
    triggeredPrefix: "快捷键已触发：",
    signInSub: "使用工作邮箱、SAML SSO 或硬件通行密钥进入你的黑曜石工作区。",
    ssoBtn: "使用 SAML SSO 继续",
    passkeyBtn: "使用 Passkey 通行密钥",
    divider: "或使用工作邮箱魔法链接",
    emailPlaceholder: "engineer@orbit.dev",
    sendLink: "发送登录链接",
    sentConfirm: "安全登录链接已发送至：",
  },
  en: {
    settingsTitle: "Workspace & Shortcut Preferences",
    signInTitle: "Log in to Orbit",
    tabSettings: "Preferences",
    tabSignIn: "Sign-In",
    workspaceSection: "Workspace Identity",
    workspaceName: "Workspace name",
    workspaceUrl: "Issue prefix",
    togglesSection: "Keyboard & Automation",
    toggles: [
      {
        id: "instantHover",
        title: "0ms instant row hover-in",
        desc: "Highlight issue rows on frame zero with a 140ms quad fade-out",
      },
      {
        id: "gitSync",
        title: "Bi-directional GitHub PR sync",
        desc: "Move issues to In Progress on branch push and Done on PR merge",
      },
      {
        id: "autoArchive",
        title: "Auto-archive completed cycles",
        desc: "Archive finished cycle items automatically after 14 days",
      },
    ],
    keymapTitle: "Core Keyboard Map (Click any row to test)",
    shortcuts: [
      { id: "cmd", label: "Open Command Palette", keys: ["⌘", "K"] },
      { id: "create", label: "Create new issue", keys: ["C"] },
      { id: "label", label: "Add or edit labels", keys: ["L"] },
      { id: "priority", label: "Set issue priority", keys: ["⇧", "P"] },
    ],
    triggeredPrefix: "Shortcut invoked: ",
    signInSub: "Continue with SSO, hardware Passkey, or a single-use magic link.",
    ssoBtn: "Continue with SAML SSO",
    passkeyBtn: "Continue with Passkey",
    divider: "or continue with work email",
    emailPlaceholder: "engineer@orbit.dev",
    sendLink: "Send magic link",
    sentConfirm: "Magic link dispatched to:",
  },
} as const;

export default function LinearAuthAndSettingsExample({ locale = "zh" }: { locale?: LinearLocale }) {
  const t = COPY[locale];
  const [screen, setScreen] = React.useState<"settings" | "signin">("settings");
  const [wsName, setWsName] = React.useState("Orbit Core");
  const [prefix, setPrefix] = React.useState("ORB");
  const [prefs, setPrefs] = React.useState<Record<string, boolean>>({
    instantHover: true,
    gitSync: true,
    autoArchive: false,
  });
  const [lastShortcut, setLastShortcut] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [linkSent, setLinkSent] = React.useState(false);

  return (
    <div
      style={{
        backgroundColor: "var(--lin-bg)",
        color: "var(--lin-ink)",
      }}
      className="lin-root-type min-h-full p-5 sm:p-10"
    >
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LinearApertureMark className="h-5 w-5 text-[var(--lin-ink)]" />
            <h1 style={{ fontWeight: 510 }} className="text-xl tracking-[-0.02em]">
              {screen === "settings" ? t.settingsTitle : t.signInTitle}
            </h1>
          </div>

          <LinearSegmentedControl
            value={screen}
            onChange={(v) => setScreen(v as "settings" | "signin")}
            options={[
              { value: "settings", label: t.tabSettings },
              { value: "signin", label: t.tabSignIn },
            ]}
          />
        </header>

        {screen === "settings" ? (
          <div className="space-y-5">
            {/* Workspace Identity Panel */}
            <section
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card space-y-4 rounded-[12px] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lin-ink-secondary)]">
                  <LinearIcon icon={SlidersHorizontal} size="xs" />
                  {t.workspaceSection}
                </span>
                <LinearTag tone="indigo">Sync v2.8</LinearTag>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="block text-[11.5px] text-[var(--lin-ink-muted)]">
                    {t.workspaceName}
                  </label>
                  <input
                    type="text"
                    value={wsName}
                    onChange={(e) => setWsName(e.target.value)}
                    style={{
                      backgroundColor: "var(--lin-bg-base)",
                      borderColor: "var(--lin-border)",
                    }}
                    className="h-9 w-full rounded-[7px] border px-3 text-[13px] text-[var(--lin-ink)] focus:border-[var(--lin-indigo)] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-[11.5px] text-[var(--lin-ink-muted)]">
                    {t.workspaceUrl}
                  </label>
                  <input
                    type="text"
                    value={prefix}
                    onChange={(e) => setPrefix(e.target.value.toUpperCase().slice(0, 5))}
                    style={{
                      backgroundColor: "var(--lin-bg-base)",
                      borderColor: "var(--lin-border)",
                      fontFamily: "var(--lin-font-mono)",
                    }}
                    className="h-9 w-full rounded-[7px] border px-3 text-[13px] text-[var(--lin-ink)] focus:border-[var(--lin-indigo)] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Engineering Toggle Switches */}
            <section
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card overflow-hidden rounded-[12px]"
            >
              <div
                style={{ borderColor: "var(--lin-border)" }}
                className="border-b px-5 py-3 text-xs font-medium text-[var(--lin-ink-secondary)]"
              >
                {t.togglesSection}
              </div>
              <div className="divide-y divide-[var(--lin-border-subtle)]">
                {t.toggles.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 px-5 py-3.5"
                  >
                    <div className="min-w-0">
                      <div style={{ fontWeight: 500 }} className="text-[13px]">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--lin-ink-muted)]">{item.desc}</div>
                    </div>
                    <LinearSwitch
                      checked={Boolean(prefs[item.id])}
                      onChange={(v) => setPrefs((p) => ({ ...p, [item.id]: v }))}
                      ariaLabel={item.title}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Keyboard Shortcut Map */}
            <section
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card space-y-3 rounded-[12px] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--lin-ink-secondary)]">
                  <LinearIcon icon={Keyboard} size="xs" />
                  {t.keymapTitle}
                </span>
                {lastShortcut ? (
                  <span
                    style={{
                      backgroundColor: "var(--lin-indigo-soft)",
                      color: "var(--lin-indigo-bright)",
                    }}
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                  >
                    {t.triggeredPrefix}
                    {lastShortcut}
                  </span>
                ) : null}
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {t.shortcuts.map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setLastShortcut(`${sc.keys.join("")} · ${sc.label}`)}
                    style={{
                      backgroundColor: "var(--lin-bg-base)",
                      borderColor: "var(--lin-border)",
                    }}
                    className="lin-row-hover flex items-center justify-between rounded-[8px] border px-3 py-2.5 text-left text-xs"
                  >
                    <span className="text-[var(--lin-ink-secondary)]">{sc.label}</span>
                    <span className="inline-flex items-center gap-1">
                      {sc.keys.map((k) => (
                        <LinearKbd key={k}>{k}</LinearKbd>
                      ))}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* Minimal Obsidian Sign-In Card */
          <div
            style={{ backgroundColor: "var(--lin-bg-panel)" }}
            className="lin-edge-card lin-cmd-enter mx-auto max-w-sm space-y-5 rounded-[14px] p-6 sm:p-7"
          >
            <div className="flex flex-col items-center gap-2.5 text-center">
              <span
                style={{
                  backgroundColor: "var(--lin-bg-elevated)",
                  borderColor: "var(--lin-border-strong)",
                }}
                className="flex h-11 w-11 items-center justify-center rounded-[10px] border"
              >
                <LinearApertureMark className="h-5 w-5 text-[var(--lin-ink)]" />
              </span>
              <h2 style={{ fontWeight: 510 }} className="text-lg tracking-[-0.02em]">
                {t.signInTitle}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--lin-ink-muted)]">{t.signInSub}</p>
            </div>

            <div className="space-y-2.5">
              <LinearButton
                variant="chalk"
                size="md"
                className="w-full"
                onClick={() => setLinkSent(true)}
              >
                <LinearIcon icon={Shield} size="sm" />
                <span>{t.ssoBtn}</span>
              </LinearButton>
              <LinearButton
                variant="surface"
                size="md"
                className="w-full"
                onClick={() => setLinkSent(true)}
              >
                <LinearIcon icon={KeyRound} size="sm" />
                <span>{t.passkeyBtn}</span>
              </LinearButton>
            </div>

            <div className="flex items-center gap-3 text-[11px] text-[var(--lin-ink-tertiary)]">
              <span style={{ backgroundColor: "var(--lin-border)" }} className="h-px flex-1" />
              <span>{t.divider}</span>
              <span style={{ backgroundColor: "var(--lin-border)" }} className="h-px flex-1" />
            </div>

            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                setLinkSent(true);
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                style={{
                  backgroundColor: "var(--lin-bg-base)",
                  borderColor: "var(--lin-border)",
                }}
                className="h-9.5 w-full rounded-[7px] border px-3 text-[13px] text-[var(--lin-ink)] placeholder:text-[var(--lin-ink-tertiary)] focus:border-[var(--lin-indigo)] focus:outline-none"
              />
              <LinearButton type="submit" variant="indigo" size="md" className="w-full">
                <span>{t.sendLink}</span>
                <LinearIcon icon={ArrowRight} size="sm" />
              </LinearButton>
            </form>

            {linkSent ? (
              <div
                style={{
                  backgroundColor: "var(--lin-indigo-soft)",
                  borderColor: "var(--lin-indigo-border)",
                  color: "var(--lin-ink)",
                }}
                className="flex items-center gap-2 rounded-[8px] border px-3 py-2.5 text-xs"
              >
                <CheckCircle2 size={14} className="shrink-0 text-[var(--lin-indigo-bright)]" />
                <span className="truncate">
                  {t.sentConfirm} <strong>{email || t.emailPlaceholder}</strong>
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--lin-ink-tertiary)]">
                <Command size={11} />
                <span>SOC2 · Clean-Room Auth</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
