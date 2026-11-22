import * as React from "react";
import {
  Bell,
  Check,
  Clock,
  Flame,
  Mail,
  Shield,
  Sliders,
  UserRound,
  Volume2,
} from "lucide-react";
import {
  DuoButton,
  DuoCard,
  DuoEmblem,
  DuoIcon,
  DuoSparkMark,
  DuoToggle,
} from "../primitives";

type Locale = "zh" | "en";
type GoalId = "casual" | "regular" | "serious" | "intense";

const COPY = {
  zh: {
    badge: "每日目标与新手建档",
    title: "设定你的每日打卡节奏与学习偏好",
    profileTitle: "创建你的学习档案",
    profileSub: "无需复杂步骤，保存昵称后即可同步连胜火焰与联赛段位。",
    nameLabel: "你的昵称",
    emailLabel: "同步邮箱",
    createBtn: "保存并同步档案",
    savedToast: "已保存！每日目标与提醒设置已生效。",
    freezeTitle: "连胜冻结护盾",
    freezeSub: "已装备 2 / 2 枚护盾，偶尔忙碌也能守住连胜火焰。",
    goalTitle: "选择每日目标强度",
    goals: [
      { id: "casual" as GoalId, title: "轻松热身", mins: "5 分钟 / 天", xp: "10 XP" },
      { id: "regular" as GoalId, title: "稳步推进", mins: "10 分钟 / 天", xp: "20 XP" },
      { id: "serious" as GoalId, title: "高效进阶", mins: "15 分钟 / 天", xp: "30 XP" },
      { id: "intense" as GoalId, title: "学霸冲刺", mins: "20 分钟 / 天", xp: "50 XP" },
    ],
    prefsTitle: "音效与连胜提醒设置",
    reminderLabel: "晚间提醒时间",
    toggles: {
      sound: { label: "清脆游戏音效", desc: "答题正确、连胜升级时播放鼓励提示音" },
      listening: { label: "听力与口语练习", desc: "在课程中加入真实语速听辨与跟读关卡" },
      cheer: { label: "中途加油鼓励条", desc: "连续答对 5 题时弹出俏皮鼓励气泡" },
      remind: { label: "每日连胜防断提醒", desc: "在设定时间尚未打卡时发送一条温和提醒" },
    },
    savePrefsBtn: "保存学习偏好",
  },
  en: {
    badge: "DAILY GOALS & FRIENDLY ONBOARDING",
    title: "Pick your daily goal & fine-tune sound cues",
    profileTitle: "Create your learner profile",
    profileSub: "Keep your streak flame, hearts, and Sapphire League rank synced everywhere.",
    nameLabel: "Display name",
    emailLabel: "Sync email",
    createBtn: "SAVE PROFILE",
    savedToast: "Saved! Your daily goal and reminder preferences are live.",
    freezeTitle: "Streak Freeze Shield",
    freezeSub: "2 of 2 shields equipped — protects your streak on busy days.",
    goalTitle: "Choose a daily learning goal",
    goals: [
      { id: "casual" as GoalId, title: "Casual", mins: "5 min / day", xp: "10 XP" },
      { id: "regular" as GoalId, title: "Regular", mins: "10 min / day", xp: "20 XP" },
      { id: "serious" as GoalId, title: "Serious", mins: "15 min / day", xp: "30 XP" },
      { id: "intense" as GoalId, title: "Intense", mins: "20 min / day", xp: "50 XP" },
    ],
    prefsTitle: "Sound Effects & Reminder Preferences",
    reminderLabel: "DAILY REMINDER TIME",
    toggles: {
      sound: { label: "Sound effects", desc: "Play rewarding chimes on button taps & lesson wins" },
      listening: { label: "Listening exercises", desc: "Include native-speed audio prompts in quests" },
      cheer: { label: "Motivational messages", desc: "Pop encouraging streaks after 5 answers in a row" },
      remind: { label: "Evening streak reminder", desc: "Send one friendly nudge if today's goal is open" },
    },
    savePrefsBtn: "SAVE PREFERENCES",
  },
};

export default function DuolingoAuthSettingsExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [name, setName] = React.useState(isZh ? "林夏" : "Linnea");
  const [email, setEmail] = React.useState("linnea@linguaquest.app");
  const [goal, setGoal] = React.useState<GoalId>("regular");
  const [soundFx, setSoundFx] = React.useState(true);
  const [listening, setListening] = React.useState(true);
  const [cheer, setCheer] = React.useState(true);
  const [remind, setRemind] = React.useState(true);
  const [remindTime, setRemindTime] = React.useState("20:30");
  const [saved, setSaved] = React.useState(false);

  return (
    <div className="duo-canvas min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Banner */}
        <DuoCard lifted className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <DuoSparkMark className="h-8 w-8 shrink-0" />
              <span
                style={{
                  backgroundColor: "var(--duo-green-soft)",
                  color: "var(--duo-green-ink)",
                }}
                className="rounded-xl px-2.5 py-1 text-[11px] font-extrabold tracking-wider uppercase"
              >
                {t.badge}
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--duo-font-display)" }}
              className="text-xl font-bold text-[var(--duo-ink)] sm:text-2xl"
            >
              {t.title}
            </h1>
          </div>

          <div
            style={{
              backgroundColor: "var(--duo-orange-soft)",
              color: "var(--duo-orange-ink)",
            }}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold"
          >
            <DuoIcon icon={Flame} size="xs" />
            {t.goals.find((g) => g.id === goal)?.xp} / {isZh ? "天" : "day"}
          </div>
        </DuoCard>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Column: Friendly Onboarding Profile Form + Streak Freeze Card */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <DuoCard lifted className="space-y-4 p-5 sm:p-6">
              <div>
                <h2
                  style={{ fontFamily: "var(--duo-font-display)" }}
                  className="text-lg font-bold text-[var(--duo-ink)]"
                >
                  {t.profileTitle}
                </h2>
                <p className="mt-1 text-xs font-semibold leading-relaxed text-[var(--duo-ink-muted)]">
                  {t.profileSub}
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSaved(true);
                }}
                className="space-y-4"
              >
                <div className="space-y-1.5">
                  <label
                    htmlFor="duo-name"
                    className="block text-xs font-extrabold text-[var(--duo-ink-secondary)]"
                  >
                    {t.nameLabel}
                  </label>
                  <div className="flex items-center gap-2.5 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] px-3.5 py-2.5 focus-within:border-[var(--duo-blue)]">
                    <DuoIcon icon={UserRound} size="sm" className="text-[var(--duo-ink-muted)]" />
                    <input
                      id="duo-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setSaved(false);
                      }}
                      className="w-full min-w-0 bg-transparent text-sm font-bold text-[var(--duo-ink)] outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="duo-email"
                    className="block text-xs font-extrabold text-[var(--duo-ink-secondary)]"
                  >
                    {t.emailLabel}
                  </label>
                  <div className="flex items-center gap-2.5 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] px-3.5 py-2.5 focus-within:border-[var(--duo-blue)]">
                    <DuoIcon icon={Mail} size="sm" className="text-[var(--duo-ink-muted)]" />
                    <input
                      id="duo-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSaved(false);
                      }}
                      className="w-full min-w-0 bg-transparent text-sm font-bold text-[var(--duo-ink)] outline-none"
                    />
                  </div>
                </div>

                <DuoButton type="submit" size="lg" tone="green" className="w-full">
                  <DuoIcon icon={Check} size="sm" />
                  {t.createBtn}
                </DuoButton>
              </form>

              {saved ? (
                <div
                  style={{
                    backgroundColor: "var(--duo-green-soft)",
                    borderColor: "var(--duo-green)",
                    color: "var(--duo-green-ink)",
                  }}
                  className="duo-pop rounded-2xl border-2 p-3 text-xs font-extrabold"
                >
                  ✓ {t.savedToast}
                </div>
              ) : null}
            </DuoCard>

            {/* Streak Freeze Inventory Card */}
            <DuoCard className="flex items-center gap-3.5 p-4">
              <div
                style={{ backgroundColor: "var(--duo-blue-soft)" }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
              >
                <DuoEmblem kind="shield" className="h-8 w-8" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-extrabold text-[var(--duo-ink)]">
                  <DuoIcon icon={Shield} size="xs" className="text-[var(--duo-blue)]" />
                  {t.freezeTitle}
                </div>
                <p className="mt-0.5 text-xs font-semibold text-[var(--duo-ink-muted)]">
                  {t.freezeSub}
                </p>
              </div>
            </DuoCard>
          </div>

          {/* Right Column: Daily Goal Selector + Sound & Reminder Toggles */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {/* Daily Goal Intensity Picker */}
            <DuoCard lifted className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <DuoIcon icon={Clock} size="sm" className="text-[var(--duo-orange)]" />
                <h2
                  style={{ fontFamily: "var(--duo-font-display)" }}
                  className="text-base font-bold text-[var(--duo-ink)]"
                >
                  {t.goalTitle}
                </h2>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {t.goals.map((g) => {
                  const active = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setGoal(g.id);
                        setSaved(false);
                      }}
                      style={{
                        borderColor: active ? "var(--duo-blue)" : "var(--duo-border)",
                        borderBottomColor: active ? "var(--duo-blue-lip)" : "var(--duo-border)",
                        backgroundColor: active ? "var(--duo-blue-soft)" : "var(--duo-surface)",
                      }}
                      className="duo-tile flex items-center justify-between gap-3 px-4 py-3.5 text-left"
                    >
                      <div className="min-w-0">
                        <div
                          style={{ color: active ? "var(--duo-blue-ink)" : "var(--duo-ink)" }}
                          className="text-sm font-extrabold"
                        >
                          {g.title}
                        </div>
                        <div className="text-xs font-semibold text-[var(--duo-ink-muted)]">
                          {g.mins}
                        </div>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--duo-font-mono)",
                          backgroundColor: active ? "var(--duo-blue)" : "var(--duo-bg-subtle)",
                          color: active ? "#ffffff" : "var(--duo-ink-secondary)",
                        }}
                        className="shrink-0 rounded-xl px-2.5 py-1 text-xs font-extrabold tabular-nums"
                      >
                        {g.xp}
                      </span>
                    </button>
                  );
                })}
              </div>
            </DuoCard>

            {/* Sound Effects & Smart Reminders */}
            <DuoCard lifted className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <DuoIcon icon={Sliders} size="sm" className="text-[var(--duo-blue)]" />
                  <h2
                    style={{ fontFamily: "var(--duo-font-display)" }}
                    className="text-base font-bold text-[var(--duo-ink)]"
                  >
                    {t.prefsTitle}
                  </h2>
                </div>
                <DuoIcon icon={Volume2} size="sm" className="text-[var(--duo-green)]" />
              </div>

              <div className="space-y-3.5 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-4">
                <DuoToggle
                  checked={soundFx}
                  onChange={setSoundFx}
                  tone="green"
                  label={t.toggles.sound.label}
                  description={t.toggles.sound.desc}
                />
                <div className="border-t-2 border-[var(--duo-border)] pt-3.5">
                  <DuoToggle
                    checked={listening}
                    onChange={setListening}
                    tone="blue"
                    label={t.toggles.listening.label}
                    description={t.toggles.listening.desc}
                  />
                </div>
                <div className="border-t-2 border-[var(--duo-border)] pt-3.5">
                  <DuoToggle
                    checked={cheer}
                    onChange={setCheer}
                    tone="green"
                    label={t.toggles.cheer.label}
                    description={t.toggles.cheer.desc}
                  />
                </div>
                <div className="border-t-2 border-[var(--duo-border)] pt-3.5">
                  <DuoToggle
                    checked={remind}
                    onChange={setRemind}
                    tone="blue"
                    label={t.toggles.remind.label}
                    description={t.toggles.remind.desc}
                  />
                </div>
              </div>

              {remind ? (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[var(--duo-ink-muted)] uppercase">
                    <DuoIcon icon={Bell} size="xs" />
                    {t.reminderLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {["19:00", "20:30", "22:00"].map((tm) => (
                      <button
                        key={tm}
                        type="button"
                        onClick={() => setRemindTime(tm)}
                        style={{
                          fontFamily: "var(--duo-font-mono)",
                          borderColor: remindTime === tm ? "var(--duo-blue)" : "var(--duo-border)",
                          backgroundColor:
                            remindTime === tm ? "var(--duo-blue-soft)" : "var(--duo-surface)",
                          color: remindTime === tm ? "var(--duo-blue-ink)" : "var(--duo-ink)",
                        }}
                        className="duo-tile px-3 py-1.5 text-xs font-extrabold tabular-nums"
                      >
                        {tm}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="flex justify-end pt-1">
                <DuoButton
                  size="md"
                  tone="blue"
                  onClick={() => setSaved(true)}
                  className="w-full sm:w-auto"
                >
                  {t.savePrefsBtn}
                </DuoButton>
              </div>
            </DuoCard>
          </div>
        </div>
      </div>
    </div>
  );
}
