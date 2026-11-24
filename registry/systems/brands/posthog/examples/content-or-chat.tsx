import { AlertTriangle, BookOpen, Check, Copy, Database, Play, Terminal } from "lucide-react";
import * as React from "react";
import {
  HogStackMark,
  PostHogBadge,
  PostHogButton,
  PostHogIcon,
  PostHogWindow,
} from "../primitives";

type DocTopicId = "quickstart" | "hogql" | "self-host";
type SdkId = "js" | "react" | "python" | "node";

const SDK_SNIPPETS: Record<SdkId, string> = {
  js: `import hogstack from "hogstack-js";

hogstack.init("phc_live_9kL2mN8xQp4R", {
  api_host: "https://eu.i.hogstack.dev",
  capture_pageview: "history_change",
  session_recording: { maskAllInputs: true },
});

hogstack.capture("checkout_started", { plan: "scale", seats: 12 });`,
  react: `import { HogStackProvider, useFeatureFlagEnabled } from "hogstack-js/react";

export function DeployBanner() {
  const rustEnabled = useFeatureFlagEnabled("rust-ingest-v3");
  return rustEnabled ? <FastIngestBadge /> : null;
}`,
  python: `from hogstack import HogStack

client = HogStack(
    project_api_key="phc_live_9kL2mN8xQp4R",
    host="https://eu.i.hogstack.dev",
)
client.capture("usr_481", "invoice_paid", {"amount_usd": 420})`,
  node: `import { HogStack } from "hogstack-node";

const client = new HogStack("phc_live_9kL2mN8xQp4R", {
  host: "https://eu.i.hogstack.dev",
  flushAt: 20,
});
const flag = await client.isFeatureEnabled("new-hogql-autocomplete", "usr_481");`,
};

const HOGQL_PRESETS = [
  {
    id: "top-events",
    title: { zh: "高频事件 Top 4", en: "Top 4 Events (24h)" },
    sql: `SELECT event, count() AS total, uniq(person_id) AS users\nFROM events\nWHERE timestamp >= now() - INTERVAL 24 HOUR\nGROUP BY event ORDER BY total DESC LIMIT 4`,
    latency: "14ms",
    rows: [
      { col1: "$pageview", col2: "148,920", col3: "21,404" },
      { col1: "$autocapture", col2: "92,410", col3: "16,892" },
      { col1: "cli_wizard_done", col2: "12,525", col3: "11,980" },
      { col1: "flag_evaluated", col2: "842,110", col3: "24,102" },
    ],
    headers: ["event", "total", "users"],
  },
  {
    id: "slow-routes",
    title: { zh: "慢页面 P95 排行", en: "Slowest Routes P95" },
    sql: `SELECT properties.$pathname AS route, quantile(0.95)(properties.$lcp) AS p95_ms, count() AS hits\nFROM events WHERE event = '$web_vitals'\nGROUP BY route ORDER BY p95_ms DESC LIMIT 4`,
    latency: "21ms",
    rows: [
      { col1: "/insights/sql", col2: "1,420ms", col3: "4,810" },
      { col1: "/replay/player", col2: "1,180ms", col3: "9,240" },
      { col1: "/funnels/new", col2: "740ms", col3: "14,120" },
      { col1: "/flags", col2: "410ms", col3: "19,880" },
    ],
    headers: ["route", "p95_ms", "hits"],
  },
];

export default function PostHogContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [topic, setTopic] = React.useState<DocTopicId>("quickstart");
  const [sdk, setSdk] = React.useState<SdkId>("js");
  const [copiedSdk, setCopiedSdk] = React.useState(false);
  const [presetIdx, setPresetIdx] = React.useState(0);
  const [runCount, setRunCount] = React.useState(1);

  const activePreset = HOGQL_PRESETS[presetIdx] ?? HOGQL_PRESETS[0];

  const handleCopySdk = () => {
    setCopiedSdk(true);
    window.setTimeout(() => setCopiedSdk(false), 1500);
  };

  const chapters: { id: DocTopicId; label: { zh: string; en: string }; tag: string }[] = [
    { id: "quickstart", label: { zh: "5 分钟 SDK 接入", en: "5-Min SDK Quickstart" }, tag: "SDK" },
    { id: "hogql", label: { zh: "HogQL 直查指南", en: "HogQL SQL Guide" }, tag: "SQL" },
    {
      id: "self-host",
      label: { zh: "何时不该自托管（大实话）", en: "When NOT to Self-Host" },
      tag: "HONEST",
    },
  ];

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
        <PostHogWindow
          title={`docs.hogstack.dev / ${topic}.mdx`}
          rightSlot={
            <PostHogBadge tone="yellow">
              {isZh ? "工程师直白文档" : "Zero-Fluff Engineering Docs"}
            </PostHogBadge>
          }
          bodyClassName="p-0"
        >
          <div className="grid lg:grid-cols-12">
            {/* Left Sidebar TOC */}
            <aside
              style={{
                backgroundColor: "var(--phg-bg)",
                borderColor: "var(--phg-border)",
              }}
              className="min-w-0 space-y-4 border-b p-4 lg:col-span-3 lg:border-r lg:border-b-0"
            >
              <div className="inline-flex items-center gap-2">
                <HogStackMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--phg-font-display)" }}
                  className="text-sm font-extrabold"
                >
                  {isZh ? "工程手册 Handbook" : "Engineering Docs"}
                </span>
              </div>

              <nav className="space-y-1.5">
                {chapters.map((ch) => {
                  const active = ch.id === topic;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setTopic(ch.id)}
                      style={{
                        backgroundColor: active ? "var(--phg-yellow-soft)" : "transparent",
                        borderColor: active ? "var(--phg-yellow-lip)" : "transparent",
                        color: "var(--phg-ink)",
                        borderRadius: "var(--phg-radius-xs)",
                      }}
                      className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 border px-2.5 py-2 text-left text-xs font-bold transition-colors duration-150 hover:bg-[var(--phg-bg-hover)]"
                    >
                      <span className="truncate">{ch.label[locale]}</span>
                      <span
                        style={{ fontFamily: "var(--phg-font-mono)" }}
                        className="shrink-0 text-[10px] font-bold text-[var(--phg-orange-ink)]"
                      >
                        {ch.tag}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div
                style={{
                  backgroundColor: "var(--phg-bg-card)",
                  borderColor: "var(--phg-border)",
                  borderRadius: "var(--phg-radius-sm)",
                }}
                className="space-y-1.5 border p-3 text-[11px] text-[var(--phg-ink-secondary)]"
              >
                <div className="inline-flex items-center gap-1.5 font-bold text-[var(--phg-ink)]">
                  <PostHogIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "为什么文档敢说大实话？" : "Why our docs stay blunt"}</span>
                </div>
                <p className="leading-relaxed">
                  {isZh
                    ? "工程师讨厌藏在销售话术里的限制。每一页文档都会直接写出性能边界、费用与替代方案。"
                    : "Developers hate surprises behind sales calls. Every doc lists real limits, pricing, and tradeoffs upfront."}
                </p>
              </div>
            </aside>

            {/* Right Main Documentation + Runnable HogQL Console */}
            <main className="min-w-0 space-y-6 p-5 sm:p-6 lg:col-span-9">
              {topic === "quickstart" ? (
                <div className="phg-panel-pop space-y-5">
                  <div className="space-y-2">
                    <PostHogBadge tone="blue">SDK v3.14 · MIT</PostHogBadge>
                    <h1
                      style={{ fontFamily: "var(--phg-font-display)" }}
                      className="text-2xl font-extrabold tracking-[-0.025em]"
                    >
                      {isZh
                        ? "5 分钟接入事件采集、灰度开关与会话回放"
                        : "Ship analytics, flags, and replay in 5 minutes"}
                    </h1>
                    <p className="text-sm leading-relaxed text-[var(--phg-ink-secondary)]">
                      {isZh
                        ? "只需要初始化一次客户端，即可自动捕获路由切换与关键点击。如果您的用户位于欧盟，建议把 api_host 指向法兰克福集群以确保 GDPR 合规。"
                        : "Initialize once to capture SPA pageviews, custom events, and privacy-masked session replays. Point api_host to EU Frankfurt for strict GDPR residency."}
                    </p>
                  </div>

                  {/* Honest Callout Box */}
                  <div
                    style={{
                      backgroundColor: "var(--phg-yellow-soft)",
                      borderColor: "var(--phg-yellow-lip)",
                      borderRadius: "var(--phg-radius-sm)",
                    }}
                    className="flex items-start gap-3 border p-3.5 text-xs"
                  >
                    <PostHogIcon
                      icon={AlertTriangle}
                      size="sm"
                      className="mt-0.5 text-[var(--phg-yellow-ink)]"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="font-extrabold text-[var(--phg-ink)]">
                        {isZh
                          ? "坦诚建议：生产环境请配合反向代理"
                          : "Honest tip: Use a reverse proxy in production"}
                      </div>
                      <p className="leading-relaxed text-[var(--phg-ink-secondary)]">
                        {isZh
                          ? "隐私拦截插件会拦截约 18%–30% 的第三方分析域名请求。将事件通过您自有域名 /ingest 转发，通常只需 6 行 Nginx / Cloudflare Worker 配置。"
                          : "Tracking blockers drop 18%–30% of direct third-party analytics calls. Routing /ingest through your own domain takes 6 lines of Cloudflare Worker code."}
                      </p>
                    </div>
                  </div>

                  {/* Multi-SDK Code Tabs */}
                  <div
                    style={{
                      borderColor: "var(--phg-border)",
                      borderRadius: "var(--phg-radius-sm)",
                    }}
                    className="overflow-hidden border"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--phg-bg-chrome)",
                        borderColor: "var(--phg-border)",
                      }}
                      className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
                    >
                      <div className="flex flex-wrap gap-1">
                        {(
                          [
                            { id: "js", label: "JavaScript" },
                            { id: "react", label: "React" },
                            { id: "python", label: "Python" },
                            { id: "node", label: "Node.js" },
                          ] as const
                        ).map((tab) => {
                          const active = tab.id === sdk;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setSdk(tab.id)}
                              style={{
                                backgroundColor: active
                                  ? "var(--phg-yellow)"
                                  : "var(--phg-bg-card)",
                                color: active ? "var(--phg-ink-on-yellow)" : "var(--phg-ink)",
                                borderColor: active ? "var(--phg-yellow-lip)" : "var(--phg-border)",
                                fontFamily: "var(--phg-font-mono)",
                              }}
                              className="cursor-pointer rounded-[4px] border px-2.5 py-1 text-xs font-bold"
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>

                      <PostHogButton variant="paper" size="sm" onClick={handleCopySdk}>
                        <PostHogIcon icon={copiedSdk ? Check : Copy} size="xs" />
                        <span>
                          {copiedSdk ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}
                        </span>
                      </PostHogButton>
                    </div>

                    <pre
                      style={{
                        backgroundColor: "var(--phg-code-bg)",
                        color: "var(--phg-code-ink)",
                        fontFamily: "var(--phg-font-mono)",
                      }}
                      className="max-w-full overflow-x-auto p-4 text-xs leading-relaxed"
                    >
                      <code>{SDK_SNIPPETS[sdk]}</code>
                    </pre>
                  </div>
                </div>
              ) : topic === "self-host" ? (
                <div className="phg-panel-pop space-y-4">
                  <PostHogBadge tone="orange">
                    {isZh ? "开源实话实说" : "Brutally Honest Tradeoffs"}
                  </PostHogBadge>
                  <h1
                    style={{ fontFamily: "var(--phg-font-display)" }}
                    className="text-2xl font-extrabold tracking-[-0.025em]"
                  >
                    {isZh
                      ? "何时不该把 ClickHouse 自托管在 $12 VPS 上？"
                      : "When NOT to self-host ClickHouse on a $12 VPS"}
                  </h1>
                  <p className="text-sm leading-relaxed text-[var(--phg-ink-secondary)]">
                    {isZh
                      ? "是的，我们的代码完全开源，你随时可以 Docker Compose 拉起。但如果你每月事件超过 50 万条且没有专职 SRE，维护 Kafka + ClickHouse 磁盘压缩会吃掉你整周写功能的时间。"
                      : "Yes, our stack is MIT open-source and runs via Docker Compose. Still, above 500k monthly events without dedicated SRE capacity, babysitting Kafka and ClickHouse merges costs more engineering hours than our cloud free tier."}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div
                      style={{
                        backgroundColor: "var(--phg-green-soft)",
                        borderColor: "var(--phg-green-border)",
                        borderRadius: "var(--phg-radius-sm)",
                      }}
                      className="min-w-0 space-y-1.5 border p-3.5 text-xs"
                    >
                      <div className="font-extrabold text-[var(--phg-green-ink)]">
                        {isZh ? "适合自托管的场景" : "Good fit for self-hosting"}
                      </div>
                      <p className="text-[var(--phg-ink-secondary)]">
                        {isZh
                          ? "气隙内网部署、强监管本地合规测试、或低于 10 万事件/月的个人实验项目。"
                          : "Air-gapped networks, local staging sandboxes, or hobby apps under 100k events/month."}
                      </p>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--phg-orange-soft)",
                        borderColor: "var(--phg-orange-border)",
                        borderRadius: "var(--phg-radius-sm)",
                      }}
                      className="min-w-0 space-y-1.5 border p-3.5 text-xs"
                    >
                      <div className="font-extrabold text-[var(--phg-orange-ink)]">
                        {isZh ? "直接用云端免费档更划算" : "Use Cloud Free Tier instead"}
                      </div>
                      <p className="text-[var(--phg-ink-secondary)]">
                        {isZh
                          ? "每月 100 万事件免费 + EU 法兰克福托管，省下运维精力专注迭代核心产品。"
                          : "1M events/month free with EU Frankfurt hosting so your team ships product instead of tuning ZooKeeper."}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="phg-panel-pop space-y-3">
                  <PostHogBadge tone="purple">HogQL · ClickHouse Dialect</PostHogBadge>
                  <h1
                    style={{ fontFamily: "var(--phg-font-display)" }}
                    className="text-2xl font-extrabold tracking-[-0.025em]"
                  >
                    {isZh
                      ? "直接用 SQL 联查事件流与业务表"
                      : "Query raw event streams directly with HogQL"}
                  </h1>
                  <p className="text-sm leading-relaxed text-[var(--phg-ink-secondary)]">
                    {isZh
                      ? "点选图表满足不了你？在下方实时沙盒直接运行 HogQL，无需导出 CSV 或等待隔夜 ETL 同步。"
                      : "Outgrew point-and-click charts? Run HogQL directly against live ClickHouse event partitions below — zero overnight ETL lag."}
                  </p>
                </div>
              )}

              {/* Embedded Interactive HogQL Query Runner (always reachable!) */}
              <div
                style={{
                  backgroundColor: "var(--phg-bg)",
                  borderColor: "var(--phg-border)",
                  borderRadius: "var(--phg-radius-sm)",
                }}
                className="space-y-3.5 border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                    <PostHogIcon
                      icon={Database}
                      size="sm"
                      className="text-[var(--phg-orange-ink)]"
                    />
                    <span>{isZh ? "实时 HogQL 沙盒控制台" : "Live HogQL Query Console"}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {HOGQL_PRESETS.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setPresetIdx(idx);
                          setRunCount((c) => c + 1);
                        }}
                        style={{
                          backgroundColor:
                            presetIdx === idx ? "var(--phg-yellow)" : "var(--phg-bg-card)",
                          color: presetIdx === idx ? "var(--phg-ink-on-yellow)" : "var(--phg-ink)",
                          borderColor:
                            presetIdx === idx ? "var(--phg-yellow-lip)" : "var(--phg-border)",
                        }}
                        className="cursor-pointer rounded-[4px] border px-2.5 py-1 text-[11px] font-bold"
                      >
                        {p.title[locale]}
                      </button>
                    ))}
                    <PostHogButton
                      variant="orange"
                      size="sm"
                      onClick={() => setRunCount((c) => c + 1)}
                    >
                      <PostHogIcon icon={Play} size="xs" />
                      <span>{isZh ? "运行查询" : "Run SQL"}</span>
                    </PostHogButton>
                  </div>
                </div>

                <pre
                  style={{
                    backgroundColor: "var(--phg-code-bg)",
                    color: "var(--phg-code-ink)",
                    fontFamily: "var(--phg-font-mono)",
                    borderRadius: "var(--phg-radius-xs)",
                  }}
                  className="max-w-full overflow-x-auto p-3 text-xs leading-relaxed"
                >
                  <code>{activePreset.sql}</code>
                </pre>

                {/* Tabular Results */}
                <div
                  style={{
                    backgroundColor: "var(--phg-bg-card)",
                    borderColor: "var(--phg-border)",
                    borderRadius: "var(--phg-radius-xs)",
                  }}
                  className="overflow-x-auto border"
                >
                  <table className="phg-tabular w-full text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--phg-bg-chrome)",
                          borderColor: "var(--phg-border)",
                          fontFamily: "var(--phg-font-mono)",
                        }}
                        className="border-b text-[11px] text-[var(--phg-ink-secondary)]"
                      >
                        {activePreset.headers.map((h) => (
                          <th key={h} className="px-3 py-2 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--phg-border-subtle)]">
                      {activePreset.rows.map((r) => (
                        <tr key={r.col1}>
                          <td
                            style={{ fontFamily: "var(--phg-font-mono)" }}
                            className="px-3 py-2 font-bold text-[var(--phg-ink)]"
                          >
                            {r.col1}
                          </td>
                          <td className="px-3 py-2 font-semibold text-[var(--phg-ink-secondary)]">
                            {r.col2}
                          </td>
                          <td className="px-3 py-2 font-semibold text-[var(--phg-ink-secondary)]">
                            {r.col3}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--phg-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <PostHogIcon icon={Terminal} size="xs" />
                    <span>
                      {isZh
                        ? `第 ${runCount} 次执行完成 · 耗时 ${activePreset.latency}`
                        : `Execution #${runCount} succeeded in ${activePreset.latency}`}
                    </span>
                  </span>
                  <span style={{ fontFamily: "var(--phg-font-mono)" }}>
                    ClickHouse Cluster EU-1
                  </span>
                </div>
              </div>
            </main>
          </div>
        </PostHogWindow>
      </div>
    </div>
  );
}
