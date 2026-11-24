import {
  ArrowUpDown,
  Eye,
  EyeOff,
  GitCommitHorizontal,
  Grid,
  Layers,
  Minus,
  MousePointer2,
  Plus,
  RotateCcw,
  Search,
  Share2,
  StickyNote,
  ThumbsUp,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import * as React from "react";
import {
  BoardSparkMark,
  MroAlert,
  MroBadge,
  MroButton,
  MroCursorPill,
  MroFloatingToolbar,
  MroIcon,
  MroInput,
  MroStickyNote,
  MroVotingTimer,
  type MroLocale,
  type MroStickyTone,
} from "../primitives";

type RetroLane = "went-well" | "friction" | "next-sprint";
type CanvasTool = "select" | "sticky" | "frame" | "connector" | "vote";

interface RetroStickyItem {
  id: string;
  lane: RetroLane;
  tone: MroStickyTone;
  tag: { zh: string; en: string };
  body: { zh: string; en: string };
  author: string;
  votes: number;
  voted: boolean;
  isNew?: boolean;
}

const INITIAL_STICKIES: RetroStickyItem[] = [
  {
    id: "st-1",
    lane: "went-well",
    tone: "sun",
    tag: { zh: "发布稳定性", en: "RELEASE" },
    body: {
      zh: "结账新组件库灰度放量 100% 零故障，端到端首屏耗时下降 190ms。",
      en: "Checkout component rollout hit 100% with zero incidents and -190ms LCP.",
    },
    author: "LIN SHU",
    votes: 9,
    voted: true,
  },
  {
    id: "st-2",
    lane: "went-well",
    tone: "mint",
    tag: { zh: "协作效率", en: "COLLAB" },
    body: {
      zh: "设计稿验收改为白板异步便签批注后，每日站会缩短至 11 分钟。",
      en: "Async sticky critiques on BoardSpark cut daily standups down to 11 minutes.",
    },
    author: "MAYA R.",
    votes: 6,
    voted: false,
  },
  {
    id: "st-3",
    lane: "went-well",
    tone: "sun",
    tag: { zh: "客户反馈", en: "FEEDBACK" },
    body: {
      zh: "企业客户工作坊试用转化率提升 14%，特别喜欢计时器与匿名投票。",
      en: "Enterprise workshop trial conversion climbed 14%, led by timer + dot voting.",
    },
    author: "SOFIA M.",
    votes: 5,
    voted: false,
  },
  {
    id: "st-4",
    lane: "friction",
    tone: "coral",
    tag: { zh: "测试环境", en: "STAGING" },
    body: {
      zh: "预发环境 OAuth 测试令牌每 30 分钟过期，阻塞移动端自动化验收。",
      en: "Staging OAuth tokens expire every 30 min, stalling mobile QA verification.",
    },
    author: "KENJI T.",
    votes: 8,
    voted: true,
  },
  {
    id: "st-5",
    lane: "friction",
    tone: "coral",
    tag: { zh: "需求范围", en: "SCOPE" },
    body: {
      zh: "冲刺中段临时插入两张埋点需求，导致暗色模式视觉回归延后一天。",
      en: "Two mid-sprint telemetry requests delayed dark-mode regression QA by one day.",
    },
    author: "DARIUS K.",
    votes: 4,
    voted: false,
  },
  {
    id: "st-6",
    lane: "next-sprint",
    tone: "sky",
    tag: { zh: "工程自动化", en: "AUTOMATION" },
    body: {
      zh: "为预发环境接入自动续期凭证脚手架，并补充移动端核心结账流程巡检。",
      en: "Add auto-refreshing staging credentials plus automated mobile checkout smoke checks.",
    },
    author: "KENJI T.",
    votes: 7,
    voted: false,
  },
  {
    id: "st-7",
    lane: "next-sprint",
    tone: "mint",
    tag: { zh: "导出工作流", en: "EXPORT" },
    body: {
      zh: "支持一键将高票便签导出为 Markdown 行动清单并同步至迭代看板。",
      en: "Ship 1-click export of top-voted stickies into Markdown sprint action lists.",
    },
    author: "LIN SHU",
    votes: 6,
    voted: false,
  },
];

const LANE_META: Array<{
  id: RetroLane;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  defaultTone: MroStickyTone;
  badgeTone: "sun" | "danger" | "cobalt";
}> = [
  {
    id: "went-well",
    title: { zh: "做得好 · Went Well", en: "Went Well" },
    subtitle: { zh: "值得团队继续放大的工程与协作亮点", en: "Wins & rituals to double down on" },
    defaultTone: "sun",
    badgeTone: "sun",
  },
  {
    id: "friction",
    title: { zh: "阻碍摩擦 · Friction", en: "Friction" },
    subtitle: {
      zh: "拖慢交付节奏的工具、流程与环境卡点",
      en: "Bottlenecks, churn & tooling snags",
    },
    defaultTone: "coral",
    badgeTone: "danger",
  },
  {
    id: "next-sprint",
    title: { zh: "下个迭代 · Next Sprint", en: "Next Sprint" },
    subtitle: { zh: "已对齐负责人的高优先级改进实验", en: "Concrete experiments with owners" },
    defaultTone: "mint",
    badgeTone: "cobalt",
  },
];

const TONE_OPTIONS: Array<{
  id: MroStickyTone;
  zh: string;
  en: string;
  bgVar: string;
  borderVar: string;
}> = [
  {
    id: "sun",
    zh: "阳光黄",
    en: "Sun",
    bgVar: "var(--mro-sticky-sun-bg)",
    borderVar: "var(--mro-sticky-sun-border)",
  },
  {
    id: "mint",
    zh: "薄荷绿",
    en: "Mint",
    bgVar: "var(--mro-sticky-mint-bg)",
    borderVar: "var(--mro-sticky-mint-border)",
  },
  {
    id: "coral",
    zh: "珊瑚粉",
    en: "Coral",
    bgVar: "var(--mro-sticky-coral-bg)",
    borderVar: "var(--mro-sticky-coral-border)",
  },
  {
    id: "sky",
    zh: "天空蓝",
    en: "Sky",
    bgVar: "var(--mro-sticky-sky-bg)",
    borderVar: "var(--mro-sticky-sky-border)",
  },
];

export default function MiroWhiteboardWorkspace({ locale = "zh" }: { locale?: MroLocale }) {
  const isZh = locale === "zh";
  const [stickies, setStickies] = React.useState<RetroStickyItem[]>(INITIAL_STICKIES);
  const [activeTool, setActiveTool] = React.useState<CanvasTool>("sticky");
  const [showCursors, setShowCursors] = React.useState(true);
  const [showGrid, setShowGrid] = React.useState(true);
  const [zoom, setZoom] = React.useState(100);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [toneFilter, setToneFilter] = React.useState<"all" | MroStickyTone>("all");
  const [sortByVotes, setSortByVotes] = React.useState(true);
  const [composerLane, setComposerLane] = React.useState<RetroLane>("went-well");
  const [composerTone, setComposerTone] = React.useState<MroStickyTone>("sun");
  const [draftText, setDraftText] = React.useState("");
  const [draftError, setDraftError] = React.useState<string | undefined>(undefined);
  const [shareBanner, setShareBanner] = React.useState(false);
  const [timerEnded, setTimerEnded] = React.useState(false);

  const handleToggleVote = (id: string) => {
    setStickies((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              voted: !item.voted,
              votes: item.voted ? Math.max(0, item.votes - 1) : item.votes + 1,
            }
          : item
      )
    );
  };

  const handleRemoveSticky = (id: string) => {
    setStickies((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddSticky = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftText.trim();
    if (cleaned.length < 4) {
      setDraftError(
        isZh
          ? "便签内容至少需要 4 个字符，便于团队理解。"
          : "Enter at least 4 characters so teammates have context."
      );
      return;
    }
    setDraftError(undefined);
    const nextSticky: RetroStickyItem = {
      id: `st-${Date.now()}`,
      lane: composerLane,
      tone: composerTone,
      tag: { zh: "新提交", en: "NEW NOTE" },
      body: { zh: cleaned, en: cleaned },
      author: isZh ? "我 (主持)" : "YOU (HOST)",
      votes: 1,
      voted: true,
      isNew: true,
    };
    setStickies((prev) => [nextSticky, ...prev]);
    setDraftText("");
  };

  const visibleStickies = stickies.filter((item) => {
    if (toneFilter !== "all" && item.tone !== toneFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      return (
        item.body.zh.toLowerCase().includes(q) ||
        item.body.en.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.tag.zh.toLowerCase().includes(q) ||
        item.tag.en.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalVotes = stickies.reduce((sum, s) => sum + s.votes, 0);
  const myVotesUsed = stickies.filter((s) => s.voted).length;

  return (
    <div
      style={{
        backgroundColor: "var(--mro-bg)",
        color: "var(--mro-ink)",
        fontFamily: "var(--mro-font-sans)",
      }}
      className={`${showGrid ? "mro-dot-grid" : ""} min-h-full w-full overflow-x-hidden p-3.5 sm:p-5`}
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Detached Floating Toolbar Islands */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <MroFloatingToolbar
            ariaLabel={isZh ? "白板标题信息栏" : "Board identity bar"}
            className="min-w-0 flex-1 justify-between sm:flex-initial"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <BoardSparkMark compact locale={locale} />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h1
                    style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-display)" }}
                    className="truncate text-[14.5px] font-bold tracking-[-0.02em]"
                  >
                    {isZh ? "Q4 结账漏斗冲刺复盘" : "Q4 Checkout Sprint Retro"}
                  </h1>
                  <MroBadge tone="success">{isZh ? "实时同步" : "Live"}</MroBadge>
                </div>
                <div style={{ color: "var(--mro-ink-muted)" }} className="truncate text-[11px]">
                  {isZh
                    ? "BoardSpark · 迭代 #42 · 4 位协作者在线"
                    : "BoardSpark · Sprint #42 · 4 collaborators active"}
                </div>
              </div>
            </div>
          </MroFloatingToolbar>

          <MroFloatingToolbar
            ariaLabel={isZh ? "投票计时器与分享控制栏" : "Voting timer & share controls"}
          >
            <MroVotingTimer
              initialSeconds={270}
              locale={locale}
              onComplete={() => setTimerEnded(true)}
            />
            <MroButton
              variant="ghost"
              size="sm"
              active={showCursors}
              ariaPressed={showCursors}
              leftIcon={<MroIcon icon={showCursors ? Eye : EyeOff} size="xs" />}
              onClick={() => setShowCursors((v) => !v)}
            >
              {isZh ? "光标" : "Cursors"}
            </MroButton>
            <MroButton
              variant="primary"
              size="sm"
              leftIcon={<MroIcon icon={Share2} size="xs" />}
              onClick={() => setShareBanner(true)}
            >
              {isZh ? "邀请协作" : "Share"}
            </MroButton>
          </MroFloatingToolbar>
        </div>

        {shareBanner ? (
          <MroAlert
            tone="cobalt"
            title={
              isZh
                ? "白板协作链接已复制：boardspark.app/b/BSK-2026-48"
                : "Invite link copied: boardspark.app/b/BSK-2026-48"
            }
            action={
              <MroButton variant="ghost" size="sm" onClick={() => setShareBanner(false)}>
                {isZh ? "好的" : "Dismiss"}
              </MroButton>
            }
          >
            {isZh
              ? "受邀成员可直接以访客身份贴便签与参与圆点投票，无需注册账号。"
              : "Invited teammates can place stickies and cast dot votes instantly without sign-up."}
          </MroAlert>
        ) : null}

        {timerEnded ? (
          <MroAlert
            tone="sun"
            title={
              isZh
                ? "投票倒计时结束！已按票数高亮重点便签"
                : "Voting timer complete! Top stickies highlighted"
            }
            action={
              <MroButton variant="sun" size="sm" onClick={() => setTimerEnded(false)}>
                {isZh ? "开始讨论" : "Start Review"}
              </MroButton>
            }
          />
        ) : null}

        {/* Main Canvas Workspace Row: Left Floating Tool Rail + Composer & Agile Retro Lanes */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
          {/* Left Floating Tool Rail (Horizontal on mobile 390px, Vertical dock on desktop lg:) */}
          <MroFloatingToolbar
            orientation="horizontal"
            ariaLabel={isZh ? "白板左侧工具栏" : "Whiteboard tool rail"}
            className="shrink-0 lg:flex-col lg:px-1.5 lg:py-2"
          >
            {(
              [
                { id: "select", icon: MousePointer2, zh: "选择", en: "Select" },
                { id: "sticky", icon: StickyNote, zh: "便签", en: "Sticky" },
                { id: "frame", icon: Layers, zh: "泳道", en: "Frame" },
                { id: "connector", icon: GitCommitHorizontal, zh: "连线", en: "Link" },
                { id: "vote", icon: ThumbsUp, zh: "投票", en: "Vote" },
              ] as const
            ).map((tool) => (
              <MroButton
                key={tool.id}
                variant="ghost"
                size="sm"
                active={activeTool === tool.id}
                ariaPressed={activeTool === tool.id}
                ariaLabel={isZh ? tool.zh : tool.en}
                leftIcon={<MroIcon icon={tool.icon} size="sm" />}
                onClick={() => setActiveTool(tool.id)}
                className="lg:w-9 lg:px-0"
              >
                <span className="lg:hidden">{isZh ? tool.zh : tool.en}</span>
              </MroButton>
            ))}
          </MroFloatingToolbar>

          {/* Center Canvas Content */}
          <div className="min-w-0 flex-1 space-y-4">
            {/* Quick Sticky Composer + Search & Filter Dock */}
            <div
              style={{
                backgroundColor: "var(--mro-surface)",
                borderColor: "var(--mro-border)",
                borderRadius: "var(--mro-radius-md)",
                boxShadow: "var(--mro-shadow-card)",
              }}
              className="space-y-3 border p-3.5"
            >
              <form onSubmit={handleAddSticky} className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
                <div className="min-w-0 md:col-span-5">
                  <MroInput
                    id="mro-ws-composer"
                    value={draftText}
                    onChange={(val) => {
                      setDraftText(val);
                      if (draftError) setDraftError(undefined);
                    }}
                    placeholder={
                      isZh
                        ? "写下一条冲刺亮点、卡点或改进建议..."
                        : "Drop a sprint win, blocker, or next-sprint idea..."
                    }
                    leftIcon={<MroIcon icon={StickyNote} size="sm" />}
                    error={draftError}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-1.5 md:col-span-4">
                  <select
                    aria-label={isZh ? "选择复盘泳道" : "Select retro lane"}
                    value={composerLane}
                    onChange={(e) => {
                      const nextLane = e.target.value as RetroLane;
                      setComposerLane(nextLane);
                      const found = LANE_META.find((l) => l.id === nextLane);
                      if (found) setComposerTone(found.defaultTone);
                    }}
                    style={{
                      backgroundColor: "var(--mro-surface-inset)",
                      borderColor: "var(--mro-border)",
                      color: "var(--mro-ink)",
                      borderRadius: "var(--mro-radius-sm)",
                      height: "var(--mro-control-h)",
                    }}
                    className="mro-focus min-w-0 flex-1 border px-2.5 text-[12.5px] font-semibold"
                  >
                    {LANE_META.map((lane) => (
                      <option key={lane.id} value={lane.id}>
                        {isZh ? lane.title.zh : lane.title.en}
                      </option>
                    ))}
                  </select>

                  <div
                    className="flex items-center gap-1"
                    role="group"
                    aria-label={isZh ? "便签色盘" : "Sticky tone"}
                  >
                    {TONE_OPTIONS.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setComposerTone(t.id)}
                        aria-label={isZh ? t.zh : t.en}
                        aria-pressed={composerTone === t.id}
                        style={{
                          backgroundColor: t.bgVar,
                          borderColor: composerTone === t.id ? "var(--mro-primary)" : t.borderVar,
                          borderRadius: "var(--mro-radius-sticky)",
                          boxShadow:
                            composerTone === t.id ? "0 0 0 2px var(--mro-primary)" : "none",
                        }}
                        className="mro-ctrl mro-focus h-7 w-7 cursor-pointer border"
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-start md:col-span-3 md:justify-end">
                  <MroButton
                    type="submit"
                    variant="sun"
                    className="w-full md:w-auto"
                    leftIcon={<MroIcon icon={Plus} size="sm" />}
                  >
                    {isZh ? "贴到白板" : "Pin Sticky"}
                  </MroButton>
                </div>
              </form>

              {/* Filter & Search Row */}
              <div
                style={{ borderTopColor: "var(--mro-border)" }}
                className="flex flex-col gap-2.5 border-t pt-3 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <MroButton
                    variant="default"
                    size="sm"
                    active={toneFilter === "all"}
                    onClick={() => setToneFilter("all")}
                  >
                    {isZh ? "全部色系" : "All Tones"}
                  </MroButton>
                  {TONE_OPTIONS.map((t) => (
                    <MroButton
                      key={t.id}
                      variant="default"
                      size="sm"
                      active={toneFilter === t.id}
                      onClick={() => setToneFilter(t.id)}
                    >
                      <span
                        style={{
                          backgroundColor: t.bgVar,
                          borderColor: t.borderVar,
                          borderRadius: "3px",
                        }}
                        className="inline-block h-2.5 w-2.5 border"
                      />
                      <span>{isZh ? t.zh : t.en}</span>
                    </MroButton>
                  ))}
                  <MroButton
                    variant="ghost"
                    size="sm"
                    active={sortByVotes}
                    leftIcon={<MroIcon icon={ArrowUpDown} size="xs" />}
                    onClick={() => setSortByVotes((v) => !v)}
                  >
                    {sortByVotes
                      ? isZh
                        ? "按票数降序"
                        : "Top Voted"
                      : isZh
                        ? "按最新顺序"
                        : "Newest"}
                  </MroButton>
                </div>

                <div className="w-full md:w-56">
                  <MroInput
                    id="mro-ws-search"
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder={isZh ? "筛选便签或作者..." : "Filter stickies or author..."}
                    leftIcon={<MroIcon icon={Search} size="sm" />}
                  />
                </div>
              </div>
            </div>

            {/* Active Multiplayer Presence Ribbon */}
            {showCursors ? (
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <MroCursorPill
                    name={isZh ? "林舒" : "Lin Shu"}
                    roleLabel={isZh ? "做得好" : "Went Well"}
                    tone="violet"
                    drift
                  />
                  <MroCursorPill
                    name={isZh ? "健司" : "Kenji"}
                    roleLabel={isZh ? "阻碍摩擦" : "Friction"}
                    tone="teal"
                  />
                  <MroCursorPill
                    name={isZh ? "玛雅" : "Maya"}
                    roleLabel={isZh ? "下个迭代" : "Next Sprint"}
                    tone="coral"
                  />
                </div>
                <span
                  style={{ color: "var(--mro-ink-muted)", fontFamily: "var(--mro-font-mono)" }}
                  className="mro-tabular text-[11px] font-semibold"
                >
                  {isZh
                    ? `我的圆点票：${myVotesUsed} · 总票数：${totalVotes}`
                    : `My votes: ${myVotesUsed} · Total: ${totalVotes}`}
                </span>
              </div>
            ) : null}

            {/* Empty Filter State vs 3-Lane Agile Retro Canvas */}
            {visibleStickies.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--mro-surface)",
                  borderColor: "var(--mro-border)",
                  borderRadius: "var(--mro-radius-lg)",
                }}
                className="flex flex-col items-center justify-center gap-3 border py-12 text-center"
              >
                <div style={{ color: "var(--mro-ink)" }} className="text-[15px] font-bold">
                  {isZh ? "当前筛选条件下没有便签" : "No sticky notes match your current filter"}
                </div>
                <p style={{ color: "var(--mro-ink-muted)" }} className="max-w-sm text-[13px]">
                  {isZh
                    ? "清空搜索词或重置颜色筛选即可恢复全部复盘泳道内容。"
                    : "Reset your search or color filter to bring back all retro lane stickies."}
                </p>
                <MroButton
                  variant="primary"
                  size="sm"
                  leftIcon={<MroIcon icon={RotateCcw} size="xs" />}
                  onClick={() => {
                    setSearchQuery("");
                    setToneFilter("all");
                  }}
                >
                  {isZh ? "重置画布筛选" : "Reset Canvas Filters"}
                </MroButton>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {LANE_META.map((lane) => {
                  const laneItems = visibleStickies
                    .filter((item) => item.lane === lane.id)
                    .sort((a, b) => (sortByVotes ? b.votes - a.votes : 0));
                  const laneVotes = laneItems.reduce((sum, s) => sum + s.votes, 0);

                  return (
                    <section
                      key={lane.id}
                      style={{
                        backgroundColor: "var(--mro-surface)",
                        borderColor: "var(--mro-border)",
                        borderRadius: "var(--mro-radius-lg)",
                        boxShadow: "var(--mro-shadow-card)",
                      }}
                      className="flex min-w-0 flex-col gap-3 border p-4"
                    >
                      <header
                        style={{ borderBottomColor: "var(--mro-border)" }}
                        className="flex items-start justify-between gap-2 border-b pb-3"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <h2
                            style={{
                              color: "var(--mro-ink)",
                              fontFamily: "var(--mro-font-display)",
                            }}
                            className="truncate text-[15.5px] font-bold"
                          >
                            {isZh ? lane.title.zh : lane.title.en}
                          </h2>
                          <p style={{ color: "var(--mro-ink-muted)" }} className="text-[11.5px]">
                            {isZh ? lane.subtitle.zh : lane.subtitle.en}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <MroBadge tone={lane.badgeTone}>
                            <span
                              style={{ fontFamily: "var(--mro-font-mono)" }}
                              className="mro-tabular"
                            >
                              {laneItems.length}
                            </span>
                          </MroBadge>
                          <MroBadge tone="neutral">
                            <span
                              style={{ fontFamily: "var(--mro-font-mono)" }}
                              className="mro-tabular"
                            >
                              +{laneVotes}
                            </span>
                          </MroBadge>
                        </div>
                      </header>

                      <div className="flex min-w-0 flex-1 flex-col gap-3">
                        {laneItems.length === 0 ? (
                          <div
                            style={{
                              borderColor: "var(--mro-border)",
                              color: "var(--mro-ink-muted)",
                              borderRadius: "var(--mro-radius-sm)",
                            }}
                            className="border border-dashed px-3 py-6 text-center text-[12px]"
                          >
                            {isZh ? "该泳道暂无匹配便签" : "No matching stickies in this lane"}
                          </div>
                        ) : (
                          laneItems.map((note) => (
                            <MroStickyNote
                              key={note.id}
                              tone={note.tone}
                              tag={isZh ? note.tag.zh : note.tag.en}
                              body={isZh ? note.body.zh : note.body.en}
                              author={note.author}
                              votes={note.votes}
                              voted={note.voted}
                              isNew={note.isNew}
                              locale={locale}
                              onVote={() => handleToggleVote(note.id)}
                              onRemove={() => handleRemoveSticky(note.id)}
                            />
                          ))
                        )}
                      </div>

                      <MroButton
                        variant="ghost"
                        size="sm"
                        leftIcon={<MroIcon icon={Plus} size="xs" />}
                        onClick={() => {
                          setComposerLane(lane.id);
                          setComposerTone(lane.defaultTone);
                          const inputEl = document.getElementById("mro-ws-composer");
                          inputEl?.focus();
                        }}
                        className="w-full justify-start"
                      >
                        {isZh ? "在此泳道添加便签" : "Add sticky to lane"}
                      </MroButton>
                    </section>
                  );
                })}
              </div>
            )}

            {/* Bottom Floating Zoom, Grid & Status Island */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div style={{ color: "var(--mro-ink-muted)" }} className="text-[11.5px] font-medium">
                {isZh
                  ? `当前激活工具：${activeTool.toUpperCase()} · 双击便签右下角可随时增减圆点票`
                  : `Active tool: ${activeTool.toUpperCase()} · Click any sticky badge to toggle dot votes`}
              </div>

              <MroFloatingToolbar
                ariaLabel={isZh ? "画布缩放与网格控制" : "Canvas zoom & grid controls"}
              >
                <MroButton
                  variant="ghost"
                  size="sm"
                  active={showGrid}
                  ariaPressed={showGrid}
                  leftIcon={<MroIcon icon={Grid} size="xs" />}
                  onClick={() => setShowGrid((v) => !v)}
                >
                  {isZh ? "点阵" : "Grid"}
                </MroButton>
                <span style={{ backgroundColor: "var(--mro-border)" }} className="h-4 w-[1px]" />
                <MroButton
                  variant="ghost"
                  size="sm"
                  ariaLabel={isZh ? "缩小画布" : "Zoom out"}
                  leftIcon={<MroIcon icon={zoom <= 75 ? Minus : ZoomOut} size="xs" />}
                  disabled={zoom <= 75}
                  onClick={() => setZoom((z) => Math.max(75, z - 25))}
                />
                <span
                  style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-mono)" }}
                  className="mro-tabular min-w-[44px] text-center text-[12px] font-bold"
                >
                  {zoom}%
                </span>
                <MroButton
                  variant="ghost"
                  size="sm"
                  ariaLabel={isZh ? "放大画布" : "Zoom in"}
                  leftIcon={<MroIcon icon={ZoomIn} size="xs" />}
                  disabled={zoom >= 150}
                  onClick={() => setZoom((z) => Math.min(150, z + 25))}
                />
              </MroFloatingToolbar>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
