"use client";

import {
  ArrowRight,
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
  ToneConfirmDialog,
  ToneCopyButton,
  ToneFontSizeControl,
  type ToneFontSizeStep,
  ToneGlass,
  ToneHoverHighlight,
  ToneIconTrash,
  ToneInput,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneOtpInput,
  ToneProgress,
  ToneRadioGroup,
  ToneSceneReveal,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSeparator,
  ToneSlider,
  ToneStatefulButton,
  type ToneStatefulButtonStatus,
  ToneSwitch,
  ToneTabs,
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
  { id: "m-1", name: "沈清音", email: "alex@toneui.dev", role: "owner", status: "online" },
  { id: "m-2", name: "林知夏", email: "lin@toneui.dev", role: "admin", status: "online" },
  { id: "m-3", name: "周明远", email: "zhou@toneui.dev", role: "member", status: "away" },
  { id: "m-4", name: "苏清禾", email: "su@toneui.dev", role: "member", status: "online" },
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

  const [pageView, setPageView] = React.useState<"auth" | "settings">("auth");

  // Auth state (Zero hardcoded plaintext passwords — Passkey + 6-digit OTP)
  const [authMethod, setAuthMethod] = React.useState<AuthMethod>("passkey");
  const [email, setEmail] = React.useState("alex@toneui.dev");
  const [otp, setOtp] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [otpError, setOtpError] = React.useState(false);

  // Settings navigation & appearance
  const [section, setSection] = React.useState<SettingsSection>("appearance");
  const [fontSize, setFontSize] = React.useState<ToneFontSizeStep>(14);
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
  const [actionSheetKind, setActionSheetKind] = React.useState<"reset" | "signout" | "revoke" | null>(
    null
  );
  const isMobile = useToneIsMobile();

  React.useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) window.clearTimeout(redirectTimerRef.current);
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
    toast({ title: isZh ? `已生成密钥 ${created.prefix}…` : `Created key ${created.prefix}…`, tone: "success" });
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
    setSaveState("loading");
    window.setTimeout(() => {
      setSaveState("success");
      toast({ title: isZh ? "账户资料已保存" : "Account profile saved", tone: "success" });
      window.setTimeout(() => setSaveState("idle"), 1400);
    }, 550);
  };

  const executeResetConfig = React.useCallback(() => {
    setFontSize(14);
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
        onClick: () => toast({ title: isZh ? "已恢复设备会话" : "Sessions restored", tone: "neutral" }),
      },
    });
  }, [isZh, toast]);

  const navItems: ReadonlyArray<{
    id: SettingsSection;
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: "appearance", label: isZh ? "外观" : "Appearance", icon: <SlidersHorizontal size={14} /> },
    { id: "account", label: isZh ? "账户" : "Account", icon: <User size={14} /> },
    { id: "api-keys", label: "API Keys", icon: <KeyRound size={14} /> },
    { id: "members", label: isZh ? "成员" : "Members", icon: <Users size={14} /> },
    { id: "billing-security", label: isZh ? "账单与安全" : "Billing & Security", icon: <CreditCard size={14} /> },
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
          /* Split-Screen Flagship Auth View with Luminous Optical Prism Canvas */
          <div className="grid min-h-[600px] grid-cols-1 @4xl:grid-cols-12">
            {/* Left Architectural Optical Prism Canvas (Crisp Contrast & Depth in Both Light & Dark Modes) */}
            <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-[var(--tone-border)] bg-[#0b1120] p-8 text-[#fafafa] @4xl:col-span-5 @4xl:flex @5xl:p-10">
              {/* High-Contrast Diagonal Optical Prism Beams for Real Snell Refraction Behind ToneGlass */}
              <svg
                viewBox="0 0 420 620"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="tn-auth-bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0f172a" />
                    <stop offset="50%" stopColor="#1e1b4b" />
                    <stop offset="100%" stopColor="#082f49" />
                  </linearGradient>
                  <linearGradient id="tn-auth-beam-1" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.2" />
                  </linearGradient>
                  <linearGradient id="tn-auth-beam-2" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f97316" stopOpacity="0.72" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.16" />
                  </linearGradient>
                </defs>
                <rect width="420" height="620" fill="url(#tn-auth-bg)" />
                <polygon points="-40,120 460,-20 460,190 -40,340" fill="url(#tn-auth-beam-1)" />
                <polygon points="-40,390 460,240 460,420 -40,560" fill="url(#tn-auth-beam-2)" />
                <g stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.5">
                  <line x1="0" y1="180" x2="420" y2="60" />
                  <line x1="0" y1="260" x2="420" y2="140" />
                  <line x1="0" y1="430" x2="420" y2="310" />
                  <line x1="0" y1="510" x2="420" y2="390" />
                </g>
                <circle cx="320" cy="410" r="110" fill="#10b981" fillOpacity="0.26" />
              </svg>

              <div className="relative z-10 flex items-center gap-2.5">
                <ToneMark className="h-6 w-6" />
                <span className="text-sm font-semibold tracking-[-0.015em]">Lumen Identity</span>
              </div>

              <div className="relative z-10 space-y-5">
                <div className="space-y-2.5">
                  <h2 className="text-2xl leading-tight font-semibold tracking-[-0.03em] text-white">
                    {isZh ? "无密码硬件级工程访问" : "Hardware-backed passwordless access"}
                  </h2>
                  <p className="text-xs leading-relaxed text-white/75">
                    {isZh
                      ? "默认通行密钥与一次性动态码验证，所有工作区凭证与会话受实时审计保护。"
                      : "WebAuthn passkeys and one-time codes by default, backed by live session auditing."}
                  </p>
                </div>

                {/* Real Interactive Liquid Glass Card Refracting Diagonal Optical Prism Beams */}
                <ToneGlass
                  interactive
                  frost={18}
                  tone="dark"
                  rounded="xl"
                  className="space-y-3 p-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-white">
                      {isZh ? "安全与会话状态" : "Security Posture"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6ee7b7]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                      WebAuthn
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 border-t border-white/15 pt-3 font-mono text-[11px]">
                    <div>
                      <div className="text-white/65">MFA</div>
                      <div className="mt-0.5 font-semibold text-white">Passkey</div>
                    </div>
                    <div>
                      <div className="text-white/65">Verify</div>
                      <div className="tone-tabular mt-0.5 font-semibold text-white">18ms</div>
                    </div>
                    <div>
                      <div className="text-white/65">Sessions</div>
                      <div className="tone-tabular mt-0.5 font-semibold text-white">4 Active</div>
                    </div>
                  </div>
                </ToneGlass>
              </div>

              <div className="relative z-10 flex items-center justify-between font-mono text-[11px] text-white/65">
                <span>FIDO2 · SOC2</span>
                <span>TLS 1.3</span>
              </div>
            </aside>

            {/* Right Clean Centered Auth Form */}
            <section className="flex flex-col items-center justify-center bg-[var(--tone-bg)] px-5 py-10 @4xl:col-span-7 @4xl:px-10">
              <div className="w-full max-w-[388px] space-y-6">
                <div className="space-y-2 text-center @4xl:text-left">
                  <div className="inline-flex @4xl:hidden">
                    <ToneMark className="h-8 w-8" />
                  </div>
                  <h1 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                    {isZh ? "登录工作区" : "Sign in to Workspace"}
                  </h1>
                  <p className="text-xs text-[var(--tone-ink-muted)]">
                    {isZh
                      ? "使用本机通行密钥或邮箱 6 位动态码继续"
                      : "Continue with a device passkey or 6-digit email code"}
                  </p>
                </div>

                <ToneTabs<AuthMethod>
                  variant="segmented"
                  size="sm"
                  ariaLabel={isZh ? "登录方式" : "Sign-in method"}
                  value={authMethod}
                  onChange={(next) => {
                    setAuthMethod(next);
                    setEmailError(null);
                    setOtpError(false);
                  }}
                  items={[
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
                      className="block text-xs font-medium text-[var(--tone-ink-secondary)]"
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
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError(null);
                      }}
                    />
                  </div>

                  {authMethod === "otp" && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                          {isZh ? "6 位动态验证码" : "6-Digit Code"}
                        </span>
                        <ToneButton
                          variant="link"
                          size="sm"
                          className="h-auto px-0 text-xs"
                          onClick={() => {
                            setOtp("482910");
                            setOtpError(false);
                            toast({ title: isZh ? "已填入示例验证码 482910" : "Filled demo code 482910", tone: "info" });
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
                  )}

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
                    <span className="text-[11px] text-[var(--tone-ink-faint)]">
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

                {/* Subtle In-Scene Preview Switch */}
                <div className="flex items-center justify-center border-t border-[var(--tone-border-subtle)] pt-4 @4xl:justify-between">
                  <span className="hidden text-xs text-[var(--tone-ink-faint)] @4xl:inline">
                    {isZh ? "已登录工作区？" : "Preview settings directly?"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPageView("settings")}
                    className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
                  >
                    <span>{isZh ? "查看工作区设置" : "Open Settings"}</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Full-Featured Workspace Settings Studio */
          <div className="grid min-h-[640px] grid-cols-1 @3xl:grid-cols-[224px_minmax(0,1fr)]">
            {/* Recessed Sidebar Navigation */}
            <aside className="flex flex-col justify-between gap-4 border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-4 @3xl:border-r @3xl:border-b-0">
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
                <ToneTransitionPanel activeKey={section}>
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
                          <div className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                            {isZh ? "工作区布局" : "Workspace Layout"}
                          </div>
                          <ToneRadioGroup<LayoutMode>
                            variant="cards"
                            orientation="horizontal"
                            ariaLabel={isZh ? "布局" : "Layout mode"}
                            value={layoutMode}
                            onValueChange={setLayoutMode}
                            options={[
                              { value: "split", label: isZh ? "默认双栏" : "Split", icon: <Columns2 size={14} /> },
                              { value: "compact-rail", label: isZh ? "窄侧栏" : "Rail", icon: <LayoutPanelLeft size={14} /> },
                              { value: "focused", label: isZh ? "聚焦单栏" : "Focused", icon: <PanelTop size={14} /> },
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
                          onClick={() => (isMobile ? setActionSheetKind("reset") : executeResetConfig())}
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
                          <div className="truncate font-mono text-xs text-[var(--tone-ink-muted)]">
                            @{handle || "tone"}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 @xl:grid-cols-2">
                        <div className="space-y-1.5">
                          <label htmlFor="tone-acc-name" className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                            {isZh ? "显示名称" : "Display Name"}
                          </label>
                          <ToneInput
                            id="tone-acc-name"
                            value={displayName}
                            clearable
                            onClear={() => setDisplayName("")}
                            onChange={(e) => setDisplayName(e.target.value)}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="tone-acc-handle" className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                            {isZh ? "用户名" : "Username"}
                          </label>
                          <ToneInput
                            id="tone-acc-handle"
                            value={handle}
                            leadingIcon={<AtSign size={13} />}
                            onChange={(e) => setHandle(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                          {isZh ? "所属职能" : "Team Role"}
                        </span>
                        <ToneSelect
                          value={role}
                          onValueChange={setRole}
                          ariaLabel={isZh ? "所属职能" : "Team role"}
                          options={[
                            { value: "engineering", label: isZh ? "产品工程" : "Product Engineering" },
                            { value: "design", label: isZh ? "设计系统" : "Design Systems" },
                            { value: "infra", label: isZh ? "基础架构" : "Infrastructure" },
                          ]}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="tone-acc-bio" className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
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
                        <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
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
                            placeholder={isZh ? "输入密钥用途名称，如 Edge CI..." : "Key name, e.g. Edge CI..."}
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
                            <div key={k.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                              <div className="min-w-0 space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="truncate text-sm font-medium text-[var(--tone-ink)]">
                                    {k.name}
                                  </span>
                                  <ToneBadge tone="secondary">{k.scope}</ToneBadge>
                                </div>
                                <div className="flex items-center gap-2 font-mono text-xs text-[var(--tone-ink-muted)]">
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
                                    toast({ title: isZh ? `已吊销 ${k.name}` : `Revoked ${k.name}`, tone: "warning" });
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
                            placeholder={isZh ? "colleague@company.dev" : "colleague@company.dev"}
                          />
                        </div>
                        <ToneButton type="submit" variant="primary" size="md">
                          <Plus size={14} />
                          <span>{isZh ? "发送邀请" : "Invite"}</span>
                        </ToneButton>
                      </form>

                      <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                        {members.map((m) => (
                          <div key={m.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                            <div className="flex min-w-0 items-center gap-3">
                              <ToneAvatar name={m.name} size="sm" status={m.status} />
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium text-[var(--tone-ink)]">
                                  {m.name}
                                </div>
                                <div className="truncate font-mono text-xs text-[var(--tone-ink-muted)]">
                                  {m.email}
                                </div>
                              </div>
                            </div>

                            <div className="w-32">
                              <ToneSelect
                                size="sm"
                                value={m.role}
                                onValueChange={(nextRole) => {
                                  setMembers((prev) =>
                                    prev.map((item) =>
                                      item.id === m.id
                                        ? { ...item, role: nextRole as MemberItem["role"] }
                                        : item
                                    )
                                  );
                                  toast({ title: isZh ? `已更新 ${m.name} 角色` : `Updated ${m.name}'s role`, tone: "info" });
                                }}
                                options={[
                                  { value: "owner", label: "Owner" },
                                  { value: "admin", label: "Admin" },
                                  { value: "member", label: "Member" },
                                ]}
                              />
                            </div>
                          </div>
                        ))}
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
                            <div className="text-sm font-semibold">Pro Plan · $96/mo</div>
                            <div className="text-xs text-[var(--tone-ink-muted)]">
                              {isZh ? "本月边缘请求已用 7.4M / 10M" : "7.4M / 10M edge requests used"}
                            </div>
                          </div>
                          <ToneBadge tone="success" dot>
                            {isZh ? "正常" : "Active"}
                          </ToneBadge>
                        </div>
                        <ToneProgress value={74} size="sm" showValue label={isZh ? "月度配额" : "Monthly Quota"} />

                        <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-2">
                          {INVOICES.map((inv) => (
                            <div key={inv.id} className="flex items-center justify-between py-2 text-xs">
                              <span className="font-mono text-[var(--tone-ink-secondary)]">{inv.id}</span>
                              <span className="tone-tabular text-[var(--tone-ink-faint)]">{inv.date}</span>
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
                        title={isZh ? "Webhook 实时推送已连接 · 3 订阅" : "Live webhooks active · 3 hooks"}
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
                          <ToneSwitch checked={confirmDestructive} onCheckedChange={setConfirmDestructive} />
                        </div>
                        <div className="flex items-center justify-between px-4 py-3.5">
                          <span className="text-sm font-medium">{isZh ? "夜间静音" : "Quiet hours"}</span>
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
                          onClick={() => (isMobile ? setActionSheetKind("revoke") : setConfirmOpen(true))}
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
              <ToneSceneReveal className="min-h-full">
                <AuthAndSettingsInner locale={locale} />
              </ToneSceneReveal>
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </ToneLocaleProvider>
    </div>
  );
}
