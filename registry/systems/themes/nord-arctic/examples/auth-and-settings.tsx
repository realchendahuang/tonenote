import { Check, Copy, Radio, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  NraBadge,
  NraButton,
  NraCompassMark,
  NraIcon,
  NraInput,
  NraTabs,
  NraToggle,
  NraYamlWindow,
  type NraLocale,
  type NraYamlLine,
} from "../primitives";

interface AuthErrors {
  email?: string;
  callsign?: string;
  key?: string;
}

type ExportTarget = "neovim" | "terminal" | "vscode";
type FrostAccentChoice = "nord8" | "nord7" | "nord10";

const ACCENT_HEX: Record<FrostAccentChoice, { hex: string; label: string }> = {
  nord8: { hex: "#88c0d0", label: "Nord8 Frost Cyan" },
  nord7: { hex: "#8fbcbb", label: "Nord7 Glacier Mint" },
  nord10: { hex: "#5e81ac", label: "Nord10 Deep Fjord" },
};

export default function NordArcticAuthAndSettings({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("astrid.holm@svalbard-desk.org");
  const [callsign, setCallsign] = React.useState("SVB-NORTH-01");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<AuthErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [target, setTarget] = React.useState<ExportTarget>("neovim");
  const [polarity, setPolarity] = React.useState<"polar-night" | "snow-storm">("polar-night");
  const [frostAccent, setFrostAccent] = React.useState<FrostAccentChoice>("nord8");
  const [italicComments, setItalicComments] = React.useState(true);
  const [auroraAlert, setAuroraAlert] = React.useState(true);
  const [copiedConfig, setCopiedConfig] = React.useState(false);

  const validate = (): AuthErrors => {
    const next: AuthErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的科考站邮箱地址。"
        : "Enter a valid observatory email address.";
    }
    if (!/^SVB-[A-Z0-9-]{3,}$/i.test(callsign.trim())) {
      next.callsign = isZh
        ? "呼号须以 SVB- 开头（如 SVB-NORTH-01）。"
        : "Callsign must begin with SVB- (e.g. SVB-NORTH-01).";
    }
    if (passkey.trim().length < 6) {
      next.key = isZh
        ? "请输入至少 6 位站点同步口令。"
        : "Enter a station passkey of at least 6 characters.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setVerified(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerified(true);
    }, 320);
  };

  const fillDemo = () => {
    setEmail("astrid.holm@svalbard-desk.org");
    setCallsign("SVB-NORTH-01");
    setPasskey("polar-frost-78n");
    setErrors({});
  };

  const bgHex = polarity === "polar-night" ? "#2e3440" : "#eceff4";
  const surfaceHex = polarity === "polar-night" ? "#3b4252" : "#f8fafc";
  const fgHex = polarity === "polar-night" ? "#eceff4" : "#2e3440";
  const accentHex = ACCENT_HEX[frostAccent].hex;

  const configMeta = React.useMemo((): {
    filename: string;
    tag: string;
    lines: NraYamlLine[];
    raw: string;
  } => {
    if (target === "neovim") {
      const lines: NraYamlLine[] = [
        {
          tokens: [
            { text: `-- nord-arctic.lua · Station ${callsign.toUpperCase()}`, tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "require", tone: "glacier" },
            { text: "(", tone: "plain" },
            { text: '"nord"', tone: "green" },
            { text: ").setup({", tone: "plain" },
          ],
        },
        {
          tokens: [
            { text: "  background", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: `"${polarity === "polar-night" ? "dark" : "light"}"`, tone: "amber" },
            { text: ",", tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  canvas", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: `"${bgHex}"`, tone: "mint" },
            { text: ", -- ", tone: "muted" },
            { text: polarity === "polar-night" ? "nord0" : "nord6", tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  focus_accent", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: `"${accentHex}"`, tone: "frost" },
            { text: `, -- ${frostAccent}`, tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  italic_comments", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: String(italicComments), tone: "purple" },
            { text: ",", tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "  aurora_diagnostics", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: String(auroraAlert), tone: "orange" },
            { text: ", -- nord11..nord15", tone: "muted" },
          ],
        },
        { tokens: [{ text: "})", tone: "plain" }] },
      ];
      return {
        filename: "lua/plugins/nord-arctic.lua",
        tag: "NEOVIM",
        lines,
        raw: lines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n"),
      };
    }

    if (target === "terminal") {
      const lines: NraYamlLine[] = [
        {
          tokens: [
            {
              text: `# alacritty-nord.toml · ${polarity} (${callsign.toUpperCase()})`,
              tone: "muted",
            },
          ],
        },
        { tokens: [{ text: "[colors.primary]", tone: "glacier" }] },
        {
          tokens: [
            { text: "background", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: `"${bgHex}"`, tone: "amber" },
          ],
        },
        {
          tokens: [
            { text: "foreground", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: `"${fgHex}"`, tone: "green" },
          ],
        },
        { tokens: [{ text: "[colors.cursor]", tone: "glacier" }] },
        {
          tokens: [
            { text: "cursor", tone: "frost" },
            { text: " = ", tone: "muted" },
            { text: `"${accentHex}"`, tone: "frost" },
            { text: ` # ${frostAccent}`, tone: "muted" },
          ],
        },
        { tokens: [{ text: "[colors.normal]", tone: "glacier" }] },
        {
          tokens: [
            { text: "red", tone: "red" },
            { text: ' = "#bf616a"  ', tone: "muted" },
            { text: "green", tone: "green" },
            { text: ' = "#a3be8c"', tone: "muted" },
          ],
        },
        {
          tokens: [
            { text: "yellow", tone: "amber" },
            { text: ' = "#ebcb8b"  ', tone: "muted" },
            { text: "cyan", tone: "mint" },
            { text: ' = "#88c0d0"', tone: "muted" },
          ],
        },
      ];
      return {
        filename: "alacritty-nord.toml",
        tag: "TERMINAL",
        lines,
        raw: lines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n"),
      };
    }

    const lines: NraYamlLine[] = [
      { tokens: [{ text: "{", tone: "plain" }] },
      {
        tokens: [
          { text: '  "workbench.colorTheme"', tone: "frost" },
          { text: ": ", tone: "muted" },
          {
            text: `"${polarity === "polar-night" ? "Nord Polar Night" : "Nord Snow Storm"}"`,
            tone: "green",
          },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: '  "workbench.colorCustomizations"', tone: "frost" },
          { text: ": {", tone: "plain" },
        ],
      },
      {
        tokens: [
          { text: '    "editor.background"', tone: "glacier" },
          { text: ": ", tone: "muted" },
          { text: `"${bgHex}"`, tone: "amber" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: '    "sideBar.background"', tone: "glacier" },
          { text: ": ", tone: "muted" },
          { text: `"${surfaceHex}"`, tone: "mint" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: '    "focusBorder"', tone: "glacier" },
          { text: ": ", tone: "muted" },
          { text: `"${accentHex}"`, tone: "frost" },
          { text: ",", tone: "muted" },
        ],
      },
      {
        tokens: [
          { text: '    "editorGutter.addedBackground"', tone: "glacier" },
          { text: ": ", tone: "muted" },
          { text: '"#a3be8c"', tone: "green" },
        ],
      },
      { tokens: [{ text: "  }", tone: "plain" }] },
      { tokens: [{ text: "}", tone: "plain" }] },
    ];
    return {
      filename: ".vscode/settings.json",
      tag: "VSCODE",
      lines,
      raw: lines.map((l) => l.tokens.map((t) => t.text).join("")).join("\n"),
    };
  }, [
    accentHex,
    auroraAlert,
    bgHex,
    callsign,
    fgHex,
    frostAccent,
    italicComments,
    polarity,
    surfaceHex,
    target,
  ]);

  const handleCopyConfig = () => {
    setCopiedConfig(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(configMeta.raw);
    }
    window.setTimeout(() => setCopiedConfig(false), 1500);
  };

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Operator Station Banner */}
        <header className="nra-card flex flex-wrap items-center justify-between gap-4 px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <NraCompassMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <h1 className="nra-display truncate text-lg font-bold text-[var(--nra-ink)]">
                {isZh
                  ? "站务操作员鉴权与 Nord 配置生成器"
                  : "Station Operator Auth & Nord Config Generator"}
              </h1>
              <p className="nra-mono truncate text-[11px] text-[var(--nra-ink-muted)]">
                SVALBARD OPERATOR DESK · NEOVIM / TERMINAL / VSCODE
              </p>
            </div>
          </div>
          {verified ? (
            <NraBadge tone="green">
              <NraIcon icon={Check} size="xs" />
              {isZh ? `${callsign.toUpperCase()} 已握手` : `${callsign.toUpperCase()} VERIFIED`}
            </NraBadge>
          ) : (
            <NraBadge tone="frost">{isZh ? "等待操作员签入" : "AWAITING OPERATOR"}</NraBadge>
          )}
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Station Operator Auth */}
          <section className="nra-card min-w-0 space-y-5 p-6 lg:col-span-5">
            <div className="space-y-1">
              <h2 className="nra-display text-base font-bold text-[var(--nra-ink)]">
                {isZh ? "科考站链路口令签入" : "Observatory Operator Sign-In"}
              </h2>
              <p className="text-xs text-[var(--nra-ink-muted)]">
                {isZh
                  ? "验证斯瓦尔巴值守凭据以解锁遥测写入与远程配置同步。"
                  : "Verify Svalbard shift credentials to unlock telemetry writes and remote profile sync."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <NraInput
                label={isZh ? "观测员邮箱" : "Operator Email"}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <NraInput
                label={isZh ? "观测站呼号" : "Station Callsign"}
                value={callsign}
                onChange={(e) => setCallsign(e.target.value)}
                error={errors.callsign}
              />
              <NraInput
                label={isZh ? "同步口令" : "Sync Passkey"}
                type="password"
                placeholder={
                  isZh ? "输入至少 6 位口令或点击填充示例" : "Min 6 chars or autofill demo"
                }
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                error={errors.key}
              />
              <div className="flex flex-wrap gap-2.5 pt-1">
                <NraButton type="submit" variant="frost" loading={submitting}>
                  <NraIcon icon={ShieldCheck} size="xs" />
                  {isZh ? "校验并连接站点" : "Verify & Connect"}
                </NraButton>
                <NraButton type="button" variant="outline" onClick={fillDemo}>
                  {isZh ? "填充示例凭据" : "Fill Demo"}
                </NraButton>
              </div>
            </form>

            {verified ? (
              <div className="nra-frost-settle flex items-center gap-2.5 rounded-[4px] border border-[var(--nra-aurora-green)]/45 bg-[var(--nra-aurora-green-soft)] px-3.5 py-2.5 text-xs text-[var(--nra-aurora-green-text)]">
                <NraIcon icon={Radio} size="sm" />
                <span>
                  {isZh
                    ? `站点 ${callsign.toUpperCase()} 已完成加密握手，配置模板已就绪。`
                    : `Station ${callsign.toUpperCase()} authenticated; Nord profiles ready to export.`}
                </span>
              </div>
            ) : null}
          </section>

          {/* Right: Live Nord Neovim / Terminal / VSCode Config Generator */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            <div className="nra-card space-y-4 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <NraIcon icon={Sliders} size="sm" className="text-[var(--nra-frost-text)]" />
                  <h2 className="nra-display text-base font-bold text-[var(--nra-ink)]">
                    {isZh ? "Nord 终端与编辑器配置导出" : "Live Nord Editor & Terminal Generator"}
                  </h2>
                </div>
                <NraTabs
                  value={target}
                  onChange={setTarget}
                  items={[
                    { id: "neovim", label: "Neovim Lua" },
                    { id: "terminal", label: "Alacritty" },
                    { id: "vscode", label: "VSCode" },
                  ]}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[var(--nra-ink-sub)]">
                    {isZh ? "画布外观" : "Canvas Mode"}
                  </div>
                  <NraTabs
                    value={polarity}
                    onChange={setPolarity}
                    items={[
                      { id: "polar-night", label: "Polar Night" },
                      { id: "snow-storm", label: "Snow Storm" },
                    ]}
                  />
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-medium text-[var(--nra-ink-sub)]">
                    {isZh ? "Frost 焦点通道" : "Frost Focus Channel"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["nord8", "nord7", "nord10"] as const).map((id) => {
                      const active = frostAccent === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setFrostAccent(id)}
                          style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                          className={[
                            "nra-transition inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 font-mono text-xs font-medium",
                            active
                              ? "border-[var(--nra-frost)] bg-[var(--nra-frost-soft)] text-[var(--nra-frost-text)]"
                              : "border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] text-[var(--nra-ink-sub)] hover:border-[var(--nra-frost)]/60",
                          ].join(" ")}
                        >
                          <span
                            style={{ backgroundColor: `var(--nra-${id})` }}
                            className="h-2.5 w-2.5 rounded-full"
                            aria-hidden="true"
                          />
                          <span>{id}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[var(--nra-rule-faint)] border-t border-[var(--nra-rule)] pt-2">
                <NraToggle
                  checked={italicComments}
                  onChange={setItalicComments}
                  label={isZh ? "斜体注释与气象备注" : "Italic Comments & Field Notes"}
                  description={
                    isZh
                      ? "在 Neovim 语法树中以柔和斜体呈现注释与文档字符串。"
                      : "Renders Treesitter comments and docstrings in quiet italics."
                  }
                />
                <NraToggle
                  checked={auroraAlert}
                  onChange={setAuroraAlert}
                  label={
                    isZh
                      ? "Aurora 语义诊断高亮（Nord11–Nord15）"
                      : "Aurora Diagnostic Highlights (Nord11–15)"
                  }
                  description={
                    isZh
                      ? "将 LSP 错误、警告、提示分别映射至极光红、琥珀与霜青。"
                      : "Maps LSP errors, warnings, and hints to Aurora Red, Amber, and Frost."
                  }
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="nra-mono inline-flex items-center gap-1.5 text-xs text-[var(--nra-ink-muted)]">
                  <NraIcon icon={Terminal} size="xs" className="text-[var(--nra-frost-text)]" />
                  {configMeta.filename}
                </span>
                <NraButton size="sm" variant="surface" onClick={handleCopyConfig}>
                  <NraIcon icon={copiedConfig ? Check : Copy} size="xs" />
                  {copiedConfig
                    ? isZh
                      ? "已复制配置"
                      : "Copied Config"
                    : isZh
                      ? "复制配置"
                      : "Copy Config"}
                </NraButton>
              </div>
              <NraYamlWindow
                filename={configMeta.filename}
                tag={configMeta.tag}
                lines={configMeta.lines}
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
