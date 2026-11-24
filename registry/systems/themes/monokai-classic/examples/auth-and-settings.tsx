import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  MnkBadge,
  MnkBracketMark,
  MnkButton,
  MnkEditorWindow,
  MnkIcon,
  MnkInput,
  MnkSpectrumPicker,
  MnkToggle,
  mnkHueClass,
  type MnkCodeLine,
  type MnkHueId,
  type MnkLocale,
} from "../primitives";

export default function MonokaiAuthSettings({ locale = "zh" }: { locale?: MnkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<MnkHueId>("lime");
  const [email, setEmail] = React.useState("");
  const [licenseKey, setLicenseKey] = React.useState("");
  const [emailErr, setEmailErr] = React.useState("");
  const [keyErr, setKeyErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [activated, setActivated] = React.useState(false);

  const [italicTypes, setItalicTypes] = React.useState(true);
  const [showMinimap, setShowMinimap] = React.useState(true);
  const [paperDaySync, setPaperDaySync] = React.useState(true);

  const fillDemo = () => {
    setEmail("wimer.dev@textcraft.studio");
    setLicenseKey("MNK-2006-SUBLIME-CLASSIC");
    setEmailErr("");
    setKeyErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!email.trim() || !email.includes("@")) {
      setEmailErr(
        isZh ? "请输入有效的织码工坊开发者邮箱。" : "Enter a valid TextCraft developer email."
      );
      ok = false;
    } else {
      setEmailErr("");
    }
    if (!licenseKey.trim().startsWith("MNK-") || licenseKey.trim().length < 12) {
      setKeyErr(
        isZh
          ? "许可证密钥必须以 MNK- 开头且不少于 12 位。"
          : "License key must start with MNK- (12+ chars)."
      );
      ok = false;
    } else {
      setKeyErr("");
    }
    if (!ok) {
      setActivated(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setActivated(true);
    }, 390);
  };

  const PREFS_JSON: MnkCodeLine[] = [
    {
      tokens: [
        { text: "// ~/Library/Application Support/TextCraft/Preferences.json", tone: "muted" },
      ],
    },
    { tokens: [{ text: "{", tone: "plain" }] },
    {
      active: true,
      cursor: true,
      tokens: [
        { text: '  "color_scheme"', tone: "cyan", italic: true },
        { text: ": ", tone: "magenta" },
        { text: `"Monokai Classic (${hue})"`, tone: "straw" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "italic_storage_types"', tone: "cyan", italic: true },
        { text: ": ", tone: "magenta" },
        { text: String(italicTypes), tone: "violet" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "show_minimap"', tone: "cyan", italic: true },
        { text: ": ", tone: "magenta" },
        { text: String(showMinimap), tone: "violet" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "light_paper_auto_sync"', tone: "cyan", italic: true },
        { text: ": ", tone: "magenta" },
        { text: String(paperDaySync), tone: "violet" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "license_registered"', tone: "lime" },
        { text: ": ", tone: "magenta" },
        { text: String(activated), tone: activated ? "lime" : "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  return (
    <div className={`mnk-root ${mnkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <div className="mnk-card flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <MnkBracketMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <h1 className="mnk-display truncate text-lg font-bold text-[var(--mnk-ink)] sm:text-xl">
                {isZh ? "编辑器许可证与莫诺凯配色设定" : "Editor License & Monokai Preferences"}
              </h1>
              <p className="mnk-mono truncate text-xs text-[var(--mnk-ink-muted)]">
                TEXTCRAFT STUDIO · PREFERENCES.SUBLIME-SETTINGS
              </p>
            </div>
          </div>
          <MnkSpectrumPicker value={hue} onChange={setHue} locale={locale} />
        </div>

        {/* 12-Col License Form + Preferences Export */}
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mnk-card min-w-0 space-y-4 p-5 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MnkIcon icon={KeyRound} size="sm" className="text-[var(--mnk-accent-text)]" />
                <h2 className="mnk-display text-base font-bold text-[var(--mnk-ink)]">
                  {isZh ? "激活 TextCraft 原生许可证" : "Activate TextCraft Native License"}
                </h2>
              </div>
              <MnkButton size="sm" variant="tray" onClick={fillDemo}>
                <MnkIcon icon={Sparkles} size="xs" />
                {isZh ? "填入示例密钥" : "Fill Demo Key"}
              </MnkButton>
            </div>

            <MnkInput
              label={isZh ? "开发者账号邮箱" : "Developer Account Email"}
              type="email"
              placeholder="wimer.dev@textcraft.studio"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailErr}
            />

            <MnkInput
              label={isZh ? "莫诺凯工作站密钥（MNK-*）" : "Monokai License Key (MNK-*)"}
              placeholder="MNK-2006-SUBLIME-CLASSIC"
              value={licenseKey}
              onChange={(e) => setLicenseKey(e.target.value)}
              error={keyErr}
              helper={
                isZh
                  ? "用于解锁跨设备 Base16 主题云同步与多光标宏配置。"
                  : "Unlocks Base16 theme cloud sync and multi-cursor macro profiles."
              }
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MnkButton type="submit" variant="accent" loading={loading}>
                <MnkIcon icon={ShieldCheck} size="xs" />
                {isZh ? "验证并注册许可证" : "Verify & Register"}
              </MnkButton>
              {activated ? (
                <MnkBadge tone="lime">
                  <MnkIcon icon={Check} size="xs" />
                  {isZh ? "已注册 · 永久授权" : "REGISTERED · UNLIMITED"}
                </MnkBadge>
              ) : null}
            </div>

            {activated ? (
              <div className="mnk-status-reveal mnk-tray space-y-1 p-3.5 text-xs">
                <div className="font-semibold text-[var(--mnk-lime-text)]">
                  {isZh ? "TextCraft Studio 开发者授权已生效" : "TextCraft Studio License Active"}
                </div>
                <p className="text-[var(--mnk-ink-sub)]">
                  {isZh
                    ? `已绑定 ${email}，Monokai Classic 暖炭与浅稿纸配置已同步。`
                    : `Bound to ${email}. Monokai Classic charcoal & light-paper profiles synced.`}
                </p>
              </div>
            ) : null}
          </form>

          {/* Right: Editor Preferences + Live JSON Preview */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="mnk-card divide-y divide-[var(--mnk-border-faint)] px-5 py-3">
              <div className="flex items-center gap-2 pb-2.5">
                <MnkIcon icon={Sliders} size="sm" className="text-[var(--mnk-cyan-text)]" />
                <h2 className="mnk-display text-base font-bold text-[var(--mnk-ink)]">
                  {isZh ? "编辑器视觉与语法偏好" : "Editor Visual & Grammar Prefs"}
                </h2>
              </div>
              <MnkToggle
                checked={italicTypes}
                onChange={setItalicTypes}
                label={isZh ? "斜体电光青 storage.type 语法" : "Italic Electric Cyan Storage Types"}
                description={
                  isZh
                    ? "开启 IBM Plex Mono 真斜体，重现经典 TextMate / Sublime 语法节奏。"
                    : "Enables true IBM Plex Mono italic tokens for types and parameters."
                }
              />
              <MnkToggle
                checked={showMinimap}
                onChange={setShowMinimap}
                label={isZh ? "显示右侧代码迷你地图" : "Display Right-Edge Minimap"}
                description={
                  isZh
                    ? "在宽屏视口显示语法密度色带，快速定位文件结构。"
                    : "Displays a compact syntax-color density column on wider screens."
                }
              />
              <MnkToggle
                checked={paperDaySync}
                onChange={setPaperDaySync}
                label={isZh ? "白昼自动切入 Monokai Light 稿纸" : "Auto-Switch Monokai Light Paper"}
                description={
                  isZh
                    ? "跟随系统外观切换至 #FAFAFA 清爽莫诺凯浅色稿纸模式。"
                    : "Follows OS appearance into #FAFAFA crisp Monokai Light drafting paper."
                }
              />
            </div>

            <MnkEditorWindow
              file="Preferences.sublime-settings"
              lines={PREFS_JSON}
              showMinimap={showMinimap}
              italicTypes={italicTypes}
              statusLeft={activated ? "LICENSE: REGISTERED" : "LICENSE: EVALUATION"}
              statusRight={`ACCENT: ${hue.toUpperCase()}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
