import {
  AlertCircle,
  Check,
  Coffee,
  Copy,
  Laptop,
  Settings2,
  ShieldCheck,
  Terminal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  CTP_ACCENTS_14,
  CTP_FLAVOURS,
  CtpAccentPicker,
  CtpBadge,
  CtpButton,
  CtpCodeWindow,
  CtpFlavourSwitcher,
  CtpIcon,
  CtpInput,
  CtpLatteMark,
  CtpTabs,
  CtpToggle,
  ctpAccentClass,
  useCtpFlavourState,
  type CtpAccentId,
  type CtpCodeLine,
  type CtpLocale,
} from "../primitives";

type ExportTarget = "neovim" | "starship" | "css";

interface SyncFormErrors {
  email?: string;
  syncHandle?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HANDLE_RE = /^(LTX|CTP)-[A-Z0-9-]{4,}$/i;

export default function CatppuccinPastelAuthAndSettings({ locale = "zh" }: { locale?: CtpLocale }) {
  const isZh = locale === "zh";
  const { rootRef, flavour, flavourClass, setFlavour } = useCtpFlavourState();
  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [exportTarget, setExportTarget] = React.useState<ExportTarget>("neovim");
  const [copiedExport, setCopiedExport] = React.useState(false);

  // Sync Account Auth Form
  const [email, setEmail] = React.useState("lin.wei@lattebox.dev");
  const [syncHandle, setSyncHandle] = React.useState("CTP-MOCHA-084");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<SyncFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Exporter Preferences
  const [fontSize, setFontSize] = React.useState<"13" | "14" | "15">("14");
  const [transparentBg, setTransparentBg] = React.useState(false);
  const [italicComments, setItalicComments] = React.useState(true);
  const [autoLatteDaylight, setAutoLatteDaylight] = React.useState(true);

  const activeFlavourSpec = CTP_FLAVOURS.find((f) => f.id === flavour) ?? CTP_FLAVOURS[3];
  const activeAccentSpec = CTP_ACCENTS_14.find((a) => a.id === accent) ?? CTP_ACCENTS_14[3];
  const activeAccentHex = activeAccentSpec.hexByFlavour[flavour];
  const pinkHex = CTP_ACCENTS_14.find((a) => a.id === "pink")!.hexByFlavour[flavour];
  const blueHex = CTP_ACCENTS_14.find((a) => a.id === "blue")!.hexByFlavour[flavour];
  const mauveHex = CTP_ACCENTS_14.find((a) => a.id === "mauve")!.hexByFlavour[flavour];
  const greenHex = CTP_ACCENTS_14.find((a) => a.id === "green")!.hexByFlavour[flavour];

  const validate = (): SyncFormErrors => {
    const next: SyncFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的开发者邮箱（例如 dev@lattebox.dev）。"
        : "Enter a valid developer email address (e.g. dev@lattebox.dev).";
    }
    if (!HANDLE_RE.test(syncHandle.trim())) {
      next.syncHandle = isZh
        ? "同步标识须以 CTP- 或 LTX- 开头并包含至少 4 位字符。"
        : "Sync handle must start with CTP- or LTX- followed by 4+ chars.";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位同步口令以连接点文件仓库。"
        : "Enter your sync passphrase (min. 6 characters) to continue.";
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
    setSyncHandle("CTP-MOCHA-084");
    setPassphrase("mocha-velvet-pastel");
    setErrors({});
  };

  const exportLines = React.useMemo<CtpCodeLine[]>(() => {
    if (exportTarget === "neovim") {
      return [
        { tokens: [{ text: `-- ~/.config/nvim/lua/catppuccin.lua (${flavour})`, tone: "muted" }] },
        {
          tokens: [
            { text: "require", tone: "blue" },
            { text: '("catppuccin").', tone: "green" },
            { text: "setup", tone: "sapphire" },
            { text: "({", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: "  flavour", tone: "lavender" },
            { text: " = ", tone: "muted" },
            { text: `"${flavour}"`, tone: "green" },
            { text: `, -- ${activeFlavourSpec.base}`, tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  background", tone: "lavender" },
            { text: " = { light = ", tone: "plain" },
            { text: '"latte"', tone: "green" },
            { text: ", dark = ", tone: "plain" },
            { text: `"${flavour === "latte" ? "mocha" : flavour}"`, tone: "green" },
            { text: " },", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: "  transparent_background", tone: "pink" },
            { text: " = ", tone: "muted" },
            { text: String(transparentBg), tone: "peach" },
            { text: ",", tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  no_italic", tone: "pink" },
            { text: " = ", tone: "muted" },
            { text: String(!italicComments), tone: "peach" },
            { text: `, -- accent: ${accent} (${activeAccentHex})`, tone: "accent" },
          ],
        },
        { tokens: [{ text: "})", tone: "plain" }] },
      ];
    }

    if (exportTarget === "starship") {
      return [
        {
          tokens: [
            { text: `# ~/.config/starship.toml · ${activeFlavourSpec.name}`, tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "palette", tone: "blue" },
            { text: " = ", tone: "muted" },
            { text: `"catppuccin_${flavour}"`, tone: "green" },
          ],
        },
        { tokens: [{ text: `[palettes.catppuccin_${flavour}]`, tone: "mauve" }] },
        {
          tokens: [
            { text: "base", tone: "lavender" },
            { text: " = ", tone: "muted" },
            { text: `"${activeFlavourSpec.base}"`, tone: "green" },
          ],
        },
        {
          tokens: [
            { text: "pink", tone: "pink" },
            { text: " = ", tone: "muted" },
            { text: `"${pinkHex}"`, tone: "pink" },
            { text: ", blue = ", tone: "plain" },
            { text: `"${blueHex}"`, tone: "blue" },
          ],
        },
        {
          tokens: [
            { text: accent, tone: "accent" },
            { text: " = ", tone: "muted" },
            { text: `"${activeAccentHex}"`, tone: "accent" },
            { text: `  # font ${fontSize}px`, tone: "muted" },
          ],
        },
      ];
    }

    return [
      { tokens: [{ text: `/* catppuccin-${flavour}.css · Generated Tokens */`, tone: "muted" }] },
      { tokens: [{ text: ":root {", tone: "mauve" }] },
      {
        tokens: [
          { text: "  --ctp-export-base", tone: "lavender" },
          { text: ": ", tone: "muted" },
          { text: `${activeFlavourSpec.base};`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "  --ctp-export-mantle", tone: "lavender" },
          { text: ": ", tone: "muted" },
          { text: `${activeFlavourSpec.mantle};`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "  --ctp-export-pink", tone: "pink" },
          { text: ": ", tone: "muted" },
          { text: `${pinkHex};`, tone: "pink" },
        ],
      },
      {
        tokens: [
          { text: "  --ctp-export-blue", tone: "blue" },
          { text: ": ", tone: "muted" },
          { text: `${blueHex};`, tone: "blue" },
        ],
      },
      {
        tokens: [
          { text: "  --ctp-export-mauve", tone: "mauve" },
          { text: ": ", tone: "muted" },
          { text: `${mauveHex};`, tone: "mauve" },
          { text: " /* green: ", tone: "muted" },
          { text: `${greenHex} */`, tone: "green" },
        ],
      },
      {
        tokens: [
          { text: "  --ctp-export-accent", tone: "accent" },
          { text: ": ", tone: "muted" },
          { text: `${activeAccentHex};`, tone: "accent" },
        ],
      },
      { tokens: [{ text: "}", tone: "mauve" }] },
    ];
  }, [
    exportTarget,
    flavour,
    accent,
    activeFlavourSpec,
    activeAccentHex,
    pinkHex,
    blueHex,
    mauveHex,
    greenHex,
    transparentBg,
    italicComments,
    fontSize,
  ]);

  const exportFilename =
    exportTarget === "neovim"
      ? "catppuccin.lua"
      : exportTarget === "starship"
        ? "starship.toml"
        : `catppuccin-${flavour}.css`;

  const handleCopyExport = () => {
    const raw = exportLines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n");
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(raw);
    }
    setCopiedExport(true);
    window.setTimeout(() => setCopiedExport(false), 1600);
  };

  return (
    <div
      ref={rootRef}
      className={`ctp-root ${flavourClass} ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}
    >
      <div className="mx-auto max-w-[1260px] space-y-7 px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CtpBadge tone="accent">
                <CtpIcon icon={Coffee} size="xs" />
                <span>{isZh ? "风味导出与云同步" : "FLAVOUR EXPORTER & SYNC"}</span>
              </CtpBadge>
              <CtpBadge tone={signedIn ? "green" : "muted"}>
                <CtpIcon icon={signedIn ? ShieldCheck : Terminal} size="xs" />
                <span>
                  {signedIn
                    ? isZh
                      ? "已同步 · 2 台主机在线"
                      : "SYNCED · 2 MACHINES"
                    : isZh
                      ? "本地配置会话"
                      : "LOCAL SESSION"}
                </span>
              </CtpBadge>
            </div>
            <CtpFlavourSwitcher value={flavour} onChange={setFlavour} locale={locale} />
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <h1 className="ctp-display text-2xl font-bold text-[var(--ctp-ink)] sm:text-3xl">
              {isZh
                ? "Neovim / Starship / CSS 实时导出与同步账户"
                : "Live Neovim, Starship & CSS Exporter + Sync Vault"}
            </h1>
            <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: Sync Vault Sign-In */}
          <section className="ctp-card min-w-0 p-5 sm:p-6 lg:col-span-5">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                  {isZh ? "01 · 点文件云同步登录" : "01 · DOTFILE SYNC VAULT"}
                </span>
                <h2 className="ctp-display mt-1 text-lg font-bold text-[var(--ctp-ink)]">
                  {isZh ? "跨设备同步四风味与 14 色主调" : "Sync Flavours Across Every Machine"}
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
                    : "Resolve the highlighted credential fields below before signing in."}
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
                placeholder="CTP-MOCHA-084"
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
                placeholder={isZh ? "至少 6 位字符" : "Min. 6 characters"}
                error={errors.passphrase}
                hint={
                  isZh
                    ? "点击「填入演示凭据」即可测试加密同步连接。"
                    : "Use 'Demo Credentials' to test verified sync sign-in."
                }
              />

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <CtpButton type="submit" variant="accent" loading={submitting}>
                  {!submitting ? <CtpIcon icon={signedIn ? Check : UserCheck} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验令牌..."
                        : "Signing In..."
                      : signedIn
                        ? isZh
                          ? "仓库已连接"
                          : "Vault Connected"
                        : isZh
                          ? "连接同步仓库"
                          : "Connect Vault"}
                  </span>
                </CtpButton>
                <CtpButton size="sm" variant="surface" onClick={fillDemo}>
                  <span>{isZh ? "演示凭据" : "Demo Fill"}</span>
                </CtpButton>
              </div>
            </form>

            {signedIn ? (
              <div
                style={{
                  borderColor: "var(--ctp-green)",
                  backgroundColor: "var(--ctp-green-soft)",
                  borderRadius: "var(--ctp-radius-ctrl)",
                }}
                className="ctp-toast-settle mt-4 space-y-2 border p-3.5 text-xs"
              >
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--ctp-green-text)]">
                  <CtpIcon icon={ShieldCheck} size="xs" />
                  <span>{syncHandle.toUpperCase()} synced</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                    }}
                    className="rounded-[8px] border p-2"
                  >
                    <div className="ctp-mono inline-flex items-center gap-1 text-[10px] text-[var(--ctp-blue-text)]">
                      <CtpIcon icon={Laptop} size="xs" />
                      <span>mbp-m4.local</span>
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold text-[var(--ctp-ink)]">
                      {activeFlavourSpec.name} · {accent}
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                    }}
                    className="rounded-[8px] border p-2"
                  >
                    <div className="ctp-mono inline-flex items-center gap-1 text-[10px] text-[var(--ctp-pink-text)]">
                      <CtpIcon icon={Terminal} size="xs" />
                      <span>nixos-desk</span>
                    </div>
                    <div className="mt-0.5 text-[11px] font-semibold text-[var(--ctp-ink)]">
                      Latte Auto-Day
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right 7 Columns: Live Multi-Target Exporter (Neovim / Starship / CSS) */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <section className="ctp-card space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                    {isZh ? "02 · 导出参数与外观偏好" : "02 · EXPORT OPTIONS & PREFERENCES"}
                  </span>
                  <h2 className="ctp-display mt-1 text-lg font-bold text-[var(--ctp-ink)]">
                    {isZh ? "字号、斜体注释与透明底色设定" : "Buffer Size, Italics & Transparency"}
                  </h2>
                </div>
                <CtpIcon icon={Settings2} size="md" className="text-[var(--ctp-accent-text)]" />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <CtpTabs
                  value={fontSize}
                  onChange={setFontSize}
                  options={[
                    { value: "13", label: "13px" },
                    { value: "14", label: "14px" },
                    { value: "15", label: "15px" },
                  ]}
                />
                <div className="ctp-mono text-xs text-[var(--ctp-ink-muted)]">
                  {activeFlavourSpec.name} ({activeFlavourSpec.base}) · {activeAccentHex}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 border-t border-[var(--ctp-rule-faint)] pt-3 sm:grid-cols-3">
                {[
                  {
                    label: isZh ? "透明背景" : "Transparent BG",
                    checked: transparentBg,
                    onChange: setTransparentBg,
                  },
                  {
                    label: isZh ? "斜体注释" : "Italic Comments",
                    checked: italicComments,
                    onChange: setItalicComments,
                  },
                  {
                    label: isZh ? "日间切 Latte" : "Auto Latte Day",
                    checked: autoLatteDaylight,
                    onChange: setAutoLatteDaylight,
                  },
                ].map((opt) => (
                  <div
                    key={opt.label}
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                      borderRadius: "var(--ctp-radius-ctrl)",
                    }}
                    className="flex items-center justify-between gap-2 border px-3 py-2.5"
                  >
                    <span className="text-xs font-semibold text-[var(--ctp-ink)]">{opt.label}</span>
                    <CtpToggle
                      checked={opt.checked}
                      onChange={opt.onChange}
                      ariaLabel={opt.label}
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Target Format Switcher + Copyable Code Window */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CtpTabs
                  value={exportTarget}
                  onChange={setExportTarget}
                  options={[
                    { value: "neovim", label: "Neovim Lua" },
                    { value: "starship", label: "Starship TOML" },
                    { value: "css", label: "CSS Tokens" },
                  ]}
                />
                <CtpButton size="sm" variant="accent" onClick={handleCopyExport}>
                  <CtpIcon icon={copiedExport ? Check : Copy} size="xs" />
                  <span>
                    {copiedExport
                      ? isZh
                        ? "已复制导出"
                        : "Copied"
                      : isZh
                        ? `复制 ${exportFilename}`
                        : `Copy ${exportFilename}`}
                  </span>
                </CtpButton>
              </div>

              <CtpCodeWindow
                filename={exportFilename}
                badge={`${activeFlavourSpec.name.toUpperCase()} · ${accent.toUpperCase()}`}
                lines={exportLines}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
