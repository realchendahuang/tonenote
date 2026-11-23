import * as React from "react";
import {
  AlertCircle,
  Check,
  CloudSun,
  Droplets,
  Eye,
  EyeOff,
  Leaf,
  ShieldCheck,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import {
  FrtAeroWindow,
  FrtGelButton,
  FrtGlassCard,
  FrtGlossyOrb,
  FrtInput,
  FrtShell,
  type FrtGlossLevel,
  type FrtLocale,
  type FrtOrbTone,
} from "../primitives";

interface UserPersona {
  id: string;
  name: string;
  email: string;
  role: { zh: string; en: string };
  tone: FrtOrbTone;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const PERSONAS: UserPersona[] = [
  {
    id: "lina",
    name: "Lina",
    email: "lina@hydro-os.eco",
    role: { zh: "晴空实验室", en: "Sky Lab" },
    tone: "aqua",
    icon: CloudSun,
  },
  {
    id: "kenji",
    name: "Kenji",
    email: "kenji@hydro-os.eco",
    role: { zh: "生态能源网", en: "Hydro Grid" },
    tone: "meadow",
    icon: Leaf,
  },
  {
    id: "mina",
    name: "Mina",
    email: "mina@hydro-os.eco",
    role: { zh: "水光音频室", en: "Aqua Studio" },
    tone: "sky",
    icon: Sun,
  },
];

interface LoginErrors {
  email?: string;
  password?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function FrutigerAeroAuthSettingsExample({ locale = "zh" }: { locale?: FrtLocale }) {
  const isZh = locale === "zh";

  const [gloss, setGloss] = React.useState<FrtGlossLevel>("full");
  const [bubbles, setBubbles] = React.useState(true);

  // 3-Step HydroOS Workspace Setup Wizard State
  const [wizardStep, setWizardStep] = React.useState<1 | 2 | 3>(1);
  const [daylightSync, setDaylightSync] = React.useState(true);
  const [ecoRegion, setEcoRegion] = React.useState<"pacific" | "nordic" | "alpine">("pacific");
  const [wizardSaved, setWizardSaved] = React.useState(false);

  // Translucent User Profile Login State with Real Validation
  const [selectedUserId, setSelectedUserId] = React.useState("lina");
  const [email, setEmail] = React.useState(PERSONAS[0].email);
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberGlass, setRememberGlass] = React.useState(true);
  const [errors, setErrors] = React.useState<LoginErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const activePersona = PERSONAS.find((p) => p.id === selectedUserId) ?? PERSONAS[0];

  const handleSelectPersona = (persona: UserPersona) => {
    setSelectedUserId(persona.id);
    setEmail(persona.email);
    setSignedIn(false);
    setErrors({});
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: LoginErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      nextErrors.email = isZh
        ? "请输入有效的 HydroOS 生态邮箱（例如 lina@hydro-os.eco）。"
        : "Enter a valid HydroOS account email (e.g. lina@hydro-os.eco).";
    }
    if (password.trim().length < 6) {
      nextErrors.password = isZh
        ? "请输入至少 6 位通行密钥以解锁个人桌面会话。"
        : "Enter a passkey of at least 6 characters to unlock your session.";
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSignedIn(false);
      return;
    }

    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 320);
  };

  return (
    <FrtShell gloss={gloss} bubbles={bubbles} className="min-h-[680px]">
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-5">
        {/* Immersive Account & Setup Header */}
        <header className="frt-aero-card flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <FrtGlossyOrb icon={ShieldCheck} tone="aurora" size="sm" />
            <div className="min-w-0">
              <div className="frt-font-display truncate text-sm font-extrabold text-[var(--frt-ink)]">
                {isZh ? "HydroOS 账户与生态引导" : "HydroOS Account & Setup"}
              </div>
              <div className="truncate text-[11px] font-medium text-[var(--frt-ink-muted)]">
                {isZh ? "自定义桌面氛围与家庭成员账号签入" : "Personalize eco atmosphere and sign in to your desktop"}
              </div>
            </div>
          </div>

          <span className="frt-gel-pearl inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold">
            <User size={13} className="relative z-10" />
            <span className="relative z-10">
              {signedIn
                ? `${activePersona.name} · ${isZh ? "已登录" : "Signed In"}`
                : isZh
                  ? "等待登录验证"
                  : "Awaiting Sign-In"}
            </span>
          </span>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT: 3-Step HydroOS Workspace Setup Wizard */}
          <FrtAeroWindow
            title={isZh ? "HydroOS 生态桌面配置向导" : "HydroOS Workspace Setup Wizard"}
            subtitle={
              isZh
                ? `第 ${wizardStep} / 3 步 · 定制视野通透感与气候声景偏好`
                : `Step ${wizardStep} of 3 · Customize Visual Clarity & Climate Soundscape`
            }
            icon={Sparkles}
            orbTone="meadow"
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-5">
              {/* Stepper Pills */}
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { step: 1 as const, zh: "1. 视野氛围", en: "1. Clarity" },
                    { step: 2 as const, zh: "2. 生态区域", en: "2. Eco Sync" },
                    { step: 3 as const, zh: "3. 就绪确认", en: "3. Ready" },
                  ] as const
                ).map((item) => {
                  const active = wizardStep === item.step;
                  const done = wizardStep > item.step;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setWizardStep(item.step)}
                      className={`${
                        active ? "frt-gel-aqua" : done ? "frt-gel-meadow" : "frt-gel-pearl"
                      } flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]`}
                    >
                      {done ? <Check size={13} className="relative z-10 shrink-0" /> : null}
                      <span className="relative z-10 truncate">
                        {isZh ? item.zh : item.en}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Step 1: Window Clarity & Ambient Bubbles */}
              {wizardStep === 1 && (
                <div className="space-y-4">
                  <FrtGlassCard className="space-y-3">
                    <div className="frt-font-display text-sm font-bold text-[var(--frt-ink)]">
                      {isZh ? "选择桌面水晶通透档位" : "Choose Desktop Clarity Preset"}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          {
                            id: "full" as FrtGlossLevel,
                            zh: "晴空晶澈",
                            en: "Crystal Clear",
                            descZh: "完整水光光泽与折射",
                            descEn: "Full luminous reflection",
                          },
                          {
                            id: "soft" as FrtGlossLevel,
                            zh: "清透柔雾",
                            en: "Soft Mist",
                            descZh: "轻柔温和的半透明视野",
                            descEn: "Gentle frosted translucency",
                          },
                          {
                            id: "flat" as FrtGlossLevel,
                            zh: "纯静专注",
                            en: "Calm Matte",
                            descZh: "低反光纯静阅读界面",
                            descEn: "Minimal glare for focus",
                          },
                        ] as const
                      ).map((opt) => {
                        const active = gloss === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setGloss(opt.id)}
                            className={`${
                              active ? "frt-gel-aqua" : "frt-aero-card"
                            } flex min-w-0 cursor-pointer flex-col rounded-2xl p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]`}
                          >
                            <span
                              className={`relative z-10 text-xs font-bold ${
                                active ? "text-white" : "text-[var(--frt-ink)]"
                              }`}
                            >
                              {isZh ? opt.zh : opt.en}
                            </span>
                            <span
                              className={`relative z-10 mt-1 text-[11px] ${
                                active ? "text-white/90" : "text-[var(--frt-ink-muted)]"
                              }`}
                            >
                              {isZh ? opt.descZh : opt.descEn}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </FrtGlassCard>

                  <FrtGlassCard className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--frt-ink)]">
                        {isZh ? "背景浮力气泡动效" : "Ambient Floating Bubbles"}
                      </div>
                      <div className="text-[11px] text-[var(--frt-ink-muted)]">
                        {isZh
                          ? "在窗口后方缓速漂浮水泡，可随时切换为静态背景"
                          : "Gentle ambient bubbles drifting behind windows; toggle off anytime"}
                      </div>
                    </div>
                    <FrtGelButton
                      size="sm"
                      variant={bubbles ? "meadow" : "pearl"}
                      onClick={() => setBubbles((b) => !b)}
                    >
                      {bubbles ? (isZh ? "已开启" : "Enabled") : isZh ? "已关闭" : "Disabled"}
                    </FrtGelButton>
                  </FrtGlassCard>
                </div>
              )}

              {/* Step 2: Eco Region & Daylight Cycle */}
              {wizardStep === 2 && (
                <div className="space-y-4">
                  <FrtGlassCard className="space-y-3">
                    <div className="frt-font-display text-sm font-bold text-[var(--frt-ink)]">
                      {isZh ? "生态气候声景区域" : "Eco Climate & Horizon Region"}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          { id: "pacific", zh: "太平洋晴湾", en: "Pacific Cove" },
                          { id: "nordic", zh: "北欧极光海", en: "Nordic Aurora" },
                          { id: "alpine", zh: "高山融雪泉", en: "Alpine Spring" },
                        ] as const
                      ).map((r) => (
                        <FrtGelButton
                          key={r.id}
                          variant={ecoRegion === r.id ? "meadow" : "pearl"}
                          onClick={() => setEcoRegion(r.id)}
                          className="w-full"
                        >
                          {isZh ? r.zh : r.en}
                        </FrtGelButton>
                      ))}
                    </div>
                  </FrtGlassCard>

                  <FrtGlassCard className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--frt-ink)]">
                        {isZh ? "随日出日落自动切换晴空与夜海氛围" : "Sync Sky & Evening Reef with Daylight"}
                      </div>
                      <div className="text-[11px] text-[var(--frt-ink-muted)]">
                        {isZh
                          ? "白昼明朗清新，日落后自动转为静谧深海极光氛围"
                          : "Bright cerulean sky by day; serene evening reef glow after sunset"}
                      </div>
                    </div>
                    <FrtGelButton
                      size="sm"
                      variant={daylightSync ? "aqua" : "pearl"}
                      onClick={() => setDaylightSync((v) => !v)}
                    >
                      {daylightSync ? (isZh ? "已同步" : "Synced") : isZh ? "手动" : "Manual"}
                    </FrtGelButton>
                  </FrtGlassCard>
                </div>
              )}

              {/* Step 3: Ready Summary */}
              {wizardStep === 3 && (
                <FrtGlassCard className="space-y-3 text-center">
                  <div className="flex justify-center">
                    <FrtGlossyOrb icon={ShieldCheck} tone="meadow" size="lg" />
                  </div>
                  <div className="frt-font-display text-base font-extrabold text-[var(--frt-ink)]">
                    {isZh ? "您的 HydroOS 生态桌面已准备就绪" : "Your HydroOS Workspace is Ready"}
                  </div>
                  <p className="mx-auto max-w-[46ch] text-xs leading-relaxed text-[var(--frt-ink-secondary)]">
                    {isZh
                      ? `视野档位：${gloss.toUpperCase()} · 水泡氛围：${bubbles ? "开启" : "关闭"} · 声景区域：${ecoRegion.toUpperCase()} · 日照同步：${daylightSync ? "开启" : "关闭"}。`
                      : `Clarity: ${gloss.toUpperCase()} · Bubbles: ${bubbles ? "ON" : "OFF"} · Region: ${ecoRegion.toUpperCase()} · Daylight Sync: ${daylightSync ? "ON" : "OFF"}.`}
                  </p>
                  {wizardSaved ? (
                    <div style={{ color: "var(--frt-ok)" }} className="text-xs font-bold">
                      {isZh
                        ? "✓ 偏好配置已安全写入 HydroOS 个人档案。"
                        : "✓ Preferences saved to your HydroOS living profile."}
                    </div>
                  ) : null}
                </FrtGlassCard>
              )}

              {/* Wizard Navigation Footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <FrtGelButton
                  size="sm"
                  variant="pearl"
                  disabled={wizardStep === 1}
                  onClick={() => setWizardStep((s) => (s === 3 ? 2 : 1))}
                >
                  {isZh ? "上一步" : "Back"}
                </FrtGelButton>
                {wizardStep < 3 ? (
                  <FrtGelButton
                    size="sm"
                    variant="aqua"
                    onClick={() => setWizardStep((s) => (s === 1 ? 2 : 3))}
                  >
                    {isZh ? "下一步" : "Continue"}
                  </FrtGelButton>
                ) : (
                  <FrtGelButton
                    size="sm"
                    variant="meadow"
                    onClick={() => setWizardSaved(true)}
                  >
                    <Check size={14} />
                    <span>{isZh ? "完成并应用配置" : "Finish & Apply"}</span>
                  </FrtGelButton>
                )}
              </div>
            </div>
          </FrtAeroWindow>

          {/* RIGHT: Translucent User Profile Login with Real Validation */}
          <FrtAeroWindow
            title={isZh ? "家庭成员账号登录" : "Member Account Sign-In"}
            subtitle={
              isZh ? "选择头像球体并核验通行密钥进入桌面" : "Pick your profile orb and verify passkey"
            }
            icon={User}
            orbTone="aqua"
            className="min-w-0 lg:col-span-5"
          >
            <form onSubmit={handleLogin} noValidate className="space-y-4">
              {/* Clickable Glossy Circular User Avatar Orbs */}
              <div className="grid grid-cols-3 gap-2">
                {PERSONAS.map((persona) => {
                  const active = persona.id === activePersona.id;
                  return (
                    <button
                      key={persona.id}
                      type="button"
                      onClick={() => handleSelectPersona(persona)}
                      style={{
                        borderColor: active ? "var(--frt-accent)" : "var(--frt-glass-border)",
                        backgroundColor: active
                          ? "var(--frt-glass-strong)"
                          : "var(--frt-glass-bg)",
                      }}
                      className="flex min-w-0 cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 p-2.5 text-center transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]"
                    >
                      <FrtGlossyOrb icon={persona.icon} tone={persona.tone} size="md" />
                      <span className="max-w-full truncate text-xs font-bold text-[var(--frt-ink)]">
                        {persona.name}
                      </span>
                      <span className="max-w-full truncate text-[10px] font-medium text-[var(--frt-ink-muted)]">
                        {isZh ? persona.role.zh : persona.role.en}
                      </span>
                    </button>
                  );
                })}
              </div>

              {Object.keys(errors).length > 0 ? (
                <div
                  role="alert"
                  style={{
                    borderColor: "var(--frt-err)",
                    backgroundColor: "var(--frt-err-soft)",
                    color: "var(--frt-err)",
                  }}
                  className="flex items-start gap-2 rounded-2xl border p-3 text-xs font-semibold"
                >
                  <AlertCircle size={14} className="mt-0.5 shrink-0" />
                  <span>
                    {isZh
                      ? "请核对下方标红的邮箱与密钥字段后再继续登录。"
                      : "Please review the highlighted email or passkey field below."}
                  </span>
                </div>
              ) : null}

              <FrtInput
                id="frt-login-email"
                type="email"
                label={isZh ? "HydroOS 账户邮箱" : "HydroOS Account Email"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSignedIn(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@hydro-os.eco"
                error={errors.email}
              />

              <FrtInput
                id="frt-login-pass"
                type={showPassword ? "text" : "password"}
                label={
                  isZh
                    ? `${activePersona.name} 的通行密钥`
                    : `Passkey for ${activePersona.name}`
                }
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSignedIn(false);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder={
                  isZh ? "至少 6 位密钥（空值提交可测试报错）" : "Min. 6 characters (submit empty to test alert)"
                }
                error={errors.password}
                rightSlot={
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((v) => !v)}
                    className="shrink-0 cursor-pointer text-[var(--frt-ink-muted)] hover:text-[var(--frt-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                }
              />

              <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--frt-ink-secondary)]">
                <input
                  type="checkbox"
                  checked={rememberGlass}
                  onChange={(e) => setRememberGlass(e.target.checked)}
                  style={{ accentColor: "var(--frt-accent-deep)" }}
                />
                <span>
                  {isZh
                    ? "保留我的桌面窗口布局与生态偏好"
                    : "Remember my desktop window layout and eco settings"}
                </span>
              </label>

              {signedIn ? (
                <FrtGlassCard className="p-3 text-xs font-bold">
                  <span style={{ color: "var(--frt-ok)" }}>
                    {isZh
                      ? `✓ 欢迎回来，${activePersona.name}！HydroOS 个人会话已安全解锁。`
                      : `✓ Welcome back, ${activePersona.name}! Your HydroOS session is unlocked.`}
                  </span>
                </FrtGlassCard>
              ) : null}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <FrtGelButton
                  type="submit"
                  variant="aqua"
                  size="md"
                  loading={submitting}
                  className="flex-1"
                >
                  {!submitting ? <Droplets size={15} /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验通行密钥..."
                        : "Verifying..."
                      : isZh
                        ? "进入水光桌面"
                        : "Sign In to HydroOS"}
                  </span>
                </FrtGelButton>
                <FrtGelButton
                  size="sm"
                  variant="pearl"
                  onClick={() => {
                    setEmail(activePersona.email);
                    setPassword("hydro-2009");
                    setErrors({});
                  }}
                >
                  <span>{isZh ? "填入演示密钥" : "Demo Key"}</span>
                </FrtGelButton>
              </div>
            </form>
          </FrtAeroWindow>
        </div>
      </div>
    </FrtShell>
  );
}
