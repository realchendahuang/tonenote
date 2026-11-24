import {
  BarChart3,
  Clock,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Terminal,
  Users,
  Video,
} from "lucide-react";
import * as React from "react";
import {
  HogStackMark,
  PostHogBadge,
  PostHogButton,
  PostHogIcon,
  PostHogSwitch,
  PostHogWindow,
} from "../primitives";

type CohortKey = "all" | "github" | "cli";
type RangeKey = "7d" | "30d" | "90d";

const FUNNEL_DATA: Record<CohortKey, { mult: number; steps: number[]; medianMin: number[] }> = {
  all: { mult: 1, steps: [14820, 9640, 6210, 4490], medianMin: [0, 2.4, 8.1, 19.5] },
  github: { mult: 1, steps: [5420, 4120, 3180, 2590], medianMin: [0, 1.8, 5.4, 12.2] },
  cli: { mult: 1, steps: [3890, 3290, 2610, 2140], medianMin: [0, 0.9, 3.2, 7.8] },
};

const RANGE_MULT: Record<RangeKey, number> = {
  "7d": 1,
  "30d": 3.8,
  "90d": 10.4,
};

interface FeatureFlagItem {
  key: string;
  desc: { zh: string; en: string };
  enabled: boolean;
  rollout: number;
  variant: string;
}

const INITIAL_FLAGS: FeatureFlagItem[] = [
  {
    key: "new-hogql-autocomplete",
    desc: { zh: "ClickHouse 表字段实时 SQL 补全", en: "Live ClickHouse schema SQL autocomplete" },
    enabled: true,
    rollout: 80,
    variant: "v2-ast",
  },
  {
    key: "session-canvas-capture",
    desc: { zh: "WebGL / Canvas 帧差压缩录屏", en: "WebGL & Canvas frame-diff replay capture" },
    enabled: true,
    rollout: 35,
    variant: "beta-15fps",
  },
  {
    key: "ai-funnel-copilot",
    desc: { zh: "自然语言生成漏斗与留存查询", en: "Natural language funnel & retention builder" },
    enabled: false,
    rollout: 10,
    variant: "canary",
  },
  {
    key: "rust-ingest-v3",
    desc: { zh: "Rust 边缘高吞吐事件写入管道", en: "Rust edge high-throughput ingest pipeline" },
    enabled: true,
    rollout: 100,
    variant: "stable",
  },
];

interface ReplayEvent {
  id: number;
  ts: string;
  sec: number;
  kind: "nav" | "click" | "warn" | "net";
  label: string;
  detail: { zh: string; en: string };
  payload: string;
}

const REPLAY_EVENTS: ReplayEvent[] = [
  {
    id: 0,
    ts: "00:01.4",
    sec: 8,
    kind: "nav",
    label: "$pageview /insights/funnels",
    detail: {
      zh: "用户通过 GitHub OAuth 跳转进入漏斗页",
      en: "User landed on Funnels via GitHub OAuth",
    },
    payload: '{ "path": "/insights/funnels", "viewport": "1440x900", "referrer": "github.com" }',
  },
  {
    id: 1,
    ts: "00:06.8",
    sec: 32,
    kind: "click",
    label: "click button#add-cohort-filter",
    detail: { zh: "点击筛选「CLI 安装来源」队列", en: "Clicked cohort filter pill: CLI Install" },
    payload: '{ "tag": "button", "id": "add-cohort-filter", "text": "CLI Install" }',
  },
  {
    id: 2,
    ts: "00:12.1",
    sec: 58,
    kind: "warn",
    label: "console.warn Slow query (412ms)",
    detail: {
      zh: "触发大表全量扫描提示，建议加时间分区",
      en: "Full scan warning — suggested date partition index",
    },
    payload: '{ "level": "warn", "duration_ms": 412, "rows_read": 2480110 }',
  },
  {
    id: 3,
    ts: "00:17.5",
    sec: 82,
    kind: "net",
    label: "POST /api/feature_flags/ 200 OK",
    detail: {
      zh: "将 rust-ingest-v3 灰度发布至 100% 生产流量",
      en: "Shipped rust-ingest-v3 flag to 100% production",
    },
    payload: '{ "status": 200, "latency_ms": 24, "flag": "rust-ingest-v3", "rollout": 100 }',
  },
  {
    id: 4,
    ts: "00:22.0",
    sec: 100,
    kind: "click",
    label: "click button#save-insight",
    detail: {
      zh: "保存转化看板并分享到团队频道",
      en: "Saved activation funnel to shared team dashboard",
    },
    payload: '{ "insight_id": "ins_9428", "shared": true }',
  },
];

export default function PostHogWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Product Funnel state
  const [cohort, setCohort] = React.useState<CohortKey>("all");
  const [range, setRange] = React.useState<RangeKey>("30d");

  // Feature Flags state
  const [flags, setFlags] = React.useState<FeatureFlagItem[]>(INITIAL_FLAGS);

  // Session Replay timeline state
  const [selectedEventIdx, setSelectedEventIdx] = React.useState(1);
  const [isPlaying, setIsPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSelectedEventIdx((prev) => {
        if (prev >= REPLAY_EVENTS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const funnelBase = FUNNEL_DATA[cohort];
  const scale = RANGE_MULT[range];
  const counts = funnelBase.steps.map((v) => Math.round(v * scale));
  const topCount = counts[0] || 1;
  const overallConv = ((counts[counts.length - 1] / topCount) * 100).toFixed(1);

  const stepLabels = [
    { name: isZh ? "1. $pageview 访问" : "1. $pageview Landing", color: "var(--phg-blue)" },
    { name: isZh ? "2. CLI 初始化" : "2. CLI Init", color: "var(--phg-purple)" },
    { name: isZh ? "3. 首个事件上报" : "3. First Event Sent", color: "var(--phg-yellow)" },
    { name: isZh ? "4. 团队激活留存" : "4. Team Activated", color: "var(--phg-green)" },
  ];

  const toggleFlag = (key: string) => {
    setFlags((prev) => prev.map((f) => (f.key === key ? { ...f, enabled: !f.enabled } : f)));
  };

  const updateRollout = (key: string, next: number) => {
    setFlags((prev) =>
      prev.map((f) => (f.key === key ? { ...f, rollout: next, enabled: next > 0 } : f))
    );
  };

  const activeEvent = REPLAY_EVENTS[selectedEventIdx] ?? REPLAY_EVENTS[0];
  const activeFlagCount = flags.filter((f) => f.enabled).length;

  return (
    <div
      style={{
        backgroundColor: "var(--phg-bg)",
        color: "var(--phg-ink)",
        fontFamily: "var(--phg-font-sans)",
      }}
      className="phg-paper-grid min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Workspace Header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 items-center gap-2.5">
            <HogStackMark className="h-7 w-7" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--phg-font-display)" }}
                className="truncate text-xl font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "HogStack 产品分析工作台" : "HogStack Product Analytics OS"}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--phg-ink-muted)]">
                <span>proj_prod_eu_01</span>
                <span>·</span>
                <span className="phg-tabular">
                  {isZh ? `${activeFlagCount}/4 灰度运行中` : `${activeFlagCount}/4 flags active`}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["7d", "30d", "90d"] as RangeKey[]).map((r) => {
              const active = range === r;
              return (
                <PostHogButton
                  key={r}
                  variant={active ? "yellow" : "paper"}
                  size="sm"
                  onClick={() => setRange(r)}
                >
                  <span>{r}</span>
                </PostHogButton>
              );
            })}
          </div>
        </div>

        {/* ROW 1: LIVE PRODUCT FUNNEL CHART + FEATURE FLAG ROLLOUTS */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Live Product Funnel Chart */}
          <PostHogWindow
            title="insights / activation-funnel.hog"
            className="lg:col-span-7"
            rightSlot={
              <PostHogBadge tone="green" dot>
                {overallConv}% {isZh ? "总转化率" : "Overall"}
              </PostHogBadge>
            }
          >
            <div className="space-y-5">
              {/* Cohort Filter Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                  <PostHogIcon
                    icon={BarChart3}
                    size="sm"
                    className="text-[var(--phg-orange-ink)]"
                  />
                  <span>{isZh ? "产品激活转化漏斗" : "Product Activation Funnel"}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "all", label: isZh ? "全部用户" : "All Users" },
                      { id: "github", label: "GitHub OAuth" },
                      { id: "cli", label: isZh ? "CLI 安装" : "CLI Install" },
                    ] as const
                  ).map((c) => {
                    const active = cohort === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCohort(c.id)}
                        style={{
                          backgroundColor: active ? "var(--phg-yellow)" : "var(--phg-bg)",
                          color: active ? "var(--phg-ink-on-yellow)" : "var(--phg-ink-secondary)",
                          borderColor: active ? "var(--phg-yellow-lip)" : "var(--phg-border)",
                        }}
                        className="cursor-pointer rounded-[4px] border px-2.5 py-1 text-xs font-bold"
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Stepped Funnel Bars */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                {counts.map((cnt, idx) => {
                  const pct = Math.round((cnt / topCount) * 100);
                  const stepMeta = stepLabels[idx];
                  const prevCount = idx === 0 ? cnt : counts[idx - 1];
                  const dropPct =
                    idx === 0 ? 0 : Math.max(0, Math.round(((prevCount - cnt) / prevCount) * 100));
                  return (
                    <div
                      key={stepMeta.name}
                      style={{
                        backgroundColor: "var(--phg-bg)",
                        borderColor: "var(--phg-border)",
                        borderRadius: "var(--phg-radius-sm)",
                      }}
                      className="flex min-w-0 flex-col justify-between border p-3"
                    >
                      <div className="space-y-1">
                        <div className="text-[11px] font-bold text-[var(--phg-ink)]">
                          {stepMeta.name}
                        </div>
                        <div className="phg-tabular flex items-baseline justify-between gap-1">
                          <span
                            style={{ fontFamily: "var(--phg-font-display)" }}
                            className="text-lg font-extrabold text-[var(--phg-ink)]"
                          >
                            {pct}%
                          </span>
                          <span className="text-[11px] font-semibold text-[var(--phg-ink-muted)]">
                            {cnt.toLocaleString("en-US")}
                          </span>
                        </div>
                      </div>

                      <div
                        style={{ backgroundColor: "var(--phg-bg-chrome)" }}
                        className="my-3 flex h-24 w-full items-end overflow-hidden rounded-[4px] border border-[var(--phg-border-subtle)] p-1"
                      >
                        <div
                          style={{
                            height: `${Math.max(14, pct)}%`,
                            backgroundColor: stepMeta.color,
                          }}
                          className="w-full rounded-[2px] transition-all duration-300"
                        />
                      </div>

                      <div className="phg-tabular flex items-center justify-between text-[10px] font-semibold text-[var(--phg-ink-muted)]">
                        <span>
                          {idx === 0
                            ? isZh
                              ? "基准步骤"
                              : "Entry step"
                            : isZh
                              ? `流失 −${dropPct}%`
                              : `Drop −${dropPct}%`}
                        </span>
                        <span className="inline-flex items-center gap-0.5">
                          <PostHogIcon icon={Clock} size="xs" />
                          {funnelBase.medianMin[idx]}m
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--phg-border-subtle)] pt-3 text-xs text-[var(--phg-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <PostHogIcon icon={Users} size="xs" />
                  <span>
                    {isZh
                      ? `统计窗口：过去 ${range} · 按唯一 person_id 去重`
                      : `Window: Last ${range} · Unique person_id conversion`}
                  </span>
                </span>
                <span style={{ fontFamily: "var(--phg-font-mono)" }} className="font-semibold">
                  ClickHouse · 19ms
                </span>
              </div>
            </div>
          </PostHogWindow>

          {/* Interactive Feature Flag Rollout Console */}
          <PostHogWindow
            title="feature-flags / production.yaml"
            className="lg:col-span-5"
            rightSlot={
              <PostHogBadge tone="orange" dot>
                {activeFlagCount} {isZh ? "生效" : "Live"}
              </PostHogBadge>
            }
          >
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                <PostHogIcon icon={Flag} size="sm" className="text-[var(--phg-orange-ink)]" />
                <span>{isZh ? "交互式灰度发布开关" : "Feature Flag Rollout Controls"}</span>
              </div>

              <div className="space-y-3">
                {flags.map((flag) => (
                  <div
                    key={flag.key}
                    style={{
                      backgroundColor: "var(--phg-bg)",
                      borderColor: flag.enabled ? "var(--phg-border-strong)" : "var(--phg-border)",
                      borderRadius: "var(--phg-radius-sm)",
                    }}
                    className="min-w-0 space-y-2.5 border p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <code
                            style={{ fontFamily: "var(--phg-font-mono)" }}
                            className="truncate text-xs font-bold text-[var(--phg-ink)]"
                          >
                            {flag.key}
                          </code>
                          <PostHogBadge tone={flag.enabled ? "green" : "neutral"}>
                            {flag.variant}
                          </PostHogBadge>
                        </div>
                        <p className="mt-0.5 text-[11px] text-[var(--phg-ink-muted)]">
                          {flag.desc[locale]}
                        </p>
                      </div>
                      <PostHogSwitch
                        checked={flag.enabled}
                        onChange={() => toggleFlag(flag.key)}
                        ariaLabel={flag.key}
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="phg-tabular flex items-center justify-between text-[11px] font-semibold">
                        <span className="text-[var(--phg-ink-secondary)]">
                          {isZh ? "放量比例" : "Rollout traffic"}
                        </span>
                        <span
                          style={{
                            color: flag.enabled ? "var(--phg-orange-ink)" : "var(--phg-ink-muted)",
                            fontFamily: "var(--phg-font-mono)",
                          }}
                          className="font-bold"
                        >
                          {flag.enabled ? `${flag.rollout}%` : "0% (OFF)"}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        value={flag.enabled ? flag.rollout : 0}
                        onChange={(e) => updateRollout(flag.key, Number(e.target.value))}
                        aria-label={`${flag.key} rollout`}
                        style={{ accentColor: "var(--phg-orange-btn)" }}
                        className="w-full cursor-pointer"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </PostHogWindow>
        </div>

        {/* ROW 2: INTERACTIVE SESSION REPLAY EVENT TIMELINE */}
        <PostHogWindow
          title="session-replay / ses_01J9K8M2 — Chrome 132 · macOS · 1440×900"
          rightSlot={
            <div className="flex items-center gap-1.5">
              <PostHogButton
                variant={isPlaying ? "orange" : "yellow"}
                size="sm"
                onClick={() => {
                  if (selectedEventIdx >= REPLAY_EVENTS.length - 1) {
                    setSelectedEventIdx(0);
                  }
                  setIsPlaying((p) => !p);
                }}
              >
                <PostHogIcon icon={isPlaying ? Pause : Play} size="xs" />
                <span>
                  {isPlaying
                    ? isZh
                      ? "暂停回放"
                      : "Pause"
                    : isZh
                      ? "播放事件流"
                      : "Play Timeline"}
                </span>
              </PostHogButton>
              <PostHogButton
                variant="paper"
                size="sm"
                onClick={() => {
                  setIsPlaying(false);
                  setSelectedEventIdx(0);
                }}
              >
                <PostHogIcon icon={RotateCcw} size="xs" />
              </PostHogButton>
            </div>
          }
        >
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Timeline Scrubber & Event Nodes */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                  <PostHogIcon icon={Video} size="sm" className="text-[var(--phg-orange-ink)]" />
                  <span>{isZh ? "会话回放事件时间轴" : "Session Replay Event Timeline"}</span>
                </div>
                <span
                  style={{ fontFamily: "var(--phg-font-mono)" }}
                  className="phg-tabular text-xs font-bold text-[var(--phg-ink-muted)]"
                >
                  {activeEvent.ts} / 00:22.0
                </span>
              </div>

              {/* Progress Track */}
              <div
                style={{ backgroundColor: "var(--phg-bg-chrome)" }}
                className="relative h-3 w-full overflow-hidden rounded-[4px] border border-[var(--phg-border)]"
              >
                <div
                  style={{
                    width: `${activeEvent.sec}%`,
                    backgroundColor: "var(--phg-orange)",
                  }}
                  className="h-full transition-all duration-300"
                />
              </div>

              {/* Clickable Event Strip */}
              <div className="space-y-2">
                {REPLAY_EVENTS.map((ev, idx) => {
                  const active = idx === selectedEventIdx;
                  const tone =
                    ev.kind === "warn"
                      ? "orange"
                      : ev.kind === "net"
                        ? "green"
                        : ev.kind === "click"
                          ? "yellow"
                          : "blue";
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setSelectedEventIdx(idx);
                      }}
                      style={{
                        backgroundColor: active ? "var(--phg-yellow-soft)" : "var(--phg-bg)",
                        borderColor: active ? "var(--phg-yellow-lip)" : "var(--phg-border)",
                        borderRadius: "var(--phg-radius-xs)",
                      }}
                      className="flex w-full min-w-0 cursor-pointer flex-wrap items-center justify-between gap-2 border px-3 py-2 text-left text-xs transition-colors duration-150"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--phg-font-mono)" }}
                          className="phg-tabular shrink-0 font-bold text-[var(--phg-ink-muted)]"
                        >
                          {ev.ts}
                        </span>
                        <code
                          style={{ fontFamily: "var(--phg-font-mono)" }}
                          className="truncate font-bold text-[var(--phg-ink)]"
                        >
                          {ev.label}
                        </code>
                      </div>
                      <PostHogBadge tone={tone}>{ev.kind.toUpperCase()}</PostHogBadge>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Event Inspector */}
            <div
              style={{
                backgroundColor: "var(--phg-code-bg)",
                color: "var(--phg-code-ink)",
                borderColor: "var(--phg-border)",
                borderRadius: "var(--phg-radius-sm)",
              }}
              className="flex min-w-0 flex-col justify-between space-y-4 border p-4 lg:col-span-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--phg-code-yellow)]">
                    <PostHogIcon icon={Terminal} size="xs" />
                    <span>{isZh ? "选中事件载荷检视器" : "Selected Event Payload"}</span>
                  </span>
                  <span
                    style={{ fontFamily: "var(--phg-font-mono)" }}
                    className="phg-tabular text-[11px] text-[var(--phg-code-muted)]"
                  >
                    #{activeEvent.id + 1} · {activeEvent.ts}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--phg-code-ink)]">
                  {activeEvent.detail[locale]}
                </p>
              </div>

              <pre
                style={{
                  backgroundColor: "var(--phg-code-chrome)",
                  fontFamily: "var(--phg-font-mono)",
                  borderRadius: "var(--phg-radius-xs)",
                }}
                className="max-w-full overflow-x-auto p-3 text-[11px] leading-relaxed text-[var(--phg-code-green)]"
              >
                <code>{activeEvent.payload}</code>
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--phg-code-muted)]">
                <span>{isZh ? "敏感输入字段已自动掩码" : "PII inputs auto-masked"}</span>
                <span>rrweb · 60fps DOM</span>
              </div>
            </div>
          </div>
        </PostHogWindow>
      </div>
    </div>
  );
}
