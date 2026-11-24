import {
  CheckCircle2,
  GitCommitHorizontal,
  Layers,
  Milestone,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  LinearApertureMark,
  LinearButton,
  LinearIcon,
  LinearSegmentedControl,
  LinearStatusIcon,
  LinearTag,
  type LinearLocale,
} from "../primitives";

const COPY = {
  zh: {
    title: "变更日志与项目规范",
    subtitle: "工程交付时间线 · 性能回归指标 · 实时迭代进度",
    tabChangelog: "更新日志 Changelog",
    tabSpec: "项目规范 Spec",
    releases: [
      {
        version: "v2.8",
        date: "2026-11-18",
        tag: "Sync Engine",
        tone: "indigo" as const,
        title: "亚 20ms 本地增量同步引擎与 ⌘K 模糊指令升级",
        summary:
          "我们重写了客户端增量快照管线，将包含 10,000 条任务的工作区冷启动恢复时间压缩至 18ms，并在 ⌘K 命令面板中引入毫秒级模糊指令排序。",
        bullets: [
          "本地 IndexedDB 索引改为分段压缩写入，重连同步带宽消耗降低 62%",
          "⌘K 命令面板支持按团队前缀、标签与负责人组合模糊检索",
          "支持在 PR 标题中自动解析 ORB-* 编号并实时推进 Cycle 进度条",
        ],
        metricLabel: "增量快照耗时",
        metricBefore: "64ms",
        metricAfter: "18ms",
      },
      {
        version: "v2.7",
        date: "2026-10-29",
        tag: "Cycles",
        tone: "green" as const,
        title: "自动化 Cycle 范围蔓延检测与里程碑视图",
        summary:
          "周期中途临时插入的紧急任务现在会以虚线标记在范围曲线上，帮助工程负责人及时识别迭代风险。",
        bullets: [
          "支持一键按 Urgent / High 优先级切分当前冲刺泳道",
          "里程碑关键路径自动同步关联子任务的延期预警与燃尽预测",
        ],
        metricLabel: "范围预测精度",
        metricBefore: "81%",
        metricAfter: "94%",
      },
    ],
    specTitle: "RFC-042 · 本地优先图谱同步协议",
    specMeta: "Core Infra · 目标发布 Q4 · 负责人 K. Lin",
    specProgress: "里程碑完成度 · 14 / 18 项任务已交付",
    specBody: [
      "核心目标是在不牺牲强一致性的前提下，让每一次状态切换、标签修改与 ⌘K 跳转都在当前渲染帧内完成乐观更新。",
      "写操作进入本地 WAL 日志后按逻辑时钟批量合流至服务端；断网重连时仅拉取缺失的增量事务切片，确保多端状态确定性收敛。",
    ],
    updatesTitle: "最新项目状态更新",
    initialUpdates: [
      {
        id: "u1",
        status: "On Track",
        time: "2h ago",
        text: "本地增量索引已通过 50k 压测，准备周四开启灰度。",
      },
      {
        id: "u2",
        status: "Shipped",
        time: "2d ago",
        text: "完成离线 WAL 重放冲突检测与 WebSocket 心跳退避验证。",
      },
    ],
    updatePlaceholder: "发布一条简短的项目状态更新…",
    postBtn: "发布更新",
  },
  en: {
    title: "Changelog & Project Specs",
    subtitle: "Engineering release timeline · Verified latency metrics · Live cycle updates",
    tabChangelog: "Changelog",
    tabSpec: "Project Spec",
    releases: [
      {
        version: "v2.8",
        date: "2026-11-18",
        tag: "Sync Engine",
        tone: "indigo" as const,
        title: "Sub-20ms Local Sync Snapshots & Fuzzy ⌘K Ranking",
        summary:
          "We rebuilt the incremental client graph pipeline so workspaces with 10,000+ issues hydrate in 18ms, paired with instant fuzzy command ranking inside ⌘K.",
        bullets: [
          "Chunked IndexedDB snapshot compaction cuts reconnect payload size by 62%",
          "⌘K command palette now ranks composite team, label, and assignee queries live",
          "Auto-link ORB-* identifiers from GitHub PR titles directly to active Cycle curves",
        ],
        metricLabel: "Snapshot Latency",
        metricBefore: "64ms",
        metricAfter: "18ms",
      },
      {
        version: "v2.7",
        date: "2026-10-29",
        tag: "Cycles",
        tone: "green" as const,
        title: "Cycle Scope Creep Detection & Milestone Timelines",
        summary:
          "Mid-cycle additions now plot along a distinct dashed scope baseline so engineering leads spot velocity bottlenecks immediately.",
        bullets: [
          "One-click Urgent & High priority filtering inside active sprint lanes",
          "Milestone timelines surface blocking child dependencies before sprint close",
        ],
        metricLabel: "Forecast Accuracy",
        metricBefore: "81%",
        metricAfter: "94%",
      },
    ],
    specTitle: "RFC-042 · Local-First Delta Graph Protocol",
    specMeta: "Core Infra · Target Q4 · Lead K. Lin",
    specProgress: "Milestone progress · 14 of 18 issues shipped",
    specBody: [
      "Every status transition, label edit, and ⌘K action resolves optimistically inside the current frame while reconciling deterministically with the server log.",
      "Mutations append to a local write-ahead log stamped with hybrid logical clocks so clients replay only missed delta slices on reconnect.",
    ],
    updatesTitle: "Project Status Updates",
    initialUpdates: [
      {
        id: "u1",
        status: "On Track",
        time: "2h ago",
        text: "Delta index passed 50k issue stress benchmark; staged for Thursday rollout.",
      },
      {
        id: "u2",
        status: "Shipped",
        time: "2d ago",
        text: "Verified offline WAL replay conflict resolution and WebSocket backoff.",
      },
    ],
    updatePlaceholder: "Post a concise cycle update...",
    postBtn: "Post update",
  },
} as const;

interface ProjectUpdate {
  id: string;
  status: string;
  time: string;
  text: string;
}

export default function LinearContentOrChatExample({ locale = "zh" }: { locale?: LinearLocale }) {
  const t = COPY[locale];
  const [view, setView] = React.useState<"changelog" | "spec">("changelog");
  const [updates, setUpdates] = React.useState<ProjectUpdate[]>(() => [...t.initialUpdates]);
  const [draft, setDraft] = React.useState("");

  React.useEffect(() => {
    setUpdates([...COPY[locale].initialUpdates]);
  }, [locale]);

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean) return;
    setUpdates((prev) => [
      { id: `u-${Date.now()}`, status: "On Track", time: "just now", text: clean },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lin-bg)",
        color: "var(--lin-ink)",
      }}
      className="lin-root-type min-h-full p-5 sm:p-10"
    >
      <div className="mx-auto max-w-3xl space-y-8">
        {/* Header + Mode Switch */}
        <header
          style={{ borderColor: "var(--lin-border)" }}
          className="flex flex-wrap items-end justify-between gap-4 border-b pb-6"
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[var(--lin-indigo-bright)]">
              <LinearApertureMark className="h-4 w-4" />
              <span style={{ fontFamily: "var(--lin-font-mono)" }}>ORBIT · LOGS</span>
            </div>
            <h1 style={{ fontWeight: 510 }} className="text-2xl tracking-[-0.025em] sm:text-3xl">
              {t.title}
            </h1>
            <p className="text-xs text-[var(--lin-ink-muted)]">{t.subtitle}</p>
          </div>

          <LinearSegmentedControl
            value={view}
            onChange={(v) => setView(v as "changelog" | "spec")}
            options={[
              { value: "changelog", label: t.tabChangelog },
              { value: "spec", label: t.tabSpec },
            ]}
          />
        </header>

        {view === "changelog" ? (
          /* Chronological Release Changelog */
          <div className="space-y-8">
            {t.releases.map((rel) => (
              <article key={rel.version} className="grid gap-4 md:grid-cols-[130px_1fr]">
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center gap-2">
                    <span
                      style={{
                        fontFamily: "var(--lin-font-mono)",
                        backgroundColor: "var(--lin-indigo-soft)",
                        color: "var(--lin-indigo-bright)",
                        borderColor: "var(--lin-indigo-border)",
                      }}
                      className="rounded-[6px] border px-2 py-0.5 text-xs font-medium tabular-nums"
                    >
                      {rel.version}
                    </span>
                  </div>
                  <div
                    style={{ fontFamily: "var(--lin-font-mono)" }}
                    className="text-[11px] tabular-nums text-[var(--lin-ink-tertiary)]"
                  >
                    {rel.date}
                  </div>
                </div>

                <div
                  style={{ backgroundColor: "var(--lin-bg-panel)" }}
                  className="lin-edge-card min-w-0 space-y-4 rounded-[12px] p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <LinearTag tone={rel.tone}>{rel.tag}</LinearTag>
                    <div
                      style={{
                        backgroundColor: "var(--lin-bg-base)",
                        borderColor: "var(--lin-border)",
                        fontFamily: "var(--lin-font-mono)",
                      }}
                      className="inline-flex items-center gap-2 rounded-[6px] border px-2.5 py-1 text-[11px] tabular-nums"
                    >
                      <span className="text-[var(--lin-ink-muted)]">{rel.metricLabel}:</span>
                      <span className="text-[var(--lin-ink-tertiary)] line-through">
                        {rel.metricBefore}
                      </span>
                      <span className="text-[var(--lin-green)]">→ {rel.metricAfter}</span>
                    </div>
                  </div>

                  <h2 style={{ fontWeight: 510 }} className="text-lg tracking-[-0.02em]">
                    {rel.title}
                  </h2>

                  <p className="text-[13.5px] leading-relaxed text-[var(--lin-ink-secondary)]">
                    {rel.summary}
                  </p>

                  <ul
                    style={{ borderColor: "var(--lin-border)" }}
                    className="space-y-2 border-t pt-3.5 text-[13px] text-[var(--lin-ink-muted)]"
                  >
                    {rel.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <LinearIcon
                          icon={GitCommitHorizontal}
                          size="sm"
                          className="mt-0.5 text-[var(--lin-indigo-bright)]"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Engineering Project Spec & Live Status Composer */
          <div className="space-y-6">
            <section
              style={{ backgroundColor: "var(--lin-bg-panel)" }}
              className="lin-edge-card space-y-5 rounded-[12px] p-5 sm:p-7"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-[var(--lin-ink-muted)]">
                    <LinearIcon
                      icon={Terminal}
                      size="xs"
                      className="text-[var(--lin-indigo-bright)]"
                    />
                    <span>{t.specMeta}</span>
                  </div>
                  <h2 style={{ fontWeight: 510 }} className="text-xl tracking-[-0.02em]">
                    {t.specTitle}
                  </h2>
                </div>
                <LinearTag tone="green">On Track</LinearTag>
              </div>

              {/* Milestone Progress Strip */}
              <div
                style={{ backgroundColor: "var(--lin-bg-base)", borderColor: "var(--lin-border)" }}
                className="space-y-2 rounded-[8px] border p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--lin-ink-secondary)]">
                    <LinearIcon
                      icon={Milestone}
                      size="xs"
                      className="text-[var(--lin-indigo-bright)]"
                    />
                    {t.specProgress}
                  </span>
                  <span
                    style={{ fontFamily: "var(--lin-font-mono)" }}
                    className="tabular-nums text-[var(--lin-indigo-bright)]"
                  >
                    78%
                  </span>
                </div>
                <div
                  style={{ backgroundColor: "var(--lin-bg-active)" }}
                  className="h-1.5 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{ backgroundColor: "var(--lin-indigo)", width: "78%" }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>

              <div className="space-y-3 text-[14px] leading-[1.7] text-[var(--lin-ink-secondary)]">
                {t.specBody.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            {/* Live Status Update Composer & Stream */}
            <section className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--lin-ink-muted)]">
                <LinearIcon icon={Layers} size="xs" />
                <span>{t.updatesTitle}</span>
              </div>

              <form
                onSubmit={handlePost}
                style={{ backgroundColor: "var(--lin-bg-panel)" }}
                className="lin-edge-card flex flex-wrap items-center gap-2 rounded-[10px] p-2 sm:flex-nowrap"
              >
                <LinearStatusIcon status="in-progress" size={15} />
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t.updatePlaceholder}
                  className="min-w-0 flex-1 bg-transparent px-1 text-[13px] text-[var(--lin-ink)] placeholder:text-[var(--lin-ink-tertiary)] focus:outline-none"
                />
                <LinearButton type="submit" variant="indigo" size="xs">
                  <LinearIcon icon={Send} size="xs" />
                  <span>{t.postBtn}</span>
                </LinearButton>
              </form>

              <div className="space-y-2.5">
                {updates.map((u) => (
                  <div
                    key={u.id}
                    style={{
                      backgroundColor: "var(--lin-bg-base)",
                      borderColor: "var(--lin-border)",
                    }}
                    className="flex items-start justify-between gap-3 rounded-[10px] border p-3.5 text-[13px]"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        strokeWidth={1.6}
                        className="mt-0.5 shrink-0 text-[var(--lin-green)]"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            style={{ fontWeight: 510 }}
                            className="text-xs text-[var(--lin-green)]"
                          >
                            {u.status}
                          </span>
                          <span
                            style={{ fontFamily: "var(--lin-font-mono)" }}
                            className="text-[11px] tabular-nums text-[var(--lin-ink-tertiary)]"
                          >
                            {u.time}
                          </span>
                        </div>
                        <p className="text-[var(--lin-ink-secondary)]">{u.text}</p>
                      </div>
                    </div>
                    <LinearIcon
                      icon={Sparkles}
                      size="xs"
                      className="shrink-0 text-[var(--lin-ink-tertiary)]"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
