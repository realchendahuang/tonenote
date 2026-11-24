import {
  Bell,
  CheckCircle2,
  KeyRound,
  LogOut,
  Moon,
  SlidersHorizontal,
  Type,
  User,
} from "lucide-react";
import * as React from "react";
import {
  OpenPediaMark,
  WkiButton,
  WkiCitationChip,
  WkiIcon,
  WkiNoticeBanner,
  WkiSwitch,
  WkiTextField,
} from "../primitives";

type TextScale = "small" | "standard" | "large";
type ContentWidth = "standard" | "wide";

export default function CodexAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Reading Appearance Preferences
  const [textScale, setTextScale] = React.useState<TextScale>("standard");
  const [contentWidth, setContentWidth] = React.useState<ContentWidth>("standard");
  const [citationPreview, setCitationPreview] = React.useState(true);
  const [underlineLinks, setUnderlineLinks] = React.useState(false);
  const [demoCiteActive, setDemoCiteActive] = React.useState(false);

  // Watchlist Digest Toggles
  const [digestDaily, setDigestDaily] = React.useState(true);
  const [talkPings, setTalkPings] = React.useState(true);
  const [autoWatchEdits, setAutoWatchEdits] = React.useState(false);
  const [minorAlerts, setMinorAlerts] = React.useState(false);

  // Contributor Login + Edit Summary Validation
  const [username, setUsername] = React.useState("");
  const [passkey, setPasskey] = React.useState("");
  const [editSummary, setEditSummary] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [loggingIn, setLoggingIn] = React.useState(false);
  const [signedInUser, setSignedInUser] = React.useState<string | null>(null);

  const usernameError =
    submitted && username.trim().length < 3
      ? isZh
        ? "请输入至少 3 个字符的开放百科编者用户名。"
        : "Enter a contributor username of at least 3 characters."
      : null;

  const passkeyError =
    submitted && passkey.trim().length < 8
      ? isZh
        ? "账户密码或通行密钥至少需要 8 位字符。"
        : "Password or passkey must be at least 8 characters long."
      : null;

  const summaryError =
    submitted && editSummary.trim().length < 5
      ? isZh
        ? "请填写默认编辑签名或本次会话编辑摘要（至少 5 个字符）。"
        : "Provide a default session edit summary of at least 5 characters."
      : null;

  const hasFormErrors = Boolean(usernameError || passkeyError || summaryError);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (username.trim().length < 3 || passkey.trim().length < 8 || editSummary.trim().length < 5) {
      return;
    }
    setLoggingIn(true);
    window.setTimeout(() => {
      setLoggingIn(false);
      setSignedInUser(username.trim());
    }, 600);
  };

  const fillDemoCredentials = () => {
    setUsername("CartoArchivist");
    setPasskey("openpedia-2026");
    setEditSummary(
      isZh ? "巡查地球物理与制图学词条参考来源" : "Patrolling cartography & geodesy citations"
    );
    setSubmitted(false);
  };

  const previewTextSizeClass =
    textScale === "small"
      ? "text-[13px] leading-[1.6]"
      : textScale === "large"
        ? "text-[16px] leading-[1.78]"
        : "text-[14.5px] leading-[1.7]";

  return (
    <div
      style={{
        backgroundColor: "var(--wki-bg-canvas)",
        color: "var(--wki-ink)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Global Masthead */}
      <header className="border-b border-[var(--wki-border)] bg-[var(--wki-bg)] px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OpenPediaMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--wki-font-serif)" }}
              className="text-base font-semibold text-[var(--wki-ink-emphasized)]"
            >
              {isZh ? "开放百科" : "OPENPEDIA"}
            </span>
          </div>
          <nav
            aria-label={isZh ? "账号页面导航" : "Account navigation"}
            className="flex flex-wrap items-center gap-4 text-xs"
          >
            <a href="#main" onClick={(e) => e.preventDefault()} className="wki-link">
              {isZh ? "返回首页" : "Main Page"}
            </a>
            <a href="#rc" onClick={(e) => e.preventDefault()} className="wki-link">
              {isZh ? "近期更改" : "Recent changes"}
            </a>
            <a href="#help" onClick={(e) => e.preventDefault()} className="wki-link">
              {isZh ? "编辑帮助" : "Help"}
            </a>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="space-y-1.5">
          <div
            style={{ fontFamily: "var(--wki-font-mono)" }}
            className="text-xs font-medium text-[var(--wki-ink-subtle)]"
          >
            Special:Preferences &amp; Special:UserLogin
          </div>
          <h1 className="wki-heading-ruled text-2xl font-normal sm:text-[28px]">
            {isZh ? "阅读外观偏好与编者账户登录" : "Reading Preferences & Contributor Sign-In"}
          </h1>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* LEFT: Reading Appearance & Watchlist Digest */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {/* Appearance Card */}
            <section
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[var(--wki-border)] pb-2.5">
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="inline-flex items-center gap-2 text-xl font-normal text-[var(--wki-ink-emphasized)]"
                >
                  <WkiIcon icon={SlidersHorizontal} size="sm" />
                  <span>{isZh ? "桌面端阅读外观" : "Reading Appearance"}</span>
                </h2>
                <span className="text-[11px] font-medium text-[var(--wki-ink-muted)]">
                  {isZh ? "跨设备同步" : "Synced"}
                </span>
              </div>

              {/* Font size & Content width selectors */}
              <div className="grid gap-4 sm:grid-cols-2">
                <fieldset className="min-w-0 space-y-2">
                  <legend className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wki-ink-emphasized)]">
                    <WkiIcon icon={Type} size="xs" />
                    <span>{isZh ? "正文字号" : "Text size"}</span>
                  </legend>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: "small", label: isZh ? "小" : "Small" },
                        { id: "standard", label: isZh ? "标准" : "Standard" },
                        { id: "large", label: isZh ? "大" : "Large" },
                      ] as const
                    ).map((opt) => {
                      const active = textScale === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTextScale(opt.id)}
                          aria-pressed={active}
                          style={{ borderRadius: "var(--wki-radius-base)" }}
                          className={[
                            "wki-control-transition cursor-pointer border px-2.5 py-1.5 text-xs font-semibold",
                            "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                            active
                              ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive)] text-[var(--wki-ink-on-progressive)]"
                              : "border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)]",
                          ].join(" ")}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <fieldset className="min-w-0 space-y-2">
                  <legend className="text-xs font-semibold text-[var(--wki-ink-emphasized)]">
                    {isZh ? "页面版宽" : "Content width"}
                  </legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: "standard", label: isZh ? "标准阅读宽" : "Standard" },
                        { id: "wide", label: isZh ? "宽屏排布" : "Wide" },
                      ] as const
                    ).map((opt) => {
                      const active = contentWidth === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setContentWidth(opt.id)}
                          aria-pressed={active}
                          style={{ borderRadius: "var(--wki-radius-base)" }}
                          className={[
                            "wki-control-transition cursor-pointer border px-2.5 py-1.5 text-xs font-semibold",
                            "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                            active
                              ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive)] text-[var(--wki-ink-on-progressive)]"
                              : "border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)]",
                          ].join(" ")}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Citation Preview & Link Underline Toggles */}
              <div className="space-y-3 border-t border-[var(--wki-border)] pt-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--wki-ink)]">
                      {isZh ? "启用 [1] 脚注悬浮预览" : "Enable [1] citation preview popovers"}
                    </div>
                    <div className="text-xs text-[var(--wki-ink-subtle)]">
                      {isZh
                        ? "点击行内脚注时就地显示来源信息，无需打断当前阅读位置"
                        : "Show reference metadata inline without losing scroll position"}
                    </div>
                  </div>
                  <WkiSwitch
                    checked={citationPreview}
                    onChange={(next) => {
                      setCitationPreview(next);
                      if (!next) setDemoCiteActive(false);
                    }}
                    ariaLabel={isZh ? "启用脚注悬浮预览" : "Enable citation preview popovers"}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold text-[var(--wki-ink)]">
                      {isZh
                        ? "始终为百科内链显示下划线"
                        : "Always underline internal article links"}
                    </div>
                    <div className="text-xs text-[var(--wki-ink-subtle)]">
                      {isZh
                        ? "为正文中的所有词条超链接持续保留下划线提示"
                        : "Display persistent underlines beneath internal encyclopedic links"}
                    </div>
                  </div>
                  <WkiSwitch
                    checked={underlineLinks}
                    onChange={setUnderlineLinks}
                    ariaLabel={isZh ? "始终显示链接下划线" : "Always underline links"}
                  />
                </div>
              </div>

              {/* Live Encyclopedic Sample Reading Strip */}
              <div
                style={{ borderRadius: "var(--wki-radius-base)" }}
                className="border border-[var(--wki-border)] bg-[var(--wki-bg)] p-3.5"
              >
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--wki-ink-muted)]">
                  <span>{isZh ? "词条排版实时预览" : "Live article preview"}</span>
                  <span style={{ fontFamily: "var(--wki-font-mono)" }}>
                    {textScale.toUpperCase()} · {contentWidth.toUpperCase()}
                  </span>
                </div>
                <p
                  className={`${previewTextSizeClass} ${
                    contentWidth === "standard" ? "max-w-lg" : "max-w-none"
                  } text-[var(--wki-ink)]`}
                >
                  {isZh ? (
                    <>
                      在{" "}
                      <a
                        href="#preview-link"
                        onClick={(e) => e.preventDefault()}
                        className={`wki-link ${underlineLinks ? "underline underline-offset-2" : ""}`}
                      >
                        墨卡托投影
                      </a>{" "}
                      海图中，任意两条相交曲线的夹角保持真实，但高纬度陆地面积会随{" "}
                      <a
                        href="#preview-visited"
                        onClick={(e) => e.preventDefault()}
                        className={`wki-link-visited ${underlineLinks ? "underline underline-offset-2" : ""}`}
                      >
                        底索变形椭圆
                      </a>{" "}
                      所揭示的比例尺因子迅速放大
                      <WkiCitationChip
                        index={1}
                        active={demoCiteActive}
                        onClick={() => {
                          if (citationPreview) setDemoCiteActive((v) => !v);
                        }}
                      />
                      。
                    </>
                  ) : (
                    <>
                      On a{" "}
                      <a
                        href="#preview-link"
                        onClick={(e) => e.preventDefault()}
                        className={`wki-link ${underlineLinks ? "underline underline-offset-2" : ""}`}
                      >
                        Mercator projection
                      </a>{" "}
                      chart, local compass bearings remain exact while high-latitude landmasses
                      expand in scale as measured by{" "}
                      <a
                        href="#preview-visited"
                        onClick={(e) => e.preventDefault()}
                        className={`wki-link-visited ${underlineLinks ? "underline underline-offset-2" : ""}`}
                      >
                        Tissot&apos;s indicatrix
                      </a>
                      <WkiCitationChip
                        index={1}
                        active={demoCiteActive}
                        onClick={() => {
                          if (citationPreview) setDemoCiteActive((v) => !v);
                        }}
                      />
                      .
                    </>
                  )}
                </p>
                {citationPreview && demoCiteActive ? (
                  <div className="wki-popover-in mt-2 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-2.5 py-1.5 text-xs text-[var(--wki-ink-subtle)]">
                    [1] Snyder, J. P. (1987). <em>Map Projections: A Working Manual</em>. USGS
                    Professional Paper 1395.
                  </div>
                ) : null}
              </div>

              {/* Automatic Appearance Sync Note */}
              <WkiNoticeBanner
                tone="notice"
                title={isZh ? "跟随系统自动切换夜间阅读模式" : "Automatic Dark Reading Sync"}
              >
                <span className="inline-flex items-start gap-1.5 text-xs">
                  <WkiIcon icon={Moon} size="xs" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "登录后您的字号、版宽与深浅色阅读偏好将自动同步至所有语种版本，在夜间查阅长文与信息框图表时减少眩光。"
                      : "Once signed in, your text scale, width, and light/dark appearance preferences sync across all language editions for comfortable late-night research."}
                  </span>
                </span>
              </WkiNoticeBanner>
            </section>

            {/* Watchlist Digest Toggles */}
            <section
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="space-y-3.5 border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] p-4 sm:p-5"
            >
              <h2
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="wki-heading-ruled inline-flex w-full items-center gap-2 text-xl font-normal"
              >
                <WkiIcon icon={Bell} size="sm" />
                <span>{isZh ? "监视列表摘要与协作通知" : "Watchlist Digest & Notifications"}</span>
              </h2>

              <div className="divide-y divide-[var(--wki-border)]">
                {[
                  {
                    checked: digestDaily,
                    onChange: setDigestDaily,
                    title: isZh ? "每日监视列表邮件摘要" : "Daily Watchlist email digest",
                    desc: isZh
                      ? "将 24 小时内关注词条的字节变化合并为一封简洁纯文本邮件"
                      : "Bundle byte deltas for watched pages into one plain-text daily email",
                  },
                  {
                    checked: talkPings,
                    onChange: setTalkPings,
                    title: isZh ? "讨论页提及与回退提醒" : "Talk-page mentions & revert alerts",
                    desc: isZh
                      ? "当其他编者在讨论页 @ 提及你或撤销你的编辑时立即通知"
                      : "Notify immediately when another editor mentions you or reverts an edit",
                  },
                  {
                    checked: autoWatchEdits,
                    onChange: setAutoWatchEdits,
                    title: isZh ? "自动监视我编辑过的词条" : "Add pages I edit to my Watchlist",
                    desc: isZh
                      ? "发布修订后自动追踪该条目后续 30 天内的修改历史"
                      : "Automatically track follow-up revisions for 30 days after editing",
                  },
                  {
                    checked: minorAlerts,
                    onChange: setMinorAlerts,
                    title: isZh ? "包含小编辑 (m) 通知" : "Include minor edits (m) in alerts",
                    desc: isZh
                      ? "默认仅提醒实质内容变动，开启后连同错字格式微调一并推送"
                      : "Off by default; enable to receive punctuation and formatting notifications",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-semibold text-[var(--wki-ink)]">
                        {item.title}
                      </div>
                      <div className="text-xs text-[var(--wki-ink-subtle)]">{item.desc}</div>
                    </div>
                    <WkiSwitch
                      checked={item.checked}
                      onChange={item.onChange}
                      ariaLabel={item.title}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT: Validated Contributor Login & Edit Summary Form */}
          <section
            style={{ borderRadius: "var(--wki-radius-base)" }}
            className="min-w-0 space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] p-4 sm:p-5 lg:col-span-5"
          >
            <div className="space-y-1 border-b border-[var(--wki-border)] pb-3">
              <h2
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="text-xl font-normal text-[var(--wki-ink-emphasized)]"
              >
                {isZh ? "编者身份登录与编辑摘要" : "Contributor Login & Session Summary"}
              </h2>
              <p className="text-xs text-[var(--wki-ink-subtle)]">
                {isZh
                  ? "登录后你的修订将以编者名义公开署名，而非展示匿名 IP 地址。"
                  : "Sign in to attribute your revisions to your contributor handle instead of an IP address."}
              </p>
            </div>

            {signedInUser ? (
              <div className="space-y-4">
                <WkiNoticeBanner
                  tone="success"
                  title={isZh ? "已验证编者会话" : "Contributor session active"}
                >
                  {isZh
                    ? `欢迎回来，${signedInUser}！当前会话已绑定默认编辑摘要，可直接在词条页与巡查台提交修订。`
                    : `Welcome back, ${signedInUser}. Your session summary is active across article edits and patrol tools.`}
                </WkiNoticeBanner>

                <div
                  style={{ borderRadius: "var(--wki-radius-base)" }}
                  className="space-y-2 border border-[var(--wki-border)] bg-[var(--wki-bg-subtle)] p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--wki-ink-subtle)]">
                      {isZh ? "编者账号" : "Contributor"}
                    </span>
                    <span className="font-semibold text-[var(--wki-progressive)]">
                      User:{signedInUser}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--wki-ink-subtle)]">
                      {isZh ? "权限组" : "User group"}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[var(--wki-success-ink)]">
                      <WkiIcon icon={CheckCircle2} size="xs" />
                      <span>{isZh ? "自动确认巡查员" : "Extended Confirmed Patroller"}</span>
                    </span>
                  </div>
                  <div className="border-t border-[var(--wki-border)] pt-2">
                    <div className="text-[var(--wki-ink-subtle)]">
                      {isZh ? "默认编辑摘要：" : "Session edit summary:"}
                    </div>
                    <div className="mt-0.5 text-[var(--wki-ink)] italic">{editSummary}</div>
                  </div>
                </div>

                <WkiButton
                  variant="destructive"
                  className="w-full"
                  onClick={() => {
                    setSignedInUser(null);
                    setSubmitted(false);
                  }}
                >
                  <WkiIcon icon={LogOut} size="xs" />
                  <span>{isZh ? "退出编者会话" : "Log out"}</span>
                </WkiButton>
              </div>
            ) : (
              <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
                {hasFormErrors ? (
                  <WkiNoticeBanner
                    tone="error"
                    title={isZh ? "请修正以下登录表单项" : "Please fix the highlighted fields"}
                  >
                    {isZh
                      ? "编者账号、通行密钥与默认编辑摘要均须通过校验方可开启巡查会话。"
                      : "Username, passkey, and session edit summary must pass validation before sign-in."}
                  </WkiNoticeBanner>
                ) : null}

                <WkiTextField
                  id="wki-login-username"
                  label={isZh ? "编者用户名" : "Contributor username"}
                  placeholder={isZh ? "例如：CartoArchivist" : "e.g. CartoArchivist"}
                  leadingIcon={User}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={usernameError}
                  autoComplete="username"
                />

                <WkiTextField
                  id="wki-login-passkey"
                  type="password"
                  label={isZh ? "密码或通行密钥" : "Password or passkey"}
                  placeholder={isZh ? "至少 8 位字符" : "At least 8 characters"}
                  leadingIcon={KeyRound}
                  value={passkey}
                  onChange={(e) => setPasskey(e.target.value)}
                  error={passkeyError}
                  autoComplete="current-password"
                />

                <WkiTextField
                  id="wki-login-summary"
                  label={isZh ? "本次会话默认编辑摘要" : "Default session edit summary"}
                  placeholder={
                    isZh ? "例如：核验参考来源与修复红链" : "e.g. Verify citations and fix redlinks"
                  }
                  value={editSummary}
                  onChange={(e) => setEditSummary(e.target.value)}
                  error={summaryError}
                  hint={
                    isZh
                      ? "将预填到页面源代码保存与快速巡查提交中。"
                      : "Pre-filled when publishing Wikitext edits or patrol notes."
                  }
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <WkiButton
                    variant="progressive"
                    type="submit"
                    loading={loggingIn}
                    className="flex-1"
                  >
                    <span>{isZh ? "登录开放百科" : "Log in"}</span>
                  </WkiButton>
                  <WkiButton variant="normal" onClick={fillDemoCredentials}>
                    {isZh ? "填入演示账号" : "Fill demo"}
                  </WkiButton>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
