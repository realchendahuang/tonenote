import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  OdkBadge,
  OdkButton,
  OdkHuePicker,
  OdkIcon,
  OdkInput,
  OdkToggle,
  OdkWorkbenchPane,
  odkHueClass,
  type OdkCodeLine,
  type OdkHueId,
  type OdkLocale,
} from "../primitives";

export default function OneDarkAuthSettings({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [handle, setHandle] = React.useState("");
  const [token, setToken] = React.useState("");
  const [handleErr, setHandleErr] = React.useState("");
  const [tokenErr, setTokenErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [italicKeywords, setItalicKeywords] = React.useState(true);
  const [boldFunctions, setBoldFunctions] = React.useState(false);
  const [gitTreeBadges, setGitTreeBadges] = React.useState(true);
  const [autoOneLight, setAutoOneLight] = React.useState(true);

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
          ? "APM 发布者标识必须以 @ 开头且不少于 4 位。"
          : "APM publisher handle must start with @ (4+ chars)."
      );
      ok = false;
    } else {
      setHandleErr("");
    }
    if (!token.trim().startsWith("ODK-") || token.trim().length < 14) {
      setTokenErr(
        isZh
          ? "发布令牌必须以 ODK- 开头且不少于 14 位。"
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
    }, 410);
  };

  const SETTINGS_LINES: OdkCodeLine[] = [
    { tokens: [{ text: "// ~/.proton/settings.json", tone: "muted", italic: true }] },
    { tokens: [{ text: "{", tone: "plain" }] },
    {
      active: true,
      cursor: true,
      git: "modified",
      tokens: [
        { text: '  "workbench.colorTheme"', tone: "coral" },
        { text: ": ", tone: "cyan" },
        { text: `"One Dark Pro (${hue})"`, tone: "sage" },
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
      tokens: [
        { text: '  "oneDarkPro.bold"', tone: "coral" },
        { text: ": ", tone: "cyan" },
        { text: String(boldFunctions), tone: "gold" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "treeView.gitBadges"', tone: "coral" },
        { text: ": ", tone: "cyan" },
        { text: String(gitTreeBadges), tone: "gold" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "daylight.oneLightSync"', tone: "coral" },
        { text: ": ", tone: "cyan" },
        { text: String(autoOneLight), tone: "gold" },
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

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--odk-border)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <OdkBadge tone="accent">APM PUBLISH · SETTINGS.JSON</OdkBadge>
            <h1 className="odk-display text-2xl font-bold text-[var(--odk-ink)]">
              {isZh ? "APM 发布令牌与 One Dark Pro 偏好" : "APM Publisher & One Dark Pro Prefs"}
            </h1>
          </div>
          <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 6 Columns: Validated APM Publisher Token Form */}
          <div className="min-w-0 lg:col-span-6">
            <form onSubmit={handleSubmit} className="odk-card space-y-4 p-4 sm:p-5" noValidate>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="odk-display flex items-center gap-2 text-sm font-bold text-[var(--odk-ink)]">
                  <OdkIcon icon={KeyRound} size="sm" className="text-[var(--odk-accent-text)]" />
                  {isZh ? "APM 主题发布者认证" : "APM Theme Publisher Auth"}
                </span>
                <OdkButton size="sm" variant="tray" onClick={fillDemo}>
                  <OdkIcon icon={Sparkles} size="xs" />
                  {isZh ? "填入演示凭据" : "Fill Demo Token"}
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
                label={isZh ? "APM 发布令牌 (ODK-*)" : "APM Publish Token (ODK-*)"}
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
                      ? "正在校验令牌..."
                      : "Verifying Token..."
                    : isZh
                      ? "验证发布者令牌"
                      : "Verify Publisher Token"}
                </OdkButton>
                {verified ? (
                  <OdkBadge tone="sage">
                    <OdkIcon icon={Check} size="xs" />
                    {isZh ? "发布者已授权" : "Publisher Authorized"}
                  </OdkBadge>
                ) : null}
              </div>
            </form>
          </div>

          {/* Right 6 Columns: One Dark Pro Preferences & Live settings.json */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="odk-card space-y-3 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--odk-ink)]">
                <OdkIcon icon={Sliders} size="sm" className="text-[var(--odk-accent-text)]" />
                <span>{isZh ? "One Dark Pro 编辑器偏好" : "One Dark Pro Editor Settings"}</span>
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <OdkToggle
                  checked={italicKeywords}
                  onChange={setItalicKeywords}
                  label={isZh ? "斜体关键词与注释" : "Italic Keywords"}
                  hint="oneDarkPro.italic"
                />
                <OdkToggle
                  checked={boldFunctions}
                  onChange={setBoldFunctions}
                  label={isZh ? "加粗函数声明" : "Bold Functions"}
                  hint="oneDarkPro.bold"
                />
                <OdkToggle
                  checked={gitTreeBadges}
                  onChange={setGitTreeBadges}
                  label={isZh ? "Tree-View Git 标记" : "Tree-View Git Badges"}
                  hint="treeView.gitBadges"
                />
                <OdkToggle
                  checked={autoOneLight}
                  onChange={setAutoOneLight}
                  label={isZh ? "日间自动切 One Light" : "Daylight One Light"}
                  hint="daylight.oneLightSync"
                />
              </div>
            </div>

            <OdkWorkbenchPane
              filename="settings.json"
              secondaryTab="config.cson"
              language="JSON with Comments"
              lines={SETTINGS_LINES}
              enableItalics={italicKeywords}
              showTree={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
