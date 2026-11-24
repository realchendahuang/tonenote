import {
  Check,
  Cloud,
  Command,
  KeyRound,
  Keyboard,
  Lock,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  RaycastAppIcon,
  RaycastButton,
  RaycastIcon,
  RaycastPrismMark,
  RaycastSegmentedControl,
  RaycastShortcut,
  RaycastSwitch,
  RaycastTag,
  type RaycastLocale,
} from "../primitives";

type HotkeyPreset = "cmd-space" | "opt-space" | "ctrl-space";

const HOTKEY_OPTIONS: { id: HotkeyPreset; keys: string[]; labelZh: string; labelEn: string }[] = [
  {
    id: "cmd-space",
    keys: ["⌘", "Space"],
    labelZh: "替代系统聚焦搜索",
    labelEn: "Replace Spotlight",
  },
  { id: "opt-space", keys: ["⌥", "Space"], labelZh: "与 Spotlight 共存", labelEn: "Side-by-side" },
  { id: "ctrl-space", keys: ["⌃", "Space"], labelZh: "左手单手触发", labelEn: "Left-hand reach" },
];

const INITIAL_ALIASES = [
  {
    id: "gh",
    alias: "!pr",
    nameZh: "GitHub 待审核 PR",
    nameEn: "GitHub Pull Requests",
    keys: ["⇧", "⌘", "P"],
    enabled: true,
  },
  {
    id: "clip",
    alias: "!v",
    nameZh: "剪贴板历史面板",
    nameEn: "Clipboard History",
    keys: ["⌥", "V"],
    enabled: true,
  },
  {
    id: "win",
    alias: "!w",
    nameZh: "智能窗口分屏",
    nameEn: "Window Management",
    keys: ["⌃", "⌥", "→"],
    enabled: true,
  },
  {
    id: "ai",
    alias: "!ai",
    nameZh: "Quick-Ask AI 问答",
    nameEn: "Quick-Ask AI",
    keys: ["⌘", "J"],
    enabled: false,
  },
];

export default function RaycastSettingsAndAuth({ locale = "zh" }: { locale?: RaycastLocale }) {
  const isZh = locale === "zh";

  const [tab, setTab] = React.useState<"settings" | "auth">("settings");
  const [hotkey, setHotkey] = React.useState<HotkeyPreset>("cmd-space");
  const [translucency, setTranslucency] = React.useState(true);
  const [compactMode, setCompactMode] = React.useState(false);
  const [popToRoot, setPopToRoot] = React.useState(true);
  const [aliases, setAliases] = React.useState(INITIAL_ALIASES);
  const [testedAlias, setTestedAlias] = React.useState<string | null>(null);

  // Cloud Sync Sign-In state
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [signedMethod, setSignedMethod] = React.useState<string | null>(null);

  const toggleAlias = (id: string) => {
    setAliases((prev) =>
      prev.map((row) => (row.id === id ? { ...row, enabled: !row.enabled } : row))
    );
  };

  const handleMagicLink = (e: React.FormEvent) => {
    e.preventDefault();
    const target = email.trim();
    if (!target || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(target)) {
      setSignedMethod(null);
      setEmailError(
        isZh
          ? "请输入有效的工作邮箱地址（例如 alex@raybar.app）。"
          : "Enter a valid work email address (for example, alex@raybar.app)."
      );
      return;
    }
    setEmailError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedMethod(
        isZh ? `已向 ${target} 发送加密登录链接` : `Encrypted sign-in link sent to ${target}`
      );
    }, 320);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ray-bg)",
        color: "var(--ray-ink)",
      }}
      className="ray-root-type ray-ambient-hero min-h-full overflow-x-clip p-4 sm:p-8"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header + Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <RaycastPrismMark className="h-5 w-5" />
            <div>
              <h1 className="text-base font-semibold tracking-tight sm:text-lg">
                {tab === "settings"
                  ? isZh
                    ? "启动器偏好与快捷键"
                    : "Launcher Preferences & Hotkeys"
                  : isZh
                    ? "Raybar Cloud 加密云同步"
                    : "Raybar Cloud Encrypted Sync"}
              </h1>
              <p className="text-xs text-[var(--ray-ink-muted)]">
                {tab === "settings"
                  ? isZh
                    ? "管理全局唤醒热键、窗口外观与扩展别名"
                    : "Configure global summon hotkey, window appearance, and aliases"
                  : isZh
                    ? "跨 Mac 设备端到端同步代码片段、快捷链接与快捷键"
                    : "End-to-end encrypted sync for snippets, quicklinks, and hotkeys"}
              </p>
            </div>
          </div>

          <RaycastSegmentedControl
            value={tab}
            onChange={setTab}
            options={[
              { value: "settings", label: isZh ? "偏好设置" : "Preferences" },
              { value: "auth", label: isZh ? "云同步登录" : "Cloud Sign-In" },
            ]}
          />
        </div>

        {tab === "settings" ? (
          <div className="space-y-5">
            {/* Global Hotkey Picker */}
            <section className="ray-surface-card space-y-4 rounded-[14px] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <RaycastAppIcon icon={Keyboard} tone="crimson" size="sm" />
                  <h2 className="text-sm font-semibold">
                    {isZh ? "全局启动器唤醒热键" : "Global Launcher Hotkey"}
                  </h2>
                </div>
                <RaycastTag tone="crimson">
                  {HOTKEY_OPTIONS.find((h) => h.id === hotkey)?.keys.join(" ")}
                </RaycastTag>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-3">
                {HOTKEY_OPTIONS.map((opt) => {
                  const active = hotkey === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setHotkey(opt.id)}
                      style={{
                        backgroundColor: active
                          ? "var(--ray-bg-selected)"
                          : "var(--ray-bg-surface)",
                        borderColor: active
                          ? "var(--ray-crimson-border)"
                          : "var(--ray-border-subtle)",
                      }}
                      className="ray-micro flex min-w-0 flex-col gap-2 rounded-[10px] border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ray-crimson)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <RaycastShortcut keys={opt.keys} pressed={active} />
                        {active ? (
                          <RaycastIcon
                            icon={Check}
                            size="xs"
                            className="text-[var(--ray-crimson-text)]"
                          />
                        ) : null}
                      </div>
                      <span className="text-xs text-[var(--ray-ink-secondary)]">
                        {isZh ? opt.labelZh : opt.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Appearance & Behavior Toggles */}
            <section className="ray-surface-card space-y-3 rounded-[14px] p-5">
              <div className="inline-flex items-center gap-2 pb-1">
                <RaycastAppIcon icon={SlidersHorizontal} tone="blue" size="sm" />
                <h2 className="text-sm font-semibold">
                  {isZh ? "外观与窗口行为" : "Appearance & Window Behavior"}
                </h2>
              </div>

              {[
                {
                  id: "glass",
                  title: isZh ? "启用窗口半透明效果" : "Translucent Window Background",
                  desc: isZh
                    ? "让悬浮命令面板柔和融入当前 macOS 桌面壁纸，减少视觉遮挡"
                    : "Subtly blend the floating launcher with your macOS desktop wallpaper",
                  val: translucency,
                  set: setTranslucency,
                },
                {
                  id: "compact",
                  title: isZh ? "紧凑命令列表模式（Compact Mode）" : "Compact Command List Density",
                  desc: isZh
                    ? "收紧列表间距，单屏展示更多高频命令与剪贴板历史条目"
                    : "Surface more frequent commands and clipboard history items in a single view",
                  val: compactMode,
                  set: setCompactMode,
                },
                {
                  id: "root",
                  title: isZh ? "失焦 90 秒后自动返回根搜索" : "Pop to Root After 90s Idle",
                  desc: isZh
                    ? "切回桌面工作后自动重置扩展层级，保证下次 ⌘Space 即刻输入"
                    : "Automatically reset deep extension views so the next ⌘Space starts clean",
                  val: popToRoot,
                  set: setPopToRoot,
                },
              ].map((item) => (
                <div
                  key={item.id}
                  style={{ borderColor: "var(--ray-border-subtle)" }}
                  className="flex items-center justify-between gap-4 border-t pt-3 first:border-t-0 first:pt-0"
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-[var(--ray-ink)]">
                      {item.title}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--ray-ink-muted)]">{item.desc}</div>
                  </div>
                  <RaycastSwitch checked={item.val} onChange={item.set} ariaLabel={item.title} />
                </div>
              ))}
            </section>

            {/* Extension Alias & Hotkey Table */}
            <section className="ray-surface-card space-y-3 rounded-[14px] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <RaycastAppIcon icon={Command} tone="purple" size="sm" />
                  <h2 className="text-sm font-semibold">
                    {isZh ? "扩展别名与热键映射" : "Extension Aliases & Bindings"}
                  </h2>
                </div>
                {testedAlias ? (
                  <span
                    style={{ fontFamily: "var(--ray-font-mono)", color: "var(--ray-crimson-text)" }}
                    className="text-[11px]"
                  >
                    {testedAlias}
                  </span>
                ) : null}
              </div>

              <div className="space-y-1.5">
                {aliases.map((row) => (
                  <div
                    key={row.id}
                    style={{
                      backgroundColor: "var(--ray-bg-surface)",
                      borderColor: "var(--ray-border-subtle)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border px-3 py-2.5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setTestedAlias(
                          isZh
                            ? `已测试触发 ${row.alias} → ${row.nameZh}`
                            : `Triggered ${row.alias} → ${row.nameEn}`
                        )
                      }
                      className="flex min-w-0 flex-1 items-center gap-2.5 rounded-[6px] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ray-crimson)]"
                    >
                      <span
                        style={{
                          fontFamily: "var(--ray-font-mono)",
                          backgroundColor: "var(--ray-crimson-soft)",
                          color: "var(--ray-crimson-text)",
                        }}
                        className="rounded-[6px] px-2 py-0.5 text-[11px] font-medium"
                      >
                        {row.alias}
                      </span>
                      <span className="truncate text-xs font-medium text-[var(--ray-ink)]">
                        {isZh ? row.nameZh : row.nameEn}
                      </span>
                    </button>

                    <div className="flex items-center gap-3">
                      <RaycastShortcut keys={row.keys} />
                      <RaycastSwitch
                        checked={row.enabled}
                        onChange={() => toggleAlias(row.id)}
                        ariaLabel={isZh ? row.nameZh : row.nameEn}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* ================================================================
           * Frosted Cloud Sync Sign-In Modal
           * ================================================================ */
          <div className="mx-auto max-w-md pt-2">
            <div className="ray-launcher-shell ray-ambient-panel ray-launcher-enter space-y-5 rounded-[16px] p-6">
              <div className="space-y-2 text-center">
                <div className="flex justify-center">
                  <RaycastAppIcon icon={Cloud} tone="crimson" size="lg" />
                </div>
                <h2 className="text-lg font-semibold tracking-tight">
                  {isZh ? "登录 Raybar Cloud Sync" : "Sign in to Raybar Cloud"}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--ray-ink-muted)]">
                  {isZh
                    ? "零知识端到端加密同步你的扩展配置、快捷片段与自定义主题。"
                    : "End-to-end encrypted sync for your extensions, snippets, and custom themes."}
                </p>
              </div>

              <div className="space-y-2.5">
                <RaycastButton
                  variant="metal"
                  size="md"
                  className="w-full"
                  onClick={() =>
                    setSignedMethod(
                      isZh
                        ? "已通过硬件 Passkey 完成安全验证"
                        : "Authenticated via hardware Passkey"
                    )
                  }
                >
                  <RaycastIcon icon={KeyRound} size="sm" />
                  <span>{isZh ? "使用 Passkey 通行密钥登录" : "Continue with Passkey"}</span>
                </RaycastButton>

                <RaycastButton
                  variant="glass"
                  size="md"
                  className="w-full"
                  onClick={() =>
                    setSignedMethod(
                      isZh ? "已连接 GitHub 开发者账号" : "Connected GitHub Developer Account"
                    )
                  }
                >
                  <RaycastIcon icon={Shield} size="sm" />
                  <span>{isZh ? "使用 GitHub SSO 继续" : "Continue with GitHub SSO"}</span>
                </RaycastButton>
              </div>

              <div className="flex items-center gap-3 text-[11px] text-[var(--ray-ink-subtle)]">
                <span
                  style={{ backgroundColor: "var(--ray-border-subtle)" }}
                  className="h-px flex-1"
                />
                <span>{isZh ? "或通过邮箱魔法链接" : "or email magic link"}</span>
                <span
                  style={{ backgroundColor: "var(--ray-border-subtle)" }}
                  className="h-px flex-1"
                />
              </div>

              <form onSubmit={handleMagicLink} noValidate className="space-y-3">
                <div className="space-y-1.5">
                  <input
                    id="ray-cloud-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="engineer@raybar.app"
                    aria-label={isZh ? "工作邮箱地址" : "Work email address"}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "ray-cloud-email-error" : undefined}
                    style={{
                      backgroundColor: "var(--ray-bg-surface)",
                      borderColor: emailError ? "var(--ray-crimson)" : "var(--ray-border)",
                    }}
                    className="w-full rounded-[9px] border px-3 py-2 text-sm text-[var(--ray-ink)] placeholder:text-[var(--ray-ink-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ray-crimson)]"
                  />
                  {emailError ? (
                    <p
                      id="ray-cloud-email-error"
                      role="alert"
                      style={{ color: "var(--ray-crimson-text)" }}
                      className="text-xs font-medium"
                    >
                      {emailError}
                    </p>
                  ) : null}
                </div>
                <RaycastButton
                  type="submit"
                  variant="crimson"
                  size="md"
                  loading={submitting}
                  className="w-full"
                >
                  {!submitting ? <RaycastIcon icon={Sparkles} size="sm" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "正在发送加密链接…"
                        : "Sending encrypted link..."
                      : isZh
                        ? "发送一次性登录链接"
                        : "Send Magic Sign-In Link"}
                  </span>
                </RaycastButton>
              </form>

              {signedMethod ? (
                <div
                  style={{
                    backgroundColor: "var(--ray-crimson-soft)",
                    borderColor: "var(--ray-crimson-border)",
                    color: "var(--ray-crimson-text)",
                  }}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-[9px] border px-3 py-2 text-xs font-medium"
                >
                  <RaycastIcon icon={Check} size="xs" />
                  <span className="truncate">{signedMethod}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--ray-ink-muted)]">
                  <RaycastIcon icon={Lock} size="xs" />
                  <span>
                    {isZh
                      ? "AES-256 本地密钥派生 · 服务器不可见明文"
                      : "AES-256 local key derivation · Zero-knowledge sync"}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
