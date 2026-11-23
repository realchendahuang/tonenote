import {
  AlertCircle,
  Check,
  Coffee,
  Laptop,
  Settings2,
  ShieldCheck,
  Terminal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpIcon,
  CtpInput,
  CtpLatteMark,
  CtpTabs,
  CtpToggle,
  ctpAccentClass,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpLocale,
} from "../primitives";

interface SyncFormErrors {
  email?: string;
  syncHandle?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HANDLE_RE = /^LTX-[A-Z0-9-]{4,}$/i;

export default function CatppuccinPastelAuthAndSettings({ locale = "zh" }: { locale?: CtpLocale }) {
  const isZh = locale === "zh";

  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [email, setEmail] = React.useState("lin.wei@lattebox.dev");
  const [syncHandle, setSyncHandle] = React.useState("LTX-MOCHA-084");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<SyncFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Cozy Editor & Dotfile Sync Preferences
  const [fontSize, setFontSize] = React.useState<"13" | "14" | "15">("14");
  const [ligatures, setLigatures] = React.useState(true);
  const [autoSystemMode, setAutoSystemMode] = React.useState(true);
  const [gitDeltaTheme, setGitDeltaTheme] = React.useState(true);

  const validate = (): SyncFormErrors => {
    const next: SyncFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的开发者邮箱（例如 dev@lattebox.dev）。"
        : "Enter a valid developer email address (e.g. dev@lattebox.dev).";
    }
    if (!HANDLE_RE.test(syncHandle.trim())) {
      next.syncHandle = isZh
        ? "同步令牌编号须以 LTX- 开头并包含至少 4 位字符（如 LTX-MOCHA-084）。"
        : "Sync handle must start with LTX- followed by at least 4 characters (e.g. LTX-MOCHA-084).";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位同步口令以解锁点文件仓库。"
        : "Enter your sync passphrase (at least 6 characters) to continue.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 300);
  };

  const fillDemo = () => {
    setEmail("lin.wei@lattebox.dev");
    setSyncHandle("LTX-MOCHA-084");
    setPassphrase("mocha-velvet-10px");
    setErrors({});
  };

  const PROFILE_LINES: CtpCodeLine[] = [
    { tokens: [{ text: "# generated lattebox.toml", tone: "muted" }] },
    {
      tokens: [
        { text: "handle", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: `"${syncHandle.toUpperCase()}"`, tone: "green" },
      ],
    },
    {
      tokens: [
        { text: "accent", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: `"${accent}"`, tone: "accent" },
      ],
    },
    {
      tokens: [
        { text: "font_size", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: fontSize, tone: "peach" },
        { text: ", ", tone: "muted" },
        { text: "ligatures", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: String(ligatures), tone: "peach" },
      ],
    },
    {
      tokens: [
        { text: "auto_latte_daylight", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: String(autoSystemMode), tone: "peach" },
      ],
    },
    {
      tokens: [
        { text: "git_delta_pastel", tone: "sapphire" },
        { text: " = ", tone: "muted" },
        { text: String(gitDeltaTheme), tone: "peach" },
      ],
    },
  ];

  return (
    <div className={`ctp-root ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CtpBadge tone="accent">
                <CtpIcon icon={Coffee} size="xs" />
                <span>{isZh ? "暖彩云同步与偏好设定" : "LATTEBOX SYNC & EDITOR PREFS"}</span>
              </CtpBadge>
              <CtpBadge tone={signedIn ? "green" : "muted"}>
                <CtpIcon icon={signedIn ? ShieldCheck : Terminal} size="xs" />
                <span>
                  {signedIn
                    ? isZh
                      ? "已同步 · 2 台开发机在线"
                      : "SYNCED · 2 MACHINES LINKED"
                    : isZh
                      ? "本地访客态"
                      : "LOCAL SESSION"}
                </span>
              </CtpBadge>
            </div>
            <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>

          <h1 className="ctp-display text-3xl font-bold text-[var(--ctp-ink)] sm:text-4xl">
            {isZh
              ? "点文件同步账户登录与编辑器柔光设定"
              : "Dotfile Sync Sign-In & Cozy Editor Preferences"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Sync Sign-In with Validation */}
          <section className="ctp-card min-w-0 p-6 lg:col-span-6">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                  {isZh ? "01 · 点文件云同步登录" : "01 · DOTFILE SYNC AUTH"}
                </span>
                <h2 className="ctp-display mt-1 text-xl font-bold text-[var(--ctp-ink)]">
                  {isZh
                    ? "关联多台开发机的 Mocha / Latte 配置"
                    : "Link Mocha & Latte Profiles Across Machines"}
                </h2>
              </div>
              <CtpLatteMark className="h-9 w-9 shrink-0" />
            </div>

            {Object.keys(errors).length > 0 ? (
              <div
                role="alert"
                style={{
                  borderColor: "var(--ctp-red)",
                  backgroundColor: "var(--ctp-red-soft)",
                  color: "var(--ctp-red-text)",
                  borderRadius: "var(--ctp-radius-ctrl)",
                }}
                className="mb-4 flex items-start gap-2 border p-3 text-xs font-medium"
              >
                <CtpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                <span>
                  {isZh
                    ? "请先修正下方标红的同步凭据后再尝试连接。"
                    : "Please resolve the highlighted credential fields below before signing in."}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <CtpInput
                id="ctp-email"
                type="email"
                label={isZh ? "开发者电子邮箱" : "DEVELOPER EMAIL"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSignedIn(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="dev@lattebox.dev"
                error={errors.email}
              />

              <CtpInput
                id="ctp-handle"
                type="text"
                mono
                label={isZh ? "同步仓库标识" : "SYNC VAULT HANDLE"}
                value={syncHandle}
                onChange={(e) => {
                  setSyncHandle(e.target.value);
                  setSignedIn(false);
                  if (errors.syncHandle) setErrors((prev) => ({ ...prev, syncHandle: undefined }));
                }}
                placeholder="LTX-MOCHA-084"
                error={errors.syncHandle}
              />

              <CtpInput
                id="ctp-passphrase"
                type="password"
                label={isZh ? "仓库加密口令" : "VAULT PASSPHRASE"}
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setSignedIn(false);
                  if (errors.passphrase) setErrors((prev) => ({ ...prev, passphrase: undefined }));
                }}
                placeholder={
                  isZh
                    ? "至少 6 位字符（留空提交可体验错误提示）"
                    : "Min. 6 characters (submit empty to test validation)"
                }
                error={errors.passphrase}
                hint={
                  isZh
                    ? "点击「填入演示凭据」即可一键验证并连接同步节点。"
                    : "Click 'Fill Demo Credentials' to test verified sync login."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <CtpButton type="submit" variant="accent" loading={submitting}>
                  {!submitting ? <CtpIcon icon={signedIn ? Check : UserCheck} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验同步令牌..."
                        : "Authenticating..."
                      : signedIn
                        ? isZh
                          ? "同步仓库已连接"
                          : "Vault Connected"
                        : isZh
                          ? "连接同步仓库"
                          : "Connect Sync Vault"}
                  </span>
                </CtpButton>
                <CtpButton size="sm" variant="surface" onClick={fillDemo}>
                  <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                </CtpButton>
                {signedIn ? (
                  <CtpButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSignedIn(false);
                      setPassphrase("");
                    }}
                  >
                    <span>{isZh ? "断开连接" : "Sign Out"}</span>
                  </CtpButton>
                ) : null}
              </div>
            </form>

            {signedIn ? (
              <div
                style={{
                  borderColor: "var(--ctp-green)",
                  backgroundColor: "var(--ctp-green-soft)",
                  borderRadius: "var(--ctp-radius-ctrl)",
                }}
                className="ctp-toast-settle mt-5 space-y-2.5 border p-4 text-xs"
              >
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--ctp-green-text)]">
                  <CtpIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `${syncHandle.toUpperCase()} 已完成双向加密同步`
                      : `${syncHandle.toUpperCase()} connected with encrypted dotfile sync`}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                    }}
                    className="rounded-[8px] border p-2.5"
                  >
                    <div className="ctp-mono inline-flex items-center gap-1 text-[10px] text-[var(--ctp-sapphire-text)]">
                      <CtpIcon icon={Laptop} size="xs" />
                      <span>mbp-m4.local</span>
                    </div>
                    <div className="mt-1 font-semibold text-[var(--ctp-ink)]">
                      {isZh ? "Mocha · Neovim + Ghostty" : "Mocha · Neovim + Ghostty"}
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                    }}
                    className="rounded-[8px] border p-2.5"
                  >
                    <div className="ctp-mono inline-flex items-center gap-1 text-[10px] text-[var(--ctp-peach-text)]">
                      <CtpIcon icon={Terminal} size="xs" />
                      <span>nixos-desk</span>
                    </div>
                    <div className="mt-1 font-semibold text-[var(--ctp-ink)]">
                      {isZh ? "Latte 日间自动切换" : "Latte Daylight Auto-Switch"}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right Column (6): Editor Preferences + Live lattebox.toml Preview */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <section className="ctp-card p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                    {isZh ? "02 · 编辑器与终端柔光设定" : "02 · EDITOR & SHELL PREFERENCES"}
                  </span>
                  <h2 className="ctp-display mt-1 text-xl font-bold text-[var(--ctp-ink)]">
                    {isZh
                      ? "字号、连字与昼夜自适应规则"
                      : "Typography, Ligatures & Daylight Switching"}
                  </h2>
                </div>
                <CtpIcon icon={Settings2} size="md" className="text-[var(--ctp-accent-text)]" />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="ctp-mono mb-1.5 text-[10px] uppercase text-[var(--ctp-ink-muted)]">
                    {isZh ? "代码缓冲字号（JETBRAINS MONO）" : "BUFFER FONT SIZE (JETBRAINS MONO)"}
                  </div>
                  <CtpTabs
                    value={fontSize}
                    onChange={setFontSize}
                    options={[
                      { value: "13", label: "13px" },
                      { value: "14", label: "14px" },
                      { value: "15", label: "15px" },
                    ]}
                  />
                </div>

                <div style={{ borderColor: "var(--ctp-rule)" }} className="divide-y border-t pt-2">
                  {[
                    {
                      title: isZh
                        ? "启用 JetBrains Mono 编程连字"
                        : "Enable JetBrains Mono Ligatures",
                      desc: isZh
                        ? "自动将 =>、!== 与 -> 渲染为舒展等宽连字。"
                        : "Renders =>, !==, and -> as clean ligature glyphs.",
                      checked: ligatures,
                      onChange: setLigatures,
                    },
                    {
                      title: isZh
                        ? "日间自动切换 Catppuccin Latte"
                        : "Auto-Switch to Latte in Daylight",
                      desc: isZh
                        ? "跟随系统浅色模式平滑切换至 #eff1f5 拿铁画布。"
                        : "Follows OS appearance into the #eff1f5 Latte palette.",
                      checked: autoSystemMode,
                      onChange: setAutoSystemMode,
                    },
                    {
                      title: isZh ? "同步 Git Delta 柔彩差异配色" : "Sync Pastel Git Delta Diffs",
                      desc: isZh
                        ? "以柔和薄荷绿与绯红标记代码增删行。"
                        : "Styles added and removed diff hunks with soft green & red.",
                      checked: gitDeltaTheme,
                      onChange: setGitDeltaTheme,
                    },
                  ].map((pref) => (
                    <div
                      key={pref.title}
                      style={{ borderColor: "var(--ctp-rule-faint)" }}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--ctp-ink)]">
                          {pref.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--ctp-ink-muted)]">
                          {pref.desc}
                        </div>
                      </div>
                      <CtpToggle
                        checked={pref.checked}
                        onChange={pref.onChange}
                        ariaLabel={pref.title}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Live Generated lattebox.toml Profile Card */}
            <CtpCodeWindow
              filename="~/.config/lattebox/profile.toml"
              badge={`LIVE · ${accent.toUpperCase()}`}
              lines={PROFILE_LINES}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
