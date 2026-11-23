import {
  ArrowRight,
  CheckCircle2,
  Compass,
  GitBranch,
  Layers,
  LayoutGrid,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  StickyNote,
  Users,
  Zap,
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
  MroSectionHeader,
  MroStickyNote,
  type MroLocale,
  type MroStickyTone,
} from "../primitives";

type TemplateCategory = "all" | "retro" | "journey" | "architecture" | "brainstorm";

interface WorkshopTemplate {
  id: string;
  category: Exclude<TemplateCategory, "all">;
  tone: MroStickyTone;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  duration: { zh: string; en: string };
  participants: string;
  stickers: number;
}

const TEMPLATES: WorkshopTemplate[] = [
  {
    id: "tpl-retro-3lane",
    category: "retro",
    tone: "sun",
    title: { zh: "敏捷冲刺三泳道复盘", en: "3-Lane Agile Sprint Retro" },
    summary: {
      zh: "内置做得好 / 阻碍摩擦 / 下个迭代三栏框架、5 分钟投票计时器与圆点投票聚合。",
      en: "Pre-wired Went Well / Friction / Next Sprint lanes with 5-min voting timer and dot-vote clustering.",
    },
    duration: { zh: "25 分钟", en: "25 min" },
    participants: "6–18",
    stickers: 24,
  },
  {
    id: "tpl-journey-map",
    category: "journey",
    tone: "sky",
    title: { zh: "端到端用户旅程地图", en: "End-to-End Customer Journey Map" },
    summary: {
      zh: "横跨发现、试用、首次留存与复购触点，快速标注情绪曲线与研发机会便签。",
      en: "Map discovery, activation, retention, and expansion stages with sentiment pins and opportunity stickies.",
    },
    duration: { zh: "45 分钟", en: "45 min" },
    participants: "4–12",
    stickers: 36,
  },
  {
    id: "tpl-service-arch",
    category: "architecture",
    tone: "mint",
    title: { zh: "分布式服务拓扑与事件风暴", en: "Event Storming & Service Topology" },
    summary: {
      zh: "正交连线与四色领域事件便签模板，帮助后端与前端团队同步边界上下文。",
      en: "Orthogonal connectors and 4-tone domain-event stickies aligning backend and frontend boundaries.",
    },
    duration: { zh: "60 分钟", en: "60 min" },
    participants: "5–14",
    stickers: 42,
  },
  {
    id: "tpl-crazy-eights",
    category: "brainstorm",
    tone: "coral",
    title: { zh: "疯狂八分钟头脑风暴墙", en: "Rapid 8-Minute Ideation Wall" },
    summary: {
      zh: "高节奏静音发散 + 匿名圆点投票收敛，防止会议被少数高声量意见主导。",
      en: "Silent time-boxed divergence paired with anonymous dot voting to surface quiet high-leverage ideas.",
    },
    duration: { zh: "20 分钟", en: "20 min" },
    participants: "3–24",
    stickers: 32,
  },
  {
    id: "tpl-quarterly-pi",
    category: "retro",
    tone: "mint",
    title: { zh: "跨团队季度依赖规划板", en: "Quarterly Dependency Planning Board" },
    summary: {
      zh: "按双周冲刺列对齐跨小组交付里程碑，用珊瑚粉风险便签提前暴露阻塞项。",
      en: "Align cross-squad milestones across sprint columns and flag critical blockers in Coral Rose.",
    },
    duration: { zh: "50 分钟", en: "50 min" },
    participants: "10–30",
    stickers: 48,
  },
  {
    id: "tpl-design-crit",
    category: "brainstorm",
    tone: "sun",
    title: { zh: "异步设计走查与批注画廊", en: "Async Design Critique Gallery" },
    summary: {
      zh: "无需拉通全员会议，用阳光黄亮点便签与天空蓝追问便签直接落点评审。",
      en: "Skip marathon review calls by pinning Sun Yellow praise and Sky Ice questions directly on frames.",
    },
    duration: { zh: "异步 24h", en: "Async 24h" },
    participants: "4–16",
    stickers: 18,
  },
];

export default function MiroWhiteboardLanding({ locale = "zh" }: { locale?: MroLocale }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<TemplateCategory>("all");
  const [search, setSearch] = React.useState("");
  const [heroVotes, setHeroVotes] = React.useState({ a: 8, b: 5, c: 4 });
  const [heroVoted, setHeroVoted] = React.useState({ a: true, b: false, c: false });
  const [launchedTemplate, setLaunchedTemplate] = React.useState<string | null>(null);
  const [launchingId, setLaunchingId] = React.useState<string | null>(null);

  const filteredTemplates = TEMPLATES.filter((t) => {
    if (category !== "all" && t.category !== category) return false;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      return (
        t.title.zh.toLowerCase().includes(q) ||
        t.title.en.toLowerCase().includes(q) ||
        t.summary.zh.toLowerCase().includes(q) ||
        t.summary.en.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleLaunch = (tpl: WorkshopTemplate) => {
    setLaunchingId(tpl.id);
    window.setTimeout(() => {
      setLaunchingId(null);
      setLaunchedTemplate(isZh ? tpl.title.zh : tpl.title.en);
    }, 450);
  };

  const toggleHeroVote = (key: "a" | "b" | "c") => {
    setHeroVoted((prev) => {
      const next = !prev[key];
      setHeroVotes((counts) => ({
        ...counts,
        [key]: next ? counts[key] + 1 : Math.max(0, counts[key] - 1),
      }));
      return { ...prev, [key]: next };
    });
  };

  return (
    <div
      style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-sans)" }}
      className="mro-dot-grid min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Floating Navigation Bar */}
        <MroFloatingToolbar
          ariaLabel={isZh ? "板火协作白板主导航" : "BoardSpark Canvas navigation"}
          className="justify-between px-3.5 py-2.5"
        >
          <BoardSparkMark
            locale={locale}
            subtitle={isZh ? "多人实时点阵白板平台" : "Multiplayer Dot-Grid Whiteboard"}
          />
          <div className="flex flex-wrap items-center gap-2">
            <MroBadge tone="success">
              <span
                style={{ backgroundColor: "var(--mro-success)" }}
                className="mro-timer-dot inline-block h-1.5 w-1.5 rounded-full"
              />
              <span>{isZh ? "1,420 个工作坊在线" : "1,420 live workshops"}</span>
            </MroBadge>
            <MroButton
              variant="sun"
              size="sm"
              leftIcon={<MroIcon icon={Plus} size="xs" />}
              onClick={() =>
                setLaunchedTemplate(isZh ? "空白点阵白板 #409" : "Blank Dot-Grid Canvas #409")
              }
            >
              {isZh ? "新建白板" : "New Canvas"}
            </MroButton>
            <MroButton
              variant="primary"
              size="sm"
              rightIcon={<MroIcon icon={ArrowRight} size="xs" />}
              onClick={() => handleLaunch(TEMPLATES[0])}
            >
              {isZh ? "启动复盘模板" : "Launch Retro"}
            </MroButton>
          </div>
        </MroFloatingToolbar>

        {launchedTemplate ? (
          <MroAlert
            tone="success"
            title={
              isZh
                ? `已就绪：正在点阵画布中打开「${launchedTemplate}」`
                : `Workspace Ready: "${launchedTemplate}" created on dot-grid canvas`
            }
            action={
              <MroButton variant="ghost" size="sm" onClick={() => setLaunchedTemplate(null)}>
                {isZh ? "关闭提示" : "Dismiss"}
              </MroButton>
            }
          >
            {isZh
              ? "已自动开启 20px 点阵吸附与 5 分钟投票计时器，随时可复制链接邀请团队加入。"
              : "20px dot-grid snapping and 5-minute voting timer pre-configured for multiplayer join."}
          </MroAlert>
        ) : null}

        {/* Hero Section: Workshop Thesis + Interactive Mini Dot-Grid Board */}
        <section
          style={{
            backgroundColor: "var(--mro-surface)",
            borderColor: "var(--mro-border)",
            borderRadius: "var(--mro-radius-lg)",
            boxShadow: "var(--mro-shadow-card)",
          }}
          className="grid grid-cols-1 gap-6 border p-5 lg:grid-cols-12 lg:p-7"
        >
          <div className="flex min-w-0 flex-col justify-between space-y-5 lg:col-span-6">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <MroBadge tone="sun">
                  <MroIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "板火协作白板 v4.2" : "BoardSpark Canvas v4.2"}</span>
                </MroBadge>
                <MroBadge tone="cobalt">
                  {isZh ? "零延迟多人圆点投票" : "Zero-Lag Dot Voting"}
                </MroBadge>
              </div>

              <h1
                style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-display)" }}
                className="mro-display text-[28px] font-extrabold sm:text-[36px]"
              >
                {isZh
                  ? "把混乱的灵光一闪，贴成清晰共识的无限点阵白板。"
                  : "Turn messy team ideas into crisp consensus on one infinite dot-grid canvas."}
              </h1>

              <p
                style={{ color: "var(--mro-ink-secondary)" }}
                className="max-w-prose text-[14.5px] leading-[1.68]"
              >
                {isZh
                  ? "告别沉重表单与无休止会议纪要。在 BoardSpark 点阵白板上，产品、设计与工程团队用四色便签同步发散、计时圆点投票收敛，直接沉淀可执行迭代方案。"
                  : "Leave rigid spreadsheets behind. On BoardSpark Canvas, product, design, and engineering squads diverge with 4-tone sticky notes, run timed dot voting, and lock next-sprint actions together."}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <MroButton
                  variant="primary"
                  size="lg"
                  leftIcon={<MroIcon icon={Zap} size="sm" />}
                  onClick={() => handleLaunch(TEMPLATES[0])}
                >
                  {isZh ? "免费开启冲刺复盘板" : "Start Sprint Retro Free"}
                </MroButton>
                <MroButton
                  variant="sun"
                  size="lg"
                  leftIcon={<MroIcon icon={StickyNote} size="sm" />}
                  onClick={() => toggleHeroVote("a")}
                >
                  {isZh ? "给右侧阳光黄便签 +1 票" : "Dot-Vote Sun Sticky (+1)"}
                </MroButton>
              </div>

              <div className="grid grid-cols-3 gap-2.5 pt-1">
                {[
                  { val: "12ms", zh: "多端同步延迟", en: "CRDT Sync" },
                  { val: "12.87:1", zh: "阳光黄 AAA 对比", en: "Sun Yellow AAA" },
                  { val: "80+", zh: "内置工作坊模板", en: "Workshop Kits" },
                ].map((stat) => (
                  <div
                    key={stat.val}
                    style={{
                      backgroundColor: "var(--mro-surface-inset)",
                      borderColor: "var(--mro-border)",
                      borderRadius: "var(--mro-radius-sm)",
                    }}
                    className="min-w-0 border px-3 py-2"
                  >
                    <div
                      style={{
                        color: "var(--mro-primary-ink)",
                        fontFamily: "var(--mro-font-mono)",
                      }}
                      className="mro-tabular text-[15px] font-bold sm:text-[17px]"
                    >
                      {stat.val}
                    </div>
                    <div
                      style={{ color: "var(--mro-ink-muted)" }}
                      className="truncate text-[11px] font-medium"
                    >
                      {isZh ? stat.zh : stat.en}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live Interactive Mini Whiteboard Preview */}
          <div
            style={{
              borderColor: "var(--mro-border)",
              borderRadius: "var(--mro-radius-md)",
            }}
            className="mro-dot-grid relative flex min-w-0 flex-col justify-between gap-3 border p-4 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <MroCursorPill
                  name={isZh ? "林舒" : "Lin"}
                  roleLabel={isZh ? "主持" : "Host"}
                  tone="violet"
                  drift
                />
                <MroCursorPill name={isZh ? "健司" : "Kenji"} tone="teal" />
              </div>
              <span
                style={{
                  backgroundColor: "var(--mro-surface)",
                  borderColor: "var(--mro-border)",
                  color: "var(--mro-ink-muted)",
                  fontFamily: "var(--mro-font-mono)",
                  borderRadius: "var(--mro-radius-pill)",
                }}
                className="mro-tabular border px-2.5 py-0.5 text-[11px] font-semibold"
              >
                LIVE · 100%
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <MroStickyNote
                tone="sun"
                tag={isZh ? "亮点 · WENT WELL" : "WENT WELL"}
                body={
                  isZh
                    ? "用点阵画布做跨国需求评审，文档来回沟通次数减少 60%。"
                    : "Visual dot-grid reviews cut cross-timezone spec back-and-forth by 60%."
                }
                author="LIN SHU"
                votes={heroVotes.a}
                voted={heroVoted.a}
                onVote={() => toggleHeroVote("a")}
                locale={locale}
              />
              <MroStickyNote
                tone="mint"
                tag={isZh ? "行动 · NEXT SPRINT" : "NEXT SPRINT"}
                body={
                  isZh
                    ? "为所有新入职同学预设一套 15 分钟自助板火白板演练模板。"
                    : "Ship a self-guided 15-minute BoardSpark onboarding kit for new hires."
                }
                author="KENJI T."
                votes={heroVotes.b}
                voted={heroVoted.b}
                onVote={() => toggleHeroVote("b")}
                locale={locale}
              />
            </div>

            {/* Orthogonal Connector Hint + Coral Sticky */}
            <div className="flex items-center gap-2 px-1">
              <span
                style={{ backgroundColor: "var(--mro-connector)" }}
                className="h-[1.5px] flex-1"
              />
              <MroBadge tone="cobalt">
                {isZh ? "正交连线 · 根因关联" : "CONNECTOR · LINKED"}
              </MroBadge>
              <span
                style={{ backgroundColor: "var(--mro-connector)" }}
                className="h-[1.5px] flex-1"
              />
            </div>

            <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-12">
              <div className="min-w-0 sm:col-span-8">
                <MroStickyNote
                  tone="coral"
                  tag={isZh ? "摩擦 · FRICTION" : "FRICTION"}
                  body={
                    isZh
                      ? "回归测试环境脚本偶发超时，需要拆分自动化用例并发池。"
                      : "Regression suite occasionally times out; split parallel worker pools."
                  }
                  author="MAYA R."
                  votes={heroVotes.c}
                  voted={heroVoted.c}
                  onVote={() => toggleHeroVote("c")}
                  locale={locale}
                />
              </div>
              <div className="flex justify-end sm:col-span-4">
                <MroCursorPill
                  name={isZh ? "玛雅" : "Maya"}
                  roleLabel={isZh ? "投票中" : "Voting"}
                  tone="coral"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Workshop Template Gallery */}
        <section
          style={{
            backgroundColor: "var(--mro-surface)",
            borderColor: "var(--mro-border)",
            borderRadius: "var(--mro-radius-lg)",
            boxShadow: "var(--mro-shadow-card)",
          }}
          className="space-y-4 border p-5"
        >
          <MroSectionHeader
            eyebrow={isZh ? "工作坊模板库" : "WORKSHOP TEMPLATE GALLERY"}
            title={
              isZh
                ? "挑一块成熟框架，30 秒开启高效共创"
                : "Pick a proven spatial frame, collaborate in 30 seconds"
            }
            action={
              <MroBadge tone="neutral">
                {isZh
                  ? `共 ${filteredTemplates.length} 个模板`
                  : `${filteredTemplates.length} templates`}
              </MroBadge>
            }
          />

          {/* Filter Chips & Live Search */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", icon: LayoutGrid, zh: "全部", en: "All" },
                  { id: "retro", icon: CheckCircle2, zh: "敏捷复盘", en: "Agile Retro" },
                  { id: "journey", icon: Compass, zh: "用户旅程", en: "Journey Map" },
                  { id: "architecture", icon: GitBranch, zh: "架构拓扑", en: "Architecture" },
                  { id: "brainstorm", icon: Layers, zh: "头脑风暴", en: "Brainstorm" },
                ] as const
              ).map((tab) => (
                <MroButton
                  key={tab.id}
                  variant="default"
                  size="sm"
                  active={category === tab.id}
                  ariaPressed={category === tab.id}
                  leftIcon={<MroIcon icon={tab.icon} size="xs" />}
                  onClick={() => setCategory(tab.id)}
                >
                  {isZh ? tab.zh : tab.en}
                </MroButton>
              ))}
            </div>

            <div className="w-full md:w-64">
              <MroInput
                id="mro-landing-search"
                value={search}
                onChange={setSearch}
                placeholder={isZh ? "搜索复盘、旅程、架构..." : "Search retro, journey, arch..."}
                leftIcon={<MroIcon icon={Search} size="sm" />}
              />
            </div>
          </div>

          {filteredTemplates.length === 0 ? (
            <div
              style={{
                borderColor: "var(--mro-border)",
                borderRadius: "var(--mro-radius-md)",
              }}
              className="mro-dot-grid flex flex-col items-center justify-center gap-3 border py-10 text-center"
            >
              <div style={{ color: "var(--mro-ink)" }} className="text-[14px] font-bold">
                {isZh ? "没有找到匹配的工作坊模板" : "No workshop templates match your filter"}
              </div>
              <MroButton
                variant="primary"
                size="sm"
                leftIcon={<MroIcon icon={RotateCcw} size="xs" />}
                onClick={() => {
                  setCategory("all");
                  setSearch("");
                }}
              >
                {isZh ? "重置筛选条件" : "Reset Template Filters"}
              </MroButton>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.map((tpl) => {
                const previewBg = {
                  sun: "var(--mro-sticky-sun-bg)",
                  mint: "var(--mro-sticky-mint-bg)",
                  coral: "var(--mro-sticky-coral-bg)",
                  sky: "var(--mro-sticky-sky-bg)",
                }[tpl.tone];
                const previewBorder = {
                  sun: "var(--mro-sticky-sun-border)",
                  mint: "var(--mro-sticky-mint-border)",
                  coral: "var(--mro-sticky-coral-border)",
                  sky: "var(--mro-sticky-sky-border)",
                }[tpl.tone];
                const previewInk = {
                  sun: "var(--mro-sticky-sun-ink)",
                  mint: "var(--mro-sticky-mint-ink)",
                  coral: "var(--mro-sticky-coral-ink)",
                  sky: "var(--mro-sticky-sky-ink)",
                }[tpl.tone];

                return (
                  <article
                    key={tpl.id}
                    style={{
                      backgroundColor: "var(--mro-surface-inset)",
                      borderColor: "var(--mro-border)",
                      borderRadius: "var(--mro-radius-md)",
                    }}
                    className="flex min-w-0 flex-col justify-between gap-3.5 border p-4"
                  >
                    <div className="space-y-3">
                      <div
                        style={{
                          borderColor: "var(--mro-border)",
                          borderRadius: "var(--mro-radius-sm)",
                        }}
                        className="mro-dot-grid flex items-center justify-between gap-2 border p-3"
                      >
                        <div
                          style={{
                            backgroundColor: previewBg,
                            borderColor: previewBorder,
                            color: previewInk,
                            borderRadius: "var(--mro-radius-sticky)",
                          }}
                          className="border px-2.5 py-1.5 text-[11px] font-bold"
                        >
                          {tpl.stickers} {isZh ? "张便签位" : "stickies"}
                        </div>
                        <span
                          style={{
                            color: "var(--mro-ink-muted)",
                            fontFamily: "var(--mro-font-mono)",
                          }}
                          className="mro-tabular inline-flex items-center gap-1 text-[11px] font-semibold"
                        >
                          <MroIcon icon={Users} size="xs" />
                          {tpl.participants}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3
                          style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-display)" }}
                          className="text-[15.5px] font-bold"
                        >
                          {isZh ? tpl.title.zh : tpl.title.en}
                        </h3>
                        <p
                          style={{ color: "var(--mro-ink-secondary)" }}
                          className="text-[12.5px] leading-relaxed"
                        >
                          {isZh ? tpl.summary.zh : tpl.summary.en}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <MroBadge tone="neutral">{isZh ? tpl.duration.zh : tpl.duration.en}</MroBadge>
                      <MroButton
                        variant="primary"
                        size="sm"
                        loading={launchingId === tpl.id}
                        rightIcon={<MroIcon icon={ArrowRight} size="xs" />}
                        onClick={() => handleLaunch(tpl)}
                      >
                        {isZh ? "使用模板" : "Use Template"}
                      </MroButton>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
