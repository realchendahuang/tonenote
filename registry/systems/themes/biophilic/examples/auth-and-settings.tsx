import {
  AlertCircle,
  Bell,
  Check,
  CloudSun,
  Leaf,
  Lock,
  Mail,
  Moon,
  Sun,
  Sunrise,
  Wind,
} from "lucide-react";
import * as React from "react";
import {
  BioBadge,
  BioBrandLeaf,
  BioButton,
  BioCard,
  BioIcon,
  BioInput,
  BioToggle,
} from "../primitives";

type Locale = "zh" | "en";
type CircadianPhase = "dawn" | "noon" | "dusk";

const COPY = {
  zh: {
    authBadge: "林隙栖息地通行证",
    authTitle: "回到你的自然节律空间",
    authDesc: "无广告追踪、无焦虑推送，用你的邮箱同步每日植护、呼吸记录与草本手记。",
    emailLabel: "电子邮箱",
    emailPlaceholder: "linxi@silvan.earth",
    passLabel: "静心密语",
    passPlaceholder: "••••••••",
    letterOpt: "每季仅接收一封《季候草本纸信》",
    signInBtn: "步入植物空间",
    submittingBtn: "正在同步温室节律...",
    signedInMsg: "欢迎归来 · 今日林隙微气候已同步",
    errEmptyEmail: "请先填写电子邮箱地址。",
    errInvalidEmail: "邮箱格式不正确，需包含 @ 与有效域名。",
    errShortPass: "静心密语至少需要 8 位字符。",
    errBanner: "提交前请先修正下方标红的输入项。",
    quickFixBtn: "一键填入有效示例",
    settingsBadge: "正念通知与昼夜节律",
    settingsTitle: "顺应日照的温柔提醒",
    phaseLabel: "昼夜光感阶段预览",
    phases: {
      dawn: {
        name: "晨雾苏醒",
        range: "06:30 – 10:00",
        note: "柔和唤醒，仅展示今日植护与呼吸提示",
      },
      noon: {
        name: "林隙日光",
        range: "10:00 – 17:30",
        note: "保持温润亚麻高可读性，屏蔽琐碎徽标",
      },
      dusk: {
        name: "林间暮色",
        range: "17:30 – 23:00",
        note: "自动转为静默晚间暖调，提醒放缓屏幕节奏",
      },
    },
    quietLabel: "晚间静默保护窗",
    quietOptions: ["20:30 起", "21:30 起", "22:30 起"],
    toggles: {
      sunset: { label: "日落自动静默模式", desc: "黄昏后暂停一切非紧急提示" },
      breath: { label: "4-7-8 舒缓深息轻提醒", desc: "午后 15:00 轻柔邀约 90 秒呼吸停顿" },
      digest: { label: "每日仅汇总一次植护摘要", desc: "合并零碎消息为晨间一份自然清单" },
      motion: { label: "极简微动效护眼", desc: "进一步减缓叶脉与等高线环境律动" },
    },
    activeSummary: "当前正念静谧指数",
  },
  en: {
    authBadge: "Sanctuary Member Pass",
    authTitle: "Return to your quiet rhythm",
    authDesc:
      "Zero ad trackers, zero urgent feeds. Sync your plant care, breathing log, and seasonal notes peacefully.",
    emailLabel: "Email Address",
    emailPlaceholder: "clara@silvan.earth",
    passLabel: "Passphrase",
    passPlaceholder: "••••••••",
    letterOpt: "Receive one seasonal botanical letter per quarter",
    signInBtn: "Enter Sanctuary",
    submittingBtn: "Syncing conservatory rhythm...",
    signedInMsg: "Welcome back · Conservatory rhythm synced",
    errEmptyEmail: "Please enter your email address.",
    errInvalidEmail: "Enter a valid email containing @ and a domain.",
    errShortPass: "Passphrase must be at least 8 characters long.",
    errBanner: "Please resolve the highlighted fields before continuing.",
    quickFixBtn: "Fill Valid Credentials",
    settingsBadge: "Mindful Notification & Circadian Settings",
    settingsTitle: "Gentle Daylight-Aligned Preferences",
    phaseLabel: "Circadian Phase Preview",
    phases: {
      dawn: {
        name: "Dawn Mist",
        range: "06:30 – 10:00",
        note: "Soft morning arrival showing only plant misting and breathing cues",
      },
      noon: {
        name: "High Sun",
        range: "10:00 – 17:30",
        note: "Crisp daylight linen readability with zero distracting red badges",
      },
      dusk: {
        name: "Forest Dusk",
        range: "17:30 – 23:00",
        note: "Warm twilight tones inviting slower evening screen habits",
      },
    },
    quietLabel: "Evening Quiet Window",
    quietOptions: ["From 20:30", "From 21:30", "From 22:30"],
    toggles: {
      sunset: { label: "Silent Sunset Mode", desc: "Pause all non-essential chimes after dusk" },
      breath: {
        label: "4-7-8 Midday Breath Cue",
        desc: "A gentle 90-second breathing invitation at 15:00",
      },
      digest: {
        label: "Single Morning Botanical Digest",
        desc: "Bundle plant care notes into one calm summary",
      },
      motion: {
        label: "Extra-Calm Canopy Motion",
        desc: "Keep ambient contour rings serenely still",
      },
    },
    activeSummary: "Active Calm Protection",
  },
};

export default function BiophilicAuthAndSettingsExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];

  const [email, setEmail] = React.useState(t.emailPlaceholder);
  const [pass, setPass] = React.useState("botanical-calm");
  const [letter, setLetter] = React.useState(true);
  const [signedIn, setSignedIn] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState<{ email?: string; pass?: string }>({});

  const [phase, setPhase] = React.useState<CircadianPhase>("dawn");
  const [quietIdx, setQuietIdx] = React.useState(1);
  const [sunsetMode, setSunsetMode] = React.useState(true);
  const [breathCue, setBreathCue] = React.useState(true);
  const [digestOnly, setDigestOnly] = React.useState(true);
  const [calmMotion, setCalmMotion] = React.useState(false);

  React.useEffect(() => {
    setEmail(COPY[locale].emailPlaceholder);
    setErrors({});
  }, [locale]);

  const activeCount = [sunsetMode, breathCue, digestOnly, calmMotion].filter(Boolean).length;
  const activePhase = t.phases[phase];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; pass?: string } = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = t.errEmptyEmail;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = t.errInvalidEmail;
    }
    if (pass.trim().length < 8) {
      nextErrors.pass = t.errShortPass;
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

  const applyValidSample = () => {
    setEmail(t.emailPlaceholder);
    setPass("botanical-calm");
    setErrors({});
  };

  return (
    <div className="bio-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Calm Sanctuary Sign-In */}
          <div className="min-w-0 lg:col-span-5">
            <BioCard tone="linen" shape="pebble" className="h-full space-y-5 p-5 sm:p-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2.5">
                  <BioBrandLeaf className="h-9 w-9 shrink-0" />
                  <BioBadge tone="sage">
                    <BioIcon icon={Leaf} size="xs" />
                    {t.authBadge}
                  </BioBadge>
                </div>
                <h1
                  style={{ fontFamily: "var(--bio-font-display)" }}
                  className="text-2xl font-semibold text-[var(--bio-ink)]"
                >
                  {t.authTitle}
                </h1>
                <p className="text-xs leading-relaxed text-[var(--bio-ink-secondary)]">
                  {t.authDesc}
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {errors.email || errors.pass ? (
                  <div
                    role="alert"
                    className="bio-stone flex flex-wrap items-center justify-between gap-2 border border-[var(--bio-terracotta)] bg-[var(--bio-terracotta-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--bio-terracotta-ink)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <BioIcon icon={AlertCircle} size="xs" />
                      <span>{t.errBanner}</span>
                    </span>
                    <button
                      type="button"
                      onClick={applyValidSample}
                      className="cursor-pointer underline decoration-[var(--bio-terracotta)] underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bio-sage)]"
                    >
                      {t.quickFixBtn}
                    </button>
                  </div>
                ) : null}

                <BioInput
                  type="email"
                  label={t.emailLabel}
                  icon={<BioIcon icon={Mail} size="xs" />}
                  value={email}
                  placeholder={t.emailPlaceholder}
                  error={errors.email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    if (signedIn) setSignedIn(false);
                  }}
                />

                <BioInput
                  type="password"
                  label={t.passLabel}
                  icon={<BioIcon icon={Lock} size="xs" />}
                  value={pass}
                  placeholder={t.passPlaceholder}
                  error={errors.pass}
                  onChange={(e) => {
                    setPass(e.target.value);
                    if (errors.pass) setErrors((prev) => ({ ...prev, pass: undefined }));
                    if (signedIn) setSignedIn(false);
                  }}
                />

                <button
                  type="button"
                  onClick={() => setLetter((v) => !v)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-[var(--bio-border)] bg-[var(--bio-surface-alt)] px-3.5 py-2.5 text-left text-xs font-medium text-[var(--bio-ink-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bio-sage)]"
                >
                  <span
                    style={{
                      backgroundColor: letter ? "var(--bio-sage)" : "var(--bio-surface)",
                      color: letter ? "var(--bio-on-sage)" : "transparent",
                    }}
                    className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border border-[var(--bio-border-strong)]"
                  >
                    <Check size={11} strokeWidth={2.8} />
                  </span>
                  <span className="min-w-0 leading-snug">{t.letterOpt}</span>
                </button>

                <BioButton
                  type="submit"
                  size="lg"
                  tone="sage"
                  loading={submitting}
                  className="w-full"
                >
                  <BioIcon icon={Wind} size="sm" />
                  {submitting ? t.submittingBtn : t.signInBtn}
                </BioButton>

                {signedIn ? (
                  <div
                    role="status"
                    className="bio-stone flex items-center gap-2 border border-[var(--bio-border)] bg-[var(--bio-sage-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--bio-sage-ink)]"
                  >
                    <BioIcon icon={Check} size="xs" />
                    <span>{t.signedInMsg}</span>
                  </div>
                ) : null}
              </form>
            </BioCard>
          </div>

          {/* Right: Mindful Notification & Circadian Settings */}
          <div className="min-w-0 lg:col-span-7">
            <BioCard tone="linen" shape="leaf" className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 space-y-2">
                  <BioBadge tone="terracotta">
                    <BioIcon icon={Bell} size="xs" />
                    {t.settingsBadge}
                  </BioBadge>
                  <h2
                    style={{ fontFamily: "var(--bio-font-display)" }}
                    className="text-xl font-semibold text-[var(--bio-ink)] sm:text-2xl"
                  >
                    {t.settingsTitle}
                  </h2>
                </div>
                <BioBadge tone="dew">
                  <BioIcon icon={CloudSun} size="xs" />
                  {t.activeSummary}: {activeCount}/4
                </BioBadge>
              </div>

              {/* Circadian Phase Switcher */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[var(--bio-ink-secondary)]">
                  {t.phaseLabel}
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { key: "dawn" as CircadianPhase, icon: Sunrise },
                    { key: "noon" as CircadianPhase, icon: Sun },
                    { key: "dusk" as CircadianPhase, icon: Moon },
                  ].map((item) => {
                    const active = phase === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setPhase(item.key)}
                        style={{
                          backgroundColor: active
                            ? "var(--bio-sage-soft)"
                            : "var(--bio-surface-alt)",
                          borderColor: active ? "var(--bio-sage)" : "var(--bio-border)",
                          color: active ? "var(--bio-sage-ink)" : "var(--bio-ink-secondary)",
                        }}
                        className="bio-interactive bio-stone flex min-w-0 cursor-pointer flex-col items-center gap-1.5 border px-2.5 py-3 text-center"
                      >
                        <BioIcon icon={item.icon} size="md" />
                        <span className="truncate text-xs font-semibold">
                          {t.phases[item.key].name}
                        </span>
                        <span className="font-mono text-[10px] opacity-85 tabular-nums">
                          {t.phases[item.key].range}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    transition: "background-color var(--bio-dur-circadian) var(--bio-ease-breathe)",
                  }}
                  className="bio-oat-surface bio-stone px-4 py-3 text-xs leading-relaxed text-[var(--bio-ink-secondary)]"
                >
                  <span className="font-semibold text-[var(--bio-ink)]">{activePhase.name} · </span>
                  {activePhase.note}
                </div>
              </div>

              {/* Quiet Hours Pills */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--bio-ink-secondary)]">
                  {t.quietLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {t.quietOptions.map((opt, idx) => (
                    <BioButton
                      key={opt}
                      size="sm"
                      tone={quietIdx === idx ? "terracotta" : "oat"}
                      onClick={() => setQuietIdx(idx)}
                    >
                      {opt}
                    </BioButton>
                  ))}
                </div>
              </div>

              {/* Calm Toggles */}
              <div className="bio-oat-surface bio-pebble space-y-3.5 p-4">
                <BioToggle
                  checked={sunsetMode}
                  onChange={setSunsetMode}
                  tone="sage"
                  label={t.toggles.sunset.label}
                  description={t.toggles.sunset.desc}
                />
                <BioToggle
                  checked={breathCue}
                  onChange={setBreathCue}
                  tone="terracotta"
                  label={t.toggles.breath.label}
                  description={t.toggles.breath.desc}
                />
                <BioToggle
                  checked={digestOnly}
                  onChange={setDigestOnly}
                  tone="sage"
                  label={t.toggles.digest.label}
                  description={t.toggles.digest.desc}
                />
                <BioToggle
                  checked={calmMotion}
                  onChange={setCalmMotion}
                  tone="sage"
                  label={t.toggles.motion.label}
                  description={t.toggles.motion.desc}
                />
              </div>
            </BioCard>
          </div>
        </div>
      </div>
    </div>
  );
}
