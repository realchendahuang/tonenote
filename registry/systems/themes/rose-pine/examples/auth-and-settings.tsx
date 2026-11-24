import { Check, Copy, Download, Feather, RotateCcw, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  RPN_EDITION_SPECS,
  RpnAtelierMark,
  RpnBadge,
  RpnButton,
  RpnCssWindow,
  RpnEditionRibbon,
  RpnFolioFrame,
  RpnIcon,
  RpnInput,
  RpnMoodPicker,
  RpnTabs,
  RpnToggle,
  rpnMoodClass,
  type RpnCssLine,
  type RpnEditionId,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

interface PressErrors {
  email?: string;
  handle?: string;
  pass?: string;
}

type ExportTarget = "css" | "neovim" | "ghostty";

export default function RosePineAuthAndSettings({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("love");
  const [variant, setVariant] = React.useState<RpnEditionId>("main");
  const [exportTarget, setExportTarget] = React.useState<ExportTarget>("css");

  const [email, setEmail] = React.useState("lin.su@soho-pine.press");
  const [handle, setHandle] = React.useState("RPN-SOHO-118");
  const [pass, setPass] = React.useState("");
  const [errors, setErrors] = React.useState<PressErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [italicProse, setItalicProse] = React.useState(true);
  const [dawnGrain, setDawnGrain] = React.useState(true);
  const [dimInactive, setDimInactive] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const edSpec = RPN_EDITION_SPECS[variant];

  const validate = (): PressErrors => {
    const next: PressErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的诗社作者邮箱。" : "Enter a valid author email address.";
    }
    if (!/^RPN-[A-Z0-9-]{3,}$/i.test(handle.trim())) {
      next.handle = isZh
        ? "版权印记须以 RPN- 开头（如 RPN-SOHO-118）。"
        : "Colophon handle must begin with RPN- (e.g. RPN-SOHO-118).";
    }
    if (pass.trim().length < 6) {
      next.pass = isZh
        ? "请输入至少 6 位同步口令（或点击填充示例）。"
        : "Enter at least 6 characters for your passphrase.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 320);
  };

  const fillDemo = () => {
    setEmail("lin.su@soho-pine.press");
    setHandle("RPN-SOHO-118");
    setPass("natural-pine-dawn");
    setErrors({});
  };

  const resetForm = () => {
    setEmail("");
    setHandle("");
    setPass("");
    setErrors({});
    setSignedIn(false);
  };

  const { filename, tag, lines, rawText } = React.useMemo<{
    filename: string;
    tag: string;
    lines: RpnCssLine[];
    rawText: string;
  }>(() => {
    const activeHex = edSpec[mood];
    const memberMark = (handle.trim() || "RPN-SOHO-118").toUpperCase();

    if (exportTarget === "neovim") {
      const codeLines: RpnCssLine[] = [
        {
          tokens: [
            { text: `-- Rosé Pine (${edSpec.monogram}) · Press ${memberMark}`, tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "require", tone: "pine" },
            { text: '("rose-pine").', tone: "plain" },
            { text: "setup", tone: "rose" },
            { text: "({", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: "  variant", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: `"${variant}"`, tone: "gold" },
            { text: ",", tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  dim_inactive_windows", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: String(dimInactive), tone: "love" },
            { text: ",", tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  styles", tone: "foam" },
            { text: " = { ", tone: "plain" },
            { text: "italic", tone: "iris" },
            { text: " = ", tone: "muted" },
            { text: String(italicProse), tone: "love" },
            { text: ", ", tone: "muted" },
            { text: "transparency", tone: "iris" },
            { text: " = ", tone: "muted" },
            { text: String(!dawnGrain), tone: "love" },
            { text: " },", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: "  highlight_groups", tone: "foam" },
            { text: " = {", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: "    CursorLineNr", tone: "iris" },
            { text: " = { ", tone: "plain" },
            { text: "fg", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: `"${activeHex}"`, tone: "accent" },
            { text: " },", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: "    TelescopeBorder", tone: "iris" },
            { text: " = { ", tone: "plain" },
            { text: "fg", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: `"${edSpec.pine}"`, tone: "pine" },
            { text: " },", tone: "plain" },
          ],
        },
        { tokens: [{ text: "  },", tone: "plain" }] },
        { tokens: [{ text: "})", tone: "plain" }] },
        {
          tokens: [
            { text: "vim.cmd", tone: "pine" },
            { text: '("colorscheme ', tone: "plain" },
            {
              text: variant === "main" ? "rose-pine" : `rose-pine-${variant}`,
              tone: "gold",
            },
            { text: '")', tone: "plain" },
          ],
        },
      ];
      return {
        filename: `rose-pine-${variant}.lua`,
        tag: "NEOVIM LUA",
        lines: codeLines,
        rawText: codeLines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n"),
      };
    }

    if (exportTarget === "ghostty") {
      const codeLines: RpnCssLine[] = [
        {
          tokens: [
            { text: `# Ghostty · Rosé Pine ${edSpec.monogram} (${memberMark})`, tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "background", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: edSpec.base, tone: "gold" },
          ],
        },
        {
          tokens: [
            { text: "foreground", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: edSpec.text, tone: "rose" },
          ],
        },
        {
          tokens: [
            { text: "cursor-color", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: activeHex, tone: "accent" },
          ],
        },
        {
          tokens: [
            { text: "selection-background", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: edSpec.overlay, tone: "iris" },
          ],
        },
        {
          tokens: [
            { text: "palette", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: `1=${edSpec.love}`, tone: "love" },
          ],
        },
        {
          tokens: [
            { text: "palette", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: `2=${edSpec.pine}`, tone: "pine" },
          ],
        },
        {
          tokens: [
            { text: "palette", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: `3=${edSpec.gold}`, tone: "gold" },
          ],
        },
        {
          tokens: [
            { text: "palette", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: `6=${edSpec.foam}`, tone: "foam" },
          ],
        },
        {
          tokens: [
            { text: "unfocused-split-opacity", tone: "foam" },
            { text: " = ", tone: "muted" },
            { text: dimInactive ? "0.78" : "0.96", tone: "rose" },
          ],
        },
      ];
      return {
        filename: `rose-pine-${variant}.ghostty`,
        tag: "GHOSTTY",
        lines: codeLines,
        rawText: codeLines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n"),
      };
    }

    // Default: rose-pine.css
    const cssLines: RpnCssLine[] = [
      {
        tokens: [
          {
            text: `/* rose-pine.css · ${edSpec.monogram} · silk ${mood} · ${memberMark} */`,
            tone: "muted",
          },
        ],
      },
      {
        tokens: [
          { text: variant === "dawn" ? ":root" : `.rose-pine-${variant}`, tone: "iris" },
          { text: " {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --rp-base", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: edSpec.base, tone: "gold" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --rp-surface", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: edSpec.surface, tone: "gold" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --rp-overlay", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: edSpec.overlay, tone: "gold" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --rp-text", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: edSpec.text, tone: "rose" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --rp-ribbon", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: activeHex, tone: "accent" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --rp-prose-italic", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: italicProse ? "italic" : "normal", tone: "pine" },
          { text: ";", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: "  --rp-dawn-grain", tone: "foam" },
          { text: ": ", tone: "muted" },
          { text: dawnGrain ? "0.08" : "0", tone: "rose" },
          { text: ";", tone: "muted" },
        ],
      },
      { tokens: [{ text: "}", tone: "plain" }] },
    ];
    return {
      filename: "rose-pine.css",
      tag: "CSS VARS",
      lines: cssLines,
      rawText: cssLines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n"),
    };
  }, [edSpec, variant, mood, handle, exportTarget, italicProse, dawnGrain, dimInactive]);

  const handleCopyConfig = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(rawText);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        {/* Left: Press Colophon Member Sign-In */}
        <section className="min-w-0 lg:col-span-5">
          <RpnFolioFrame
            folioStamp={isZh ? "版权页会员凭证" : "PRESS COLOPHON SIGN-IN"}
            colophon="SOHO PINE"
            ribbonMood={mood}
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <RpnAtelierMark className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <h1 className="rpn-display truncate text-lg font-semibold text-[var(--rpn-ink)] italic">
                      {isZh ? "诗社版权页登录" : "Colophon Member Sign-In"}
                    </h1>
                    <p className="truncate text-xs text-[var(--rpn-ink-muted)]">
                      {isZh
                        ? "校验作者印记并同步三版排印偏好"
                        : "Verify press handle & sync edition prefs"}
                    </p>
                  </div>
                </div>
                {signedIn ? (
                  <RpnBadge tone="foam">
                    <RpnIcon icon={Check} size="xs" />
                    {isZh ? "已验印" : "Verified"}
                  </RpnBadge>
                ) : null}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <RpnInput
                  label={isZh ? "作者邮箱" : "Author Email"}
                  type="email"
                  placeholder="lin.su@soho-pine.press"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                />
                <RpnInput
                  label={isZh ? "版权印记编号（RPN-）" : "Press Handle (RPN-)"}
                  placeholder="RPN-SOHO-118"
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  error={errors.handle}
                />
                <RpnInput
                  label={isZh ? "同步口令" : "Sync Passphrase"}
                  type="password"
                  placeholder={isZh ? "至少 6 位口令或一键填充示例" : "Min 6 chars or fill demo"}
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
                  error={errors.pass}
                />
                <div className="flex flex-wrap gap-2 pt-1">
                  <RpnButton type="submit" variant="accent" loading={submitting}>
                    <RpnIcon icon={ShieldCheck} size="xs" />
                    {isZh ? "校验并进入书房" : "Verify & Enter"}
                  </RpnButton>
                  <RpnButton type="button" variant="surface" onClick={fillDemo}>
                    {isZh ? "填充示例凭据" : "Fill Demo"}
                  </RpnButton>
                  <RpnButton type="button" variant="outline" onClick={resetForm}>
                    <RpnIcon icon={RotateCcw} size="xs" />
                    {isZh ? "清空" : "Clear"}
                  </RpnButton>
                </div>
              </form>

              {signedIn ? (
                <div
                  style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                  className="rpn-velvet-rise space-y-2 border border-[var(--rpn-foam)]/45 bg-[var(--rpn-foam-soft)] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--rpn-foam-text)]">
                    <span className="flex items-center gap-1.5">
                      <RpnIcon icon={Feather} size="sm" />
                      {isZh ? "松风诗社会员印记已生效" : "Soho Pine Member Pass Active"}
                    </span>
                    <span className="rpn-mono">{handle.toUpperCase()}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--rpn-ink-sub)]">
                    {isZh
                      ? `已绑定默认版本 ${edSpec.label.zh}（${edSpec.base}）与 ${mood.toUpperCase()} 丝带主调，右侧导出配置已自动署印。`
                      : `Bound default ${edSpec.monogram} (${edSpec.base}) with ${mood.toUpperCase()} silk ribbon; exporter stamped automatically.`}
                  </p>
                </div>
              ) : null}
            </div>
          </RpnFolioFrame>
        </section>

        {/* Right: Multi-Target Rosé Pine Theme Exporter */}
        <section className="min-w-0 space-y-5 lg:col-span-7">
          <div className="rpn-card space-y-4 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RpnIcon icon={Sliders} size="sm" className="text-[var(--rpn-accent-text)]" />
                <h2 className="rpn-display text-lg font-semibold text-[var(--rpn-ink)] italic">
                  {isZh ? "Rosé Pine 三版主题导出台" : "Rosé Pine Theme Exporter"}
                </h2>
              </div>
              <RpnBadge tone="accent">
                {edSpec.monogram} · {mood.toUpperCase()}
              </RpnBadge>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <div className="rpn-mono text-[11px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                  {isZh ? "1. 选择官方版本（Main / Moon / Dawn）" : "1. Official Edition"}
                </div>
                <RpnEditionRibbon value={variant} onChange={setVariant} locale={locale} />
              </div>

              <div className="space-y-1.5">
                <div className="rpn-mono text-[11px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                  {isZh ? "2. 选择丝带强调色" : "2. Silk-Ribbon Accent"}
                </div>
                <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
              </div>
            </div>

            <div className="divide-y divide-[var(--rpn-rule-faint)] border-t border-[var(--rpn-rule)] pt-2">
              <RpnToggle
                checked={italicProse}
                onChange={setItalicProse}
                label={isZh ? "斜体诗句与代码注释" : "Italic Prose & Syntax Comments"}
                description={
                  isZh
                    ? "在 CSS 与 Neovim 配置中启用柔和斜体注释层次。"
                    : "Applies gentle italic styling to comments and epigraphs across outputs."
                }
              />
              <RpnToggle
                checked={dawnGrain}
                onChange={setDawnGrain}
                label={isZh ? "Dawn 晨纸微纹理柔光" : "Dawn Warm Parchment Grain"}
                description={
                  isZh
                    ? "保留浅色模式纸质柔光，关闭后输出透明背景设定。"
                    : "Keeps unbleached paper grain in Dawn; disables solid background when off."
                }
              />
              <RpnToggle
                checked={dimInactive}
                onChange={setDimInactive}
                label={isZh ? "淡化非活动分屏窗口" : "Dim Inactive Splits & Panes"}
                description={
                  isZh
                    ? "联动 Neovim dim_inactive_windows 与 Ghostty 非焦点分屏透明度。"
                    : "Toggles Neovim dim_inactive_windows and Ghostty unfocused-split-opacity."
                }
              />
            </div>
          </div>

          {/* Live Multi-Target Exporter Panel */}
          <div className="rpn-card space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <RpnTabs
                value={exportTarget}
                onChange={setExportTarget}
                items={[
                  { id: "css", label: "rose-pine.css" },
                  { id: "neovim", label: "Neovim Lua" },
                  { id: "ghostty", label: "Ghostty Config" },
                ]}
              />
              <RpnButton size="sm" variant="accent" onClick={handleCopyConfig}>
                <RpnIcon icon={copied ? Check : Copy} size="xs" />
                {copied ? (isZh ? "已复制配置" : "Copied") : isZh ? "一键复制" : "Copy Config"}
              </RpnButton>
            </div>

            <RpnCssWindow
              filename={filename}
              tag={`${edSpec.monogram} · ${tag}`}
              lines={lines}
              edition={variant}
              moodForEdition={mood}
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--rpn-ink-muted)]">
              <span className="rpn-mono flex items-center gap-1.5">
                <RpnIcon icon={Download} size="xs" className="text-[var(--rpn-accent-text)]" />
                {filename} · {edSpec.base} / {edSpec[mood]}
              </span>
              <span className="rpn-mono text-[11px]">
                {isZh
                  ? "切换上方三版色带即可实时预览配色"
                  : "Flip Main / Moon / Dawn to preview live"}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
