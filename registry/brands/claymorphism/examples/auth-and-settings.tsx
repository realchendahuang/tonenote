import * as React from "react";
import {
  Check,
  Mail,
  Palette,
  Sliders,
  Sparkles,
  UserRound,
} from "lucide-react";
import {
  ClayBadge,
  ClayBrandOrb,
  ClayButton,
  ClayCard,
  ClayIcon,
  ClayToggle,
  type ClayTone,
} from "../primitives";

type Locale = "zh" | "en";
type GlazeTone = Exclude<ClayTone, "cream">;
type ExpressionId = "happy" | "focused" | "dreamy";
type PaceId = "5m" | "15m" | "30m";

const GLAZE_META: Record<
  GlazeTone,
  { labelZh: string; labelEn: string; light: string; mid: string; deep: string }
> = {
  lavender: { labelZh: "薰衣草", labelEn: "Lavender", light: "#cdc5ff", mid: "#8b7cf6", deep: "#5d4bd6" },
  peach: { labelZh: "蜜桃釉", labelEn: "Peach", light: "#ffc8b8", mid: "#ff8a70", deep: "#d6563a" },
  mint: { labelZh: "薄荷瓷", labelEn: "Mint", light: "#a8f0e0", mid: "#4cc9b0", deep: "#208f79" },
  butter: { labelZh: "黄油暖", labelEn: "Butter", light: "#ffecb0", mid: "#ffd166", deep: "#cc9418" },
  rose: { labelZh: "浆果粉", labelEn: "Rose", light: "#ffc5e4", mid: "#f472b6", deep: "#c73d86" },
};

function ClayBuddyPortrait({
  glaze,
  expression,
}: {
  glaze: GlazeTone;
  expression: ExpressionId;
}) {
  const uid = React.useId().replace(/:/g, "");
  const g = GLAZE_META[glaze];

  return (
    <svg viewBox="0 0 112 112" fill="none" className="h-28 w-28 shrink-0" aria-hidden="true">
      <defs>
        <radialGradient id={`cly-buddy-${uid}`} cx="32%" cy="26%" r="74%">
          <stop offset="0%" stopColor={g.light} />
          <stop offset="52%" stopColor={g.mid} />
          <stop offset="100%" stopColor={g.deep} />
        </radialGradient>
      </defs>
      {/* Plump clay pillow head */}
      <rect
        x="10"
        y="12"
        width="92"
        height="88"
        rx="36"
        fill={`url(#cly-buddy-${uid})`}
      />
      {/* Top-left matte ceramic highlight */}
      <ellipse
        cx="38"
        cy="29"
        rx="16"
        ry="7"
        transform="rotate(-18 38 29)"
        fill="#ffffff"
        opacity="0.46"
      />
      {/* Rosy cheeks */}
      <circle cx="32" cy="64" r="6.5" fill="#ffffff" opacity="0.28" />
      <circle cx="80" cy="64" r="6.5" fill="#ffffff" opacity="0.28" />

      {/* Eyes & Smile */}
      {expression === "happy" ? (
        <>
          <circle cx="42" cy="54" r="4.5" fill="#26213d" />
          <circle cx="70" cy="54" r="4.5" fill="#26213d" />
          <circle cx="40.5" cy="52.5" r="1.5" fill="#ffffff" />
          <circle cx="68.5" cy="52.5" r="1.5" fill="#ffffff" />
          <path
            d="M47 67C50 72 62 72 65 67"
            stroke="#26213d"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {expression === "focused" ? (
        <>
          <rect x="36" y="51" width="12" height="5" rx="2.5" fill="#26213d" />
          <rect x="64" y="51" width="12" height="5" rx="2.5" fill="#26213d" />
          <path
            d="M50 67H62"
            stroke="#26213d"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      ) : null}

      {expression === "dreamy" ? (
        <>
          <path
            d="M36 55C39 51 45 51 48 55"
            stroke="#26213d"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M64 55C67 51 73 51 76 55"
            stroke="#26213d"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M49 67C52 70 60 70 63 67"
            stroke="#26213d"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      ) : null}
    </svg>
  );
}

const COPY = {
  zh: {
    badge: "新手引导 · 黏土个性工坊",
    title: "捏一个专属软陶伙伴，开启轻松习惯",
    welcomeTitle: "加入 Mochi 工坊",
    welcomeSub: "无需复杂密码，填好昵称就能立刻保存连胜进度。",
    nameLabel: "你的昵称",
    namePlaceholder: "例如：小满 / Linnea",
    emailLabel: "接收温柔周报的邮箱",
    emailPlaceholder: "you@studio.design",
    joinBtn: "保存并进入工坊",
    joinedMsg: "已为你的软陶档案保存好釉色与节奏偏好！",
    avatarTitle: "3D 黏土头像釉色定制",
    glazeLabel: "选择陶瓷釉色",
    exprLabel: "伙伴心情表情",
    expressions: [
      { id: "happy" as ExpressionId, label: "开心" },
      { id: "focused" as ExpressionId, label: "专注" },
      { id: "dreamy" as ExpressionId, label: "恬静" },
    ],
    paceLabel: "每日轻任务节奏",
    paces: [
      { id: "5m" as PaceId, label: "5 分钟 · 轻风" },
      { id: "15m" as PaceId, label: "15 分钟 · 稳步" },
      { id: "30m" as PaceId, label: "30 分钟 · 沉浸" },
    ],
    prefsTitle: "触感与温柔提醒偏好",
    toggles: {
      freeze: { label: "温柔连胜冻结卡", desc: "每周赠送 1 次休息日，连胜不中断" },
      sound: { label: "木琴软弹音效", desc: "点击黏土胶囊时播放柔和反馈音" },
      nudge: { label: "晚间 20:00 轻提醒", desc: "只在未打卡时发一条温柔提示" },
      calm: { label: "舒缓微动效模式", desc: "降低漂浮幅度，保持界面更宁静" },
    },
  },
  en: {
    badge: "FRIENDLY ONBOARDING · AVATAR STUDIO",
    title: "Sculpt your clay buddy & pick your daily pace",
    welcomeTitle: "Join Mochi Studio",
    welcomeSub: "No heavy forms — pick a nickname to save your streaks and trophies.",
    nameLabel: "Nickname",
    namePlaceholder: "e.g. Linnea",
    emailLabel: "Weekly recap email",
    emailPlaceholder: "you@studio.design",
    joinBtn: "Save & Enter Studio",
    joinedMsg: "Saved! Your clay buddy glaze and gentle rhythm are ready.",
    avatarTitle: "3D Clay Avatar Glaze Customizer",
    glazeLabel: "CHOOSE CERAMIC GLAZE",
    exprLabel: "BUDDY EXPRESSION",
    expressions: [
      { id: "happy" as ExpressionId, label: "Happy" },
      { id: "focused" as ExpressionId, label: "Focused" },
      { id: "dreamy" as ExpressionId, label: "Dreamy" },
    ],
    paceLabel: "DAILY QUEST PACE",
    paces: [
      { id: "5m" as PaceId, label: "5 min · Breeze" },
      { id: "15m" as PaceId, label: "15 min · Steady" },
      { id: "30m" as PaceId, label: "30 min · Deep" },
    ],
    prefsTitle: "Tactile & Gentle Reminder Settings",
    toggles: {
      freeze: { label: "Gentle Streak Freeze", desc: "One rest day per week keeps streaks warm" },
      sound: { label: "Marimba Squish Audio", desc: "Soft chime when checking off clay tiles" },
      nudge: { label: "8:00 PM Soft Nudge", desc: "One calm reminder if quests remain open" },
      calm: { label: "Calm Motion Mode", desc: "Softens floating badges for quiet focus" },
    },
  },
};

export default function ClaymorphismOnboardingSettingsExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [nickname, setNickname] = React.useState(isZh ? "小满" : "Linnea");
  const [email, setEmail] = React.useState("hello@mochi.studio");
  const [saved, setSaved] = React.useState(false);

  const [glaze, setGlaze] = React.useState<GlazeTone>("lavender");
  const [expression, setExpression] = React.useState<ExpressionId>("happy");
  const [pace, setPace] = React.useState<PaceId>("15m");

  const [streakFreeze, setStreakFreeze] = React.useState(true);
  const [soundCues, setSoundCues] = React.useState(true);
  const [eveningNudge, setEveningNudge] = React.useState(false);
  const [calmMotion, setCalmMotion] = React.useState(false);

  return (
    <div className="cly-canvas min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header Banner */}
        <ClayCard tone="cream" radius="xl" className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <ClayBrandOrb className="h-7 w-7 shrink-0" />
              <ClayBadge tone="rose">{t.badge}</ClayBadge>
            </div>
            <h1
              style={{ fontFamily: "var(--cly-font-display)" }}
              className="text-xl font-extrabold text-[var(--cly-ink)] sm:text-2xl"
            >
              {t.title}
            </h1>
          </div>
          <ClayBadge tone="mint">
            <ClayIcon icon={Sparkles} size="xs" />
            {nickname || (isZh ? "新伙伴" : "Guest")}
          </ClayBadge>
        </ClayCard>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Panel: Friendly Onboarding Card */}
          <ClayCard tone="cream" radius="xl" className="flex flex-col justify-between gap-5 p-5 sm:p-6 lg:col-span-5">
            <div className="space-y-4">
              <div>
                <h2
                  style={{ fontFamily: "var(--cly-font-display)" }}
                  className="text-lg font-extrabold text-[var(--cly-ink)]"
                >
                  {t.welcomeTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--cly-ink-secondary)]">
                  {t.welcomeSub}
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
                    htmlFor="cly-nickname"
                    className="block text-xs font-extrabold text-[var(--cly-ink-secondary)]"
                  >
                    {t.nameLabel}
                  </label>
                  <div className="cly-tray flex items-center gap-2.5 rounded-[20px] px-3.5 py-2.5">
                    <ClayIcon icon={UserRound} size="sm" className="text-[var(--cly-ink-muted)]" />
                    <input
                      id="cly-nickname"
                      type="text"
                      value={nickname}
                      onChange={(e) => {
                        setNickname(e.target.value);
                        setSaved(false);
                      }}
                      placeholder={t.namePlaceholder}
                      className="w-full min-w-0 bg-transparent text-sm font-bold text-[var(--cly-ink)] outline-none placeholder:text-[var(--cly-ink-muted)]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="cly-email"
                    className="block text-xs font-extrabold text-[var(--cly-ink-secondary)]"
                  >
                    {t.emailLabel}
                  </label>
                  <div className="cly-tray flex items-center gap-2.5 rounded-[20px] px-3.5 py-2.5">
                    <ClayIcon icon={Mail} size="sm" className="text-[var(--cly-ink-muted)]" />
                    <input
                      id="cly-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setSaved(false);
                      }}
                      placeholder={t.emailPlaceholder}
                      className="w-full min-w-0 bg-transparent text-sm font-bold text-[var(--cly-ink)] outline-none placeholder:text-[var(--cly-ink-muted)]"
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                    {t.paceLabel}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {t.paces.map((p) => (
                      <ClayButton
                        key={p.id}
                        size="sm"
                        tone={pace === p.id ? "mint" : "cream"}
                        onClick={() => setPace(p.id)}
                      >
                        {p.label}
                      </ClayButton>
                    ))}
                  </div>
                </div>

                <ClayButton type="submit" size="lg" tone="lavender" className="w-full">
                  <ClayIcon icon={Check} size="sm" />
                  {t.joinBtn}
                </ClayButton>
              </form>

              {saved ? (
                <ClayCard tone="mint" radius="md" className="cly-pop p-3.5 text-xs font-extrabold text-[var(--cly-mint-ink)]">
                  ✓ {t.joinedMsg}
                </ClayCard>
              ) : null}
            </div>
          </ClayCard>

          {/* Right Panel: Live 3D Clay Avatar Customizer + Sensory Settings */}
          <div className="space-y-5 lg:col-span-7">
            <ClayCard tone="cream" radius="xl" className="p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <ClayIcon icon={Palette} size="sm" className="text-[var(--cly-lavender-ink)]" />
                <h2
                  style={{ fontFamily: "var(--cly-font-display)" }}
                  className="text-base font-extrabold text-[var(--cly-ink)]"
                >
                  {t.avatarTitle}
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-12 sm:items-center">
                {/* Sculpted Live Avatar Stage */}
                <div className="cly-tray flex flex-col items-center justify-center gap-2 rounded-[26px] p-5 sm:col-span-5">
                  <div className={calmMotion ? "" : "cly-float"}>
                    <ClayBuddyPortrait glaze={glaze} expression={expression} />
                  </div>
                  <ClayBadge tone={glaze}>
                    {isZh ? GLAZE_META[glaze].labelZh : GLAZE_META[glaze].labelEn}
                  </ClayBadge>
                </div>

                {/* Glaze & Expression Pickers */}
                <div className="space-y-4 sm:col-span-7">
                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                      {t.glazeLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(Object.keys(GLAZE_META) as GlazeTone[]).map((g) => (
                        <ClayButton
                          key={g}
                          size="sm"
                          tone={glaze === g ? g : "cream"}
                          onClick={() => setGlaze(g)}
                        >
                          {isZh ? GLAZE_META[g].labelZh : GLAZE_META[g].labelEn}
                        </ClayButton>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-extrabold text-[var(--cly-ink-secondary)]">
                      {t.exprLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {t.expressions.map((ex) => (
                        <ClayButton
                          key={ex.id}
                          size="sm"
                          tone={expression === ex.id ? "peach" : "cream"}
                          onClick={() => setExpression(ex.id)}
                        >
                          {ex.label}
                        </ClayButton>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ClayCard>

            {/* Plump Clay Toggle Switches */}
            <ClayCard tone="cream" radius="xl" className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <ClayIcon icon={Sliders} size="sm" className="text-[var(--cly-mint-ink)]" />
                <h2
                  style={{ fontFamily: "var(--cly-font-display)" }}
                  className="text-base font-extrabold text-[var(--cly-ink)]"
                >
                  {t.prefsTitle}
                </h2>
              </div>

              <div className="cly-tray space-y-3.5 rounded-[24px] p-4">
                <ClayToggle
                  checked={streakFreeze}
                  onChange={setStreakFreeze}
                  tone="lavender"
                  label={t.toggles.freeze.label}
                  description={t.toggles.freeze.desc}
                />
                <div className="border-t border-[var(--cly-rim-light)] pt-3">
                  <ClayToggle
                    checked={soundCues}
                    onChange={setSoundCues}
                    tone="mint"
                    label={t.toggles.sound.label}
                    description={t.toggles.sound.desc}
                  />
                </div>
                <div className="border-t border-[var(--cly-rim-light)] pt-3">
                  <ClayToggle
                    checked={eveningNudge}
                    onChange={setEveningNudge}
                    tone="peach"
                    label={t.toggles.nudge.label}
                    description={t.toggles.nudge.desc}
                  />
                </div>
                <div className="border-t border-[var(--cly-rim-light)] pt-3">
                  <ClayToggle
                    checked={calmMotion}
                    onChange={setCalmMotion}
                    tone="rose"
                    label={t.toggles.calm.label}
                    description={t.toggles.calm.desc}
                  />
                </div>
              </div>
            </ClayCard>
          </div>
        </div>
      </div>
    </div>
  );
}
