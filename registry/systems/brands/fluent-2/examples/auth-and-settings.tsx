import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cloud,
  KeyRound,
  Laptop,
  Shield,
  Smartphone,
  Tablet,
} from "lucide-react";
import * as React from "react";
import {
  FluentBadge,
  FluentButton,
  FluentIcon,
  FluentInput,
  FluentPersona,
  FluentPrismMark,
  FluentSwitch,
  FluentTabList,
  type FluentLocale,
} from "../primitives";

const COPY = {
  zh: {
    pageTitle: "账户与跨平台同步设置",
    signInTitle: "登录 Cascade 组织账户",
    tabSettings: "跨端同步设置",
    tabAuth: "通行密钥登录",
    accountRole: "企业架构组 · 已开启双因素验证",
    manageBtn: "管理安全策略",
    syncSectionTitle: "Windows 与跨平台外观同步",
    syncRows: [
      {
        id: "micaTint",
        title: "桌面主题色调云端同步",
        desc: "在 Windows、macOS 与 Web 端自动同步工作区背景色调与品牌强调色",
        detail: "当前同步通道：OneCloud Enterprise · 延迟 18ms · 支持离线缓存",
      },
      {
        id: "acrylicBlur",
        title: "侧栏与浮层透明效果",
        desc: "在 Copilot 侧栏、弹出菜单与对话框中启用柔和半透明背景层次",
        detail: "电量低于 20% 或系统开启「减弱透明度」时将自动切换为实心高对比卡片",
      },
      {
        id: "clipboardSync",
        title: "跨设备云剪贴板与文档进度",
        desc: "实时续接正在编辑的协作文档光标与近期复制内容",
        detail: "端到端 AES-256 加密传输，历史记录保留 24 小时",
      },
    ],
    devicesTitle: "已绑定受信任设备",
    devices: [
      {
        id: "d1",
        name: "Surface Studio 2+ · Windows 11",
        meta: "当前会话 · 刚同步",
        icon: Laptop,
        status: "在线",
      },
      {
        id: "d2",
        name: "iPad Pro · Cascade Web",
        meta: "2 小时前活跃",
        icon: Tablet,
        status: "已验证",
      },
      {
        id: "d3",
        name: "Mobile Companion · Android",
        meta: "Passkey 绑定设备",
        icon: Smartphone,
        status: "通行密钥",
      },
    ],
    signInSub: "使用工作邮箱、Windows Hello 通行密钥或企业兼容 SSO 快速验证身份。",
    emailLabel: "工作或组织邮箱",
    emailPlaceholder: "alex.chen@cascade-cloud.example",
    emailError: "请输入有效的组织工作邮箱（例如 name@company.com）。",
    continueBtn: "下一步",
    passkeyBtn: "使用 Passkey / 生物识别登录",
    ssoBtn: "通过组织单点登录 (SSO)",
    verifiedBanner: "已完成安全验证：",
  },
  en: {
    pageTitle: "Account & Cross-Platform Sync",
    signInTitle: "Sign in to Cascade Work Account",
    tabSettings: "Sync Settings",
    tabAuth: "Work Sign-In",
    accountRole: "Enterprise Architecture · MFA Active",
    manageBtn: "Security policy",
    syncSectionTitle: "Windows & Cross-Platform Experience Sync",
    syncRows: [
      {
        id: "micaTint",
        title: "Ambient theme & accent sync",
        desc: "Synchronize subtle workspace surface tints and accent colors across desktop and web",
        detail: "Active channel: OneCloud Enterprise · 18ms sync latency · Offline cache ready",
      },
      {
        id: "acrylicBlur",
        title: "Translucent panes & flyouts",
        desc: "Enable frosted backdrop depth on Copilot side panes, popovers, and dialogs",
        detail:
          "Automatically falls back to solid high-contrast surfaces on Battery Saver or Reduce Transparency",
      },
      {
        id: "clipboardSync",
        title: "Cross-device cloud clipboard & resume",
        desc: "Continue editing active briefs and recent clipboard items seamlessly across linked devices",
        detail: "End-to-end AES-256 encrypted payload with 24-hour rolling history",
      },
    ],
    devicesTitle: "Trusted Synced Devices",
    devices: [
      {
        id: "d1",
        name: "Surface Studio 2+ · Windows 11",
        meta: "Current session · Synced",
        icon: Laptop,
        status: "Active",
      },
      {
        id: "d2",
        name: "iPad Pro · Cascade Web",
        meta: "Active 2 hours ago",
        icon: Tablet,
        status: "Verified",
      },
      {
        id: "d3",
        name: "Mobile Companion · Android",
        meta: "Bound Passkey device",
        icon: Smartphone,
        status: "Passkey",
      },
    ],
    signInSub: "Verify with your organization email, hardware Passkey, or enterprise SSO.",
    emailLabel: "Work or organization email",
    emailPlaceholder: "alex.chen@cascade-cloud.example",
    emailError: "Enter a valid organization email address (e.g. name@company.com).",
    continueBtn: "Next",
    passkeyBtn: "Sign in with Passkey / Biometrics",
    ssoBtn: "Continue with Organization SSO",
    verifiedBanner: "Session verified for:",
  },
} as const;

export default function FluentAuthAndSettingsExample({ locale = "zh" }: { locale?: FluentLocale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"settings" | "auth">("settings");
  const [toggles, setToggles] = React.useState<Record<string, boolean>>({
    micaTint: true,
    acrylicBlur: true,
    clipboardSync: false,
  });
  const [expandedId, setExpandedId] = React.useState<string | null>("micaTint");
  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | undefined>(undefined);
  const [signedIn, setSignedIn] = React.useState(false);

  return (
    <div className="fl2-root fl2-mica-canvas min-h-full p-5 sm:p-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <FluentPrismMark className="h-5 w-5" />
              <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--fl2-ink-1)] sm:text-2xl">
                {view === "settings" ? t.pageTitle : t.signInTitle}
              </h1>
            </div>
            <FluentBadge tone="success">
              <FluentIcon icon={Cloud} size="xs" />
              <span>OneCloud Sync</span>
            </FluentBadge>
          </div>

          <FluentTabList
            value={view}
            onChange={(v) => setView(v as "settings" | "auth")}
            items={[
              { value: "settings", label: t.tabSettings },
              { value: "auth", label: t.tabAuth },
            ]}
          />
        </header>

        {view === "settings" ? (
          <div className="space-y-5">
            {/* Account Summary Banner Card */}
            <section className="fl2-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
              <FluentPersona
                initials="AC"
                name={
                  isZh
                    ? "陈达 · alex.chen@cascade-cloud.example"
                    : "Alex Chen · alex.chen@cascade-cloud.example"
                }
                secondaryText={t.accountRole}
                status="available"
                size="md"
              />
              <FluentButton variant="secondary" size="sm" onClick={() => setView("auth")}>
                <FluentIcon icon={Shield} size="xs" className="text-[var(--fl2-brand-fg)]" />
                <span>{t.manageBtn}</span>
              </FluentButton>
            </section>

            {/* Windows 11 / Fluent 2 Expandable Settings Cards */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fl2-ink-3)]">
                {t.syncSectionTitle}
              </h2>
              <div className="space-y-2">
                {t.syncRows.map((row) => {
                  const open = expandedId === row.id;
                  return (
                    <div key={row.id} className="fl2-card overflow-hidden">
                      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setExpandedId(open ? null : row.id)}
                          className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                        >
                          <ChevronDown
                            size={15}
                            style={{
                              transform: open ? "rotate(180deg)" : "rotate(0deg)",
                              transition:
                                "transform var(--fl2-dur-normal) var(--fl2-ease-decelerate)",
                            }}
                            className="shrink-0 text-[var(--fl2-ink-3)]"
                          />
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-semibold text-[var(--fl2-ink-1)]">
                              {row.title}
                            </div>
                            <div className="mt-0.5 text-xs text-[var(--fl2-ink-3)]">{row.desc}</div>
                          </div>
                        </button>
                        <FluentSwitch
                          checked={Boolean(toggles[row.id])}
                          onChange={(val) => setToggles((prev) => ({ ...prev, [row.id]: val }))}
                          ariaLabel={row.title}
                        />
                      </div>

                      {open ? (
                        <div
                          style={{
                            backgroundColor: "var(--fl2-surface-3)",
                            borderColor: "var(--fl2-stroke-2)",
                          }}
                          className="border-t px-10 py-2.5 text-xs text-[var(--fl2-ink-2)]"
                        >
                          {row.detail}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Synced Cross-Platform Devices */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--fl2-ink-3)]">
                {t.devicesTitle}
              </h2>
              <div className="fl2-card divide-y divide-[var(--fl2-stroke-2)]">
                {t.devices.map((dev) => (
                  <div
                    key={dev.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        style={{
                          backgroundColor: "var(--fl2-surface-3)",
                          borderColor: "var(--fl2-stroke-2)",
                          color: "var(--fl2-brand-fg)",
                        }}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border"
                      >
                        <FluentIcon icon={dev.icon} size="sm" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-semibold text-[var(--fl2-ink-1)]">
                          {dev.name}
                        </div>
                        <div className="text-[11.5px] text-[var(--fl2-ink-3)]">{dev.meta}</div>
                      </div>
                    </div>
                    <FluentBadge tone={dev.id === "d1" ? "success" : "neutral"}>
                      {dev.status}
                    </FluentBadge>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* Shadow28 Acrylic Work Account Sign-In Dialog */
          <div
            style={{
              backgroundImage:
                "radial-gradient(circle at 22% 24%, rgba(15,108,189,0.28), transparent 48%), radial-gradient(circle at 80% 76%, rgba(119,108,224,0.24), transparent 50%)",
              borderColor: "var(--fl2-stroke-2)",
            }}
            className="flex items-center justify-center rounded-[12px] border p-5 sm:p-10"
          >
            <div
              style={{ boxShadow: "var(--fl2-shadow-28)" }}
              className="fl2-acrylic fl2-flyout-enter w-full max-w-md space-y-5 rounded-[12px] p-6 sm:p-7"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <FluentPrismMark className="h-5 w-5" />
                  <span className="text-sm font-semibold text-[var(--fl2-ink-1)]">
                    Cascade Identity
                  </span>
                </div>
                <h2 className="pt-1 text-lg font-semibold text-[var(--fl2-ink-1)]">
                  {t.signInTitle}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--fl2-ink-2)]">{t.signInSub}</p>
              </div>

              <form
                noValidate
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = email.trim();
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                    setEmailError(t.emailError);
                    setSignedIn(false);
                    return;
                  }
                  setEmailError(undefined);
                  setSignedIn(true);
                }}
              >
                <FluentInput
                  id="fl2-work-email"
                  label={t.emailLabel}
                  error={emailError}
                  type="email"
                  value={email}
                  onChange={(val) => {
                    setEmail(val);
                    if (emailError) setEmailError(undefined);
                    if (signedIn) setSignedIn(false);
                  }}
                  placeholder={t.emailPlaceholder}
                />
                <FluentButton type="submit" variant="primary" size="lg" className="w-full">
                  <span>{t.continueBtn}</span>
                  <FluentIcon icon={ArrowRight} size="sm" />
                </FluentButton>
              </form>

              <div className="space-y-2 pt-1">
                <FluentButton
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setEmailError(undefined);
                    setSignedIn(true);
                  }}
                >
                  <FluentIcon icon={KeyRound} size="sm" className="text-[var(--fl2-brand-fg)]" />
                  <span>{t.passkeyBtn}</span>
                </FluentButton>
                <FluentButton
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setEmailError(undefined);
                    setSignedIn(true);
                  }}
                >
                  <FluentIcon icon={Shield} size="sm" />
                  <span>{t.ssoBtn}</span>
                </FluentButton>
              </div>

              {signedIn ? (
                <div
                  style={{
                    backgroundColor: "var(--fl2-success-bg)",
                    color: "var(--fl2-success-fg)",
                  }}
                  className="flex items-center gap-2 rounded-[6px] px-3 py-2.5 text-xs font-medium"
                >
                  <CheckCircle2 size={14} className="shrink-0" />
                  <span className="truncate">
                    {t.verifiedBanner} <strong>{email || t.emailPlaceholder}</strong>
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
