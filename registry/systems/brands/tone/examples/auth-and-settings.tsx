"use client";

import {
  AtSign,
  Bell,
  ChevronRight,
  Columns2,
  CreditCard,
  Eye,
  EyeOff,
  Fingerprint,
  GitBranch,
  Globe,
  KeyRound,
  LayoutPanelLeft,
  LogOut,
  Mail,
  PanelTop,
  Plus,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  User,
  Users,
} from "lucide-react";
import * as React from "react";
import { ToneActionSheet } from "../extensions";
import {
  ToneAlert,
  ToneAvatar,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCollapse,
  ToneConfirmDialog,
  ToneCopyButton,
  ToneFontSizeControl,
  type ToneFontSizeStep,
  ToneHoverHighlight,
  ToneIconTrash,
  ToneInput,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneOtpInput,
  ToneProgress,
  ToneRadioGroup,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSeparator,
  ToneSlider,
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
  ToneSwitch,
  ToneTagInput,
  ToneTextarea,
  ToneToaster,
  ToneTooltipProvider,
  ToneTransitionPanel,
  useToneIsMobile,
  useToneToast,
} from "../primitives";

type Locale = "zh" | "en";
type AuthMethod = "passkey" | "otp";
type SettingsSection = "appearance" | "account" | "api-keys" | "members" | "billing-security";
type LayoutMode = "split" | "compact-rail" | "focused";

interface ApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  secret: string;
  scope: "read-write" | "read-only";
  lastUsedZh: string;
  lastUsedEn: string;
}

interface MemberItem {
  id: string;
  name: string;
  nameEn?: string;
  email: string;
  role: "owner" | "admin" | "member";
  status: "online" | "away";
}

const STRICT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_API_KEYS: readonly ApiKeyItem[] = [
  {
    id: "key-1",
    name: "Production Edge Worker",
    prefix: "tn_live_9f4a",
    secret: "tn_live_9f4a81d3c2e7b510a94f3c8e21",
    scope: "read-write",
    lastUsedZh: "4 分钟前",
    lastUsedEn: "4m ago",
  },
  {
    id: "key-2",
    name: "CI Registry Publish",
    prefix: "tn_live_2b8c",
    secret: "tn_live_2b8c6401e9f2a311d08e5a77",
    scope: "read-only",
    lastUsedZh: "2 小时前",
    lastUsedEn: "2h ago",
  },
];

const INITIAL_MEMBERS: readonly MemberItem[] = [
  {
    id: "m-1",
    name: "沈清音",
    nameEn: "Alex Chen",
    email: "alex@toneui.dev",
    role: "owner",
    status: "online",
  },
  {
    id: "m-2",
    name: "林知夏",
    nameEn: "Maya Lin",
    email: "lin@toneui.dev",
    role: "admin",
    status: "online",
  },
  {
    id: "m-3",
    name: "周明远",
    nameEn: "Daniel Zhou",
    email: "zhou@toneui.dev",
    role: "member",
    status: "away",
  },
  {
    id: "m-4",
    name: "苏清禾",
    nameEn: "Claire Su",
    email: "su@toneui.dev",
    role: "member",
    status: "online",
  },
];

const INVOICES = [
  { id: "INV-2026-12", date: "2026-12-01", amount: "$96.00", status: "paid" as const },
  { id: "INV-2026-11", date: "2026-11-01", amount: "$96.00", status: "paid" as const },
  { id: "INV-2026-10", date: "2026-10-01", amount: "$72.00", status: "paid" as const },
] as const;

function AuthAndSettingsInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();
  const redirectTimerRef = React.useRef<number | null>(null);
  const saveTimerRef = React.useRef<number | null>(null);
  const saveResetTimerRef = React.useRef<number | null>(null);

  const [pageView, setPageView] = React.useState<"auth" | "settings">("auth");

  // Auth state (Zero hardcoded plaintext passwords — Passkey + 6-digit OTP)
  const [authMethod, setAuthMethod] = React.useState<AuthMethod>("passkey");
  const [email, setEmail] = React.useState("alex@toneui.dev");
  const [otp, setOtp] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [otpError, setOtpError] = React.useState(false);

  // Settings navigation & appearance
  const [section, setSection] = React.useState<SettingsSection>("appearance");
  const prevSectionRef = React.useRef<SettingsSection>(section);
  const [sectionDir, setSectionDir] = React.useState<1 | -1>(1);
  React.useEffect(() => {
    if (prevSectionRef.current !== section) {
      const order: readonly SettingsSection[] = [
        "appearance",
        "account",
        "api-keys",
        "members",
        "billing-security",
      ];
      setSectionDir(order.indexOf(section) >= order.indexOf(prevSectionRef.current) ? 1 : -1);
      prevSectionRef.current = section;
    }
  }, [section]);
  const [fontSize, setFontSize] = React.useState<ToneFontSizeStep>(15);
  const [layoutMode, setLayoutMode] = React.useState<LayoutMode>("split");
  const [compactSidebar, setCompactSidebar] = React.useState(false);

  // Account
  const [displayName, setDisplayName] = React.useState(isZh ? "沈清音" : "Alex Chen");
  const [handle, setHandle] = React.useState("alexchen");
  const [role, setRole] = React.useState("engineering");
  const [bio, setBio] = React.useState(
    isZh ? "设计系统与工程工作台。" : "Design systems and engineering."
  );
  const [skillTags, setSkillTags] = React.useState<string[]>(["Design System", "Motion", "Edge"]);
  const [saveState, setSaveState] = React.useState<ToneStatefulButtonStatus>("idle");

  // API Keys
  const [apiKeys, setApiKeys] = React.useState<ApiKeyItem[]>(() => [...INITIAL_API_KEYS]);
  const [revealedKeyIds, setRevealedKeyIds] = React.useState<Set<string>>(() => new Set());
  const [newKeyName, setNewKeyName] = React.useState("");

  // Members
  const [members, setMembers] = React.useState<MemberItem[]>(() => [...INITIAL_MEMBERS]);
  const [inviteEmail, setInviteEmail] = React.useState("");

  // Security & Billing
  const [buildAlerts, setBuildAlerts] = React.useState(true);
  const [confirmDestructive, setConfirmDestructive] = React.useState(true);
  const [quietHours, setQuietHours] = React.useState(false);
  const [sessionMinutes, setSessionMinutes] = React.useState(60);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [actionSheetKind, setActionSheetKind] = React.useState<
    "reset" | "signout" | "revoke" | null
  >(null);
  const isMobile = useToneIsMobile();

  React.useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) window.clearTimeout(redirectTimerRef.current);
      if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
      if (saveResetTimerRef.current !== null) window.clearTimeout(saveResetTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    setEmailError(null);
    setOtpError(false);
    setDisplayName(locale === "zh" ? "沈清音" : "Alex Chen");
    setBio(locale === "zh" ? "设计系统与工程工作台。" : "Design systems and engineering.");
  }, [locale]);

  const enterSettingsWithToast = (title: string) => {
    toast({ title, tone: "success" });
    redirectTimerRef.current = window.setTimeout(() => {
      setPageView("settings");
      redirectTimerRef.current = null;
    }, 360);
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!STRICT_EMAIL_REGEX.test(cleaned)) {
      setEmailError(isZh ? "请输入有效的邮箱地址" : "Enter a valid email address");
      return;
    }
    setEmailError(null);

    if (authMethod === "passkey") {
      enterSettingsWithToast(
        isZh ? `通行密钥已验证 · ${cleaned}` : `Passkey verified · ${cleaned}`
      );
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      setOtpError(true);
      toast({
        title: isZh ? "请输入 6 位验证码（或点击填充示例码）" : "Enter 6-digit code",
        tone: "warning",
      });
      return;
    }
    setOtpError(false);
    enterSettingsWithToast(isZh ? `验证码通过 · ${cleaned}` : `Code verified · ${cleaned}`);
  };

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newKeyName.trim();
    if (!trimmed) return;
    const rand = Math.random().toString(16).slice(2, 6);
    const created: ApiKeyItem = {
      id: `key-${Date.now()}`,
      name: trimmed,
      prefix: `tn_live_${rand}`,
      secret: `tn_live_${rand}71c9a0e4b2d8f613c50a19`,
      scope: "read-write",
      lastUsedZh: "刚刚创建",
      lastUsedEn: "Just created",
    };
    setApiKeys((prev) => [created, ...prev]);
    setRevealedKeyIds((prev) => new Set(prev).add(created.id));
    setNewKeyName("");
    toast({
      title: isZh ? `已生成密钥 ${created.prefix}…` : `Created key ${created.prefix}…`,
      tone: "success",
    });
  };

  const handleInviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inviteEmail.trim();
    if (!STRICT_EMAIL_REGEX.test(cleaned)) {
      toast({ title: isZh ? "邮箱格式无效" : "Invalid email address", tone: "warning" });
      return;
    }
    const namePart = cleaned.split("@")[0] ?? "member";
    setMembers((prev) => [
      ...prev,
      { id: `m-${Date.now()}`, name: namePart, email: cleaned, role: "member", status: "away" },
    ]);
    setInviteEmail("");
    toast({ title: isZh ? `已向 ${cleaned} 发送邀请` : `Invited ${cleaned}`, tone: "success" });
  };

  const runSaveAccount = () => {
    if (saveState !== "idle") return;
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
    if (saveResetTimerRef.current !== null) window.clearTimeout(saveResetTimerRef.current);
    setSaveState("loading");
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null;
      setSaveState("success");
      toast({ title: isZh ? "账户资料已保存" : "Account profile saved", tone: "success" });
      saveResetTimerRef.current = window.setTimeout(() => {
        saveResetTimerRef.current = null;
        setSaveState("idle");
      }, 1400);
    }, 550);
  };

  const executeResetConfig = React.useCallback(() => {
    setFontSize(15);
    setLayoutMode("split");
    setCompactSidebar(false);
    setBuildAlerts(true);
    setConfirmDestructive(true);
    setQuietHours(false);
    setSessionMinutes(60);
    toast({ title: isZh ? "已恢复默认设置" : "Settings reset", tone: "info" });
  }, [isZh, toast]);

  const executeSignOut = React.useCallback(() => {
    setPageView("auth");
    toast({ title: isZh ? "已退出当前账号" : "Signed out", tone: "neutral" });
  }, [isZh, toast]);

  const executeRevokeSessions = React.useCallback(() => {
    toast({
      title: isZh ? "已注销其他 4 台设备会话" : "Revoked 4 other active sessions",
      tone: "destructive",
      action: {
        label: isZh ? "撤销" : "Undo",
        onClick: () =>
          toast({ title: isZh ? "已恢复设备会话" : "Sessions restored", tone: "neutral" }),
      },
    });
  }, [isZh, toast]);

  const navItems: ReadonlyArray<{
    id: SettingsSection;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "appearance",
      label: isZh ? "外观" : "Appearance",
      icon: <SlidersHorizontal size={14} />,
    },
    { id: "account", label: isZh ? "账户" : "Account", icon: <User size={14} /> },
    { id: "api-keys", label: "API Keys", icon: <KeyRound size={14} /> },
    { id: "members", label: isZh ? "成员" : "Members", icon: <Users size={14} /> },
    {
      id: "billing-security",
      label: isZh ? "账单与安全" : "Billing & Security",
      icon: <CreditCard size={14} />,
    },
  ];

  return (
    <div
      data-tone-font-size={fontSize}
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full flex-col overflow-x-clip antialiased"
    >
      {/* Clear Scroll-Aware Top Bar with Immediate Auth <-> Settings Switcher */}
      <ToneScrollHeader className="z-20 px-4 py-2.5 @3xl:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ToneMark className="h-5 w-5 shrink-0" />
            <span className="text-sm font-semibold tracking-[-0.015em]">
              {pageView === "auth"
                ? isZh
                  ? "账号与安全入口"
                  : "Identity & Access"
                : isZh
                  ? "工作区设置中心"
                  : "Workspace Settings"}
            </span>
          </div>

          <ToneSegmentedControl<"auth" | "settings">
            size="sm"
            surface="default"
            rounded="default"
            value={pageView}
            onChange={setPageView}
            ariaLabel={isZh ? "切换登录或设置视图" : "Switch auth or settings view"}
            options={[
              {
                value: "auth",
                label: isZh ? "登录体验" : "Sign In",
                icon: <Fingerprint size={12} />,
              },
              {
                value: "settings",
                label: isZh ? "工作区设置" : "Settings",
                icon: <SlidersHorizontal size={12} />,
              },
            ]}
          />
        </div>
      </ToneScrollHeader>

      <ToneTransitionPanel activeKey={pageView} direction={pageView === "settings" ? 1 : -1}>
        {pageView === "auth" ? (
          /* Clean Split-Screen Auth View — Calm Radix Sand Architectural Surface + Unified Continuous Geometry */
          <div className="grid min-h-[540px] grid-cols-1 @4xl:grid-cols-12">
            {/* Left Calm Radix Sand Brand Surface (Adapts Natively to Light & Dark) */}
            <aside className="hidden flex-col justify-between border-r border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-8 text-[var(--tone-ink)] @4xl:col-span-5 @4xl:flex @5xl:p-10">
              <div className="flex items-center gap-2.5">
                <ToneMark className="h-6 w-6" />
                <span className="text-sm font-semibold tracking-[-0.015em]">Tone Studio</span>
              </div>

              <div className="space-y-6">
                <h2 className="tone-display-heading text-2xl leading-[1.2] font-semibold tracking-[-0.03em] text-[var(--tone-ink)]">
                  {isZh ? "统一团队身份与工作区访问" : "Unified identity for every workspace"}
                </h2>

                <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                  {[
                    {
                      label: isZh ? "通行密钥登录" : "Hardware Passkeys",
                      meta: "WebAuthn · FIDO2",
                      accent: true,
                    },
                    {
                      label: isZh ? "组织单点登录" : "Enterprise SSO",
                      meta: "SAML 2.0 · OIDC",
                      accent: false,
                    },
                    {
                      label: isZh ? "设备与会话审计" : "Session Audit",
                      meta: "TLS 1.3 · SOC2",
                      accent: false,
                    },
                  ].map((row) => (
                    <div
                      key={row.meta}
                      className="flex items-center justify-between gap-3 px-4 py-3 text-[length:var(--tone-text-caption)]"
                    >
                      <span className="inline-flex items-center gap-2 font-medium text-[var(--tone-ink)]">
                        <span
                          className={[
                            "h-1.5 w-1.5 rounded-full",
                            row.accent
                              ? "bg-[var(--tone-accent)]"
                              : "bg-[var(--tone-border-strong)]",
                          ].join(" ")}
                        />
                        <span>{row.label}</span>
                      </span>
                      <span className="font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                        {row.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-4 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                <span>Tone Identity</span>
                <span>toneui.dev</span>
              </div>
            </aside>

            {/* Right Clean Centered Auth Form */}
            <section className="flex flex-col items-center justify-center bg-[var(--tone-bg)] px-5 py-10 @4xl:col-span-7 @4xl:px-10">
              <div className="w-full max-w-[380px] space-y-6">
                <div className="space-y-2 text-center @4xl:text-left">
                  <div className="inline-flex @4xl:hidden">
                    <ToneMark className="h-8 w-8" />
                  </div>
                  <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                    {isZh ? "登录工作区" : "Sign in to Tone"}
                  </h1>
                </div>

                <ToneSegmentedControl<AuthMethod>
                  size="sm"
                  surface="default"
                  rounded="default"
                  fullWidth
                  ariaLabel={isZh ? "登录方式" : "Sign-in method"}
                  value={authMethod}
                  onChange={(next) => {
                    setAuthMethod(next);
                    setEmailError(null);
                    setOtpError(false);
                  }}
                  options={[
                    {
                      value: "passkey",
                      label: isZh ? "通行密钥" : "Passkey",
                      icon: <Fingerprint size={13} />,
                    },
                    {
                      value: "otp",
                      label: isZh ? "验证码" : "OTP Code",
                      icon: <KeyRound size={13} />,
                    },
                  ]}
                />

                <form onSubmit={handleAuthSubmit} noValidate className="space-y-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="tone-auth-email"
                      className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]"
                    >
                      {isZh ? "工作邮箱" : "Work Email"}
                    </label>
                    <ToneInput
                      id="tone-auth-email"
                      type="email"
                      autoComplete="username webauthn"
                      value={email}
                      leadingIcon={<Mail size={14} />}
                      clearable
                      onClear={() => setEmail("")}
                      error={emailError}
                      placeholder="name@company.dev"
                      className="rounded-[var(--tone-radius-md)]"
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError(null);
                      }}
                    />
                  </div>

                  <ToneCollapse open={authMethod === "otp"} unmountOnExit>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                          {isZh ? "6 位动态验证码" : "6-Digit Code"}
                        </span>
                        <ToneButton
                          variant="link"
                          size="sm"
                          className="h-auto px-0 text-[length:var(--tone-text-caption)]"
                          onClick={() => {
                            setOtp("482910");
                            setOtpError(false);
                            toast({
                              title: isZh ? "已填入示例验证码 482910" : "Filled demo code 482910",
                              tone: "info",
                            });
                          }}
                        >
                          {isZh ? "发送并填入" : "Send code"}
                        </ToneButton>
                      </div>
                      <ToneOtpInput
                        length={6}
                        value={otp}
                        error={otpError}
                        onChange={(next) => {
                          setOtp(next);
                          if (otpError) setOtpError(false);
                        }}
                        className="w-full justify-between"
                      />
                    </div>
                  </ToneCollapse>

                  <ToneButton type="submit" variant="primary" size="md" className="w-full">
                    {authMethod === "passkey" ? (
                      <>
                        <Fingerprint size={14} />
                        <span>{isZh ? "使用通行密钥登录" : "Continue with Passkey"}</span>
                      </>
                    ) : (
                      <span>{isZh ? "验证并登录" : "Verify & Sign in"}</span>
                    )}
                  </ToneButton>
                </form>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-[var(--tone-border)]" />
                    <span className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                      {isZh ? "或" : "Or"}
                    </span>
                    <span className="h-px flex-1 bg-[var(--tone-border)]" />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <ToneButton
                      variant="outline"
                      size="md"
                      onClick={() =>
                        enterSettingsWithToast(isZh ? "GitHub 授权已通过" : "Signed in with GitHub")
                      }
                    >
                      <GitBranch size={14} />
                      <span>GitHub</span>
                    </ToneButton>
                    <ToneButton
                      variant="outline"
                      size="md"
                      onClick={() =>
                        enterSettingsWithToast(isZh ? "Google SSO 已通过" : "Signed in with Google")
                      }
                    >
                      <Globe size={14} />
                      <span>Google</span>
                    </ToneButton>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Full-Featured Workspace Settings Studio */
          <div className="grid min-h-[640px] grid-cols-1 @3xl:grid-cols-[224px_minmax(0,1fr)]">
            {/* Architectural Neutral Sidebar Navigation */}
            <aside className="flex flex-col justify-between gap-4 border-b border-[var(--tone-rail)] bg-[var(--tone-bg-subtle)] p-4 @3xl:border-r @3xl:border-b-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <ToneMark className="h-5 w-5" />
                    <span className="text-sm font-semibold tracking-[-0.015em]">
                      {isZh ? "工作区设置" : "Settings"}
                    </span>
                  </div>
                  <ToneBadge tone="secondary">Pro</ToneBadge>
                </div>

                <ToneHoverHighlight
                  activeId={section}
                  onSelect={(id) => setSection(id as SettingsSection)}
                  items={navItems.map((item) => ({
                    id: item.id,
                    label: item.label,
                    icon: item.icon,
                  }))}
                />
              </div>

              <div className="border-t border-[var(--tone-border)] pt-3">
                <ToneButton
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start text-[var(--tone-ink-muted)] hover:text-[var(--tone-danger-ink)]"
                  onClick={() => (isMobile ? setActionSheetKind("signout") : executeSignOut())}
                >
                  <LogOut size={14} />
                  <span>{isZh ? "退出登录" : "Sign out"}</span>
                </ToneButton>
              </div>
            </aside>

            {/* Right Panel */}
            <main className="min-w-0 bg-[var(--tone-bg)] p-5 @3xl:p-8">
              <div className="mx-auto max-w-2xl">
                <ToneTransitionPanel activeKey={section} direction={sectionDir}>
                  {section === "appearance" && (
                    <div className="space-y-6">
                      <div className="border-b border-[var(--tone-border)] pb-4">
                        <h2 className="text-lg font-semibold tracking-[-0.02em]">
                          {isZh ? "外观与排版" : "Appearance"}
                        </h2>
                      </div>

                      <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                        <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                          <span className="text-sm font-medium text-[var(--tone-ink)]">
                            {isZh ? "界面字号" : "Font Size"}
                          </span>
                          <ToneFontSizeControl
                            size={fontSize}
                            onChange={setFontSize}
                            locale={locale}
                          />
                        </div>

                        <div className="space-y-2.5 p-5">
                          <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                            {isZh ? "工作区布局" : "Workspace Layout"}
                          </div>
                          <ToneRadioGroup<LayoutMode>
                            variant="cards"
                            orientation="horizontal"
                            ariaLabel={isZh ? "布局" : "Layout mode"}
                            value={layoutMode}
                            onValueChange={setLayoutMode}
                            options={[
                              {
                                value: "split",
                                label: isZh ? "默认双栏" : "Split",
                                icon: <Columns2 size={14} />,
                              },
                              {
                                value: "compact-rail",
                                label: isZh ? "窄侧栏" : "Rail",
                                icon: <LayoutPanelLeft size={14} />,
                              },
                              {
                                value: "focused",
                                label: isZh ? "聚焦单栏" : "Focused",
                                icon: <PanelTop size={14} />,
                              },
                            ]}
                          />
                        </div>

                        <div className="flex items-center justify-between gap-3 p-5">
                          <ToneSwitch
                            checked={compactSidebar}
                            onCheckedChange={setCompactSidebar}
                            label={isZh ? "窄屏自动折叠侧边栏" : "Auto-collapse sidebar"}
                          />
                        </div>

                        <ToneButton
                          variant="ghost"
                          onClick={() =>
                            isMobile ? setActionSheetKind("reset") : executeResetConfig()
                          }
                          className="h-auto min-h-[48px] w-full justify-between rounded-none px-5 py-3 text-left font-medium"
                        >
                          <span className="inline-flex items-center gap-2 text-sm">
                            <RotateCcw size={14} className="text-[var(--tone-ink-muted)]" />
                            <span>{isZh ? "重置偏好" : "Reset preferences"}</span>
                          </span>
                          <ChevronRight size={15} className="text-[var(--tone-ink-faint)]" />
                        </ToneButton>
                      </ToneCard>
                    </div>
                  )}

                  {section === "account" && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        runSaveAccount();
                      }}
                      className="space-y-6"
                    >
                      <div className="border-b border-[var(--tone-border)] pb-4">
                        <h2 className="text-lg font-semibold tracking-[-0.02em]">
                          {isZh ? "账户资料" : "Account"}
                        </h2>
                      </div>

                      <div className="flex items-center gap-3.5">
                        <ToneAvatar
                          name={displayName || (isZh ? "沈清音" : "Alex Chen")}
                          seed={handle || displayName}
                          size="xl"
                          status="online"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-[var(--tone-ink)]">
                            {displayName || (isZh ? "未命名" : "Unnamed")}
                          </div>
                          <div className="truncate font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                            @{handle || "tone"}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 @xl:grid-cols-2">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="tone-acc-name"
                            className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]"
                          >
                            {isZh ? "显示名称" : "Display Name"}
                          </label>
                          <ToneInput
                            id="tone-acc-name"
                            value={displayName}
                            clearable
                            onClear={() => setDisplayName("")}
                            className="rounded-[var(--tone-radius-md)]"
                            onChange={(e) => setDisplayName(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label
                            htmlFor="tone-acc-handle"
                            className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]"
                          >
                            {isZh ? "用户名" : "Username"}
                          </label>
                          <ToneInput
                            id="tone-acc-handle"
                            value={handle}
                            leadingIcon={<AtSign size={13} />}
                            className="rounded-[var(--tone-radius-md)]"
                            onChange={(e) => setHandle(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                          {isZh ? "所属职能" : "Team Role"}
                        </span>
                        <ToneSelect
                          value={role}
                          onValueChange={setRole}
                          ariaLabel={isZh ? "所属职能" : "Team role"}
                          className="[&_button]:rounded-[var(--tone-radius-md)]"
                          options={[
                            {
                              value: "engineering",
                              label: isZh ? "产品工程" : "Product Engineering",
                            },
                            { value: "design", label: isZh ? "设计系统" : "Design Systems" },
                            { value: "infra", label: isZh ? "基础架构" : "Infrastructure" },
                          ]}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="tone-acc-bio"
                          className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]"
                        >
                          {isZh ? "简介" : "Bio"}
                        </label>
                        <ToneTextarea
                          id="tone-acc-bio"
                          value={bio}
                          maxLength={160}
                          showCount
                          onChange={(e) => setBio(e.target.value)}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                          {isZh ? "负责领域" : "Focus Tags"}
                        </span>
                        <ToneTagInput value={skillTags} onChange={setSkillTags} locale={locale} />
                      </div>

                      <div className="flex justify-end">
                        <ToneStatefulButton
                          status={saveState}
                          idleLabel={isZh ? "保存更改" : "Save changes"}
                          loadingLabel={isZh ? "同步中..." : "Saving..."}
                          successLabel={isZh ? "已保存" : "Saved"}
                          size="sm"
                          onClick={runSaveAccount}
                        />
                      </div>
                    </form>
                  )}

                  {section === "api-keys" && (
                    <div className="space-y-6">
                      <div className="border-b border-[var(--tone-border)] pb-4">
                        <h2 className="text-lg font-semibold tracking-[-0.02em]">API Keys</h2>
                      </div>

                      <form onSubmit={handleCreateKey} className="flex flex-wrap gap-2">
                        <div className="min-w-[200px] flex-1">
                          <ToneInput
                            value={newKeyName}
                            onChange={(e) => setNewKeyName(e.target.value)}
                            className="rounded-[var(--tone-radius-md)]"
                            placeholder={
                              isZh ? "输入密钥用途名称，如 Edge CI..." : "Key name, e.g. Edge CI..."
                            }
                          />
                        </div>
                        <ToneButton type="submit" variant="primary" size="md">
                          <Plus size={14} />
                          <span>{isZh ? "生成密钥" : "Create key"}</span>
                        </ToneButton>
                      </form>

                      <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                        {apiKeys.map((k) => {
                          const revealed = revealedKeyIds.has(k.id);
                          return (
                            <div
                              key={k.id}
                              className="flex flex-wrap items-center justify-between gap-3 p-4"
                            >
                              <div className="min-w-0 space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="truncate text-sm font-medium text-[var(--tone-ink)]">
                                    {k.name}
                                  </span>
                                  <ToneBadge tone="secondary">{k.scope}</ToneBadge>
                                </div>
                                <div className="flex items-center gap-2 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                  <span className="truncate">
                                    {revealed ? k.secret : `${k.prefix}••••••••••••`}
                                  </span>
                                  <span>·</span>
                                  <span>{isZh ? k.lastUsedZh : k.lastUsedEn}</span>
                                </div>
                              </div>

                              <div className="flex items-center gap-1.5">
                                <ToneButton
                                  variant="ghost"
                                  size="icon"
                                  aria-label={revealed ? "Hide key" : "Reveal key"}
                                  onClick={() =>
                                    setRevealedKeyIds((prev) => {
                                      const next = new Set(prev);
                                      if (next.has(k.id)) next.delete(k.id);
                                      else next.add(k.id);
                                      return next;
                                    })
                                  }
                                >
                                  {revealed ? <EyeOff size={14} /> : <Eye size={14} />}
                                </ToneButton>
                                <ToneCopyButton
                                  value={k.secret}
                                  label={isZh ? "复制" : "Copy"}
                                  copiedLabel={isZh ? "已复制" : "Copied"}
                                  variant="outline"
                                  size="sm"
                                />
                                <ToneButton
                                  variant="ghost"
                                  size="icon"
                                  aria-label={isZh ? "吊销密钥" : "Revoke key"}
                                  onClick={() => {
                                    setApiKeys((prev) => prev.filter((item) => item.id !== k.id));
                                    toast({
                                      title: isZh ? `已吊销 ${k.name}` : `Revoked ${k.name}`,
                                      tone: "warning",
                                    });
                                  }}
                                >
                                  <ToneIconTrash size={14} />
                                </ToneButton>
                              </div>
                            </div>
                          );
                        })}
                      </ToneCard>
                    </div>
                  )}

                  {section === "members" && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-[var(--tone-border)] pb-4">
                        <h2 className="text-lg font-semibold tracking-[-0.02em]">
                          {isZh ? "团队成员" : "Team Members"}
                        </h2>
                        <ToneBadge tone="secondary" className="tone-tabular">
                          {members.length} / 10
                        </ToneBadge>
                      </div>

                      <form onSubmit={handleInviteMember} className="flex flex-wrap gap-2">
                        <div className="min-w-[200px] flex-1">
                          <ToneInput
                            type="email"
                            value={inviteEmail}
                            onChange={(e) => setInviteEmail(e.target.value)}
                            className="rounded-[var(--tone-radius-md)]"
                            placeholder={isZh ? "colleague@company.dev" : "colleague@company.dev"}
                          />
                        </div>
                        <ToneButton type="submit" variant="primary" size="md">
                          <Plus size={14} />
                          <span>{isZh ? "发送邀请" : "Invite"}</span>
                        </ToneButton>
                      </form>

                      <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                        {members.map((m) => {
                          const memberLabel = isZh ? m.name : (m.nameEn ?? m.name);
                          return (
                            <div
                              key={m.id}
                              className="flex flex-wrap items-center justify-between gap-3 p-4"
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <ToneAvatar name={memberLabel} size="sm" status={m.status} />
                                <div className="min-w-0">
                                  <div className="truncate text-sm font-medium text-[var(--tone-ink)]">
                                    {memberLabel}
                                  </div>
                                  <div className="truncate font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                    {m.email}
                                  </div>
                                </div>
                              </div>

                              <div className="w-32">
                                <ToneSelect
                                  size="sm"
                                  value={m.role}
                                  className="[&_button]:rounded-[var(--tone-radius-md)]"
                                  onValueChange={(nextRole) => {
                                    setMembers((prev) =>
                                      prev.map((item) =>
                                        item.id === m.id
                                          ? { ...item, role: nextRole as MemberItem["role"] }
                                          : item
                                      )
                                    );
                                    toast({
                                      title: isZh
                                        ? `已更新 ${memberLabel} 角色`
                                        : `Updated ${memberLabel}'s role`,
                                      tone: "info",
                                    });
                                  }}
                                  options={[
                                    { value: "owner", label: "Owner" },
                                    { value: "admin", label: "Admin" },
                                    { value: "member", label: "Member" },
                                  ]}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </ToneCard>
                    </div>
                  )}

                  {section === "billing-security" && (
                    <div className="space-y-6">
                      <div className="border-b border-[var(--tone-border)] pb-4">
                        <h2 className="text-lg font-semibold tracking-[-0.02em]">
                          {isZh ? "账单与安全" : "Billing & Security"}
                        </h2>
                      </div>

                      {/* Usage Quota Card */}
                      <ToneCard className="space-y-4 p-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-[length:var(--tone-text-caption)] font-semibold">
                              Pro Plan · $96/mo
                            </div>
                            <div className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                              {isZh
                                ? "本月边缘请求已用 7.4M / 10M"
                                : "7.4M / 10M edge requests used"}
                            </div>
                          </div>
                          <ToneBadge tone="success" dot>
                            {isZh ? "正常" : "Active"}
                          </ToneBadge>
                        </div>
                        <ToneProgress
                          value={74}
                          size="sm"
                          showValue
                          label={isZh ? "月度配额" : "Monthly Quota"}
                        />

                        <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-2">
                          {INVOICES.map((inv) => (
                            <div
                              key={inv.id}
                              className="flex items-center justify-between py-2 text-[length:var(--tone-text-caption)]"
                            >
                              <span className="font-mono text-[var(--tone-ink-secondary)]">
                                {inv.id}
                              </span>
                              <span className="tone-tabular text-[var(--tone-ink-faint)]">
                                {inv.date}
                              </span>
                              <span className="tone-tabular font-medium">{inv.amount}</span>
                              <ToneBadge variant="plain" dot tone="success">
                                {isZh ? "已付" : "Paid"}
                              </ToneBadge>
                            </div>
                          ))}
                        </div>
                      </ToneCard>

                      <ToneAlert
                        tone="info"
                        title={
                          isZh
                            ? "Webhook 实时推送已连接 · 3 订阅"
                            : "Live webhooks active · 3 hooks"
                        }
                      />

                      {/* Security Controls */}
                      <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                        <div className="flex items-center justify-between px-4 py-3.5">
                          <span className="inline-flex items-center gap-2 text-sm font-medium">
                            <Bell size={14} className="text-[var(--tone-ink-muted)]" />
                            <span>{isZh ? "构建失败即时告警" : "Build failure alerts"}</span>
                          </span>
                          <ToneSwitch checked={buildAlerts} onCheckedChange={setBuildAlerts} />
                        </div>
                        <div className="flex items-center justify-between px-4 py-3.5">
                          <span className="inline-flex items-center gap-2 text-sm font-medium">
                            <ShieldCheck size={14} className="text-[var(--tone-ink-muted)]" />
                            <span>{isZh ? "敏感操作二次确认" : "Confirm destructive actions"}</span>
                          </span>
                          <ToneSwitch
                            checked={confirmDestructive}
                            onCheckedChange={setConfirmDestructive}
                          />
                        </div>
                        <div className="flex items-center justify-between px-4 py-3.5">
                          <span className="text-sm font-medium">
                            {isZh ? "夜间静音" : "Quiet hours"}
                          </span>
                          <ToneSwitch checked={quietHours} onCheckedChange={setQuietHours} />
                        </div>
                      </ToneCard>

                      <ToneSlider
                        label={isZh ? "会话空闲超时" : "Session Idle Timeout"}
                        value={sessionMinutes}
                        onValueChange={setSessionMinutes}
                        min={15}
                        max={120}
                        step={15}
                        formatValue={(v) => `${v} min`}
                      />

                      <ToneSeparator />

                      {/* Danger Zone */}
                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] px-4 py-3.5">
                        <span className="text-sm font-medium text-[var(--tone-danger-ink)]">
                          {isZh ? "注销其他设备" : "Revoke other sessions"}
                        </span>
                        <ToneButton
                          variant="destructive"
                          size="sm"
                          onClick={() =>
                            isMobile ? setActionSheetKind("revoke") : setConfirmOpen(true)
                          }
                        >
                          <ToneIconTrash size={13} />
                          <span>{isZh ? "立即注销" : "Revoke all"}</span>
                        </ToneButton>
                      </div>
                    </div>
                  )}
                </ToneTransitionPanel>
              </div>
            </main>
          </div>
        )}
      </ToneTransitionPanel>

      <ToneConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          executeRevokeSessions();
        }}
        title={isZh ? "确认注销全部设备？" : "Revoke all sessions?"}
        message={
          isZh
            ? "当前以外的 4 台已登录设备将立即退出。"
            : "All 4 other signed-in devices will be signed out immediately."
        }
        confirmLabel={isZh ? "确认注销" : "Revoke"}
        destructive
        locale={locale}
      />

      <ToneActionSheet
        open={actionSheetKind !== null}
        onClose={() => setActionSheetKind(null)}
        locale={locale}
        title={
          actionSheetKind === "signout"
            ? isZh
              ? "退出当前账号"
              : "Sign out"
            : actionSheetKind === "reset"
              ? isZh
                ? "重置设置"
                : "Reset settings"
              : isZh
                ? "注销其他设备"
                : "Revoke all sessions"
        }
        actions={
          actionSheetKind === "signout"
            ? [
                {
                  id: "confirm-signout",
                  label: isZh ? "确认退出登录" : "Sign out",
                  icon: <LogOut size={16} />,
                  destructive: true,
                  onSelect: executeSignOut,
                },
              ]
            : actionSheetKind === "reset"
              ? [
                  {
                    id: "confirm-reset",
                    label: isZh ? "恢复默认配置" : "Reset to defaults",
                    icon: <RotateCcw size={16} />,
                    destructive: true,
                    onSelect: executeResetConfig,
                  },
                ]
              : [
                  {
                    id: "confirm-revoke",
                    label: isZh ? "确认注销其他 4 台设备" : "Revoke 4 other devices",
                    icon: <ToneIconTrash size={16} />,
                    destructive: true,
                    onSelect: executeRevokeSessions,
                  },
                ]
        }
      />
    </div>
  );
}

export default function ToneAuthAndSettingsExample({ locale = "zh" }: { locale?: Locale }) {
  return (
    <div className="min-h-full w-full">
      <ToneLocaleProvider locale={locale}>
        <ToneMotionRoot>
          <ToneTooltipProvider>
            <ToneToaster position="bottom-right">
              <div className="min-h-full">
                <AuthAndSettingsInner locale={locale} />
              </div>
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </ToneLocaleProvider>
    </div>
  );
}
