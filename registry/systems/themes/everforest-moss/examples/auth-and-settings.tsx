import { Check, Copy, FileCode2, FolderSync, Leaf, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  EVF_CONTRAST_TIERS,
  EvfBadge,
  EvfButton,
  EvfContrastLadder,
  EvfHerbariumMark,
  EvfIcon,
  EvfInput,
  EvfTabs,
  EvfToggle,
  EvfYamlWindow,
  evfContrastClass,
  type EvfContrastTier,
  type EvfLocale,
  type EvfYamlLine,
} from "../primitives";

interface VaultErrors {
  email?: string;
  vaultId?: string;
  pass?: string;
}

type ExportFormat = "neovim" | "obsidian" | "alacritty";

export default function EverforestMossAuthAndSettings({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("mei.he@bryophyte-notes.org");
  const [vaultId, setVaultId] = React.useState("EVF-MOSS-119");
  const [pass, setPass] = React.useState("");
  const [errors, setErrors] = React.useState<VaultErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  const [contrast, setContrast] = React.useState<EvfContrastTier>("medium");
  const [parchmentDay, setParchmentDay] = React.useState(true);
  const [aquaWikiLinks, setAquaWikiLinks] = React.useState(true);
  const [italicComments, setItalicComments] = React.useState(true);
  const [format, setFormat] = React.useState<ExportFormat>("neovim");
  const [copied, setCopied] = React.useState(false);

  const tierSpec = EVF_CONTRAST_TIERS[contrast];

  const validate = (): VaultErrors => {
    const next: VaultErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的研究员邮箱。" : "Enter a valid curator email address.";
    }
    if (!/^EVF-[A-Z0-9-]{3,}$/i.test(vaultId.trim())) {
      next.vaultId = isZh
        ? "标本库编号须以 EVF- 开头（如 EVF-MOSS-119）。"
        : "Vault ID must begin with EVF- (e.g. EVF-MOSS-119).";
    }
    if (pass.trim().length < 6) {
      next.pass = isZh
        ? "请输入至少 6 位同步口令。"
        : "Enter at least 6 characters for passphrase.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setConnected(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setConnected(true);
    }, 300);
  };

  const fillDemo = () => {
    setEmail("mei.he@bryophyte-notes.org");
    setVaultId("EVF-MOSS-119");
    setPass("canopy-herbarium-19");
    setErrors({});
  };

  const linkHexDark = aquaWikiLinks ? "#83c092" : "#a7c080";
  const linkHexLight = aquaWikiLinks ? "#1d654b" : "#485e16";

  const NEOVIM_LINES: EvfYamlLine[] = [
    {
      tokens: [
        { text: `-- Neovim · Everforest (${contrast}) · vault `, tone: "muted" },
        { text: vaultId.toUpperCase(), tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "require", tone: "blue" },
        { text: "(", tone: "muted" },
        { text: '"everforest"', tone: "sage" },
        { text: ").", tone: "muted" },
        { text: "setup", tone: "aqua" },
        { text: "({", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  background", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: `"${contrast}"`, tone: "yellow" },
        { text: `, -- ${tierSpec.darkBg} / ${tierSpec.lightBg}`, tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  italics", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: String(italicComments), tone: "purple" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  disable_italic_comments", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: String(!italicComments), tone: "purple" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  ui_contrast", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: contrast === "hard" ? '"high"' : '"low"', tone: "orange" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  on_highlights", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: "function", tone: "red" },
        { text: "(hl) hl.Underlined = { fg = ", tone: "plain" },
        { text: `"${linkHexDark}"`, tone: "aqua" },
        { text: " } ", tone: "plain" },
        { text: "end", tone: "red" },
        { text: ",", tone: "muted" },
      ],
    },
    { tokens: [{ text: "})", tone: "muted" }] },
    {
      tokens: [
        { text: "vim.o.background", tone: "blue" },
        { text: " = ", tone: "muted" },
        { text: parchmentDay ? '"light"' : '"dark"', tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "vim.cmd.colorscheme", tone: "blue" },
        { text: "(", tone: "muted" },
        { text: '"everforest"', tone: "sage" },
        { text: ")", tone: "muted" },
      ],
    },
  ];

  const OBSIDIAN_LINES: EvfYamlLine[] = [
    {
      tokens: [
        { text: `/* Obsidian Snippet · Everforest ${contrast.toUpperCase()} */`, tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: parchmentDay ? ".theme-light" : ".theme-dark", tone: "yellow" },
        { text: " {", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --background-primary", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: parchmentDay ? tierSpec.lightBg : tierSpec.darkBg, tone: "sage" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --background-secondary", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: parchmentDay ? tierSpec.lightSurface : tierSpec.darkSurface, tone: "sage" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --text-normal", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: parchmentDay ? "#374248" : "#d3c6aa", tone: "orange" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --link-color", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: parchmentDay ? linkHexLight : linkHexDark, tone: "blue" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --font-italic-comments", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: italicComments ? "italic" : "normal", tone: "purple" },
        { text: ";", tone: "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "muted" }] },
  ];

  const ALACRITTY_LINES: EvfYamlLine[] = [
    {
      tokens: [
        {
          text: `# Alacritty TOML · Everforest ${parchmentDay ? "Light" : "Dark"} ${contrast}`,
          tone: "muted",
        },
      ],
    },
    { tokens: [{ text: "[colors.primary]", tone: "yellow" }] },
    {
      tokens: [
        { text: "background", tone: "aqua" },
        { text: " = ", tone: "muted" },
        { text: `"${parchmentDay ? tierSpec.lightBg : tierSpec.darkBg}"`, tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "foreground", tone: "aqua" },
        { text: " = ", tone: "muted" },
        { text: `"${parchmentDay ? "#374248" : "#d3c6aa"}"`, tone: "orange" },
      ],
    },
    { tokens: [{ text: "[colors.normal]", tone: "yellow" }] },
    {
      tokens: [
        { text: "green", tone: "aqua" },
        { text: " = ", tone: "muted" },
        { text: `"${parchmentDay ? "#485e16" : "#a7c080"}"`, tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "cyan", tone: "aqua" },
        { text: " = ", tone: "muted" },
        { text: `"${parchmentDay ? linkHexLight : linkHexDark}"`, tone: "aqua" },
      ],
    },
    {
      tokens: [
        { text: "red", tone: "aqua" },
        { text: " = ", tone: "muted" },
        { text: `"${parchmentDay ? "#a33330" : "#e67e80"}"`, tone: "red" },
      ],
    },
    {
      tokens: [
        { text: "yellow", tone: "aqua" },
        { text: " = ", tone: "muted" },
        { text: `"${parchmentDay ? "#755100" : "#dbbc7f"}"`, tone: "yellow" },
      ],
    },
  ];

  const ACTIVE_EXPORT =
    format === "neovim"
      ? { filename: "everforest.lua", tag: "NEOVIM LUA", lines: NEOVIM_LINES }
      : format === "obsidian"
        ? { filename: "everforest-herbarium.css", tag: "OBSIDIAN CSS", lines: OBSIDIAN_LINES }
        : { filename: "everforest.toml", tag: "ALACRITTY TOML", lines: ALACRITTY_LINES };

  const plainExportText = ACTIVE_EXPORT.lines
    .map((line) => line.tokens.map((t) => t.text).join(""))
    .join("\n");

  const handleCopyExport = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(plainExportText);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Top Vault & Profile Header */}
        <header className="evf-card flex flex-col gap-3.5 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <EvfHerbariumMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <h1 className="evf-display text-lg font-semibold text-[var(--evf-ink)]">
                {isZh ? "苔原知识库同步与护眼配置导出" : "Herbarium Vault Sync & Profile Exporter"}
              </h1>
              <p className="text-xs text-[var(--evf-ink-muted)]">
                {isZh
                  ? "连接本地 Markdown 标本库，并即时生成 Neovim、Obsidian 与 Alacritty 的 Everforest 配置文件。"
                  : "Authenticate your botanical vault and export live Everforest profiles for Neovim, Obsidian, and Alacritty."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <EvfBadge tone={connected ? "sage" : "neutral"}>
              <EvfIcon icon={connected ? Check : FolderSync} size="xs" />
              {connected
                ? isZh
                  ? "已连接标本库"
                  : "Vault Synced"
                : isZh
                  ? "待签入验证"
                  : "Awaiting Sign-In"}
            </EvfBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN (5 cols): Herbarium Vault Sync Auth */}
          <section className="evf-card flex min-w-0 flex-col justify-between space-y-5 p-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--evf-rule-faint)] pb-3">
                <div>
                  <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                    {isZh ? "标本库研究员签入" : "Curator Vault Sign-In"}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--evf-ink-muted)]">
                    {isZh
                      ? "同步压制标本索引、田野手记与个人阅读偏好"
                      : "Sync pressed specimen indices, notes, and comfort prefs"}
                  </p>
                </div>
                <EvfBadge tone="aqua">{vaultId.toUpperCase() || "EVF"}</EvfBadge>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <EvfInput
                  label={isZh ? "研究员邮箱" : "Curator Email"}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                />
                <EvfInput
                  label={isZh ? "标本库编号（EVF- 开头）" : "Vault Identifier (EVF- Prefix)"}
                  value={vaultId}
                  onChange={(e) => setVaultId(e.target.value)}
                  error={errors.vaultId}
                  hint={
                    isZh
                      ? "例如 EVF-MOSS-119，用于绑定本地压制标本目录。"
                      : "Example: EVF-MOSS-119 for your local bryophyte directory."
                  }
                />
                <EvfInput
                  label={isZh ? "同步口令" : "Sync Passphrase"}
                  type="password"
                  placeholder={
                    isZh ? "输入至少 6 位口令或点击示例填充" : "Min 6 chars or autofill demo"
                  }
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  error={errors.pass}
                />
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <EvfButton type="submit" variant="sage" loading={submitting}>
                    <EvfIcon icon={ShieldCheck} size="xs" />
                    {isZh ? "校验并连接知识库" : "Verify & Connect"}
                  </EvfButton>
                  <EvfButton type="button" variant="outline" onClick={fillDemo}>
                    {isZh ? "填充示例凭据" : "Fill Demo"}
                  </EvfButton>
                </div>
              </form>
            </div>

            {connected ? (
              <div className="evf-canopy-settle space-y-2.5 rounded-[6px] border border-[var(--evf-sage)]/45 bg-[var(--evf-sage-soft)] p-3.5 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[var(--evf-sage-text)]">
                  <EvfIcon icon={Leaf} size="sm" />
                  <span>
                    {isZh
                      ? `已同步标本库 ${vaultId.toUpperCase()}`
                      : `Synced vault ${vaultId.toUpperCase()}`}
                  </span>
                </div>
                <div className="evf-mono grid grid-cols-2 gap-2 border-t border-[var(--evf-sage)]/25 pt-2 text-[11px] text-[var(--evf-ink-sub)]">
                  <span>~/herbarium/moss</span>
                  <span className="text-right">148 notes · rev #419</span>
                </div>
              </div>
            ) : (
              <div className="evf-panel-deep space-y-1 p-3.5 text-xs text-[var(--evf-ink-muted)]">
                <div className="evf-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--evf-ink-sub)]">
                  {isZh ? "本地优先同步提示" : "Local-First Sync Note"}
                </div>
                <p className="leading-relaxed">
                  {isZh
                    ? "点击「填充示例凭据」可立即测试完整校验流，不发送任何外部请求。"
                    : "Use Fill Demo to test end-to-end validation locally without network calls."}
                </p>
              </div>
            )}
          </section>

          {/* RIGHT COLUMN (7 cols): Live Everforest Profile Exporter */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            <div className="evf-card space-y-4 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <EvfIcon icon={Sliders} size="sm" className="text-[var(--evf-sage-text)]" />
                  <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                    {isZh ? "Everforest 护眼参数与导出器" : "Everforest Profile Exporter"}
                  </h2>
                </div>
                <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                  {parchmentDay ? tierSpec.lightBg : tierSpec.darkBg} · {contrast.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-[var(--evf-ink-sub)]">
                  {isZh ? "背景反差密度（实时作用于下方代码画布）" : "Surface Contrast Density"}
                </div>
                <EvfContrastLadder
                  value={contrast}
                  onChange={setContrast}
                  locale={locale}
                  compact
                />
              </div>

              <div className="divide-y divide-[var(--evf-rule-faint)] border-t border-[var(--evf-rule)] pt-2">
                <EvfToggle
                  checked={parchmentDay}
                  onChange={setParchmentDay}
                  label={
                    isZh ? "日间暖羊皮纸画布（Parchment Daylight）" : "Parchment Daylight Palette"
                  }
                  description={
                    isZh
                      ? `导出配置默认切换为柔和草纸底色（${tierSpec.lightBg}）与深松炭墨。`
                      : `Targets soft rag parchment (${tierSpec.lightBg}) with deep pine-slate ink.`
                  }
                />
                <EvfToggle
                  checked={aquaWikiLinks}
                  onChange={setAquaWikiLinks}
                  label={
                    isZh ? "林泉青双向链接（Aqua Wiki-Links）" : "Aqua Bidirectional Wiki-Links"
                  }
                  description={
                    isZh
                      ? "使用柔和林泉青标识标本交叉引用与下划线链接，避免刺眼纯蓝。"
                      : "Renders wiki-links and highlights in calm spring aqua instead of sharp blue."
                  }
                />
                <EvfToggle
                  checked={italicComments}
                  onChange={setItalicComments}
                  label={isZh ? "斜体注释与拉丁学名" : "Italic Botanical Comments"}
                  description={
                    isZh
                      ? "在编辑器注释与物种双名法中启用斜体衬线韵律。"
                      : "Applies italic styling to code comments and binomial species notes."
                  }
                />
              </div>
            </div>

            {/* Live Switchable Exporter Window wrapped in .evf-contrast-* */}
            <div className={`${evfContrastClass(contrast)} evf-specimen-canvas space-y-3 p-4`}>
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <EvfTabs
                  value={format}
                  onChange={setFormat}
                  items={[
                    { id: "neovim", label: "Neovim Lua" },
                    { id: "obsidian", label: "Obsidian CSS" },
                    { id: "alacritty", label: "Alacritty TOML" },
                  ]}
                />

                <EvfButton size="sm" variant="sage" onClick={handleCopyExport}>
                  <EvfIcon icon={copied ? Check : Copy} size="xs" />
                  {copied ? (isZh ? "已复制配置" : "Copied") : isZh ? "复制配置" : "Copy Config"}
                </EvfButton>
              </div>

              <EvfYamlWindow
                filename={ACTIVE_EXPORT.filename}
                tag={ACTIVE_EXPORT.tag}
                surface="specimen"
                lines={ACTIVE_EXPORT.lines}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[var(--evf-ink-muted)]">
                <span className="flex items-center gap-1.5">
                  <EvfIcon icon={FileCode2} size="xs" className="text-[var(--evf-aqua-text)]" />
                  {isZh
                    ? `配置随上方 ${contrast.toUpperCase()} 与三项开关实时重算`
                    : `Live-synced to ${contrast.toUpperCase()} tier and comfort toggles`}
                </span>
                <span className="evf-mono text-[var(--evf-sage-text)]">
                  {ACTIVE_EXPORT.lines.length} {isZh ? "行" : "lines"}
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
