import {
  ArrowRight,
  ChevronRight,
  Command,
  GitPullRequest,
  Layers,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  LinearApertureMark,
  LinearButton,
  LinearIcon,
  LinearKbd,
  LinearPriorityIcon,
  LinearStatusIcon,
  LinearTag,
  type LinearIssueStatus,
  type LinearLocale,
  type LinearPriority,
} from "../primitives";

const COPY = {
  zh: {
    brand: "Orbit",
    nav: ["产品", "方法论", "更新日志", "客户", "定价"],
    login: "登录",
    signup: "立即开始",
    releasePill: "v2.8 发布 · 亚毫秒级本地同步引擎",
    headline: "为高密度工程团队打造的软件研发系统。",
    subhead:
      "专为速度与专注而设计。从路线图规划、周期冲刺到 ⌘K 键盘分流，每一帧都在黑曜石级精密秩序中即时响应。",
    ctaStart: "开始构建",
    ctaChangelog: "阅读 v2.8 变更日志",
    stageTitle: "Orbit / Core Engine · Cycle 24",
    stageHint: "点击任意状态图标即可原地流转",
    stageIssues: [
      {
        id: "ORB-412",
        title: "将本地同步引擎增量快照耗时降至 18ms 以内",
        status: "in-progress" as LinearIssueStatus,
        priority: "urgent" as LinearPriority,
        tag: "Performance",
        tone: "indigo" as const,
      },
      {
        id: "ORB-409",
        title: "为 ⌘K 命令面板补齐模糊拼音与快捷键跳转",
        status: "done" as LinearIssueStatus,
        priority: "high" as LinearPriority,
        tag: "Command",
        tone: "green" as const,
      },
      {
        id: "ORB-405",
        title: "支持跨团队项目依赖图与里程碑关键路径追踪",
        status: "todo" as LinearIssueStatus,
        priority: "medium" as LinearPriority,
        tag: "Roadmap",
        tone: "blue" as const,
      },
      {
        id: "ORB-398",
        title: "自动关联 GitHub PR 合并事件至对应 Cycle 燃尽图",
        status: "backlog" as LinearIssueStatus,
        priority: "low" as LinearPriority,
        tag: "Git Sync",
        tone: "amber" as const,
      },
    ],
    bentoTitle: "为速度与精度而生的架构",
    bentoVelocity: {
      eyebrow: "Cycles · 周期冲刺",
      title: "实时燃尽轨迹，一眼看清交付节奏",
      body: "无需手动拉表。任务关闭与 PR 合并在 50ms 内自动推进当前 Cycle 进度曲线。",
      stat: "78% 已完成 · 剩余 3 天",
    },
    bentoKeyboard: {
      eyebrow: "Keyboard-First · 键盘优先",
      title: "双手不离键盘完成全部流转",
      body: "按下 ⌘K 唤起全局指令，C 秒建任务，L 贴标签，高频分流操作全部触手可及。",
      rows: [
        { label: "打开全局命令面板", kbd: "⌘K" },
        { label: "新建当前团队 Issue", kbd: "C" },
        { label: "指派给自己", kbd: "I" },
      ],
    },
    bentoSync: {
      eyebrow: "Local-First · 本地同步引擎",
      title: "零加载转圈，50ms 端到端一致性",
      body: "本地 IndexedDB 增量图谱驱动界面，切换视图与筛选数千条 Issue 如原生应用般顺滑。",
      metrics: [
        { k: "P95 视图切换", v: "11ms" },
        { k: "增量同步延迟", v: "18ms" },
        { k: "离线恢复", v: "100%" },
      ],
    },
  },
  en: {
    brand: "Orbit",
    nav: ["Product", "Method", "Changelog", "Customers", "Pricing"],
    login: "Log in",
    signup: "Sign up",
    releasePill: "Release v2.8 · Sub-20ms Local Sync Engine",
    headline: "Purpose-built for modern product development.",
    subhead:
      "Meet the system for high-velocity engineering teams. Streamline issues, cycles, and roadmaps with keyboard-first precision and zero visual noise.",
    ctaStart: "Start building",
    ctaChangelog: "Read v2.8 changelog",
    stageTitle: "Orbit / Core Engine · Cycle 24",
    stageHint: "Click any status ring to cycle state live",
    stageIssues: [
      {
        id: "ORB-412",
        title: "Cut incremental sync engine snapshot latency below 18ms",
        status: "in-progress" as LinearIssueStatus,
        priority: "urgent" as LinearPriority,
        tag: "Performance",
        tone: "indigo" as const,
      },
      {
        id: "ORB-409",
        title: "Ship fuzzy ranking and instant jump shortcuts in ⌘K palette",
        status: "done" as LinearIssueStatus,
        priority: "high" as LinearPriority,
        tag: "Command",
        tone: "green" as const,
      },
      {
        id: "ORB-405",
        title: "Add cross-team project dependency graph and critical path milestones",
        status: "todo" as LinearIssueStatus,
        priority: "medium" as LinearPriority,
        tag: "Roadmap",
        tone: "blue" as const,
      },
      {
        id: "ORB-398",
        title: "Link GitHub PR merge webhooks straight to active cycle scope",
        status: "backlog" as LinearIssueStatus,
        priority: "low" as LinearPriority,
        tag: "Git Sync",
        tone: "amber" as const,
      },
    ],
    bentoTitle: "Engineered for speed and clarity",
    bentoVelocity: {
      eyebrow: "Cycles · Velocity",
      title: "Build momentum with live cycle curves",
      body: "No manual spreadsheets. Merged PRs and completed issues update team velocity within 50ms.",
      stat: "78% completed · 3d left",
    },
    bentoKeyboard: {
      eyebrow: "Keyboard-First · Ergonomics",
      title: "Every action within a single keystroke",
      body: "Hit ⌘K for global commands, C to capture issues, and L to tag—keeping every triage flow under your fingertips.",
      rows: [
        { label: "Open Command Palette", kbd: "⌘K" },
        { label: "Create team issue", kbd: "C" },
        { label: "Assign to me", kbd: "I" },
      ],
    },
    bentoSync: {
      eyebrow: "Local-First · Sync Architecture",
      title: "Zero spinners. Instantaneous filtering.",
      body: "A local graph cache keeps thousands of issues searchable and filterable at native frame rates.",
      metrics: [
        { k: "P95 View Switch", v: "11ms" },
        { k: "Delta Sync", v: "18ms" },
        { k: "Offline Ready", v: "100%" },
      ],
    },
  },
} as const;

const CYCLE_ORDER: LinearIssueStatus[] = ["backlog", "todo", "in-progress", "done"];

export default function LinearLandingExample({ locale = "zh" }: { locale?: LinearLocale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";
  const [statuses, setStatuses] = React.useState<Record<string, LinearIssueStatus>>({
    "ORB-412": "in-progress",
    "ORB-409": "done",
    "ORB-405": "todo",
    "ORB-398": "backlog",
  });
  const [stageFilter, setStageFilter] = React.useState<"all" | "active" | "done">("all");
  const [quickQuery, setQuickQuery] = React.useState("");

  const cycleStatus = (id: string) => {
    setStatuses((prev) => {
      const cur = prev[id] ?? "todo";
      const next = CYCLE_ORDER[(CYCLE_ORDER.indexOf(cur) + 1) % CYCLE_ORDER.length];
      return { ...prev, [id]: next };
    });
  };

  const visibleIssues = t.stageIssues.filter((issue) => {
    const st = statuses[issue.id] ?? issue.status;
    if (stageFilter === "active" && st === "done") return false;
    if (stageFilter === "done" && st !== "done") return false;
    if (quickQuery.trim()) {
      const q = quickQuery.trim().toLowerCase();
      return (
        issue.id.toLowerCase().includes(q) ||
        issue.title.toLowerCase().includes(q) ||
        issue.tag.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div
      style={{
        backgroundColor: "var(--lin-bg)",
        color: "var(--lin-ink)",
      }}
      className="lin-root-type min-h-full"
    >
      {/* Translucent Obsidian Global Header */}
      <header
        style={{
          backgroundColor: "var(--lin-header-bg)",
          borderColor: "var(--lin-border)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
        className="sticky top-0 z-20 border-b px-4 sm:px-8"
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <LinearApertureMark className="h-5 w-5 text-[var(--lin-ink)]" />
            <span style={{ fontWeight: 590 }} className="text-sm tracking-[-0.015em]">
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            {t.nav.map((item) => (
              <button
                key={item}
                type="button"
                className="lin-micro text-[13px] text-[var(--lin-ink-muted)] hover:text-[var(--lin-ink)]"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LinearButton variant="ghost" size="xs" className="hidden sm:inline-flex">
              {t.login}
            </LinearButton>
            <LinearButton variant="chalk" size="xs" pill>
              {t.signup}
            </LinearButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-8 sm:py-16">
        {/* Monochrome Obsidian Hero (Inter Display Optical Register) */}
        <section className="space-y-6">
          <div
            style={{
              backgroundColor: "var(--lin-bg-translucent)",
              borderColor: "var(--lin-border)",
            }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border px-3 py-1 text-xs text-[var(--lin-ink-secondary)]"
          >
            <span
              style={{ backgroundColor: "var(--lin-indigo-bright)" }}
              className="h-1.5 w-1.5 shrink-0 rounded-full"
            />
            <span className="truncate">{t.releasePill}</span>
            <ChevronRight size={13} className="shrink-0 text-[var(--lin-ink-muted)]" />
          </div>

          <h1
            style={{ fontWeight: 510 }}
            className="lin-display max-w-[18ch] text-3xl leading-[1.08] tracking-[-0.028em] sm:text-5xl lg:text-[60px]"
          >
            {t.headline}
          </h1>

          <p className="max-w-[54ch] text-[15px] leading-relaxed text-[var(--lin-ink-muted)] sm:text-[17px]">
            {t.subhead}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <LinearButton variant="chalk" size="md" pill>
              <span>{t.ctaStart}</span>
              <LinearIcon icon={ArrowRight} size="sm" />
            </LinearButton>
            <LinearButton variant="surface" size="md" pill>
              <LinearIcon icon={Sparkles} size="sm" className="text-[var(--lin-indigo-bright)]" />
              <span>{t.ctaChangelog}</span>
            </LinearButton>
          </div>
        </section>

        {/* Interactive Framed Obsidian Issue Stage */}
        <section
          style={{ backgroundColor: "var(--lin-bg-base)" }}
          className="lin-edge-card overflow-hidden rounded-[14px]"
        >
          <div
            style={{
              backgroundColor: "var(--lin-bg-panel)",
              borderColor: "var(--lin-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs"
          >
            <div className="flex items-center gap-2">
              <LinearIcon icon={Layers} size="xs" className="text-[var(--lin-indigo-bright)]" />
              <span style={{ fontWeight: 510 }}>{t.stageTitle}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div
                style={{ backgroundColor: "var(--lin-bg-base)", borderColor: "var(--lin-border)" }}
                className="inline-flex items-center rounded-[6px] border p-0.5 text-[11px]"
              >
                {(
                  [
                    { id: "all", label: isZh ? "全部" : "All" },
                    { id: "active", label: isZh ? "进行中" : "Active" },
                    { id: "done", label: isZh ? "已完成" : "Done" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStageFilter(tab.id)}
                    style={{
                      backgroundColor:
                        stageFilter === tab.id ? "var(--lin-bg-active)" : "transparent",
                      color: stageFilter === tab.id ? "var(--lin-ink)" : "var(--lin-ink-muted)",
                    }}
                    className="lin-micro cursor-pointer rounded-[4px] px-2 py-0.5 font-medium"
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                aria-label={isZh ? "过滤当前周期任务" : "Filter active cycle issues"}
                placeholder={isZh ? "⌘K 快速过滤..." : "Filter issues..."}
                style={{
                  backgroundColor: "var(--lin-bg-base)",
                  borderColor: "var(--lin-border)",
                  color: "var(--lin-ink)",
                }}
                className="w-32 rounded-[6px] border px-2 py-0.5 text-[11px] outline-none placeholder:text-[var(--lin-ink-muted)] focus:border-[var(--lin-indigo-bright)] sm:w-40"
              />
            </div>
          </div>

          <div className="divide-y divide-[var(--lin-border-subtle)]">
            {visibleIssues.length === 0 ? (
              <div className="flex items-center justify-between px-4 py-5 text-xs text-[var(--lin-ink-muted)]">
                <span>{isZh ? "当前筛选条件下暂无任务。" : "No matching cycle issues."}</span>
                <button
                  type="button"
                  onClick={() => {
                    setStageFilter("all");
                    setQuickQuery("");
                  }}
                  className="cursor-pointer text-[var(--lin-indigo-bright)] hover:underline"
                >
                  {isZh ? "重置筛选" : "Reset filter"}
                </button>
              </div>
            ) : (
              visibleIssues.map((issue) => {
                const st = statuses[issue.id] ?? issue.status;
                return (
                  <div
                    key={issue.id}
                    className="lin-row-hover flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[13px] sm:flex-nowrap"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <LinearPriorityIcon priority={issue.priority} />
                      <span
                        style={{ fontFamily: "var(--lin-font-mono)" }}
                        className="shrink-0 text-xs tabular-nums text-[var(--lin-ink-muted)]"
                      >
                        {issue.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => cycleStatus(issue.id)}
                        title={t.stageHint}
                        className="shrink-0 rounded-full p-0.5 hover:bg-[var(--lin-bg-active)]"
                      >
                        <LinearStatusIcon status={st} />
                      </button>
                      <span
                        style={{ fontWeight: 500 }}
                        className={`truncate ${
                          st === "done"
                            ? "text-[var(--lin-ink-muted)] line-through"
                            : "text-[var(--lin-ink)]"
                        }`}
                      >
                        {issue.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <LinearTag tone={issue.tone}>{issue.tag}</LinearTag>
                      <LinearIcon
                        icon={GitPullRequest}
                        size="xs"
                        className="hidden text-[var(--lin-ink-tertiary)] sm:inline"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* 3-Card Specular Hairline Bento Grid */}
        <section className="space-y-5">
          <h2 style={{ fontWeight: 510 }} className="text-xl tracking-[-0.02em] sm:text-2xl">
            {t.bentoTitle}
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {/* Card 1: Cycle Velocity Curve */}
            <article
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card flex min-w-0 flex-col justify-between gap-5 rounded-[12px] p-5"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--lin-indigo-bright)]">
                  <LinearIcon icon={Zap} size="xs" />
                  <span>{t.bentoVelocity.eyebrow}</span>
                </div>
                <h3 style={{ fontWeight: 510 }} className="text-[15px] leading-snug">
                  {t.bentoVelocity.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--lin-ink-muted)]">
                  {t.bentoVelocity.body}
                </p>
              </div>

              <div
                style={{ backgroundColor: "var(--lin-bg-base)", borderColor: "var(--lin-border)" }}
                className="space-y-2 rounded-[8px] border p-3"
              >
                <svg viewBox="0 0 220 72" fill="none" className="h-16 w-full" aria-hidden="true">
                  <path
                    d="M4 64 L216 12"
                    stroke="var(--lin-border-strong)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M4 64 C48 60, 72 48, 108 38 C142 29, 174 16, 216 10"
                    stroke="var(--lin-indigo-bright)"
                    strokeWidth="1.75"
                  />
                  <circle cx="164" cy="21" r="3.5" fill="var(--lin-indigo-bright)" />
                </svg>
                <div
                  style={{ fontFamily: "var(--lin-font-mono)" }}
                  className="text-[11px] tabular-nums text-[var(--lin-ink-secondary)]"
                >
                  {t.bentoVelocity.stat}
                </div>
              </div>
            </article>

            {/* Card 2: Keyboard-First Shortcuts */}
            <article
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card flex min-w-0 flex-col justify-between gap-5 rounded-[12px] p-5"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--lin-indigo-bright)]">
                  <LinearIcon icon={Command} size="xs" />
                  <span>{t.bentoKeyboard.eyebrow}</span>
                </div>
                <h3 style={{ fontWeight: 510 }} className="text-[15px] leading-snug">
                  {t.bentoKeyboard.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--lin-ink-muted)]">
                  {t.bentoKeyboard.body}
                </p>
              </div>

              <div className="space-y-1.5">
                {t.bentoKeyboard.rows.map((r) => (
                  <div
                    key={r.kbd}
                    style={{
                      backgroundColor: "var(--lin-bg-base)",
                      borderColor: "var(--lin-border)",
                    }}
                    className="flex items-center justify-between rounded-[7px] border px-3 py-2 text-xs"
                  >
                    <span className="text-[var(--lin-ink-secondary)]">{r.label}</span>
                    <LinearKbd>{r.kbd}</LinearKbd>
                  </div>
                ))}
              </div>
            </article>

            {/* Card 3: Local-First Sub-20ms Sync Metrics */}
            <article
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card flex min-w-0 flex-col justify-between gap-5 rounded-[12px] p-5"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--lin-indigo-bright)]">
                  <LinearIcon icon={Sparkles} size="xs" />
                  <span>{t.bentoSync.eyebrow}</span>
                </div>
                <h3 style={{ fontWeight: 510 }} className="text-[15px] leading-snug">
                  {t.bentoSync.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--lin-ink-muted)]">
                  {t.bentoSync.body}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {t.bentoSync.metrics.map((m) => (
                  <div
                    key={m.k}
                    style={{
                      backgroundColor: "var(--lin-bg-base)",
                      borderColor: "var(--lin-border)",
                    }}
                    className="rounded-[8px] border p-2.5 text-center"
                  >
                    <div
                      style={{ fontFamily: "var(--lin-font-mono)", fontWeight: 590 }}
                      className="text-sm tabular-nums text-[var(--lin-ink)]"
                    >
                      {m.v}
                    </div>
                    <div className="mt-0.5 text-[10px] text-[var(--lin-ink-muted)]">{m.k}</div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  );
}
