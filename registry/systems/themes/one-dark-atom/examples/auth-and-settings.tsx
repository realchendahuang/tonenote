import { Check, Copy, KeyRound, Moon, ShieldCheck, Sliders, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkButton,
  OdkHuePicker,
  OdkIcon,
  OdkInput,
  OdkTabs,
  OdkToggle,
  OdkWorkbenchPane,
  odkHueClass,
  type OdkCodeLine,
  type OdkHueId,
  type OdkLocale,
} from "../primitives";

type ExportFormat = "cson" | "json" | "css";
type ThemePolarity = "dark" | "light";

export default function OneDarkAuthSettings({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [exportPolarity, setExportPolarity] = React.useState<ThemePolarity>("dark");
  const [exportFormat, setExportFormat] = React.useState<ExportFormat>("cson");
  const [fontSize, setFontSize] = React.useState<"13" | "14" | "15">("14");
  const [tabLength, setTabLength] = React.useState<"2" | "4">("2");
  const [italicKeywords, setItalicKeywords] = React.useState(true);
  const [gitTreeBadges, setGitTreeBadges] = React.useState(true);
  const [softWrap, setSoftWrap] = React.useState(false);
  const [showInvisibles, setShowInvisibles] = React.useState(false);
  const [copiedExport, setCopiedExport] = React.useState(false);

  // APM Publisher Auth State
  const [handle, setHandle] = React.useState("");
  const [token, setToken] = React.useState("");
  const [handleErr, setHandleErr] = React.useState("");
  const [tokenErr, setTokenErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const uiThemeName = exportPolarity === "dark" ? "one-dark-ui" : "one-light-ui";
  const syntaxThemeName = exportPolarity === "dark" ? "one-dark-syntax" : "one-light-syntax";

  const fillDemo = () => {
    setHandle("@proton-themes");
    setToken("ODK-2015-ATOM-ONEDARK");
    setHandleErr("");
    setTokenErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!handle.trim().startsWith("@") || handle.trim().length < 4) {
      setHandleErr(
        isZh
          ? "APM 发布者标识须以 @ 开头且不少于 4 位。"
          : "APM publisher handle must start with @ (4+ chars)."
      );
      ok = false;
    } else {
      setHandleErr("");
    }
    if (!token.trim().startsWith("ODK-") || token.trim().length < 14) {
      setTokenErr(
        isZh
          ? "发布令牌须以 ODK- 开头且不少于 14 位。"
          : "Publisher token must start with ODK- (14+ characters)."
      );
      ok = false;
    } else {
      setTokenErr("");
    }
    if (!ok) {
      setVerified(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setVerified(true);
    }, 360);
  };

  const exportLines = React.useMemo<OdkCodeLine[]>(() => {
    if (exportFormat === "cson") {
      return [
        {
          tokens: [
            { text: "# ~/.proton/config.cson · Atom Editor Config", tone: "muted", italic: true },
          ],
        },
        { tokens: [{ text: '"*":', tone: "gold" }] },
        { tokens: [{ text: "  core:", tone: "lavender", italic: true }] },
        {
          active: true,
          git: "modified",
          tokens: [
            { text: "    themes: [", tone: "plain" },
            { text: `"${uiThemeName}"`, tone: "sage" },
            { text: ", ", tone: "plain" },
            { text: `"${syntaxThemeName}"`, tone: "sage" },
            { text: "]", tone: "plain" },
          ],
        },
        { tokens: [{ text: "  editor:", tone: "lavender", italic: true }] },
        {
          tokens: [
            { text: "    fontFamily: ", tone: "coral" },
            { text: '"JetBrains Mono"', tone: "sage" },
          ],
        },
        {
          tokens: [
            { text: "    fontSize: ", tone: "coral" },
            { text: fontSize, tone: "gold" },
            { text: "  # tabLength: ", tone: "muted", italic: true },
            { text: tabLength, tone: "gold" },
          ],
        },
        {
          tokens: [
            { text: "    softWrap: ", tone: "coral" },
            { text: String(softWrap), tone: "cyan" },
            { text: ", showInvisibles: ", tone: "coral" },
            { text: String(showInvisibles), tone: "cyan" },
          ],
        },
        {
          git: "added",
          tokens: [
            { text: '  "one-dark-syntax": { accent: ', tone: "plain" },
            { text: `"${hue}"`, tone: "sky" },
            { text: ", italics: ", tone: "plain" },
            { text: String(italicKeywords), tone: "gold" },
            { text: " }", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: '  "tree-view": { gitBadges: ', tone: "plain" },
            { text: String(gitTreeBadges), tone: "gold" },
            { text: " }", tone: "plain" },
          ],
        },
      ];
    }

    if (exportFormat === "json") {
      return [
        {
          tokens: [
            { text: "// settings.json · One Dark / One Light", tone: "muted", italic: true },
          ],
        },
        { tokens: [{ text: "{", tone: "plain" }] },
        {
          active: true,
          git: "modified",
          tokens: [
            { text: '  "workbench.colorTheme"', tone: "coral" },
            { text: ": ", tone: "cyan" },
            {
              text: exportPolarity === "dark" ? '"One Dark Pro"' : '"Atom One Light"',
              tone: "sage",
            },
            { text: ",", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: '  "editor.fontSize"', tone: "coral" },
            { text: ": ", tone: "cyan" },
            { text: fontSize, tone: "gold" },
            { text: ', "editor.tabSize": ', tone: "coral" },
            { text: tabLength, tone: "gold" },
            { text: ",", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: '  "oneDarkPro.italic"', tone: "coral" },
            { text: ": ", tone: "cyan" },
            { text: String(italicKeywords), tone: "gold" },
            { text: ",", tone: "plain" },
          ],
        },
        {
          git: verified ? "added" : undefined,
          tokens: [
            { text: '  "apm.publisherVerified"', tone: "coral" },
            { text: ": ", tone: "cyan" },
            { text: String(verified), tone: verified ? "sage" : "muted" },
          ],
        },
        { tokens: [{ text: "}", tone: "plain" }] },
      ];
    }

    return [
      {
        tokens: [
          {
            text: `/* ${exportPolarity === "dark" ? "Atom One Dark" : "Atom One Light"} CSS Tokens */`,
            tone: "muted",
            italic: true,
          },
        ],
      },
      { tokens: [{ text: ":root {", tone: "lavender", italic: true }] },
      {
        active: true,
        tokens: [
          { text: "  --editor-bg", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: exportPolarity === "dark" ? "#282c34" : "#fafafa", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --tree-view-bg", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: exportPolarity === "dark" ? "#21252b" : "#eaeaeb", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --syntax-blue", tone: "sky" },
          { text: ": ", tone: "cyan" },
          { text: exportPolarity === "dark" ? "#61afef" : "#4078f2", tone: "sky" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --syntax-coral", tone: "coral" },
          { text: ": ", tone: "cyan" },
          { text: exportPolarity === "dark" ? "#e06c75" : "#e45649", tone: "coral" },
          { text: ";", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: "  --syntax-sage", tone: "sage" },
          { text: ": ", tone: "cyan" },
          { text: exportPolarity === "dark" ? "#98c379" : "#50a14f", tone: "sage" },
          { text: ";", tone: "plain" },
        ],
      },
      { tokens: [{ text: "}", tone: "lavender", italic: true }] },
    ];
  }, [
    exportFormat,
    exportPolarity,
    uiThemeName,
    syntaxThemeName,
    fontSize,
    tabLength,
    softWrap,
    showInvisibles,
    hue,
    italicKeywords,
    gitTreeBadges,
    verified,
  ]);

  const plainExportText = React.useMemo(
    () => exportLines.map((line) => line.tokens.map((t) => t.text).join("")).join("\n"),
    [exportLines]
  );

  const handleCopyConfig = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(plainExportText);
    }
    setCopiedExport(true);
    window.setTimeout(() => setCopiedExport(false), 1600);
  };

  const previewFilename =
    exportFormat === "cson"
      ? "config.cson"
      : exportFormat === "json"
        ? "settings.json"
        : `${exportPolarity === "dark" ? "one-dark" : "one-light"}.css`;

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1260px] space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--odk-border)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <OdkBadge tone="accent">CONFIG.CSON · ONE DARK &amp; ONE LIGHT</OdkBadge>
            <h1 className="odk-display text-2xl font-bold text-[var(--odk-ink)]">
              {isZh
                ? "config.cson 实时导出与 APM 发布者认证"
                : "Live config.cson Exporter & APM Publisher"}
            </h1>
          </div>
          <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5 Columns: Editor Prefs + APM Publisher Auth */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            {/* One Dark vs One Light Polarity & Editor Controls */}
            <section className="odk-card space-y-4 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="odk-display flex items-center gap-2 text-sm font-bold text-[var(--odk-ink)]">
                  <OdkIcon icon={Sliders} size="sm" className="text-[var(--odk-accent-text)]" />
                  <span>{isZh ? "One Dark / One Light 导出配置" : "Theme & Buffer Options"}</span>
                </span>
                <div className="inline-flex gap-1 rounded-[4px] border border-[var(--odk-border)] bg-[var(--odk-bg-deep)] p-0.5">
                  <button
                    type="button"
                    onClick={() => setExportPolarity("dark")}
                    style={{
                      backgroundColor:
                        exportPolarity === "dark" ? "var(--odk-accent-fill)" : "transparent",
                      color:
                        exportPolarity === "dark" ? "var(--odk-on-accent)" : "var(--odk-ink-muted)",
                    }}
                    className="odk-mono inline-flex cursor-pointer items-center gap-1 rounded-[3px] px-2 py-1 text-[11px] font-semibold"
                  >
                    <OdkIcon icon={Moon} size="xs" />
                    <span>One Dark</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setExportPolarity("light")}
                    style={{
                      backgroundColor:
                        exportPolarity === "light" ? "var(--odk-accent-fill)" : "transparent",
                      color:
                        exportPolarity === "light"
                          ? "var(--odk-on-accent)"
                          : "var(--odk-ink-muted)",
                    }}
                    className="odk-mono inline-flex cursor-pointer items-center gap-1 rounded-[3px] px-2 py-1 text-[11px] font-semibold"
                  >
                    <OdkIcon icon={Sun} size="xs" />
                    <span>One Light</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="space-y-1">
                  <div className="odk-mono text-[10px] text-[var(--odk-ink-muted)] uppercase">
                    {isZh ? "字号" : "Font Size"}
                  </div>
                  <OdkTabs
                    value={fontSize}
                    onChange={setFontSize}
                    items={[
                      { id: "13", label: "13px" },
                      { id: "14", label: "14px" },
                      { id: "15", label: "15px" },
                    ]}
                  />
                </div>
                <div className="space-y-1">
                  <div className="odk-mono text-[10px] text-[var(--odk-ink-muted)] uppercase">
                    {isZh ? "缩进" : "Tab Width"}
                  </div>
                  <OdkTabs
                    value={tabLength}
                    onChange={setTabLength}
                    items={[
                      { id: "2", label: "2 sp" },
                      { id: "4", label: "4 sp" },
                    ]}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <OdkToggle
                  checked={italicKeywords}
                  onChange={setItalicKeywords}
                  label={isZh ? "斜体关键词" : "Italic Keywords"}
                  hint="one-dark-syntax"
                />
                <OdkToggle
                  checked={gitTreeBadges}
                  onChange={setGitTreeBadges}
                  label={isZh ? "Tree-View Git 标记" : "Tree-View Git"}
                  hint="tree-view.gitBadges"
                />
                <OdkToggle
                  checked={softWrap}
                  onChange={setSoftWrap}
                  label={isZh ? "长行自动折行" : "Soft Wrap"}
                  hint="editor.softWrap"
                />
                <OdkToggle
                  checked={showInvisibles}
                  onChange={setShowInvisibles}
                  label={isZh ? "显示空白符" : "Show Invisibles"}
                  hint="editor.showInvisibles"
                />
              </div>
            </section>

            {/* APM Publisher Token Form */}
            <form onSubmit={handleSubmit} className="odk-card space-y-3.5 p-4 sm:p-5" noValidate>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="odk-display flex items-center gap-2 text-sm font-bold text-[var(--odk-ink)]">
                  <OdkIcon icon={KeyRound} size="sm" className="text-[var(--odk-accent-text)]" />
                  {isZh ? "APM 主题发布令牌" : "APM Publisher Token"}
                </span>
                <OdkButton size="sm" variant="tray" onClick={fillDemo}>
                  <OdkIcon icon={Sparkles} size="xs" />
                  {isZh ? "演示凭据" : "Demo Token"}
                </OdkButton>
              </div>

              <OdkInput
                label={isZh ? "发布者标识 (@handle)" : "Publisher Handle (@handle)"}
                placeholder="@proton-themes"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                error={handleErr}
              />

              <OdkInput
                label={isZh ? "发布令牌 (ODK-*)" : "Publish Token (ODK-*)"}
                placeholder="ODK-2015-ATOM-ONEDARK"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                error={tokenErr}
              />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <OdkButton type="submit" variant="accent" loading={loading}>
                  <OdkIcon icon={ShieldCheck} size="xs" />
                  {loading
                    ? isZh
                      ? "正在核验..."
                      : "Verifying..."
                    : isZh
                      ? "验证发布令牌"
                      : "Verify Token"}
                </OdkButton>
                {verified ? (
                  <OdkBadge tone="sage">
                    <OdkIcon icon={Check} size="xs" />
                    {isZh ? "已授权发布" : "Publisher Ready"}
                  </OdkBadge>
                ) : null}
              </div>
            </form>
          </div>

          {/* Right 7 Columns: Live One Dark vs One Light Scoped Exporter */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <OdkTabs
                value={exportFormat}
                onChange={setExportFormat}
                ariaLabel={isZh ? "导出格式" : "Export format"}
                items={[
                  { id: "cson", label: "config.cson" },
                  { id: "json", label: "settings.json" },
                  { id: "css", label: "CSS Tokens" },
                ]}
              />
              <OdkButton size="sm" variant="accent" onClick={handleCopyConfig}>
                <OdkIcon icon={copiedExport ? Check : Copy} size="xs" />
                <span>
                  {copiedExport
                    ? isZh
                      ? "已复制配置"
                      : "Copied Config"
                    : isZh
                      ? `复制 ${previewFilename}`
                      : `Copy ${previewFilename}`}
                </span>
              </OdkButton>
            </div>

            {/* Scoped Preview Wrapper renders authentic One Dark (#282c34) OR One Light (#fafafa) live! */}
            <div
              className={`${
                exportPolarity === "dark" ? "odk-preview-dark" : "odk-preview-light"
              } ${odkHueClass(hue)} rounded-[8px] border border-[var(--odk-border-strong)] p-3`}
              style={{ backgroundColor: "var(--odk-bg)" }}
            >
              <div className="odk-mono mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-[var(--odk-ink-muted)]">
                <span className="font-semibold text-[var(--odk-ink)]">
                  {exportPolarity === "dark"
                    ? "Preview · Atom One Dark (#282c34)"
                    : "Preview · Atom One Light (#fafafa)"}
                </span>
                <span className="text-[var(--odk-accent-text)]">
                  {uiThemeName} + {syntaxThemeName}
                </span>
              </div>

              <OdkWorkbenchPane
                filename={previewFilename}
                secondaryTab={exportPolarity === "dark" ? "one-dark-ui.less" : "one-light-ui.less"}
                language={
                  exportFormat === "cson"
                    ? "CoffeeScript CSON"
                    : exportFormat === "json"
                      ? "JSON"
                      : "CSS Variables"
                }
                lines={exportLines}
                enableItalics={italicKeywords}
                showTree={gitTreeBadges}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
