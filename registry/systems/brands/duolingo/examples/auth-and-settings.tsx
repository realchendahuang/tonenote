import {
  ArrowLeft,
  Bell,
  BookOpen,
  Check,
  Clock,
  Compass,
  Flame,
  Globe,
  Shield,
  Sparkles,
  Trophy,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  DuoButton,
  DuoCard,
  DuoEmblem,
  DuoIcon,
  DuoInput,
  DuoProgressBar,
  DuoSkeleton,
  DuoSparkMark,
  DuoToggle,
} from "../primitives";

type Locale = "zh" | "en";
type ModeView = "onboarding" | "preferences";
type GoalId = "casual" | "regular" | "serious" | "intense";
type TrackId = "beginner" | "placement";

const LANGUAGES = [
  { id: "es", code: "ES", zh: "西班牙语", en: "Spanish", greeting: "¡Hola!", learners: "42.8M" },
  { id: "ja", code: "JP", zh: "日语", en: "Japanese", greeting: "こんにちは", learners: "21.4M" },
  { id: "fr", code: "FR", zh: "法语", en: "French", greeting: "Bonjour !", learners: "25.6M" },
  { id: "de", code: "DE", zh: "德语", en: "German", greeting: "Hallo!", learners: "16.9M" },
  { id: "ko", code: "KR", zh: "韩语", en: "Korean", greeting: "안녕하세요", learners: "18.2M" },
  { id: "it", code: "IT", zh: "意大利语", en: "Italian", greeting: "Ciao!", learners: "12.1M" },
] as const;

const COPY = {
  zh: {
    brand: "linguaquest",
    tabOnboarding: "新手闯关引导",
    tabPrefs: "音效与连胜偏好",
    stepOf: (step: number, total: number) => `第 ${step} / ${total} 步`,
    back: "上一步",
    continueBtn: "继续",
    step1Prompt: "你想先挑战哪一门语言？",
    step1Bubble: "每天只要 5 分钟，就能像玩游戏一样稳步开口！",
    learnersSuffix: "名学习者",
    step2Prompt: "选一个适合你的每日打卡目标",
    step2Bubble: "随时都能在设置里调整，选一个最轻松无压的起点吧。",
    goals: [
      {
        id: "casual" as GoalId,
        title: "轻松热身",
        mins: "5 分钟 / 天",
        xp: "10 XP",
        badge: "新手推荐",
      },
      {
        id: "regular" as GoalId,
        title: "稳步推进",
        mins: "10 分钟 / 天",
        xp: "20 XP",
        badge: "最受欢迎",
      },
      {
        id: "serious" as GoalId,
        title: "高效进阶",
        mins: "15 分钟 / 天",
        xp: "30 XP",
        badge: "进步飞快",
      },
      {
        id: "intense" as GoalId,
        title: "学霸冲刺",
        mins: "20 分钟 / 天",
        xp: "50 XP",
        badge: "冲榜模式",
      },
    ],
    step3Prompt: "你现在处于哪个起点？",
    step3Bubble: "选对起点，我们可以马上帮你跳到最顺手的单元！",
    tracks: [
      {
        id: "beginner" as TrackId,
        title: "零基础从头开始",
        desc: "从最常用的打招呼与点餐短句开始，一步步打牢基础。",
        tag: "第 1 单元起点",
      },
      {
        id: "placement" as TrackId,
        title: "已有一定基础 · 快速摸底",
        desc: "完成下方 1 道热身选择题，自动为你匹配对应进阶单元。",
        tag: "2 分钟跳级测试",
      },
    ],
    placementQuestion: "快速热身：下面哪句表示「一杯咖啡，谢谢」？",
    placementOptions: [
      { id: "a", text: "Un café, por favor", correct: true },
      { id: "b", text: "Hasta mañana", correct: false },
      { id: "c", text: "Buenas noches", correct: false },
    ],
    placementRight: "太棒了！将为你解锁「进阶日常交流」单元。",
    placementWrong: "别担心！那句是道别用语，我们会从核心表达帮你快速热身。",
    step4Prompt: "保存你的学习进度，开启第一天连胜！",
    step4Bubble: "创建档案后，连胜火焰、红心与联赛段位会自动跨设备同步。",
    nameLabel: "你的昵称",
    namePlaceholder: "例如：林夏",
    ageLabel: "年龄",
    agePlaceholder: "例如：24",
    emailLabel: "绑定邮箱",
    emailPlaceholder: "linxia@example.com",
    nameError: "请输入至少 2 个字符的昵称。",
    ageError: "请输入 13 至 120 之间的有效年龄。",
    emailError: "请输入正确的邮箱格式（例如 name@example.com）。",
    createBtn: "创建档案并开始第 1 关",
    creatingBtn: "正在生成专属课程路径…",
    doneTitle: "欢迎加入！你的课程路径已就绪",
    doneSummary: (lang: string, goal: string) =>
      `已为你开启 ${lang} 课程 · 每日目标 ${goal}，并赠送 2 枚连胜冻结护盾。`,
    restartFlow: "重新体验引导流程",
    goPrefs: "前往偏好设置",
    prefsTitle: "音效、连胜提醒与联赛偏好",
    prefsSub: "定制属于你的练习节奏与排行榜隐私。",
    freezeTitle: "连胜冻结护盾",
    freezeSub: "已装备 2 / 2 枚护盾，偶尔忙碌也能守住连胜火焰。",
    reminderLabel: "每日防断提醒时间",
    toggles: {
      sound: { label: "清脆闯关音效", desc: "答对题目、连胜升级和开宝箱时播放提示音" },
      speaking: { label: "听力与口语跟读", desc: "在课程中加入真实语速听辨与语音跟读练习" },
      remind: { label: "晚间连胜提醒", desc: "当天尚未完成目标时发送一条温和提醒" },
      league: {
        label: "公开我的档案并参与周赛排行榜",
        desc: "关闭后将退出蓝宝石联赛竞争，专注安静自学",
      },
    },
    savePrefsBtn: "保存学习偏好",
    savingPrefs: "正在保存…",
    prefsSaved: "学习偏好已同步生效！",
  },
  en: {
    brand: "linguaquest",
    tabOnboarding: "Onboarding Funnel",
    tabPrefs: "Sound & Streak Preferences",
    stepOf: (step: number, total: number) => `STEP ${step} OF ${total}`,
    back: "Back",
    continueBtn: "CONTINUE",
    step1Prompt: "What would you like to learn?",
    step1Bubble: "Just 5 minutes a day builds a joyful habit that sticks!",
    learnersSuffix: "learners",
    step2Prompt: "Pick a daily learning goal",
    step2Bubble: "You can always change this later — start with a pace that feels fun.",
    goals: [
      {
        id: "casual" as GoalId,
        title: "Casual",
        mins: "5 min / day",
        xp: "10 XP",
        badge: "Easy start",
      },
      {
        id: "regular" as GoalId,
        title: "Regular",
        mins: "10 min / day",
        xp: "20 XP",
        badge: "Most popular",
      },
      {
        id: "serious" as GoalId,
        title: "Serious",
        mins: "15 min / day",
        xp: "30 XP",
        badge: "Fast growth",
      },
      {
        id: "intense" as GoalId,
        title: "Intense",
        mins: "20 min / day",
        xp: "50 XP",
        badge: "League pace",
      },
    ],
    step3Prompt: "Find your best starting point",
    step3Bubble: "Tell us where you are so we can place you in the right unit!",
    tracks: [
      {
        id: "beginner" as TrackId,
        title: "Learning for the first time",
        desc: "Start from scratch with greetings, café phrases, and friendly drills.",
        tag: "Start at Unit 1",
      },
      {
        id: "placement" as TrackId,
        title: "Already know some? Take a quick check",
        desc: "Answer one warm-up question below to unlock higher units right away.",
        tag: "2-min Placement",
      },
    ],
    placementQuestion: 'Quick check: Which phrase means "A coffee, please"?',
    placementOptions: [
      { id: "a", text: "Un café, por favor", correct: true },
      { id: "b", text: "Hasta mañana", correct: false },
      { id: "c", text: "Buenas noches", correct: false },
    ],
    placementRight: "Spot on! We'll unlock Intermediate Travel right after signup.",
    placementWrong: "Close! That's a farewell — we'll tune your first quest to core phrases.",
    step4Prompt: "Create your profile to save your streak!",
    step4Bubble: "Keep your streak flame, gems, and Sapphire League rank synced everywhere.",
    nameLabel: "Learner name",
    namePlaceholder: "e.g., Linnea",
    ageLabel: "Age",
    agePlaceholder: "e.g., 24",
    emailLabel: "Email address",
    emailPlaceholder: "linnea@example.com",
    nameError: "Enter a name with at least 2 characters.",
    ageError: "Enter a valid age between 13 and 120.",
    emailError: "Enter a valid email address (for example, name@example.com).",
    createBtn: "CREATE PROFILE",
    creatingBtn: "BUILDING YOUR PATH...",
    doneTitle: "You're all set! Your learning path is ready",
    doneSummary: (lang: string, goal: string) =>
      `${lang} course unlocked · ${goal} daily goal, plus 2 Streak Freeze shields equipped.`,
    restartFlow: "RESTART ONBOARDING",
    goPrefs: "CUSTOMIZE PREFERENCES",
    prefsTitle: "Sound, Streak & League Preferences",
    prefsSub: "Tune your practice chimes, reminders, and weekly leaderboard visibility.",
    freezeTitle: "Streak Freeze Shield",
    freezeSub: "2 of 2 shields equipped — protects your streak on busy days.",
    reminderLabel: "DAILY REMINDER TIME",
    toggles: {
      sound: {
        label: "Sound effects",
        desc: "Play rewarding chimes on button taps and lesson wins",
      },
      speaking: {
        label: "Listening & speaking drills",
        desc: "Include native-speed audio and mic challenges",
      },
      remind: {
        label: "Evening streak reminder",
        desc: "Send one friendly nudge if today's goal is still open",
      },
      league: {
        label: "Public profile & weekly Leagues",
        desc: "Turn off to step out of Sapphire League rankings",
      },
    },
    savePrefsBtn: "SAVE PREFERENCES",
    savingPrefs: "SAVING...",
    prefsSaved: "Preferences saved and synced!",
  },
};

export default function DuolingoAuthSettingsExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [view, setView] = React.useState<ModeView>("onboarding");
  const [step, setStep] = React.useState<1 | 2 | 3 | 4>(1);
  const [selectedLang, setSelectedLang] = React.useState<string>("es");
  const [goal, setGoal] = React.useState<GoalId>("regular");
  const [track, setTrack] = React.useState<TrackId>("beginner");
  const [placementPick, setPlacementPick] = React.useState<string | null>(null);

  // Step 4 Profile Form with real validation & shake feedback
  const [name, setName] = React.useState("");
  const [age, setAge] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [errors, setErrors] = React.useState<{ name?: string; age?: string; email?: string }>({});
  const [shakeKey, setShakeKey] = React.useState(0);
  const [creating, setCreating] = React.useState(false);
  const [profileCreated, setProfileCreated] = React.useState(false);

  // Preferences state
  const [soundFx, setSoundFx] = React.useState(true);
  const [speaking, setSpeaking] = React.useState(true);
  const [remind, setRemind] = React.useState(true);
  const [publicLeague, setPublicLeague] = React.useState(true);
  const [remindTime, setRemindTime] = React.useState("20:30");
  const [savingPrefs, setSavingPrefs] = React.useState(false);
  const [prefsSaved, setPrefsSaved] = React.useState(false);

  const activeLang = LANGUAGES.find((l) => l.id === selectedLang) ?? LANGUAGES[0];
  const activeGoal = t.goals.find((g) => g.id === goal) ?? t.goals[1];

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; age?: string; email?: string } = {};
    if (name.trim().length < 2) nextErrors.name = t.nameError;
    const parsedAge = Number.parseInt(age.trim(), 10);
    if (!Number.isFinite(parsedAge) || parsedAge < 13 || parsedAge > 120) {
      nextErrors.age = t.ageError;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.emailError;
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeKey((k) => k + 1);
      return;
    }
    setErrors({});
    setCreating(true);
    window.setTimeout(() => {
      setCreating(false);
      setProfileCreated(true);
    }, 520);
  };

  const handleSavePrefs = () => {
    setSavingPrefs(true);
    setPrefsSaved(false);
    window.setTimeout(() => {
      setSavingPrefs(false);
      setPrefsSaved(true);
    }, 360);
  };

  const progressPct = profileCreated ? 100 : (step / 4) * 100;

  return (
    <div className="duo-canvas min-h-full w-full px-4 py-5 sm:px-6 sm:py-7">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Clean Top Switcher Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--duo-border)] pb-4">
          <div className="flex items-center gap-2.5">
            <DuoSparkMark className="h-9 w-9 shrink-0" />
            <span
              style={{ fontFamily: "var(--duo-font-display)", color: "var(--duo-green-ink)" }}
              className="text-xl font-bold tracking-[-0.02em]"
            >
              {t.brand}
            </span>
          </div>

          <div
            role="tablist"
            className="inline-flex rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-1"
          >
            {(
              [
                { id: "onboarding" as ModeView, label: t.tabOnboarding },
                { id: "preferences" as ModeView, label: t.tabPrefs },
              ] as const
            ).map((tabItem) => {
              const active = view === tabItem.id;
              return (
                <button
                  key={tabItem.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setView(tabItem.id)}
                  style={{
                    backgroundColor: active ? "var(--duo-surface)" : "transparent",
                    color: active ? "var(--duo-blue-ink)" : "var(--duo-ink-muted)",
                    borderColor: active ? "var(--duo-blue)" : "transparent",
                  }}
                  className="cursor-pointer rounded-xl border-2 px-3.5 py-1.5 text-xs font-extrabold tracking-wide uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
                >
                  {tabItem.label}
                </button>
              );
            })}
          </div>
        </header>

        {view === "onboarding" ? (
          <div className="space-y-6">
            {/* Stepper Progress Bar + Back */}
            <div className="flex items-center gap-3">
              {step > 1 && !profileCreated ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}
                  aria-label={t.back}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 border-[var(--duo-border)] text-[var(--duo-ink-muted)] transition-colors hover:bg-[var(--duo-bg-subtle)] hover:text-[var(--duo-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
                >
                  <DuoIcon icon={ArrowLeft} size="sm" />
                </button>
              ) : null}
              <div className="min-w-0 flex-1">
                <DuoProgressBar percent={progressPct} tone="green" height={16} />
              </div>
              <span
                style={{ fontFamily: "var(--duo-font-mono)" }}
                className="shrink-0 text-xs font-extrabold text-[var(--duo-ink-muted)]"
              >
                {t.stepOf(step, 4)}
              </span>
            </div>

            {profileCreated ? (
              /* Completed Celebration Screen */
              <DuoCard lifted className="duo-pop space-y-5 p-6 text-center sm:p-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[var(--duo-green-soft)]">
                  <DuoEmblem kind="flame" className="h-11 w-11" />
                </div>
                <div className="space-y-1.5">
                  <h1
                    style={{ fontFamily: "var(--duo-font-display)" }}
                    className="text-2xl font-bold text-[var(--duo-ink)] sm:text-3xl"
                  >
                    {t.doneTitle}
                  </h1>
                  <p className="mx-auto max-w-lg text-sm font-bold text-[var(--duo-ink-secondary)]">
                    {t.doneSummary(
                      isZh ? activeLang.zh : activeLang.en,
                      `${activeGoal.title} (${activeGoal.mins})`
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <DuoButton tone="green" onClick={() => setView("preferences")}>
                    {t.goPrefs}
                  </DuoButton>
                  <DuoButton
                    tone="outline"
                    onClick={() => {
                      setProfileCreated(false);
                      setStep(1);
                    }}
                  >
                    {t.restartFlow}
                  </DuoButton>
                </div>
              </DuoCard>
            ) : (
              <>
                {/* Mascot Coach Speech Bubble */}
                <div className="flex items-start gap-3.5">
                  <div className="duo-bob shrink-0 pt-1">
                    <DuoSparkMark className="h-12 w-12" />
                  </div>
                  <div className="relative flex-1 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-surface)] px-4 py-3">
                    <h1
                      style={{ fontFamily: "var(--duo-font-display)" }}
                      className="text-lg font-bold text-[var(--duo-ink)] sm:text-xl"
                    >
                      {step === 1
                        ? t.step1Prompt
                        : step === 2
                          ? t.step2Prompt
                          : step === 3
                            ? t.step3Prompt
                            : t.step4Prompt}
                    </h1>
                    <p className="mt-1 text-xs font-bold text-[var(--duo-ink-muted)] sm:text-sm">
                      {step === 1
                        ? t.step1Bubble
                        : step === 2
                          ? t.step2Bubble
                          : step === 3
                            ? t.step3Bubble
                            : t.step4Bubble}
                    </p>
                  </div>
                </div>

                {/* Step 1: Choose Language */}
                {step === 1 ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {LANGUAGES.map((lang) => {
                      const active = lang.id === selectedLang;
                      return (
                        <button
                          key={lang.id}
                          type="button"
                          onClick={() => setSelectedLang(lang.id)}
                          aria-pressed={active}
                          style={{
                            borderColor: active ? "var(--duo-blue)" : "var(--duo-border)",
                            borderBottomColor: active ? "var(--duo-blue-lip)" : "var(--duo-border)",
                            backgroundColor: active ? "var(--duo-blue-soft)" : "var(--duo-surface)",
                          }}
                          className="duo-tile flex flex-col items-start gap-2 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
                        >
                          <div className="flex w-full items-center justify-between">
                            <span
                              style={{ fontFamily: "var(--duo-font-mono)" }}
                              className="inline-flex h-8 w-10 items-center justify-center rounded-xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg)] text-xs font-extrabold text-[var(--duo-ink)]"
                            >
                              {lang.code}
                            </span>
                            {active ? (
                              <span
                                style={{
                                  backgroundColor: "var(--duo-blue)",
                                  color: "var(--duo-on-blue)",
                                }}
                                className="inline-flex h-6 w-6 items-center justify-center rounded-full"
                              >
                                <Check className="h-3.5 w-3.5" strokeWidth={3} />
                              </span>
                            ) : null}
                          </div>
                          <div>
                            <div className="text-[15px] font-extrabold text-[var(--duo-ink)]">
                              {isZh ? lang.zh : lang.en}
                            </div>
                            <div className="text-xs font-bold text-[var(--duo-ink-muted)]">
                              {lang.greeting} · {lang.learners} {t.learnersSuffix}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {/* Step 2: Daily Goal Picker */}
                {step === 2 ? (
                  <div className="space-y-2.5">
                    {t.goals.map((g) => {
                      const active = g.id === goal;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setGoal(g.id)}
                          aria-pressed={active}
                          style={{
                            borderColor: active ? "var(--duo-blue)" : "var(--duo-border)",
                            borderBottomColor: active ? "var(--duo-blue-lip)" : "var(--duo-border)",
                            backgroundColor: active ? "var(--duo-blue-soft)" : "var(--duo-surface)",
                          }}
                          className="duo-tile flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              style={{
                                backgroundColor: active
                                  ? "var(--duo-blue)"
                                  : "var(--duo-bg-subtle)",
                                color: active ? "var(--duo-white)" : "var(--duo-ink-muted)",
                              }}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-xl"
                            >
                              <DuoIcon icon={Flame} size="sm" />
                            </span>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-[15px] font-extrabold text-[var(--duo-ink)]">
                                  {g.title}
                                </span>
                                <span
                                  style={{
                                    backgroundColor: "var(--duo-yellow-soft)",
                                    color: "var(--duo-yellow-ink)",
                                  }}
                                  className="rounded-lg px-2 py-0.5 text-[10px] font-extrabold uppercase"
                                >
                                  {g.badge}
                                </span>
                              </div>
                              <div className="text-xs font-bold text-[var(--duo-ink-muted)]">
                                {g.mins}
                              </div>
                            </div>
                          </div>
                          <span
                            style={{
                              fontFamily: "var(--duo-font-mono)",
                              color: active ? "var(--duo-blue-ink)" : "var(--duo-ink-secondary)",
                            }}
                            className="text-sm font-extrabold"
                          >
                            {g.xp}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                {/* Step 3: Starting Level + Optional Mini Placement Check */}
                {step === 3 ? (
                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {t.tracks.map((item) => {
                        const active = track === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setTrack(item.id)}
                            aria-pressed={active}
                            style={{
                              borderColor: active ? "var(--duo-blue)" : "var(--duo-border)",
                              borderBottomColor: active
                                ? "var(--duo-blue-lip)"
                                : "var(--duo-border)",
                              backgroundColor: active
                                ? "var(--duo-blue-soft)"
                                : "var(--duo-surface)",
                            }}
                            className="duo-tile flex flex-col gap-2.5 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
                          >
                            <div className="flex items-center justify-between">
                              <span
                                style={{
                                  backgroundColor: active
                                    ? "var(--duo-blue)"
                                    : "var(--duo-green-soft)",
                                  color: active ? "var(--duo-on-blue)" : "var(--duo-green-ink)",
                                }}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl"
                              >
                                <DuoIcon
                                  icon={item.id === "beginner" ? BookOpen : Compass}
                                  size="md"
                                />
                              </span>
                              <span
                                style={{
                                  backgroundColor: "var(--duo-bg)",
                                  color: "var(--duo-ink-muted)",
                                }}
                                className="rounded-lg border border-[var(--duo-border)] px-2 py-0.5 text-[11px] font-extrabold"
                              >
                                {item.tag}
                              </span>
                            </div>
                            <div className="text-[15px] font-extrabold text-[var(--duo-ink)]">
                              {item.title}
                            </div>
                            <p className="text-xs leading-relaxed font-bold text-[var(--duo-ink-muted)]">
                              {item.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {track === "placement" ? (
                      <DuoCard className="space-y-3 p-4">
                        <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--duo-ink)]">
                          <DuoIcon icon={Sparkles} size="sm" className="text-[var(--duo-purple)]" />
                          <span>{t.placementQuestion}</span>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-3">
                          {t.placementOptions.map((opt) => {
                            const picked = placementPick === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setPlacementPick(opt.id)}
                                style={{
                                  borderColor: picked
                                    ? opt.correct
                                      ? "var(--duo-green)"
                                      : "var(--duo-red)"
                                    : "var(--duo-border)",
                                  backgroundColor: picked
                                    ? opt.correct
                                      ? "var(--duo-green-soft)"
                                      : "var(--duo-red-soft)"
                                    : "var(--duo-surface)",
                                }}
                                className="duo-tile px-3 py-2.5 text-center text-sm font-extrabold text-[var(--duo-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
                              >
                                {opt.text}
                              </button>
                            );
                          })}
                        </div>
                        {placementPick ? (
                          <p
                            style={{
                              color:
                                placementPick === "a"
                                  ? "var(--duo-green-ink)"
                                  : "var(--duo-red-ink)",
                            }}
                            className="text-xs font-extrabold"
                          >
                            {placementPick === "a" ? t.placementRight : t.placementWrong}
                          </p>
                        ) : null}
                      </DuoCard>
                    ) : null}
                  </div>
                ) : null}

                {/* Step 4: Profile Signup with REAL Validation + Shake + Loading */}
                {step === 4 ? (
                  <DuoCard
                    lifted
                    key={shakeKey}
                    className={`p-5 sm:p-6 ${shakeKey > 0 ? "duo-shake" : ""}`}
                  >
                    <form noValidate onSubmit={handleProfileSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <DuoInput
                          label={t.nameLabel}
                          value={name}
                          error={errors.name}
                          placeholder={t.namePlaceholder}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                          }}
                        />
                        <DuoInput
                          label={t.ageLabel}
                          inputMode="numeric"
                          value={age}
                          error={errors.age}
                          placeholder={t.agePlaceholder}
                          onChange={(e) => {
                            setAge(e.target.value);
                            if (errors.age) setErrors((p) => ({ ...p, age: undefined }));
                          }}
                        />
                      </div>

                      <DuoInput
                        type="email"
                        label={t.emailLabel}
                        value={email}
                        error={errors.email}
                        placeholder={t.emailPlaceholder}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                      />

                      {creating ? (
                        <div className="space-y-2 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-3.5">
                          <DuoSkeleton className="h-3.5 w-1/2" />
                          <DuoSkeleton className="h-3 w-4/5" />
                        </div>
                      ) : null}

                      <DuoButton
                        type="submit"
                        tone="green"
                        size="lg"
                        loading={creating}
                        className="w-full"
                      >
                        {creating ? t.creatingBtn : t.createBtn}
                      </DuoButton>
                    </form>
                  </DuoCard>
                ) : (
                  /* Bottom Continue Action Bar for Steps 1–3 */
                  <div className="flex justify-end border-t-2 border-[var(--duo-border)] pt-4">
                    <DuoButton
                      tone="green"
                      size="lg"
                      onClick={() => setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)}
                      className="w-full sm:w-auto sm:min-w-[180px]"
                    >
                      {t.continueBtn}
                    </DuoButton>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          /* Single-Column Duolingo Learner Preferences */
          <div className="space-y-5">
            <div>
              <h1
                style={{ fontFamily: "var(--duo-font-display)" }}
                className="text-2xl font-bold text-[var(--duo-ink)]"
              >
                {t.prefsTitle}
              </h1>
              <p className="mt-1 text-sm font-semibold text-[var(--duo-ink-muted)]">{t.prefsSub}</p>
            </div>

            {/* Streak Freeze Status Banner */}
            <DuoCard className="flex items-center gap-3.5 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--duo-blue-soft)]">
                <DuoEmblem kind="shield" className="h-8 w-8" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold text-[var(--duo-ink)]">{t.freezeTitle}</div>
                <p className="text-xs font-semibold text-[var(--duo-ink-muted)]">{t.freezeSub}</p>
              </div>
            </DuoCard>

            {/* Preference Toggles */}
            <DuoCard lifted className="space-y-4 p-5">
              <div className="divide-y-2 divide-[var(--duo-border)]">
                {(
                  [
                    {
                      icon: Volume2,
                      checked: soundFx,
                      onChange: setSoundFx,
                      meta: t.toggles.sound,
                    },
                    {
                      icon: Globe,
                      checked: speaking,
                      onChange: setSpeaking,
                      meta: t.toggles.speaking,
                    },
                    {
                      icon: Bell,
                      checked: remind,
                      onChange: setRemind,
                      meta: t.toggles.remind,
                    },
                    {
                      icon: Trophy,
                      checked: publicLeague,
                      onChange: setPublicLeague,
                      meta: t.toggles.league,
                    },
                  ] as const
                ).map((row) => (
                  <div
                    key={row.meta.label}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 text-[var(--duo-blue)]">
                        <DuoIcon icon={row.icon} size="sm" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-extrabold text-[var(--duo-ink)]">
                          {row.meta.label}
                        </div>
                        <p className="text-xs font-semibold text-[var(--duo-ink-muted)]">
                          {row.meta.desc}
                        </p>
                      </div>
                    </div>
                    <DuoToggle
                      checked={row.checked}
                      onChange={(next) => {
                        row.onChange(next);
                        setPrefsSaved(false);
                      }}
                      label={row.meta.label}
                    />
                  </div>
                ))}
              </div>

              {remind ? (
                <div className="rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-3.5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[var(--duo-ink-muted)] uppercase">
                    <DuoIcon icon={Clock} size="xs" />
                    <span>{t.reminderLabel}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["08:00", "12:30", "19:00", "20:30", "22:00"].map((tm) => {
                      const active = remindTime === tm;
                      return (
                        <button
                          key={tm}
                          type="button"
                          onClick={() => {
                            setRemindTime(tm);
                            setPrefsSaved(false);
                          }}
                          style={{
                            fontFamily: "var(--duo-font-mono)",
                            borderColor: active ? "var(--duo-blue)" : "var(--duo-border)",
                            backgroundColor: active ? "var(--duo-blue-soft)" : "var(--duo-surface)",
                            color: active ? "var(--duo-blue-ink)" : "var(--duo-ink-secondary)",
                          }}
                          className="cursor-pointer rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--duo-blue)]"
                        >
                          {tm}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {prefsSaved ? (
                  <div
                    role="status"
                    style={{
                      backgroundColor: "var(--duo-green-soft)",
                      color: "var(--duo-green-ink)",
                    }}
                    className="duo-pop inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold"
                  >
                    <DuoIcon icon={Shield} size="xs" />
                    <span>{t.prefsSaved}</span>
                  </div>
                ) : (
                  <span />
                )}
                <DuoButton
                  tone="blue"
                  loading={savingPrefs}
                  onClick={handleSavePrefs}
                  className="w-full sm:w-auto"
                >
                  {savingPrefs ? t.savingPrefs : t.savePrefsBtn}
                </DuoButton>
              </div>
            </DuoCard>
          </div>
        )}
      </div>
    </div>
  );
}
