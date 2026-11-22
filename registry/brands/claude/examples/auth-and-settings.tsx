import * as React from "react";
import { AlertCircle, Check, Laptop, Mail } from "lucide-react";
import {
  ClaudeButton,
  ClaudeSegmentedPill,
  ClaudeSwitch,
  OrganicScribbleArt,
  WarmRayMark,
} from "../primitives";

type Locale = "zh" | "en";

const COPY: Record<
  Locale,
  {
    viewOptions: Array<{ value: "auth" | "preferences"; label: string }>;
    authTitle: string;
    authSubtitle: string;
    continueGoogle: string;
    orDivider: string;
    emailPlaceholder: string;
    emailError: string;
    continueEmail: string;
    magicLinkSent: (email: string) => string;
    legal: string;
    downloadDesktop: string;
    desktopBadgeLeft: string;
    desktopBadgeRight: string;
    showcaseThought: string;
    showcaseQuote: string;
    showcaseMetaLeft: string;
    showcaseMetaRight: string;
    showcaseFooter: string;
    prefsTitle: string;
    prefsSubtitle: string;
    voiceLabel: string;
    voiceDesc: string;
    voiceOptions: Array<{ value: "sans" | "serif" | "mono"; label: string }>;
    thinkingLabel: string;
    thinkingDesc: string;
    alertsLabel: string;
    alertsDesc: string;
    cjkLabel: string;
    cjkDesc: string;
    livePreview: string;
  }
> = {
  en: {
    viewOptions: [
      { value: "auth", label: "Split Sign-In" },
      { value: "preferences", label: "Preferences" },
    ],
    authTitle: "Your thinking partner",
    authSubtitle: "Calm reasoning for writing, research, and software engineering.",
    continueGoogle: "Continue with Google",
    orDivider: "or",
    emailPlaceholder: "Enter your personal or work email",
    emailError: "Enter a valid work or personal email address to receive a sign-in link.",
    continueEmail: "Continue with email",
    magicLinkSent: (e) => `Sign-in link sent to ${e}`,
    legal: "By continuing, you agree to our Terms of Service and Privacy Policy.",
    downloadDesktop: "Download desktop app",
    desktopBadgeLeft: "Solstice Desktop",
    desktopBadgeRight: "macOS and Windows",
    showcaseThought: "Thought process",
    showcaseQuote:
      "Calm software lowers its voice so your own judgment remains audible across long sessions.",
    showcaseMetaLeft: "Architecture review draft",
    showcaseMetaRight: "Ready to inspect",
    showcaseFooter:
      "Bring context from local folders, pull requests, and research notes into one steady workspace.",
    prefsTitle: "Reading and workspace preferences",
    prefsSubtitle: "Adjust how long-form replies, reasoning traces, and notifications behave.",
    voiceLabel: "Response font voice",
    voiceDesc: "Choose serif for sustained reading or sans for compact technical scans.",
    voiceOptions: [
      { value: "sans", label: "Sans" },
      { value: "serif", label: "Serif" },
      { value: "mono", label: "Mono" },
    ],
    thinkingLabel: "Show thought process by default",
    thinkingDesc: "Display expandable reasoning steps ahead of multi-file architecture answers.",
    alertsLabel: "Session completion alerts",
    alertsDesc: "Notify when a long-running background coding task finishes verification.",
    cjkLabel: "CJK mixed-script line guard",
    cjkDesc: "Keep line height at 1.72 with tabular numerals across Chinese and Latin prose.",
    livePreview:
      "Live preview: Restraint is what makes warm stone stepping feel effortless—one strong focal action, clear hierarchy, and plenty of room around the words.",
  },
  zh: {
    viewOptions: [
      { value: "auth", label: "对半登录" },
      { value: "preferences", label: "阅读偏好" },
    ],
    authTitle: "你的深度思考伙伴",
    authSubtitle: "陪伴写作、研究与软件工程的沉静推理工作区。",
    continueGoogle: "使用 Google 账号继续",
    orDivider: "或",
    emailPlaceholder: "输入你的个人或工作邮箱",
    emailError: "请输入有效的个人或工作邮箱地址，以接收登录链接。",
    continueEmail: "使用邮箱继续",
    magicLinkSent: (e) => `登录链接已发送至 ${e}`,
    legal: "继续操作即表示你同意我们的服务条款与隐私政策。",
    downloadDesktop: "下载桌面端应用",
    desktopBadgeLeft: "Solstice 桌面端",
    desktopBadgeRight: "支持 macOS 与 Windows",
    showcaseThought: "思考过程",
    showcaseQuote: "克制的软件会放低自己的音量，让你的判断力在漫长思考中始终清晰可闻。",
    showcaseMetaLeft: "架构评审草稿",
    showcaseMetaRight: "待审阅",
    showcaseFooter: "将本地代码库、Pull Request 与研究笔记汇入同一方安定有序的工作台。",
    prefsTitle: "阅读与工作区偏好",
    prefsSubtitle: "微调长文回复字型、思考过程展示与任务通知方式。",
    voiceLabel: "回复正文字型",
    voiceDesc: "长篇阅读推荐衬线体，高频扫读技术文档可切换无衬线体。",
    voiceOptions: [
      { value: "sans", label: "无衬线" },
      { value: "serif", label: "衬线" },
      { value: "mono", label: "等宽" },
    ],
    thinkingLabel: "默认展开思考过程",
    thinkingDesc: "在输出跨文件架构解答前，默认展示可折叠推理步骤。",
    alertsLabel: "后台任务完成提醒",
    alertsDesc: "当长时运行的后台编程与测试任务验证完成后发送通知。",
    cjkLabel: "中英文混排护栏",
    cjkDesc: "为中英文混排正文锁定 1.72 舒适行高与等宽表格数字。",
    livePreview:
      "实时排印预览：真正高级的界面质感来自克制——用温润的石阶灰层次建立秩序，只保留一处清晰焦点，并给文字留出充足的呼吸空间。",
  },
};

export function ClaudeAuthAndSettingsExample({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [view, setView] = React.useState<"auth" | "preferences">("auth");
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedEmail, setSubmittedEmail] = React.useState<string | null>(null);

  const [fontVoice, setFontVoice] = React.useState<"sans" | "serif" | "mono">("serif");
  const [extendedThinking, setExtendedThinking] = React.useState(true);
  const [smartNotifications, setSmartNotifications] = React.useState(true);
  const [cjkGuard, setCjkGuard] = React.useState(true);

  React.useEffect(() => {
    setEmailError(null);
  }, [locale]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes("@") || !cleaned.includes(".")) {
      setEmailError(t.emailError);
      setSubmittedEmail(null);
      return;
    }
    setEmailError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedEmail(cleaned);
    }, 320);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--claude-bg)",
        color: "var(--claude-ink)",
        fontFamily: "var(--claude-font-sans)",
      }}
      className="min-h-[660px] flex-1"
    >
      {/* Top Bar Switching Between Split Sign-In and Preferences */}
      <div
        style={{ borderColor: "var(--claude-border)" }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-6"
      >
        <div className="flex items-center gap-2">
          <span style={{ color: "var(--claude-clay)" }}>
            <WarmRayMark className="h-4 w-4" />
          </span>
          <span
            style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
            className="text-base"
          >
            Solstice
          </span>
        </div>

        <ClaudeSegmentedPill value={view} onChange={setView} options={t.viewOptions} />
      </div>

      {view === "auth" ? (
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-2 lg:items-center lg:py-14">
          <div className="mx-auto flex w-full max-w-sm flex-col items-center space-y-6 text-center">
            <div className="space-y-2">
              <h1
                style={{
                  fontFamily: "var(--claude-font-serif)",
                  fontWeight: 500,
                  lineHeight: isZh ? 1.2 : 1.1,
                }}
                className="text-3xl sm:text-[42px]"
              >
                {t.authTitle}
              </h1>
              <p style={{ color: "var(--claude-ink-secondary)" }} className="text-[15px]">
                {t.authSubtitle}
              </p>
            </div>

            <form
              onSubmit={handleEmailSubmit}
              noValidate
              style={{
                backgroundColor: "var(--claude-bg-card)",
                borderColor: "var(--claude-border)",
              }}
              className="w-full space-y-3 rounded-[16px] border p-5 text-left"
            >
              <ClaudeButton variant="secondary" className="w-full">
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-current/25 text-[10px] font-semibold">
                  G
                </span>
                <span>{t.continueGoogle}</span>
              </ClaudeButton>

              <div className="flex items-center gap-3 py-1">
                <span className="h-px flex-1 bg-[var(--claude-border)]" />
                <span style={{ color: "var(--claude-ink-faint)" }} className="text-xs">
                  {t.orDivider}
                </span>
                <span className="h-px flex-1 bg-[var(--claude-border)]" />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="solstice-email" className="sr-only">
                  {t.emailPlaceholder}
                </label>
                <input
                  id="solstice-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder={t.emailPlaceholder}
                  aria-invalid={Boolean(emailError)}
                  style={{
                    backgroundColor: "var(--claude-input-bg)",
                    borderColor: emailError
                      ? "var(--claude-error)"
                      : "var(--claude-border-strong)",
                    color: "var(--claude-ink)",
                  }}
                  className="h-10 w-full rounded-[8px] border px-3 text-[13.5px] placeholder:text-[var(--claude-ink-faint)] focus:border-[var(--claude-focus)] focus:outline-none"
                />

                {emailError ? (
                  <div
                    role="alert"
                    style={{ color: "var(--claude-error)" }}
                    className="flex items-start gap-1.5 text-xs leading-snug"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.65} />
                    <span>{emailError}</span>
                  </div>
                ) : null}
              </div>

              <ClaudeButton type="submit" variant="primary" loading={submitting} className="w-full">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.65} />
                <span>{t.continueEmail}</span>
              </ClaudeButton>

              {submittedEmail ? (
                <div
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--claude-mineral) 14%, transparent)",
                    color: "var(--claude-mineral)",
                  }}
                  className="flex items-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-medium"
                >
                  <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={1.65} />
                  <span>{t.magicLinkSent(submittedEmail)}</span>
                </div>
              ) : null}

              <p
                style={{ color: "var(--claude-ink-faint)" }}
                className="pt-1 text-center text-[11.5px] leading-relaxed"
              >
                {t.legal}
              </p>
            </form>

            <ClaudeButton variant="secondary" size="sm">
              <Laptop className="h-3.5 w-3.5" strokeWidth={1.65} />
              <span>{t.downloadDesktop}</span>
            </ClaudeButton>
          </div>

          {/* Right Solid-Oat Product Showcase Frame (Zero gradients) */}
          <div
            style={{
              backgroundColor: "var(--claude-oat)",
              color: "var(--claude-gray-950)",
            }}
            className="relative hidden min-h-[480px] flex-col justify-between overflow-hidden rounded-[20px] p-8 lg:flex"
          >
            <OrganicScribbleArt className="pointer-events-none absolute inset-0 h-full w-full" />

            <div
              style={{ color: "var(--claude-gray-650)" }}
              className="relative z-10 flex items-center justify-between text-xs font-medium"
            >
              <span>{t.desktopBadgeLeft}</span>
              <span>{t.desktopBadgeRight}</span>
            </div>

            <div
              style={{
                backgroundColor: "var(--claude-gray-050)",
                color: "var(--claude-gray-950)",
                border: "1px solid var(--claude-border-hairline)",
                boxShadow: "var(--claude-shadow-stage)",
              }}
              className="relative z-10 my-auto space-y-4 rounded-[14px] p-5"
            >
              <div
                style={{ color: "var(--claude-gray-600)" }}
                className="inline-flex items-center gap-1.5 text-xs font-medium"
              >
                <WarmRayMark className="h-3.5 w-3.5 text-[var(--claude-clay-hover)]" />
                <span>{t.showcaseThought}</span>
                <span className="font-mono text-[11px] opacity-70">1.4s</span>
              </div>

              <p
                style={{
                  fontFamily: "var(--claude-font-serif)",
                  fontWeight: 400,
                  color: "var(--claude-gray-950)",
                }}
                className="text-[19px] leading-[1.55]"
              >
                {t.showcaseQuote}
              </p>

              <div
                style={{
                  borderColor: "var(--claude-gray-200)",
                  color: "var(--claude-gray-550)",
                }}
                className="flex items-center justify-between border-t pt-3 text-xs"
              >
                <span>{t.showcaseMetaLeft}</span>
                <span
                  style={{
                    backgroundColor: "var(--claude-gray-200)",
                    color: "var(--claude-gray-700)",
                  }}
                  className="rounded-full px-2.5 py-0.5 font-medium"
                >
                  {t.showcaseMetaRight}
                </span>
              </div>
            </div>

            <p
              style={{ color: "var(--claude-gray-700)" }}
              className="relative z-10 max-w-[40ch] text-[13px] leading-relaxed"
            >
              {t.showcaseFooter}
            </p>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-6 px-6 py-10">
          <div>
            <h2
              style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
              className="text-3xl"
            >
              {t.prefsTitle}
            </h2>
            <p style={{ color: "var(--claude-ink-muted)" }} className="mt-1 text-sm">
              {t.prefsSubtitle}
            </p>
          </div>

          <div
            style={{
              backgroundColor: "var(--claude-bg-card)",
              borderColor: "var(--claude-border)",
            }}
            className="divide-y divide-[var(--claude-border)] rounded-[14px] border"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <div className="text-sm font-medium">{t.voiceLabel}</div>
                <div style={{ color: "var(--claude-ink-muted)" }} className="mt-0.5 text-xs">
                  {t.voiceDesc}
                </div>
              </div>
              <ClaudeSegmentedPill
                value={fontVoice}
                onChange={setFontVoice}
                options={t.voiceOptions}
              />
            </div>

            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <div className="text-sm font-medium">{t.thinkingLabel}</div>
                <div style={{ color: "var(--claude-ink-muted)" }} className="mt-0.5 text-xs">
                  {t.thinkingDesc}
                </div>
              </div>
              <ClaudeSwitch
                checked={extendedThinking}
                onChange={setExtendedThinking}
                tone="primary"
                label={t.thinkingLabel}
              />
            </div>

            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <div className="text-sm font-medium">{t.alertsLabel}</div>
                <div style={{ color: "var(--claude-ink-muted)" }} className="mt-0.5 text-xs">
                  {t.alertsDesc}
                </div>
              </div>
              <ClaudeSwitch
                checked={smartNotifications}
                onChange={setSmartNotifications}
                tone="secondary"
                label={t.alertsLabel}
              />
            </div>

            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <div className="text-sm font-medium">{t.cjkLabel}</div>
                <div style={{ color: "var(--claude-ink-muted)" }} className="mt-0.5 text-xs">
                  {t.cjkDesc}
                </div>
              </div>
              <ClaudeSwitch
                checked={cjkGuard}
                onChange={setCjkGuard}
                tone="primary"
                label={t.cjkLabel}
              />
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--claude-bg-card)",
              borderColor: "var(--claude-border)",
              fontFamily:
                fontVoice === "serif"
                  ? "var(--claude-font-serif)"
                  : fontVoice === "mono"
                    ? "var(--claude-font-mono)"
                    : "var(--claude-font-sans)",
              lineHeight: cjkGuard ? 1.75 : 1.5,
            }}
            className="rounded-[14px] border p-5 text-[15.5px]"
          >
            {t.livePreview}
          </div>
        </div>
      )}
    </div>
  );
}

export default ClaudeAuthAndSettingsExample;
