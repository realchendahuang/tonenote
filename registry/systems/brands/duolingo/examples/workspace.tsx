import {
  BookOpen,
  Check,
  Crown,
  Dumbbell,
  Gift,
  Home,
  Lock,
  Shield,
  ShoppingBag,
  Sparkles,
  Star,
  Trophy,
  User,
} from "lucide-react";
import * as React from "react";
import {
  DuoButton,
  DuoCard,
  DuoEmblem,
  DuoIcon,
  DuoProgressBar,
  DuoSparkMark,
  DuoStatPill,
} from "../primitives";

type Locale = "zh" | "en";
type NavId = "learn" | "practice" | "leaderboards" | "quests" | "shop" | "profile";

interface PathNode {
  id: string;
  unit: 1 | 2;
  offsetPx: number;
  status: "done" | "current" | "chest" | "locked";
  titleZh: string;
  titleEn: string;
  xp: number;
}

const INITIAL_NODES: PathNode[] = [
  {
    id: "n1",
    unit: 1,
    offsetPx: 0,
    status: "done",
    titleZh: "咖啡馆点单",
    titleEn: "Order at a café",
    xp: 20,
  },
  {
    id: "n2",
    unit: 1,
    offsetPx: -34,
    status: "done",
    titleZh: "问候与自我介绍",
    titleEn: "Greet & introduce",
    xp: 20,
  },
  {
    id: "n3",
    unit: 1,
    offsetPx: -48,
    status: "current",
    titleZh: "询问路线与交通",
    titleEn: "Ask for directions",
    xp: 25,
  },
  {
    id: "n4",
    unit: 1,
    offsetPx: -18,
    status: "chest",
    titleZh: "单元宝箱奖励",
    titleEn: "Unit Bonus Chest",
    xp: 40,
  },
  {
    id: "n5",
    unit: 1,
    offsetPx: 30,
    status: "locked",
    titleZh: "单元 1 皇冠冲刺",
    titleEn: "Unit 1 Review Crown",
    xp: 35,
  },
];

const COPY = {
  zh: {
    brand: "linguaquest",
    nav: [
      { id: "learn" as NavId, label: "学习路径", icon: Home },
      { id: "practice" as NavId, label: "强化练习", icon: Dumbbell },
      { id: "leaderboards" as NavId, label: "排行榜", icon: Trophy },
      { id: "quests" as NavId, label: "每日任务", icon: Gift },
      { id: "shop" as NavId, label: "宝石商店", icon: ShoppingBag },
      { id: "profile" as NavId, label: "个人档案", icon: User },
    ],
    unit1Tag: "第 1 阶段 · 单元 1",
    unit1Title: "点一杯咖啡与日常问候",
    unit2Tag: "第 1 阶段 · 单元 2",
    unit2Title: "搭乘地铁与周末旅行计划",
    guidebook: "指南",
    startBubble: "开始",
    completedTag: "已通关",
    lockedTag: "完成上一关解锁",
    completeNodeBtn: "完成本关 +25 XP",
    claimChestBtn: "开启宝箱 +40 宝石",
    chestClaimed: "宝箱已领取！",
    questsTitle: "每日任务",
    questsAll: "查看全部",
    leagueTitle: "蓝宝石联赛",
    leagueSub: "前 3 名晋级红宝石联赛 · 剩余 2 天",
    promote: "晋级区",
    youLabel: "你 (Linnea)",
  },
  en: {
    brand: "linguaquest",
    nav: [
      { id: "learn" as NavId, label: "Learn", icon: Home },
      { id: "practice" as NavId, label: "Practice", icon: Dumbbell },
      { id: "leaderboards" as NavId, label: "Leaderboards", icon: Trophy },
      { id: "quests" as NavId, label: "Quests", icon: Gift },
      { id: "shop" as NavId, label: "Shop", icon: ShoppingBag },
      { id: "profile" as NavId, label: "Profile", icon: User },
    ],
    unit1Tag: "SECTION 1 · UNIT 1",
    unit1Title: "Order coffee & everyday greetings",
    unit2Tag: "SECTION 1 · UNIT 2",
    unit2Title: "Take the metro & plan weekend trips",
    guidebook: "GUIDEBOOK",
    startBubble: "START",
    completedTag: "MASTERED",
    lockedTag: "Finish previous node to unlock",
    completeNodeBtn: "COMPLETE LESSON +25 XP",
    claimChestBtn: "OPEN CHEST +40 GEMS",
    chestClaimed: "Chest Claimed!",
    questsTitle: "Daily Quests",
    questsAll: "VIEW ALL",
    leagueTitle: "Sapphire League",
    leagueSub: "Top 3 advance to Ruby League · 2d left",
    promote: "PROMOTION ZONE",
    youLabel: "You (Linnea)",
  },
};

export default function DuolingoWorkspaceExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [activeNav, setActiveNav] = React.useState<NavId>("learn");
  const [unitTheme, setUnitTheme] = React.useState<1 | 2>(1);
  const [nodes, setNodes] = React.useState<PathNode[]>(INITIAL_NODES);
  const [selectedId, setSelectedId] = React.useState<string>("n3");
  const [streak, setStreak] = React.useState(18);
  const [gems, setGems] = React.useState(1420);
  const [userXp, setUserXp] = React.useState(410);
  const [dailyXp, setDailyXp] = React.useState(35);
  const [chestOpened, setChestOpened] = React.useState(false);

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[2]!;

  const completeCurrentNode = () => {
    setNodes((prev) =>
      prev.map((n) => {
        if (n.id === selectedNode.id && n.status === "current") {
          return { ...n, status: "done" };
        }
        if (n.id === "n5" && selectedNode.id === "n3") {
          return { ...n, status: "current" };
        }
        return n;
      })
    );
    setUserXp((x) => x + selectedNode.xp);
    setDailyXp((x) => Math.min(50, x + selectedNode.xp));
    setStreak((s) => (s === 18 ? 19 : s));
  };

  const openChest = () => {
    if (chestOpened) return;
    setChestOpened(true);
    setGems((g) => g + 40);
  };

  const leaderboard = [
    { name: isZh ? "苏晴 · Maya" : "Maya Chen", xp: 485, badge: "1", isMe: false },
    { name: isZh ? "里奥 · Leo" : "Leo Alvarez", xp: 440, badge: "2", isMe: false },
    { name: t.youLabel, xp: userXp, badge: "3", isMe: true },
    { name: isZh ? "健太 · Kenta" : "Kenta Sato", xp: 375, badge: "4", isMe: false },
  ].sort((a, b) => b.xp - a.xp);

  const quests = [
    {
      title: isZh ? "今日赚取 50 XP" : "Earn 50 XP today",
      current: dailyXp,
      goal: 50,
      tone: "yellow" as const,
      icon: "flame" as const,
    },
    {
      title: isZh ? "连续完成 2 节无错微课" : "Score 90%+ in 2 lessons",
      current: nodes.filter((n) => n.status === "done").length >= 3 ? 2 : 1,
      goal: 2,
      tone: "green" as const,
      icon: "crown" as const,
    },
    {
      title: isZh ? "开启 1 个路径奖励宝箱" : "Open 1 path bonus chest",
      current: chestOpened ? 1 : 0,
      goal: 1,
      tone: "blue" as const,
      icon: "chest" as const,
    },
  ];

  const isPurple = unitTheme === 2;
  const bannerBg = isPurple ? "var(--duo-purple)" : "var(--duo-green)";
  const bannerLip = isPurple ? "var(--duo-purple-lip)" : "var(--duo-green-lip)";
  const bannerInk = isPurple ? "var(--duo-on-purple)" : "var(--duo-on-green)";

  return (
    <div className="duo-canvas min-h-full w-full px-3 py-4 sm:px-5 lg:px-6">
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Gamified Status Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-surface)] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <DuoSparkMark className="h-8 w-8 shrink-0" />
            <span
              style={{ fontFamily: "var(--duo-font-display)", color: "var(--duo-green-ink)" }}
              className="truncate text-lg font-bold"
            >
              {t.brand}
            </span>
            <span
              style={{
                backgroundColor: "var(--duo-blue-soft)",
                color: "var(--duo-blue-ink)",
                fontFamily: "var(--duo-font-mono)",
              }}
              className="rounded-lg px-2 py-0.5 text-[11px] font-extrabold"
            >
              ES · A1
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            <DuoStatPill kind="flame" value={streak} />
            <DuoStatPill kind="gem" value={gems} />
            <DuoStatPill kind="heart" value={5} />
          </div>
        </header>

        {/* Main 3-Column Gamified Learning Workspace */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Navigation Rail */}
          <aside className="min-w-0 lg:col-span-3">
            <DuoCard className="p-2.5">
              <nav className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 lg:grid-cols-1">
                {t.nav.map((item) => {
                  const active = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveNav(item.id)}
                      style={{
                        backgroundColor: active ? "var(--duo-blue-soft)" : "transparent",
                        borderColor: active ? "var(--duo-blue)" : "transparent",
                        color: active ? "var(--duo-blue-ink)" : "var(--duo-ink-secondary)",
                      }}
                      className="flex cursor-pointer items-center justify-center gap-2.5 rounded-xl border-2 px-2.5 py-2.5 text-xs font-extrabold tracking-wider uppercase transition-colors hover:bg-[var(--duo-bg-subtle)] lg:justify-start lg:px-3.5"
                    >
                      <DuoIcon icon={item.icon} size="sm" />
                      <span className="hidden truncate lg:inline">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Unit Switcher Toggle inside Sidebar */}
              <div className="mt-3 hidden space-y-2 border-t-2 border-[var(--duo-border)] pt-3 lg:block">
                <div className="px-2 text-[11px] font-extrabold tracking-wider text-[var(--duo-ink-muted)] uppercase">
                  {isZh ? "切换单元主题色" : "UNIT TRACK COLOR"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <DuoButton
                    size="sm"
                    tone={unitTheme === 1 ? "green" : "outline"}
                    onClick={() => setUnitTheme(1)}
                  >
                    U1
                  </DuoButton>
                  <DuoButton
                    size="sm"
                    tone={unitTheme === 2 ? "purple" : "outline"}
                    onClick={() => setUnitTheme(2)}
                  >
                    U2
                  </DuoButton>
                </div>
              </div>
            </DuoCard>
          </aside>

          {/* Center Winding S-Curve Lesson Path */}
          <main className="min-w-0 space-y-5 lg:col-span-5">
            {/* Vibrant Unit Banner */}
            <div
              style={{
                backgroundColor: bannerBg,
                borderBottom: `4px solid ${bannerLip}`,
                color: bannerInk,
              }}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold tracking-wider uppercase opacity-90">
                  {isPurple ? t.unit2Tag : t.unit1Tag}
                </div>
                <h1
                  style={{ fontFamily: "var(--duo-font-display)" }}
                  className="mt-0.5 text-lg font-bold leading-snug"
                >
                  {isPurple ? t.unit2Title : t.unit1Title}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => setUnitTheme((u) => (u === 1 ? 2 : 1))}
                style={{
                  backgroundColor: "rgba(255,255,255,0.22)",
                  borderColor: "currentColor",
                  color: bannerInk,
                }}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-extrabold tracking-wider uppercase transition-colors hover:bg-white/30"
              >
                <DuoIcon icon={BookOpen} size="xs" />
                {t.guidebook}
              </button>
            </div>

            {/* Winding Interactive Lesson Nodes */}
            <DuoCard className="relative overflow-hidden px-4 py-6">
              <div className="flex flex-col items-center gap-5">
                {nodes.map((node) => {
                  const isSelected = node.id === selectedId;
                  const isDone = node.status === "done";
                  const isCurrent = node.status === "current";
                  const isChest = node.status === "chest";
                  const isLocked = node.status === "locked";

                  const nodeBg = isDone
                    ? "var(--duo-yellow)"
                    : isCurrent
                      ? bannerBg
                      : isChest
                        ? chestOpened
                          ? "var(--duo-surface-muted)"
                          : "var(--duo-orange)"
                        : "var(--duo-surface-muted)";

                  const nodeLip = isDone
                    ? "var(--duo-yellow-lip)"
                    : isCurrent
                      ? bannerLip
                      : isChest
                        ? chestOpened
                          ? "var(--duo-border)"
                          : "var(--duo-orange-lip)"
                        : "var(--duo-border-strong)";

                  const iconInk = isDone
                    ? "var(--duo-on-yellow)"
                    : isLocked || (isChest && chestOpened)
                      ? "var(--duo-ink-disabled)"
                      : isChest
                        ? "var(--duo-on-orange)"
                        : bannerInk;

                  return (
                    <div
                      key={node.id}
                      style={{ transform: `translateX(${node.offsetPx}px)` }}
                      className="relative flex flex-col items-center"
                    >
                      {isCurrent ? (
                        <div
                          style={{
                            borderColor: "var(--duo-border)",
                            color: isPurple ? "var(--duo-purple-ink)" : "var(--duo-green-ink)",
                          }}
                          className="duo-bob mb-2 rounded-xl border-2 bg-[var(--duo-surface)] px-3 py-1 text-xs font-extrabold tracking-wider uppercase shadow-xs"
                        >
                          {t.startBubble}
                        </div>
                      ) : null}

                      <div
                        style={{
                          boxShadow: isSelected
                            ? `0 0 0 5px ${isPurple ? "var(--duo-purple-soft)" : "var(--duo-green-soft)"}`
                            : "none",
                        }}
                        className="rounded-full p-1 transition-shadow"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedId(node.id)}
                          aria-label={isZh ? node.titleZh : node.titleEn}
                          style={{
                            backgroundColor: nodeBg,
                            borderBottomColor: nodeLip,
                            color: iconInk,
                          }}
                          className="duo-node flex h-[64px] w-[70px] items-center justify-center"
                        >
                          {isDone ? (
                            <DuoIcon icon={Check} size="lg" strokeWidth={3} />
                          ) : isCurrent ? (
                            <DuoIcon icon={Star} size="lg" />
                          ) : isChest ? (
                            <DuoIcon icon={Gift} size="lg" />
                          ) : (
                            <DuoIcon icon={Lock} size="md" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Active Node Floating Detail Popover */}
              <div
                style={{
                  backgroundColor:
                    selectedNode.status === "locked"
                      ? "var(--duo-bg-subtle)"
                      : selectedNode.status === "done"
                        ? "var(--duo-yellow-soft)"
                        : isPurple
                          ? "var(--duo-purple-soft)"
                          : "var(--duo-green-soft)",
                  borderColor:
                    selectedNode.status === "locked"
                      ? "var(--duo-border)"
                      : selectedNode.status === "done"
                        ? "var(--duo-yellow)"
                        : bannerBg,
                }}
                className="duo-pop mt-6 space-y-3 rounded-2xl border-2 p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--duo-ink-secondary)]">
                      {selectedNode.status === "done"
                        ? t.completedTag
                        : selectedNode.status === "locked"
                          ? t.lockedTag
                          : `+${selectedNode.xp} XP`}
                    </div>
                    <div
                      style={{ fontFamily: "var(--duo-font-display)" }}
                      className="text-base font-bold text-[var(--duo-ink)]"
                    >
                      {isZh ? selectedNode.titleZh : selectedNode.titleEn}
                    </div>
                  </div>
                  <DuoEmblem
                    kind={
                      selectedNode.status === "chest"
                        ? "chest"
                        : selectedNode.status === "done"
                          ? "crown"
                          : "flame"
                    }
                    className="h-8 w-8 shrink-0"
                  />
                </div>

                {selectedNode.status === "current" ? (
                  <DuoButton
                    size="md"
                    tone={isPurple ? "purple" : "green"}
                    className="w-full"
                    onClick={completeCurrentNode}
                  >
                    <DuoIcon icon={Sparkles} size="sm" />
                    {t.completeNodeBtn}
                  </DuoButton>
                ) : selectedNode.status === "chest" ? (
                  <DuoButton
                    size="md"
                    tone="orange"
                    disabled={chestOpened}
                    className="w-full"
                    onClick={openChest}
                  >
                    <DuoIcon icon={Gift} size="sm" />
                    {chestOpened ? t.chestClaimed : t.claimChestBtn}
                  </DuoButton>
                ) : null}
              </div>
            </DuoCard>
          </main>

          {/* Right Sidebar: Daily Quests + Sapphire League Leaderboard */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Daily Quests Card */}
            <DuoCard lifted className="space-y-4 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--duo-font-display)" }}
                  className="text-base font-bold text-[var(--duo-ink)]"
                >
                  {t.questsTitle}
                </h2>
                <span className="text-xs font-extrabold tracking-wider text-[var(--duo-blue-ink)] uppercase">
                  {t.questsAll}
                </span>
              </div>

              <div className="space-y-4">
                {quests.map((q) => {
                  const pct = Math.min(100, Math.round((q.current / q.goal) * 100));
                  return (
                    <div key={q.title} className="flex items-center gap-3">
                      <DuoEmblem kind={q.icon} className="h-8 w-8 shrink-0" />
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                          <span className="truncate text-[var(--duo-ink)]">{q.title}</span>
                          <span
                            style={{ fontFamily: "var(--duo-font-mono)" }}
                            className="shrink-0 text-[11px] text-[var(--duo-ink-muted)] tabular-nums"
                          >
                            {q.current}/{q.goal}
                          </span>
                        </div>
                        <DuoProgressBar percent={pct} tone={q.tone} height={14} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </DuoCard>

            {/* Sapphire League Leaderboard */}
            <DuoCard lifted className="space-y-3.5 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <DuoIcon icon={Shield} size="sm" className="text-[var(--duo-blue)]" />
                    <h2
                      style={{ fontFamily: "var(--duo-font-display)" }}
                      className="truncate text-base font-bold text-[var(--duo-ink)]"
                    >
                      {t.leagueTitle}
                    </h2>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--duo-ink-muted)]">
                    {t.leagueSub}
                  </p>
                </div>
                <DuoIcon icon={Crown} size="sm" className="text-[var(--duo-yellow)]" />
              </div>

              <div className="space-y-2">
                {leaderboard.map((row, idx) => (
                  <div
                    key={row.name}
                    style={{
                      backgroundColor: row.isMe ? "var(--duo-green-soft)" : "var(--duo-bg-subtle)",
                      borderColor: row.isMe ? "var(--duo-green)" : "transparent",
                    }}
                    className="flex items-center justify-between gap-3 rounded-xl border-2 px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={{
                          fontFamily: "var(--duo-font-mono)",
                          color: idx < 3 ? "var(--duo-green-ink)" : "var(--duo-ink-muted)",
                        }}
                        className="w-4 text-center text-xs font-extrabold tabular-nums"
                      >
                        {idx + 1}
                      </span>
                      <span className="truncate text-xs font-extrabold text-[var(--duo-ink)]">
                        {row.name}
                      </span>
                    </div>
                    <span
                      style={{ fontFamily: "var(--duo-font-mono)" }}
                      className="shrink-0 text-xs font-extrabold text-[var(--duo-ink-secondary)] tabular-nums"
                    >
                      {row.xp} XP
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[var(--duo-green-soft)] py-1.5 text-[11px] font-extrabold tracking-wider text-[var(--duo-green-ink)] uppercase">
                ▲ {t.promote}
              </div>
            </DuoCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
