import {
  Bell,
  Check,
  Globe,
  KeyRound,
  Lock,
  Settings2,
  Shield,
  Type,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  NotionButton,
  NotionIcon,
  NotionInput,
  NotionSegmentedControl,
  NotionSwitch,
  NotionTag,
  TatamiMark,
} from "../primitives";

type AuthLocale = "zh" | "en";

const COPY = {
  en: {
    workspaceName: "Acme Docs",
    tabAuth: "Minimal Sign-In",
    tabSettings: "Workspace Settings",
    tagline: "Think it. Make it.",
    signInSubtitle: "Log in to your workspace account",
    google: "Continue with Google",
    saml: "Continue with SAML SSO",
    emailLabel: "Work email",
    emailPlaceholder: "name@company.com",
    emailError: "Enter a valid work email address (for example, name@company.com).",
    continue: "Continue",
    sending: "Sending code...",
    codeSent: (email: string) => `Sign-in code sent to ${email}`,
    settingsHeading: "Settings",
    nav: {
      account: "My account",
      workspace: "Workspace",
      security: "Security & Access",
    },
    headings: {
      account: "My account",
      workspace: "Workspace Preferences",
      security: "Security & Access",
    },
    enterprise: "Enterprise",
    account: {
      displayName: "Preferred name",
      displayNameDefault: "Linnea Lindqvist",
      fontTitle: "Default Page Typography",
      fontDesc: "Choose the default font style applied to new documents.",
      notifTitle: "Quiet Digest Notifications",
      notifDesc: "Batch mentions and comment replies into a single summary.",
    },
    workspace: {
      publicLinkTitle: "Public Read-Only Links",
      publicLinkDesc: "Allow external collaborators to view published specs without signing in.",
      cjkTitle: "CJK Line-Height & Tabular Numerals",
      cjkDesc: "Align mixed Chinese-English documentation tables cleanly.",
      defaultViewTitle: "Default Database View",
      defaultViewDesc: "Choose how new inline collections open for team members.",
      views: { table: "Table", board: "Board", list: "List" },
    },
    security: {
      ssoTitle: "Require SAML Single Sign-On",
      ssoDesc: "Enforce corporate identity provider login for all workspace members.",
      guestTitle: "Approve External Guests",
      guestDesc: "Require workspace admin confirmation before inviting outside emails.",
      complianceLabel: "Compliance Status",
      complianceBadge: "SOC 2 Type II · Zero AI Retention",
    },
  },
  zh: {
    workspaceName: "Acme Docs",
    tabAuth: "极简登录",
    tabSettings: "工作区设置",
    tagline: "想到，就能做到。",
    signInSubtitle: "登录你的工作区账户",
    google: "使用 Google 继续",
    saml: "使用 SAML SSO 继续",
    emailLabel: "工作邮箱",
    emailPlaceholder: "name@company.com",
    emailError: "请输入有效的工作邮箱地址（例如 name@company.com）。",
    continue: "继续",
    sending: "正在发送验证码…",
    codeSent: (email: string) => `登录验证码已发送至 ${email}`,
    settingsHeading: "设置",
    nav: {
      account: "我的账户",
      workspace: "工作区",
      security: "安全与访问",
    },
    headings: {
      account: "我的账户",
      workspace: "工作区偏好",
      security: "安全与访问",
    },
    enterprise: "企业版",
    account: {
      displayName: "显示名称",
      displayNameDefault: "林知言 · Linnea",
      fontTitle: "默认页面字体",
      fontDesc: "为新建文档指定默认字体风格（中文自动保持现代无衬线）。",
      notifTitle: "安静摘要通知",
      notifDesc: "将提及与评论回复合并为低干扰摘要推送。",
    },
    workspace: {
      publicLinkTitle: "公开只读链接",
      publicLinkDesc: "允许外部协作成员无需登录即可查看已发布的规范。",
      cjkTitle: "中日韩行高与等宽数字",
      cjkDesc: "让中英混排的文档表格与数据列对齐得更利落。",
      defaultViewTitle: "默认数据库视图",
      defaultViewDesc: "设置团队成员新建行内数据库时的默认打开视图。",
      views: { table: "表格", board: "看板", list: "列表" },
    },
    security: {
      ssoTitle: "强制 SAML 单点登录",
      ssoDesc: "要求全部工作区成员通过企业身份提供商认证登录。",
      guestTitle: "外部访客邀请审批",
      guestDesc: "邀请工作区以外的邮箱协作者前需管理员审批。",
      complianceLabel: "合规状态",
      complianceBadge: "SOC 2 Type II · AI 零留存",
    },
  },
} as const;

export function NotionAuthAndSettingsExample({ locale = "en" }: { locale?: AuthLocale } = {}) {
  const copy = COPY[locale];
  const [tab, setTab] = React.useState<"auth" | "settings">("auth");
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [sent, setSent] = React.useState(false);

  const [settingsTab, setSettingsTab] = React.useState<"account" | "workspace" | "security">(
    "workspace"
  );
  // Account tab state
  const [displayName, setDisplayName] = React.useState<string>(copy.account.displayNameDefault);
  const [defaultFont, setDefaultFont] = React.useState<"sans" | "serif" | "mono">("sans");
  const [quietDigest, setQuietDigest] = React.useState(true);
  // Workspace tab state
  const [publicLink, setPublicLink] = React.useState(true);
  const [strictCjk, setStrictCjk] = React.useState(true);
  const [defaultView, setDefaultView] = React.useState<"table" | "board" | "list">("table");
  // Security tab state
  const [requireSso, setRequireSso] = React.useState(true);
  const [approveGuests, setApproveGuests] = React.useState(false);

  React.useEffect(() => {
    setDisplayName(copy.account.displayNameDefault);
  }, [copy.account.displayNameDefault]);

  return (
    <div
      style={{
        backgroundColor: "var(--notion-bg)",
        color: "var(--notion-ink)",
        fontFamily: "var(--notion-font-sans)",
      }}
      className="min-h-full"
    >
      {/* Top Switcher Bar */}
      <div
        style={{ borderColor: "var(--notion-border)" }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-3 sm:px-6"
      >
        <div className="flex items-center gap-2">
          <TatamiMark className="h-5 w-5 text-[var(--notion-ink-strong)]" />
          <span className="text-sm font-semibold text-[var(--notion-ink-strong)]">
            {copy.workspaceName}
          </span>
        </div>

        <NotionSegmentedControl
          value={tab}
          onChange={setTab}
          shape="rounded"
          options={[
            { value: "auth", label: copy.tabAuth },
            { value: "settings", label: copy.tabSettings },
          ]}
        />
      </div>

      {tab === "auth" ? (
        /* Ultra-quiet centered Notion sign-in */
        <div className="mx-auto flex max-w-sm flex-col items-center px-5 py-14 text-center sm:px-6 sm:py-16">
          <TatamiMark className="mb-5 h-9 w-9 text-[var(--notion-ink-strong)]" />
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--notion-ink-strong)]">
            {copy.tagline}
          </h1>
          <p className="mt-1 text-sm text-[var(--notion-ink-muted)]">{copy.signInSubtitle}</p>

          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const cleaned = email.trim();
              if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
                setEmailError(copy.emailError);
                setSent(false);
                return;
              }
              setEmailError(null);
              setSubmitting(true);
              window.setTimeout(() => {
                setSubmitting(false);
                setSent(true);
              }, 300);
            }}
            className="mt-8 w-full space-y-2.5 text-left"
          >
            <NotionButton variant="outline" className="w-full justify-center">
              {copy.google}
            </NotionButton>
            <NotionButton variant="outline" className="w-full justify-center">
              {copy.saml}
            </NotionButton>

            <div className="my-3 h-px bg-[var(--notion-border)]" />

            <NotionInput
              type="email"
              label={copy.emailLabel}
              value={email}
              error={emailError}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
                if (sent) setSent(false);
              }}
              placeholder={copy.emailPlaceholder}
            />
            <NotionButton type="submit" variant="blue" loading={submitting} className="mt-1 w-full">
              {submitting ? copy.sending : copy.continue}
            </NotionButton>

            {sent ? (
              <div
                style={{
                  backgroundColor: "var(--notion-green-bg)",
                  color: "var(--notion-green-ink)",
                }}
                className="notion-popover-enter flex items-center gap-2 rounded-[6px] px-3 py-2 text-xs font-medium"
              >
                <NotionIcon icon={Check} size="xs" />
                <span>{copy.codeSent(email)}</span>
              </div>
            ) : null}
          </form>
        </div>
      ) : (
        /* Authentic Notion Split Settings Modal Layout (--notion-shadow-300) */
        <div className="mx-auto max-w-4xl p-4 sm:p-10">
          <div
            style={{
              backgroundColor: "var(--notion-bg-card)",
              borderColor: "var(--notion-border-strong)",
              boxShadow: "var(--notion-shadow-300)",
            }}
            className="notion-popover-enter grid min-h-[460px] overflow-hidden rounded-[12px] border md:grid-cols-[200px_1fr]"
          >
            <aside
              style={{
                backgroundColor: "var(--notion-bg-sidebar)",
                borderColor: "var(--notion-border)",
              }}
              className="space-y-1 border-b p-3 text-[13px] md:border-r md:border-b-0"
            >
              <div className="px-2 py-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                {copy.settingsHeading}
              </div>
              {[
                { id: "account", label: copy.nav.account, icon: UserCheck },
                { id: "workspace", label: copy.nav.workspace, icon: Settings2 },
                { id: "security", label: copy.nav.security, icon: Shield },
              ].map((item) => {
                const active = settingsTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSettingsTab(item.id as typeof settingsTab)}
                    style={{
                      backgroundColor: active ? "var(--notion-bg-active)" : "transparent",
                      color: active ? "var(--notion-ink-strong)" : "var(--notion-ink-secondary)",
                    }}
                    className="notion-whisper flex w-full items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-left font-medium hover:bg-[var(--notion-bg-hover)]"
                  >
                    <NotionIcon icon={item.icon} size="xs" className="opacity-75" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </aside>

            <div className="min-w-0 space-y-6 p-5 sm:p-6">
              <div
                style={{ borderColor: "var(--notion-border)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
              >
                <h2 className="text-base font-semibold text-[var(--notion-ink-strong)]">
                  {settingsTab === "account"
                    ? copy.headings.account
                    : settingsTab === "security"
                      ? copy.headings.security
                      : copy.headings.workspace}
                </h2>
                <NotionTag tone="blue">{copy.enterprise}</NotionTag>
              </div>

              {settingsTab === "account" ? (
                <div key="account" className="notion-row-enter space-y-5 text-[13.5px]">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[var(--notion-ink-muted)]">
                      {copy.account.displayName}
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      style={{
                        backgroundColor: "var(--notion-bg-recessed)",
                        borderColor: "var(--notion-border-strong)",
                      }}
                      className="h-9 w-full max-w-xs rounded-[6px] border px-3 text-sm focus:border-[var(--notion-app-blue)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--notion-app-blue)]/30"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-medium text-[var(--notion-ink-strong)]">
                        <NotionIcon
                          icon={Type}
                          size="xs"
                          className="text-[var(--notion-ink-muted)]"
                        />
                        <span>{copy.account.fontTitle}</span>
                      </div>
                      <p className="text-xs text-[var(--notion-ink-muted)]">
                        {copy.account.fontDesc}
                      </p>
                    </div>
                    <NotionSegmentedControl
                      value={defaultFont}
                      onChange={setDefaultFont}
                      shape="rounded"
                      options={[
                        { value: "sans", label: "Sans" },
                        { value: "serif", label: "Serif" },
                        { value: "mono", label: "Mono" },
                      ]}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-medium text-[var(--notion-ink-strong)]">
                        <NotionIcon
                          icon={Bell}
                          size="xs"
                          className="text-[var(--notion-ink-muted)]"
                        />
                        <span>{copy.account.notifTitle}</span>
                      </div>
                      <p className="text-xs text-[var(--notion-ink-muted)]">
                        {copy.account.notifDesc}
                      </p>
                    </div>
                    <NotionSwitch
                      checked={quietDigest}
                      onChange={setQuietDigest}
                      ariaLabel={copy.account.notifTitle}
                    />
                  </div>
                </div>
              ) : settingsTab === "security" ? (
                <div key="security" className="notion-row-enter space-y-5 text-[13.5px]">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-medium text-[var(--notion-ink-strong)]">
                        <NotionIcon
                          icon={Lock}
                          size="xs"
                          className="text-[var(--notion-ink-muted)]"
                        />
                        <span>{copy.security.ssoTitle}</span>
                      </div>
                      <p className="text-xs text-[var(--notion-ink-muted)]">
                        {copy.security.ssoDesc}
                      </p>
                    </div>
                    <NotionSwitch
                      checked={requireSso}
                      onChange={setRequireSso}
                      ariaLabel={copy.security.ssoTitle}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-medium text-[var(--notion-ink-strong)]">
                        <NotionIcon
                          icon={Shield}
                          size="xs"
                          className="text-[var(--notion-ink-muted)]"
                        />
                        <span>{copy.security.guestTitle}</span>
                      </div>
                      <p className="text-xs text-[var(--notion-ink-muted)]">
                        {copy.security.guestDesc}
                      </p>
                    </div>
                    <NotionSwitch
                      checked={approveGuests}
                      onChange={setApproveGuests}
                      ariaLabel={copy.security.guestTitle}
                    />
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--notion-bg-recessed)",
                      borderColor: "var(--notion-border)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-medium text-[var(--notion-ink-secondary)]">
                      {copy.security.complianceLabel}
                    </span>
                    <NotionTag tone="green" dot>
                      {copy.security.complianceBadge}
                    </NotionTag>
                  </div>
                </div>
              ) : (
                <div key="workspace" className="notion-row-enter space-y-5 text-[13.5px]">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-medium text-[var(--notion-ink-strong)]">
                        <NotionIcon
                          icon={Globe}
                          size="xs"
                          className="text-[var(--notion-ink-muted)]"
                        />
                        <span>{copy.workspace.publicLinkTitle}</span>
                      </div>
                      <p className="text-xs text-[var(--notion-ink-muted)]">
                        {copy.workspace.publicLinkDesc}
                      </p>
                    </div>
                    <NotionSwitch
                      checked={publicLink}
                      onChange={setPublicLink}
                      ariaLabel={copy.workspace.publicLinkTitle}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5 font-medium text-[var(--notion-ink-strong)]">
                        <NotionIcon
                          icon={KeyRound}
                          size="xs"
                          className="text-[var(--notion-ink-muted)]"
                        />
                        <span>{copy.workspace.cjkTitle}</span>
                      </div>
                      <p className="text-xs text-[var(--notion-ink-muted)]">
                        {copy.workspace.cjkDesc}
                      </p>
                    </div>
                    <NotionSwitch
                      checked={strictCjk}
                      onChange={setStrictCjk}
                      ariaLabel={copy.workspace.cjkTitle}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-medium text-[var(--notion-ink-strong)]">
                        {copy.workspace.defaultViewTitle}
                      </div>
                      <p className="text-xs text-[var(--notion-ink-muted)]">
                        {copy.workspace.defaultViewDesc}
                      </p>
                    </div>
                    <NotionSegmentedControl
                      value={defaultView}
                      onChange={setDefaultView}
                      shape="rounded"
                      options={[
                        { value: "table", label: copy.workspace.views.table },
                        { value: "board", label: copy.workspace.views.board },
                        { value: "list", label: copy.workspace.views.list },
                      ]}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default NotionAuthAndSettingsExample;
