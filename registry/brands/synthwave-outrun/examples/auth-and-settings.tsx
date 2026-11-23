import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  SynBadge,
  SynButton,
  SynChannelPicker,
  SynIcon,
  SynInput,
  SynRackMonitor,
  SynSunMark,
  SynToggle,
  synChannelClass,
  type SynChannelId,
  type SynCodeLine,
  type SynLocale,
} from "../primitives";

export default function SynthwaveAuthSettings({ locale = "zh" }: { locale?: SynLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SynChannelId>("magenta");
  const [email, setEmail] = React.useState("");
  const [licenseKey, setLicenseKey] = React.useState("");
  const [emailErr, setEmailErr] = React.useState("");
  const [keyErr, setKeyErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [activated, setActivated] = React.useState(false);

  const [horizonCruise, setHorizonCruise] = React.useState(true);
  const [sunsetPaperAuto, setSunsetPaperAuto] = React.useState(true);
  const [chromeBloom, setChromeBloom] = React.useState(true);

  const fillDemo = () => {
    setEmail("maya@solstice84.studio");
    setLicenseKey("SOL84-OUTRUN-1984-CHROME");
    setEmailErr("");
    setKeyErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!email.trim() || !email.includes("@")) {
      setEmailErr(
        isZh ? "请输入有效的 Solstice '84 工作室邮箱。" : "Enter a valid Solstice '84 studio email."
      );
      ok = false;
    } else {
      setEmailErr("");
    }
    if (!licenseKey.trim().startsWith("SOL84-") || licenseKey.trim().length < 12) {
      setKeyErr(
        isZh
          ? "机架许可证必须以 SOL84- 开头且不少于 12 位。"
          : "Studio license key must start with SOL84- (12+ chars)."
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
    }, 420);
  };

  const CONFIG_EXPORT: SynCodeLine[] = [
    { tokens: [{ text: "// ~/.config/solstice84/solstice84.config.json", tone: "muted" }] },
    { tokens: [{ text: "{", tone: "plain" }] },
    {
      active: true,
      tokens: [
        { text: '  "neonChannel"', tone: "cyan" },
        { text: ": ", tone: "muted" },
        { text: `"${channel}"`, tone: "accent" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: '  "horizonGridCruise"', tone: "cyan" },
        { text: ": ", tone: "muted" },
        { text: String(horizonCruise), tone: "gold" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: '  "sunsetPaperDaySync"', tone: "cyan" },
        { text: ": ", tone: "muted" },
        { text: String(sunsetPaperAuto), tone: "gold" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: '  "chromeBorderHalo"', tone: "cyan" },
        { text: ": ", tone: "muted" },
        { text: String(chromeBloom), tone: "gold" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: '  "studioDeckActivated"', tone: "mint" },
        { text: ": ", tone: "muted" },
        { text: String(activated), tone: activated ? "mint" : "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  return (
    <div className={`syn-root ${synChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <div className="syn-card flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <SynSunMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <h1 className="syn-display truncate text-lg font-bold text-[var(--syn-ink)] sm:text-xl">
                {isZh ? "机架许可证与霓虹校准" : "Studio Deck Auth & Neon Calibration"}
              </h1>
              <p className="syn-mono truncate text-xs text-[var(--syn-ink-muted)]">
                SOLSTICE &apos;84 · SYNTHWAVE WORKSTATION PREFS
              </p>
            </div>
          </div>
          <SynChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </div>

        {/* 12-Col Form + Calibration & Export */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Studio License Activation Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="syn-card min-w-0 space-y-4 p-5 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SynIcon icon={KeyRound} size="sm" className="text-[var(--syn-accent-text)]" />
                <h2 className="syn-display text-base font-bold text-[var(--syn-ink)]">
                  {isZh ? "激活 Solstice '84 合成机架" : "Activate Solstice '84 Studio Deck"}
                </h2>
              </div>
              <SynButton size="sm" variant="surface" onClick={fillDemo}>
                <SynIcon icon={Sparkles} size="xs" />
                {isZh ? "填入示例密钥" : "Fill Demo Key"}
              </SynButton>
            </div>

            <SynInput
              label={isZh ? "工作室账号邮箱" : "Studio Account Email"}
              type="email"
              placeholder="maya@solstice84.studio"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailErr}
            />

            <SynInput
              label={isZh ? "硬件机架序列号（SOL84-*）" : "Hardware License Key (SOL84-*)"}
              placeholder="SOL84-OUTRUN-1984-CHROME"
              value={licenseKey}
              onChange={(e) => setLicenseKey(e.target.value)}
              error={keyErr}
              helper={
                isZh
                  ? "用于同步云端音色库与 SynthWave '84 双极色板预设。"
                  : "Syncs cloud patch banks and SynthWave '84 dual-mode presets."
              }
            />

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <SynButton type="submit" variant="accent" loading={loading}>
                <SynIcon icon={ShieldCheck} size="xs" />
                {isZh ? "验证并连接机架" : "Verify & Link Deck"}
              </SynButton>
              {activated ? (
                <SynBadge tone="mint">
                  <SynIcon icon={Check} size="xs" />
                  {isZh ? "已激活 · 云端同步中" : "ACTIVATED · SYNCED"}
                </SynBadge>
              ) : null}
            </div>

            {activated ? (
              <div className="syn-rack-slide syn-deck space-y-1 p-3.5 text-xs">
                <div className="font-semibold text-[var(--syn-mint-text)]">
                  {isZh ? "Solstice '84 工作室席位已连接" : "Solstice '84 Studio Seat Linked"}
                </div>
                <p className="text-[var(--syn-ink-sub)]">
                  {isZh
                    ? `已绑定 ${email}，所有 6 声部合成器音色与落日纸浅色配置已同步。`
                    : `Linked to ${email}. All 6-voice patches and sunset-paper presets are now synced.`}
                </p>
              </div>
            ) : null}
          </form>

          {/* Right: Calibration Switches + Live Config Preview */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="syn-card divide-y divide-[var(--syn-border-faint)] px-5 py-3">
              <div className="flex items-center gap-2 pb-2.5">
                <SynIcon icon={Sliders} size="sm" className="text-[var(--syn-cyan-text)]" />
                <h2 className="syn-display text-base font-bold text-[var(--syn-ink)]">
                  {isZh ? "视觉与地平线校准偏好" : "Visual & Horizon Calibration"}
                </h2>
              </div>
              <SynToggle
                checked={horizonCruise}
                onChange={setHorizonCruise}
                label={isZh ? "透视落日地平线巡航" : "Perspective Horizon Grid Cruise"}
                description={
                  isZh
                    ? "控制主页与着色器实验室中的纯 CSS 地平线网格流动。"
                    : "Controls pure-CSS perspective grid scrolling in hero and shader labs."
                }
              />
              <SynToggle
                checked={sunsetPaperAuto}
                onChange={setSunsetPaperAuto}
                label={isZh ? "白昼自动切换复古落日纸" : "Auto-Switch Retro Sunset Paper"}
                description={
                  isZh
                    ? "跟随系统浅色主题自动切换至 #FCF5EE 高反差落日纸界面。"
                    : "Follows OS light polarity to switch into #FCF5EE high-contrast sunset paper."
                }
              />
              <SynToggle
                checked={chromeBloom}
                onChange={setChromeBloom}
                label={isZh ? "克制镀铬外框高光" : "Restrained Chrome Frame Glow"}
                description={
                  isZh
                    ? "仅为代码监视器外框添加柔和发光，正文与数字保持绝对清晰。"
                    : "Adds subtle glow only to monitor frames while keeping body copy razor-sharp."
                }
              />
            </div>

            <SynRackMonitor
              title="solstice84.config.json"
              lines={CONFIG_EXPORT}
              statusLeft={activated ? "LICENSE: VERIFIED" : "LICENSE: UNBOUND"}
              statusRight={`CHANNEL: ${channel.toUpperCase()}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
