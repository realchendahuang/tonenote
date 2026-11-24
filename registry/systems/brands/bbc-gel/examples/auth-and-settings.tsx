import {
  Accessibility,
  Bell,
  Captions,
  CheckCircle2,
  Globe,
  Headphones,
  Lock,
  Mail,
  RefreshCw,
  Tv,
} from "lucide-react";
import * as React from "react";
import {
  GelButton,
  GelCard,
  GelErrorSummary,
  GelSwitch,
  GelTextField,
  MeridianMark,
} from "../primitives";

type CaptionTheme = "classic" | "yellow" | "translucent";
type TextScale = "standard" | "large" | "xlarge";

export default function GelAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("reader@meridian-broadcast.org");
  const [passcode, setPasscode] = React.useState("meridian2026");
  const [keepSignedIn, setKeepSignedIn] = React.useState(true);
  const [errors, setErrors] = React.useState<{ email?: string; passcode?: string }>({});
  const [signedIn, setSignedIn] = React.useState(false);

  // Connected Smart TV / Radio Pairing Code
  const [tvCode, setTvCode] = React.useState("MPB-482");

  // Broadcast Captions & Accessibility Controls
  const [textScale, setTextScale] = React.useState<TextScale>("standard");
  const [captionTheme, setCaptionTheme] = React.useState<CaptionTheme>("yellow");
  const [captionsDefault, setCaptionsDefault] = React.useState(true);
  const [audioDesc, setAudioDesc] = React.useState(true);
  const [signOverlay, setSignOverlay] = React.useState(false);
  const [breakingPush, setBreakingPush] = React.useState(true);
  const [dailyBriefing, setDailyBriefing] = React.useState(true);
  const [region, setRegion] = React.useState<"world" | "europe" | "apac">("world");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; passcode?: string } = {};
    if (!email.includes("@")) {
      nextErrors.email = isZh
        ? "请输入有效的电子邮箱地址（包含 @）。"
        : "Enter a valid email address containing @.";
    }
    if (passcode.trim().length < 6) {
      nextErrors.passcode = isZh
        ? "访问口令至少需要 6 位字符。"
        : "Passcode must be at least 6 characters long.";
    }
    setErrors(nextErrors);
    setSignedIn(Object.keys(nextErrors).length === 0);
  };

  const rotateTvCode = () => {
    const codes = ["MPB-482", "MPB-719", "MPB-305", "MPB-964"];
    const next = codes[(codes.indexOf(tvCode) + 1) % codes.length];
    setTvCode(next);
  };

  const errorList = Object.values(errors).filter(Boolean) as string[];

  const captionStyle: React.CSSProperties =
    captionTheme === "yellow"
      ? { backgroundColor: "#0c0c0d", color: "#ffd230", border: "1px solid #ffd230" }
      : captionTheme === "translucent"
        ? {
            backgroundColor: "rgba(20, 20, 20, 0.78)",
            color: "#ffffff",
            border: "1px solid #545458",
          }
        : { backgroundColor: "#000000", color: "#ffffff", border: "1px solid #343438" };

  const previewFontSize = textScale === "xlarge" ? "16px" : textScale === "large" ? "14px" : "12px";

  return (
    <div
      style={{
        backgroundColor: "var(--gel-bg-canvas)",
        color: "var(--gel-ink)",
        fontFamily: "var(--gel-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Broadcast Account Masthead */}
      <header style={{ backgroundColor: "var(--gel-bg-masthead)" }} className="px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MeridianMark inverted />
            <span
              style={{ color: "var(--gel-ink-on-masthead)" }}
              className="text-sm font-extrabold"
            >
              {isZh ? "子午公共广播 · 听众账号与字幕偏好" : "Meridian Account & Subtitles"}
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] font-bold">
            <span style={{ color: "var(--gel-sport)" }}>{region.toUpperCase()} EDITION</span>
            <span style={{ color: "var(--gel-ink-on-masthead-muted)" }}>
              {isZh ? "跨屏同步" : "TV · RADIO · WEB"}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Account Sign-In + Smart TV Pairing + Briefing Subscriptions */}
          <div className="space-y-6 lg:col-span-5">
            <GelCard accent="news" className="space-y-4 p-5">
              <div className="flex items-center gap-2 border-b border-[var(--gel-border)] pb-3">
                <Lock size={16} style={{ color: "var(--gel-crimson-ink)" }} />
                <h1 className="text-lg font-extrabold">
                  {isZh ? "登录子午听众账号" : "Sign in to Meridian Account"}
                </h1>
              </div>

              <GelErrorSummary
                title={isZh ? "提交前请修正以下问题" : "There is a problem with your details"}
                items={errorList}
              />

              {signedIn ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--gel-success-soft)",
                    borderColor: "var(--gel-success)",
                  }}
                  className="flex items-center gap-2 border-l-4 border p-3.5 text-xs font-bold text-[var(--gel-success-ink)]"
                >
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>
                    {isZh
                      ? `已登录并同步 ${email} 的收藏节目与字幕样式。`
                      : `Signed in: synced saved programmes and subtitle profile for ${email}.`}
                  </span>
                </div>
              ) : null}

              <form onSubmit={handleSignIn} className="space-y-4" noValidate>
                <GelTextField
                  id="gel-auth-email"
                  label={isZh ? "电子邮箱" : "Email address"}
                  hint={
                    isZh
                      ? "用于跨设备同步收藏、播客进度与早报订阅"
                      : "Syncs saved stories, Sounds progress, and briefings"
                  }
                  value={email}
                  onChange={setEmail}
                  error={errors.email}
                  type="email"
                />
                <GelTextField
                  id="gel-auth-pass"
                  label={isZh ? "账号密码" : "Password"}
                  hint={
                    isZh ? "至少 6 位字符，区分大小写" : "At least 6 characters, case-sensitive"
                  }
                  value={passcode}
                  onChange={setPasscode}
                  error={errors.passcode}
                  type="password"
                  placeholder="••••••••"
                />

                <GelSwitch
                  checked={keepSignedIn}
                  onChange={setKeepSignedIn}
                  label={isZh ? "在此设备保持登录状态" : "Keep me signed in on this device"}
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <GelButton variant="crimson" type="submit" className="w-full sm:w-auto">
                    {isZh ? "登录账号" : "Sign in"}
                  </GelButton>
                  <GelButton
                    variant="outline"
                    onClick={() => {
                      setPasscode("");
                      setSignedIn(false);
                      setErrors({});
                    }}
                  >
                    {isZh ? "重置输入" : "Clear password"}
                  </GelButton>
                </div>
              </form>
            </GelCard>

            {/* Connected TV & DAB+ Radio Quick Pairing Card */}
            <GelCard accent="world" className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--gel-border)] pb-2.5">
                <h2 className="inline-flex items-center gap-2 text-sm font-black uppercase">
                  <Tv size={15} style={{ color: "var(--gel-world-ink)" }} />
                  <span>{isZh ? "智能电视与数字收音机配对" : "Pair Smart TV & Sounds App"}</span>
                </h2>
                <span className="font-mono text-[10px] font-bold text-[var(--gel-ink-muted)]">
                  6-CHAR PIN
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--gel-ink-secondary)]">
                {isZh
                  ? "在客厅电视端或车载声音应用输入以下配对码，自动同步您的字幕配色与频道收藏。"
                  : "Enter this code on your living-room TV or connected radio to sync captions and watchlist."}
              </p>
              <div
                style={{
                  backgroundColor: "var(--gel-bg-subtle)",
                  borderColor: "var(--gel-border)",
                }}
                className="flex items-center justify-between gap-3 border p-3"
              >
                <span
                  style={{ fontFamily: "var(--gel-font-mono)" }}
                  className="gel-tabular text-xl font-black tracking-[0.14em] text-[var(--gel-ink)]"
                >
                  {tvCode}
                </span>
                <GelButton variant="outline" size="sm" onClick={rotateTvCode}>
                  <RefreshCw size={12} />
                  <span>{isZh ? "刷新配对码" : "New code"}</span>
                </GelButton>
              </div>
            </GelCard>

            {/* Editorial Briefing Subscriptions */}
            <GelCard className="space-y-3 p-5">
              <div className="flex items-center gap-2 border-b border-[var(--gel-border)] pb-2.5">
                <Mail size={15} style={{ color: "var(--gel-crimson-ink)" }} />
                <h2 className="text-sm font-black uppercase">
                  {isZh ? "新闻简报与提醒" : "Briefings & Alerts"}
                </h2>
              </div>
              <div className="divide-y divide-[var(--gel-border)]">
                <GelSwitch
                  checked={breakingPush}
                  onChange={setBreakingPush}
                  label={isZh ? "重大突发公共警报通知" : "Major Breaking News Alerts"}
                  description={
                    isZh
                      ? "仅针对一级公共安全与头条突发推送。"
                      : "Reserved strictly for Tier-1 civic alerts and live specials."
                  }
                />
                <GelSwitch
                  checked={dailyBriefing}
                  onChange={setDailyBriefing}
                  label={isZh ? "每日 07:00 晨间新闻早报" : "Daily 07:00 Morning Briefing"}
                  description={
                    isZh
                      ? "精选全球能源、科学调查与播客推荐。"
                      : "Curated energy, science, and Sounds highlights every morning."
                  }
                />
              </div>
            </GelCard>
          </div>

          {/* Right Column: Live Broadcast Studio Subtitle & Captions Preview + Accessibility Preferences */}
          <GelCard accent="science" className="space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gel-border)] pb-3">
              <div className="flex items-center gap-2">
                <Accessibility size={16} style={{ color: "var(--gel-science-ink)" }} />
                <h2 className="text-lg font-extrabold">
                  {isZh ? "广播字幕与无障碍实时预览" : "Live Broadcast Subtitles & Accessibility"}
                </h2>
              </div>
              <span
                style={{
                  backgroundColor: captionsDefault ? "var(--gel-sport)" : "var(--gel-bg-subtle)",
                  color: captionsDefault ? "var(--gel-sport-ink)" : "var(--gel-ink-muted)",
                }}
                className="px-2 py-0.5 font-mono text-[10px] font-black uppercase"
              >
                {captionsDefault ? "CC ACTIVE" : "CC MUTED"}
              </span>
            </div>

            {/* 16:9 Live Broadcast Studio Frame SVG with Interactive Subtitle Overlay */}
            <div className="relative overflow-hidden border border-[var(--gel-border-strong)] bg-[#0f1114]">
              <svg
                viewBox="0 0 640 280"
                role="img"
                aria-label={
                  isZh
                    ? "公共广播演播室视频与无障碍字幕实时预览画框"
                    : "Broadcast studio video frame previewing live closed captions and sign-language overlay"
                }
                className="block h-auto w-full"
              >
                {/* Studio Backdrop Grid & Newsroom Horizon */}
                <defs>
                  <linearGradient id="gelStudioBg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1a1f29" />
                    <stop offset="60%" stopColor="#141414" />
                    <stop offset="100%" stopColor="#2b0d0d" />
                  </linearGradient>
                </defs>
                <rect width="640" height="280" fill="url(#gelStudioBg)" />

                {/* Subtle World Newsroom Map Grid Lines */}
                <g stroke="#2a313d" strokeWidth="1">
                  <line x1="0" y1="70" x2="640" y2="70" />
                  <line x1="0" y1="140" x2="640" y2="140" />
                  <line x1="160" y1="0" x2="160" y2="280" />
                  <line x1="320" y1="0" x2="320" y2="280" />
                  <line x1="480" y1="0" x2="480" y2="280" />
                </g>

                {/* Newsroom Display Wall Arcs */}
                <path
                  d="M70 155 Q210 65 360 115 T600 95"
                  fill="none"
                  stroke="#b80000"
                  strokeWidth="2.5"
                  strokeOpacity="0.6"
                />
                <path
                  d="M40 185 Q240 120 420 150 T620 132"
                  fill="none"
                  stroke="#ffd230"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  strokeOpacity="0.55"
                />

                {/* Minimalist Geometric Studio Anchor Desk Silhouette */}
                <circle cx="320" cy="108" r="24" fill="#323842" />
                <path d="M276 184 C276 150, 364 150, 364 184 Z" fill="#2a2f38" />
                <path
                  d="M168 184 L472 184 L498 220 L142 220 Z"
                  fill="#1e222a"
                  stroke="#b80000"
                  strokeWidth="2"
                />

                {/* Top-Left Broadcast Bug (LIVE + Timecode) */}
                <rect x="18" y="16" width="54" height="20" fill="#b80000" />
                <text
                  x="45"
                  y="30"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="800"
                >
                  LIVE
                </text>
                <rect x="72" y="16" width="84" height="20" fill="#141414" fillOpacity="0.88" />
                <text
                  x="114"
                  y="30"
                  textAnchor="middle"
                  fill="#ffd230"
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                >
                  14:35 GMT
                </text>

                {/* Optional Audio Description Indicator */}
                {audioDesc ? (
                  <g transform="translate(528, 16)">
                    <rect
                      width="94"
                      height="20"
                      fill="#141414"
                      fillOpacity="0.88"
                      stroke="#4dd4d4"
                      strokeWidth="1"
                    />
                    <text
                      x="47"
                      y="14"
                      textAnchor="middle"
                      fill="#4dd4d4"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight="800"
                    >
                      AD TRACK ON
                    </text>
                  </g>
                ) : null}

                {/* Optional Sign Language Interpreter Picture-in-Picture Box */}
                {signOverlay ? (
                  <g transform="translate(514, 118)">
                    <rect
                      width="108"
                      height="82"
                      fill="#141414"
                      fillOpacity="0.92"
                      stroke="#ffd230"
                      strokeWidth="1.5"
                    />
                    <circle cx="54" cy="30" r="11" fill="#d0d2d6" />
                    <path d="M34 68 C34 48, 74 48, 74 68 Z" fill="#a8acb3" />
                    <rect x="4" y="64" width="100" height="14" fill="#b80000" />
                    <text
                      x="54"
                      y="74"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="800"
                    >
                      SIGN INTERPRETER
                    </text>
                  </g>
                ) : null}
              </svg>

              {/* Dynamic HTML Subtitle Track Overlay */}
              {captionsDefault ? (
                <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex justify-center">
                  <div
                    style={{ ...captionStyle, fontSize: previewFontSize }}
                    className="gel-ctrl max-w-xl px-3.5 py-2 text-center leading-snug font-bold"
                  >
                    {isZh
                      ? "“六国能源部长刚在鹿特丹签署北海高压直流海上电网互联协议。”"
                      : "“Six ministers have just signed the North Sea HVDC offshore grid pact in Rotterdam.”"}
                  </div>
                </div>
              ) : (
                <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex justify-center">
                  <div className="bg-[#141414]/85 px-3 py-1 font-mono text-[11px] font-bold text-[#a8acb3]">
                    {isZh ? "字幕预览已关闭" : "Subtitles hidden"}
                  </div>
                </div>
              )}
            </div>

            {/* Caption Appearance & Text Scale Controls */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--gel-ink-muted)] uppercase">
                  <Captions size={13} />
                  <span>{isZh ? "字幕视觉样式" : "Caption Appearance"}</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "classic", zh: "黑底白字", en: "Classic" },
                      { id: "yellow", zh: "黑底黄字", en: "Yellow" },
                      { id: "translucent", zh: "半透明底", en: "Soft Box" },
                    ] as const
                  ).map((th) => {
                    const active = captionTheme === th.id;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => setCaptionTheme(th.id)}
                        style={{
                          backgroundColor: active ? "var(--gel-ink)" : "var(--gel-bg-subtle)",
                          color: active ? "var(--gel-bg)" : "var(--gel-ink)",
                        }}
                        className="gel-ctrl gel-focus cursor-pointer px-2 py-2 text-xs font-bold"
                      >
                        {isZh ? th.zh : th.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[var(--gel-ink-muted)] uppercase">
                  {isZh ? "正文与字幕字号" : "Text & Subtitle Size"}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "standard", zh: "标准", en: "Standard" },
                      { id: "large", zh: "大号", en: "Large" },
                      { id: "xlarge", zh: "特大", en: "X-Large" },
                    ] as const
                  ).map((opt) => {
                    const active = textScale === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTextScale(opt.id)}
                        style={{
                          backgroundColor: active ? "var(--gel-ink)" : "var(--gel-bg-subtle)",
                          color: active ? "var(--gel-bg)" : "var(--gel-ink)",
                        }}
                        className="gel-ctrl gel-focus cursor-pointer px-2 py-2 text-xs font-bold"
                      >
                        {isZh ? opt.zh : opt.en}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Regional Edition */}
            <div className="space-y-2 border-t border-[var(--gel-border)] pt-3.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--gel-ink-muted)] uppercase">
                <Globe size={13} />
                <span>{isZh ? "地区新闻版本" : "Regional News Edition"}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "world", zh: "国际版", en: "World" },
                    { id: "europe", zh: "欧洲版", en: "Europe" },
                    { id: "apac", zh: "亚太版", en: "Asia-Pacific" },
                  ] as const
                ).map((ed) => (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => setRegion(ed.id)}
                    style={{
                      backgroundColor:
                        region === ed.id ? "var(--gel-crimson-soft)" : "var(--gel-bg-surface)",
                      borderColor:
                        region === ed.id ? "var(--gel-crimson)" : "var(--gel-border-strong)",
                      color: region === ed.id ? "var(--gel-crimson-ink-soft)" : "var(--gel-ink)",
                      borderRadius: "var(--gel-radius-xs)",
                    }}
                    className="gel-ctrl gel-focus cursor-pointer border px-3 py-1.5 text-xs font-bold"
                  >
                    {isZh ? ed.zh : ed.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Broadcast Accessibility Switches */}
            <div className="divide-y divide-[var(--gel-border)] border-t border-[var(--gel-border)] pt-2">
              <GelSwitch
                checked={captionsDefault}
                onChange={setCaptionsDefault}
                label={isZh ? "所有音视频默认启用字幕 (CC)" : "Always show Closed Captions (CC)"}
                description={
                  isZh
                    ? "自动加载同步字幕条与完整节目逐字稿。"
                    : "Automatically render synchronized captions and programme transcripts."
                }
              />
              <GelSwitch
                checked={audioDesc}
                onChange={setAudioDesc}
                label={isZh ? "优先加载口述影像声道 (AD)" : "Prefer Audio Description (AD)"}
                description={
                  isZh
                    ? "为纪录片与新闻专题提供画面旁白解说音轨。"
                    : "Enables narrated scene description tracks on documentaries and specials."
                }
              />
              <GelSwitch
                checked={signOverlay}
                onChange={setSignOverlay}
                label={isZh ? "整点新闻开启手语画中画" : "In-Vision Sign Language Window"}
                description={
                  isZh
                    ? "在整点新闻直播画面右下角显示手语传译窗口。"
                    : "Displays the sign-language interpreter box on hourly news bulletins."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--gel-border)] pt-3 text-xs font-semibold text-[var(--gel-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Bell size={13} style={{ color: "var(--gel-crimson-ink)" }} />
                <span>
                  {isZh
                    ? `当前生效：${region.toUpperCase()} 版本 · ${captionsDefault ? "字幕常开" : "按需开启"}`
                    : `Active: ${region.toUpperCase()} edition · ${captionsDefault ? "CC always on" : "CC manual"}`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <Headphones size={12} />
                <span>{audioDesc ? "AD ON" : "STEREO"}</span>
              </span>
            </div>
          </GelCard>
        </div>
      </main>
    </div>
  );
}
