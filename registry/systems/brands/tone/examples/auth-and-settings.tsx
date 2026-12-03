import {
  AtSign,
  Bell,
  ChevronRight,
  Columns2,
  GitBranch,
  Globe,
  KeyRound,
  LayoutPanelLeft,
  Lock,
  LogOut,
  Mail,
  PanelTop,
  RotateCcw,
  SlidersHorizontal,
  User,
} from "lucide-react";
import * as React from "react";
import { ToneActionSheet } from "../extensions";
import {
  ToneMark,
  ToneAlert,
  ToneAvatar,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCheckbox,
  ToneConfirmDialog,
  ToneFontSizeControl,
  type ToneFontSizeStep,
  ToneHoverHighlight,
  ToneIconLock,
  ToneIconTrash,
  ToneInput,
  ToneMotionRoot,
  ToneOtpInput,
  ToneRadioGroup,
  ToneRevealItem,
  ToneSceneReveal,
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
type AuthTab = "password" | "otp";
type SettingsSection = "appearance" | "account" | "security";
type LayoutMode = "split" | "compact-rail" | "focused";

const STRICT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function AuthAndSettingsInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const redirectTimerRef = React.useRef<number | null>(null);

  // Separate View State: Dedicated Auth Page vs Dedicated Settings Studio
  const [pageView, setPageView] = React.useState<"auth" | "settings">("auth");

  // Auth state
  const [authTab, setAuthTab] = React.useState<AuthTab>("password");
  const [email, setEmail] = React.useState("hello@toneui.dev");
  const [password, setPassword] = React.useState("dh_2026_demo");
  const [rememberMe, setRememberMe] = React.useState(true);
  const [otp, setOtp] = React.useState("482910");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [passwordError, setPasswordError] = React.useState<string | null>(null);
  const [otpError, setOtpError] = React.useState(false);

  // Settings state (Restrained real app preferences)
  const [section, setSection] = React.useState<SettingsSection>("appearance");
  const [fontSize, setFontSize] = React.useState<ToneFontSizeStep>(14);
  const [layoutMode, setLayoutMode] = React.useState<LayoutMode>("split");
  const [compactSidebar, setCompactSidebar] = React.useState(false);

  // Account tab state
  const [displayName, setDisplayName] = React.useState(isZh ? "沈清音" : "Alex Chen");
  const [handle, setHandle] = React.useState("alexchen");
  const [role, setRole] = React.useState("engineering");
  const [bio, setBio] = React.useState(
    isZh
      ? "负责设计系统、边缘运行时与多终端工程工作台。"
      : "Building design systems, edge runtimes, and engineering workbenches."
  );
  const [skillTags, setSkillTags] = React.useState<string[]>(["Design System", "Motion", "Edge"]);
  const [saveState, setSaveState] = React.useState<ToneStatefulButtonStatus>("idle");

  const runSaveAccount = () => {
    if (saveState !== "idle") return;
    setSaveState("loading");
    window.setTimeout(() => {
      setSaveState("success");
      toast({
        title: isZh ? "账户资料已保存" : "Account profile saved",
        tone: "success",
      });
      window.setTimeout(() => setSaveState("idle"), 1400);
    }, 650);
  };

  // Security & notifications tab state
  const [buildAlerts, setBuildAlerts] = React.useState(true);
  const [confirmDestructive, setConfirmDestructive] = React.useState(true);
  const [quietHours, setQuietHours] = React.useState(false);
  const [sessionMinutes, setSessionMinutes] = React.useState(60);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [actionSheetKind, setActionSheetKind] = React.useState<
    "reset" | "signout" | "revoke" | null
  >(null);
  const isMobile = useToneIsMobile();

  const executeResetConfig = React.useCallback(() => {
    setFontSize(14);
    setLayoutMode("split");
    setCompactSidebar(false);
    setBuildAlerts(true);
    setConfirmDestructive(true);
    setQuietHours(false);
    setSessionMinutes(60);
    toast({
      title: isZh ? "已恢复默认设置" : "Settings reset",
      tone: "info",
    });
  }, [isZh, toast]);

  const executeSignOut = React.useCallback(() => {
    setPageView("auth");
    toast({
      title: isZh ? "已退出当前账号" : "Signed out",
      tone: "neutral",
    });
  }, [isZh, toast]);

  const executeRevokeSessions = React.useCallback(() => {
    toast({
      title: isZh ? "已注销其他 4 台设备会话" : "Revoked 4 other active sessions",
      tone: "destructive",
      action: {
        label: isZh ? "撤销" : "Undo",
        onClick: () =>
          toast({
            title: isZh ? "已恢复设备会话" : "Sessions restored",
            tone: "neutral",
          }),
      },
    });
  }, [isZh, toast]);

  React.useEffect(() => {
    return () => {
      if (redirectTimerRef.current !== null) window.clearTimeout(redirectTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    setEmailError(null);
    setPasswordError(null);
    setOtpError(false);
    setDisplayName(locale === "zh" ? "沈清音" : "Alex Chen");
    setBio(
      locale === "zh"
        ? "负责设计系统、边缘运行时与多终端工程工作台。"
        : "Building design systems, edge runtimes, and engineering workbenches."
    );
  }, [locale]);

  const themeScopeStyle = React.useMemo(
    () =>
      ({
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }) as React.CSSProperties,
    []
  );

  // Unified strict auth validation — never auto-navigates if any error is present
  const handleAuthSubmit = (e: React.FormEvent): boolean => {
    e.preventDefault();
    if (redirectTimerRef.current !== null) {
      window.clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }

    const cleanedEmail = email.trim();
    if (!STRICT_EMAIL_REGEX.test(cleanedEmail)) {
      setEmailError(isZh ? "请输入有效的邮箱地址" : "Enter a valid email address");
      return false;
    }
    setEmailError(null);

    if (authTab === "password") {
      if (password.trim().length < 6) {
        setPasswordError(isZh ? "密码至少 6 位" : "Password must be at least 6 characters");
        return false;
      }
      setPasswordError(null);
      toast({
        title: isZh ? `已登录 ${cleanedEmail}` : `Signed in as ${cleanedEmail}`,
        tone: "success",
      });
      redirectTimerRef.current = window.setTimeout(() => {
        setPageView("settings");
        redirectTimerRef.current = null;
      }, 520);
      return true;
    }

    if (!/^\d{6}$/.test(otp)) {
      setOtpError(true);
      return false;
    }
    setOtpError(false);
    toast({
      title: isZh ? `验证码通过 · ${cleanedEmail}` : `OTP verified · ${cleanedEmail}`,
      tone: "success",
    });
    redirectTimerRef.current = window.setTimeout(() => {
      setPageView("settings");
      redirectTimerRef.current = null;
    }, 520);
    return true;
  };

  const navItems: ReadonlyArray<{
    id: SettingsSection;
    label: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "appearance",
      label: isZh ? "外观与排印" : "Appearance",
      icon: <SlidersHorizontal size={14} />,
    },
    {
      id: "account",
      label: isZh ? "账户资料" : "Account",
      icon: <User size={14} />,
    },
    {
      id: "security",
      label: isZh ? "通知与安全" : "Security",
      icon: <Bell size={14} />,
    },
  ];

  return (
    <div
      ref={rootRef}
      data-tone-font-size={fontSize}
      style={themeScopeStyle}
      className="@container min-h-dvh w-full overflow-x-clip antialiased"
    >
      {/* Clean Sticky Liquid Glass Top Bar with Dedicated View Switcher */}
      <header className="tone-chrome-glass-bar sticky top-0 z-20 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 @[720px]:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <ToneMark className="h-6 w-6 shrink-0" />
            <span
              style={{ fontSize: "var(--tone-text-base)" }}
              className="truncate font-semibold tracking-[-0.015em]"
            >
              {pageView === "auth"
                ? isZh
                  ? "账户登录"
                  : "Sign In"
                : isZh
                  ? "系统设置"
                  : "Settings"}
            </span>
          </div>

          <ToneSegmentedControl<"auth" | "settings">
            size="sm"
            ariaLabel={isZh ? "切换登录页或设置页" : "Switch auth or settings view"}
            value={pageView}
            onChange={setPageView}
            options={[
              {
                value: "auth",
                label: isZh ? "登录" : "Sign In",
                icon: <ToneIconLock size={13} />,
              },
              {
                value: "settings",
                label: isZh ? "设置" : "Settings",
                icon: <SlidersHorizontal size={13} />,
              },
            ]}
          />
        </div>
      </header>

      {/* Dedicated Full-Stage Views via ToneTransitionPanel (Never Crammed Side-by-Side) */}
      <main className="tone-pb-safe mx-auto max-w-5xl px-4 pt-6 pb-[max(24px,var(--tone-safe-bottom))] @[720px]:px-6 @[720px]:pt-10 @[720px]:pb-28">
        <ToneTransitionPanel activeKey={pageView} direction={pageView === "settings" ? 1 : -1}>
          {pageView === "auth" ? (
            /* Dedicated Centered Authentication Page */
            <section className="mx-auto max-w-[420px] py-4 @[720px]:py-10">
              <ToneRevealItem delay={0} y={20}>
                <ToneCard
                  style={{ padding: "var(--tone-card-p)" }}
                  className="space-y-5 shadow-[var(--tone-shadow-sm)] @[640px]:p-8"
                >
                  <ToneRevealItem
                    delay={0.04}
                    y={12}
                    className="flex flex-col items-center gap-2.5 text-center"
                  >
                    <ToneMark className="h-9 w-9" />
                    <h1
                      style={{ fontSize: "var(--tone-text-xl)" }}
                      className="font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
                    >
                      {isZh ? "登录 Tone 工作台" : "Sign in to Tone"}
                    </h1>
                  </ToneRevealItem>

                  <ToneRevealItem delay={0.1} y={10} className="flex justify-center">
                    <ToneTabs<AuthTab>
                      variant="segmented"
                      size="sm"
                      ariaLabel={isZh ? "登录方式" : "Authentication method"}
                      value={authTab}
                      onChange={(next) => {
                        setAuthTab(next);
                        setEmailError(null);
                        setPasswordError(null);
                        setOtpError(false);
                      }}
                      items={[
                        {
                          value: "password",
                          label: isZh ? "密码登录" : "Password",
                          icon: <Lock size={13} />,
                        },
                        {
                          value: "otp",
                          label: isZh ? "验证码登录" : "OTP Code",
                          icon: <KeyRound size={13} />,
                        },
                      ]}
                    />
                  </ToneRevealItem>

                  <form onSubmit={handleAuthSubmit} noValidate className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="tone-login-email"
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="block font-medium text-[var(--tone-ink-secondary)]"
                      >
                        {isZh ? "工作邮箱" : "Email"}
                      </label>
                      <ToneInput
                        id="tone-login-email"
                        type="email"
                        autoComplete="off"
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

                    <ToneTransitionPanel activeKey={authTab} direction={authTab === "otp" ? 1 : -1}>
                      {authTab === "password" ? (
                        <div className="space-y-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <label
                                htmlFor="tone-login-password"
                                style={{ fontSize: "var(--tone-text-sm)" }}
                                className="font-medium text-[var(--tone-ink-secondary)]"
                              >
                                {isZh ? "密码" : "Password"}
                              </label>
                              <ToneButton
                                variant="link"
                                size="sm"
                                className="tone-touch-target h-auto px-0"
                                onClick={() =>
                                  toast({
                                    title: isZh
                                      ? "重置链接已发送至邮箱"
                                      : "Password reset link sent",
                                    tone: "info",
                                  })
                                }
                              >
                                {isZh ? "忘记密码？" : "Forgot?"}
                              </ToneButton>
                            </div>
                            <ToneInput
                              id="tone-login-password"
                              autoComplete="new-password"
                              value={password}
                              leadingIcon={<ToneIconLock size={14} />}
                              togglePassword
                              error={passwordError}
                              placeholder="••••••••"
                              onChange={(e) => {
                                setPassword(e.target.value);
                                if (passwordError) setPasswordError(null);
                              }}
                            />
                          </div>

                          <ToneCheckbox
                            checked={rememberMe}
                            onCheckedChange={setRememberMe}
                            label={isZh ? "保持 30 天登录" : "Remember for 30 days"}
                          />
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              style={{ fontSize: "var(--tone-text-sm)" }}
                              className="font-medium text-[var(--tone-ink-secondary)]"
                            >
                              {isZh ? "6 位动态验证码" : "6-Digit Code"}
                            </span>
                            <ToneButton
                              variant="link"
                              size="sm"
                              className="tone-touch-target h-auto px-0"
                              onClick={() => {
                                setOtp("482910");
                                setOtpError(false);
                                toast({
                                  title: isZh ? "新验证码已发送" : "New code sent",
                                  tone: "info",
                                });
                              }}
                            >
                              {isZh ? "重新发送" : "Resend"}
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
                            onComplete={(code) =>
                              toast({
                                title: isZh ? `已填满验证码 ${code}` : `Code ${code} ready`,
                                tone: "neutral",
                              })
                            }
                            className="w-full justify-between"
                          />
                        </div>
                      )}
                    </ToneTransitionPanel>

                    <ToneButton type="submit" variant="primary" size="md" className="w-full">
                      {authTab === "password"
                        ? isZh
                          ? "登录"
                          : "Sign in"
                        : isZh
                          ? "验证并登录"
                          : "Verify & Sign in"}
                    </ToneButton>
                  </form>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="h-px flex-1 bg-[var(--tone-border)]" />
                      <span
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "或使用第三方账号" : "Or continue with"}
                      </span>
                      <span className="h-px flex-1 bg-[var(--tone-border)]" />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <ToneButton
                        variant="outline"
                        size="md"
                        onClick={() =>
                          toast({
                            title: isZh
                              ? "已发起 GitHub OAuth 授权"
                              : "Redirecting to GitHub OAuth",
                            tone: "neutral",
                          })
                        }
                      >
                        <GitBranch size={14} />
                        <span>GitHub</span>
                      </ToneButton>
                      <ToneButton
                        variant="outline"
                        size="md"
                        onClick={() =>
                          toast({
                            title: isZh ? "已发起 Google SSO 授权" : "Redirecting to Google SSO",
                            tone: "neutral",
                          })
                        }
                      >
                        <Globe size={14} />
                        <span>Google</span>
                      </ToneButton>
                    </div>
                  </div>
                </ToneCard>
              </ToneRevealItem>
            </section>
          ) : (
            /* Dedicated Spacious Full-Width Settings Studio */
            <section className="mx-auto max-w-4xl">
              <ToneCard className="overflow-hidden shadow-[var(--tone-shadow-xs)]">
                <div className="grid grid-cols-1 @[640px]:grid-cols-[200px_minmax(0,1fr)]">
                  {/* Left Sticky Settings Nav with Gliding layoutId Active/Hover Pill */}
                  <aside
                    style={{ padding: "var(--tone-card-p)" }}
                    className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] @[640px]:border-r @[640px]:border-b-0"
                  >
                    <ToneHoverHighlight
                      activeId={section}
                      onSelect={(id) => setSection(id as SettingsSection)}
                      items={navItems.map((item) => ({
                        id: item.id,
                        label: item.label,
                        icon: item.icon,
                      }))}
                    />
                  </aside>

                  {/* Right Settings Form Panel with Height-Morph Transition */}
                  <div className="min-w-0">
                    <ToneTransitionPanel activeKey={section}>
                      {section === "appearance" ? (
                        <div className="divide-y divide-[var(--tone-border)]">
                          <div style={{ padding: "var(--tone-card-p)" }} className="space-y-5">
                            <h2
                              style={{ fontSize: "var(--tone-text-lg)" }}
                              className="font-semibold tracking-[-0.02em]"
                            >
                              {isZh ? "界面偏好" : "Preferences"}
                            </h2>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <span
                                style={{ fontSize: "var(--tone-text-base)" }}
                                className="font-medium text-[var(--tone-ink)]"
                              >
                                {isZh ? "字号" : "Font Size"}
                              </span>
                              <ToneFontSizeControl
                                size={fontSize}
                                onChange={setFontSize}
                                locale={locale}
                              />
                            </div>

                            <div className="space-y-2 pt-1">
                              <div
                                style={{ fontSize: "var(--tone-text-sm)" }}
                                className="font-medium text-[var(--tone-ink-secondary)]"
                              >
                                {isZh ? "布局" : "Layout"}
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

                            <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4">
                              <ToneSwitch
                                checked={compactSidebar}
                                onCheckedChange={setCompactSidebar}
                                label={isZh ? "自动折叠侧边栏" : "Auto-collapse sidebar"}
                              />
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              isMobile ? setActionSheetKind("reset") : executeResetConfig()
                            }
                            style={{ paddingInline: "var(--tone-card-p)" }}
                            className="tone-focus tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 py-3 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                          >
                            <span
                              style={{ fontSize: "var(--tone-text-base)" }}
                              className="inline-flex items-center gap-2 font-medium text-[var(--tone-ink)]"
                            >
                              <RotateCcw size={15} className="text-[var(--tone-ink-muted)]" />
                              <span>{isZh ? "重置外观与偏好配置" : "Reset preferences"}</span>
                            </span>
                            <ChevronRight size={15} className="shrink-0 text-[var(--tone-ink-faint)]" />
                          </button>
                        </div>
                      ) : section === "account" ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            runSaveAccount();
                          }}
                          style={{ padding: "var(--tone-card-p)" }}
                          className="space-y-4"
                        >
                          <h2
                            style={{ fontSize: "var(--tone-text-lg)" }}
                            className="font-semibold tracking-[-0.02em]"
                          >
                            {isZh ? "账户资料" : "Account"}
                          </h2>

                          <div className="flex items-center gap-3.5">
                            <ToneAvatar
                              name={displayName || (isZh ? "沈清音" : "Alex Chen")}
                              seed={handle || displayName}
                              size="xl"
                              status="online"
                            />
                            <div className="min-w-0">
                              <div
                                style={{ fontSize: "var(--tone-text-base)" }}
                                className="truncate font-semibold text-[var(--tone-ink)]"
                              >
                                {displayName || (isZh ? "未命名" : "Unnamed")}
                              </div>
                              <div
                                style={{
                                  fontFamily: "var(--tone-font-mono)",
                                  fontSize: "var(--tone-text-xs)",
                                }}
                                className="truncate text-[var(--tone-ink-muted)]"
                              >
                                @{handle || "tone"}
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 @[520px]:grid-cols-2">
                            <div className="space-y-1.5">
                              <label
                                htmlFor="tone-acc-name"
                                style={{ fontSize: "var(--tone-text-sm)" }}
                                className="block font-medium text-[var(--tone-ink-secondary)]"
                              >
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
                              <label
                                htmlFor="tone-acc-handle"
                                style={{ fontSize: "var(--tone-text-sm)" }}
                                className="block font-medium text-[var(--tone-ink-secondary)]"
                              >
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
                            <span
                              style={{ fontSize: "var(--tone-text-sm)" }}
                              className="block font-medium text-[var(--tone-ink-secondary)]"
                            >
                              {isZh ? "所属职能" : "Team Role"}
                            </span>
                            <ToneSelect
                              value={role}
                              onValueChange={setRole}
                              ariaLabel={isZh ? "所属职能" : "Team role"}
                              mobileTitle={isZh ? "所属职能" : "Team Role"}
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
                              style={{ fontSize: "var(--tone-text-sm)" }}
                              className="block font-medium text-[var(--tone-ink-secondary)]"
                            >
                              {isZh ? "个人简介" : "Bio"}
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
                            <span
                              style={{ fontSize: "var(--tone-text-sm)" }}
                              className="block font-medium text-[var(--tone-ink-secondary)]"
                            >
                              {isZh ? "负责领域标签" : "Focus Tags"}
                            </span>
                            <ToneTagInput value={skillTags} onChange={setSkillTags} locale={locale} />
                          </div>

                          <div className="flex justify-end pt-1">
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
                      ) : (
                        <div style={{ padding: "var(--tone-card-p)" }} className="space-y-5">
                          <h2
                            style={{ fontSize: "var(--tone-text-lg)" }}
                            className="font-semibold tracking-[-0.02em]"
                          >
                            {isZh ? "通知与安全" : "Notifications & Security"}
                          </h2>

                          <ToneAlert
                            tone="info"
                            title={
                              isZh
                                ? "Webhook 实时推送已连接 · 3 订阅"
                                : "Live webhooks active · 3 hooks"
                            }
                          />

                          <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                            <div
                              style={{ paddingBlock: "var(--tone-row-py)" }}
                              className="flex min-h-[48px] items-center justify-between gap-3 px-3.5"
                            >
                              <span
                                style={{ fontSize: "var(--tone-text-base)" }}
                                className="font-medium text-[var(--tone-ink)]"
                              >
                                {isZh ? "构建失败即时告警" : "Build failure alerts"}
                              </span>
                              <ToneSwitch checked={buildAlerts} onCheckedChange={setBuildAlerts} />
                            </div>
                            <div
                              style={{ paddingBlock: "var(--tone-row-py)" }}
                              className="flex min-h-[48px] items-center justify-between gap-3 px-3.5"
                            >
                              <span
                                style={{ fontSize: "var(--tone-text-base)" }}
                                className="font-medium text-[var(--tone-ink)]"
                              >
                                {isZh ? "敏感操作二次确认" : "Confirm destructive actions"}
                              </span>
                              <ToneSwitch
                                checked={confirmDestructive}
                                onCheckedChange={setConfirmDestructive}
                              />
                            </div>
                            <div
                              style={{ paddingBlock: "var(--tone-row-py)" }}
                              className="flex min-h-[48px] items-center justify-between gap-3 px-3.5"
                            >
                              <span
                                style={{ fontSize: "var(--tone-text-base)" }}
                                className="font-medium text-[var(--tone-ink)]"
                              >
                                {isZh ? "夜间桌面静音" : "Quiet hours mute"}
                              </span>
                              <ToneSwitch checked={quietHours} onCheckedChange={setQuietHours} />
                            </div>
                          </div>

                          <ToneSlider
                            label={isZh ? "会话空闲超时" : "Session Idle Timeout"}
                            value={sessionMinutes}
                            onValueChange={setSessionMinutes}
                            min={15}
                            max={120}
                            step={15}
                            formatValue={(v) => `${v} min`}
                          />

                          <div className="flex justify-end">
                            <ToneButton
                              variant="primary"
                              size="sm"
                              onClick={() =>
                                toast({
                                  title: isZh ? "安全策略已更新" : "Security preferences updated",
                                  tone: "success",
                                })
                              }
                            >
                              {isZh ? "保存策略" : "Save policy"}
                            </ToneButton>
                          </div>

                          <ToneSeparator />

                          {/* Touch-Friendly Account & Session Action Rows */}
                          <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
                            <button
                              type="button"
                              onClick={() =>
                                isMobile ? setActionSheetKind("reset") : executeResetConfig()
                              }
                              className="tone-focus tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                            >
                              <span
                                style={{ fontSize: "var(--tone-text-base)" }}
                                className="inline-flex items-center gap-2.5 font-medium text-[var(--tone-ink)]"
                              >
                                <RotateCcw size={15} className="text-[var(--tone-ink-muted)]" />
                                <span>{isZh ? "重置全部配置" : "Reset all settings"}</span>
                              </span>
                              <ChevronRight size={15} className="shrink-0 text-[var(--tone-ink-faint)]" />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                isMobile ? setActionSheetKind("signout") : executeSignOut()
                              }
                              className="tone-focus tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                            >
                              <span
                                style={{ fontSize: "var(--tone-text-base)" }}
                                className="inline-flex items-center gap-2.5 font-medium text-[var(--tone-danger-ink)]"
                              >
                                <LogOut size={15} />
                                <span>{isZh ? "退出登录" : "Sign out"}</span>
                              </span>
                              <ChevronRight size={15} className="shrink-0 text-[var(--tone-ink-faint)]" />
                            </button>
                          </div>

                          {/* Danger Zone */}
                          <div
                            style={{ paddingBlock: "var(--tone-row-py)" }}
                            className="flex min-h-[52px] flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] px-4"
                          >
                            <span
                              style={{ fontSize: "var(--tone-text-base)" }}
                              className="font-medium text-[var(--tone-danger-ink)]"
                            >
                              {isZh ? "注销全部活跃设备会话" : "Revoke all active device sessions"}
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
                </div>
              </ToneCard>
            </section>
          )}
        </ToneTransitionPanel>
      </main>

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

      {/* Mobile Bottom Action Sheet for Sign Out / Reset / Revoke */}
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
                ? "重置全部配置"
                : "Reset settings"
              : isZh
                ? "注销全部活跃设备"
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
    <div className="min-h-dvh w-full">
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster>
            <ToneSceneReveal className="min-h-dvh">
              <AuthAndSettingsInner locale={locale} />
            </ToneSceneReveal>
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </div>
  );
}
