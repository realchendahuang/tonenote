"use client";

import { Check, Cpu, Download, MessageSquare, Plus, RotateCcw, Share2 } from "lucide-react";
import * as React from "react";
import type { StreamdownProps } from "streamdown";
import { ToneReasoningPanel, ToneTokenMeter } from "../ai";
import { ToneInlineReview, ToneStreamMarkdown } from "../ai-stream";
import { toneCn } from "../cn";
import { ToneDynamicPill, type ToneDynamicPillStatus } from "../fluid";
import { triggerToneSound, type ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIcon } from "../icons";
import { triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneButton } from "../ui/button";
import { ToneChatMessage } from "../ui/chat-message";
import { ToneCopyButton } from "../ui/copy-button";
import { TonePromptComposer } from "../ui/prompt-composer";

/* --- 3. ToneAiWorkspaceBlock (Multi-Thread Interactive + Data-Driven) --- */

export type ToneAiWorkspaceThreadGroup = "today" | "yesterday" | "week";

export interface ToneAiWorkspaceThread {
  id: string;
  title: string;
  group?: ToneAiWorkspaceThreadGroup;
  codeFilename?: string;
  prompt: string;
  reasoningSteps: ReadonlyArray<string>;
  replyMarkdown: string;
  reviewOriginal?: string;
  reviewProposed?: string;
  reviewSource?: string;
  reviewRationale?: string;
  tokensUsed?: number;
}

export interface ToneAiWorkspaceBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone workspace */
  contained?: boolean;
  /** Optional custom conversation threads; falls back to curated diagnostics threads */
  threads?: ReadonlyArray<ToneAiWorkspaceThread>;
  defaultThreadId?: string;
  onSendPrompt?: (threadId: string, prompt: string) => void;
  locale?: ToneLocale;
  className?: string;
}

const AI_REPLY_ZH = `已完成 **HKG-01** 边缘节点延迟溯源，核心瓶颈集中在连接池复用与重试退避策略：

1. 当前 \`keepAliveTimeout\` 仅设为 \`5000ms\`，导致跨区长尾请求频繁重建 TLS 握手。
2. 建议调整为 \`30000ms\` 并启用单飞去重（singleflight），预计 P95 延迟降低 **38%**。

\`\`\`ts
export const edgePoolConfig = {
  keepAliveTimeoutMs: 30_000,
  maxSocketsPerOrigin: 64,
  coalesceInflight: true,
};
\`\`\`

| 指标 | 变更前 | 预估变更后 | 变化 |
| --- | ---: | ---: | ---: |
| P95 延迟 | 84 ms | 52 ms | −38.1% |
| TLS 握手复用率 | 71.4% | 96.8% | +25.4pp |`;

const AI_REPLY_EN = `Completed latency trace for **HKG-01** edge node. Two bottlenecks dominate tail latency:

1. \`keepAliveTimeout\` is capped at \`5000ms\`, forcing frequent TLS handshakes on bursty traffic.
2. Raising it to \`30000ms\` with inflight coalescing trims P95 latency by **38%**.

\`\`\`ts
export const edgePoolConfig = {
  keepAliveTimeoutMs: 30_000,
  maxSocketsPerOrigin: 64,
  coalesceInflight: true,
};
\`\`\`

| Metric | Before | Projected | Delta |
| --- | ---: | ---: | ---: |
| P95 Latency | 84 ms | 52 ms | −38.1% |
| TLS Reuse | 71.4% | 96.8% | +25.4pp |`;

function buildDefaultAiThreads(isZh: boolean): ReadonlyArray<ToneAiWorkspaceThread> {
  return [
    {
      id: "t1",
      group: "today",
      codeFilename: "edge-pool.ts",
      title: isZh ? "HKG-01 尾延迟诊断" : "HKG-01 tail latency",
      prompt: isZh
        ? "排查 HKG-01 最近 15 分钟 P95 延迟飙升的原因，并给出最小配置变更。"
        : "Diagnose the HKG-01 P95 latency spike over the past 15m and propose the minimal config fix.",
      reasoningSteps: isZh
        ? [
            "拉取 HKG-01 边缘节点 P95 采样（84ms vs 基线 34ms）",
            "比对 TLS 握手复用率，定位 keepAliveTimeout=5000ms 过短",
            "生成最小向后兼容连接池补丁并校验无回归",
          ]
        : [
            "Fetched HKG-01 P95 samples (84ms vs 34ms baseline)",
            "Correlated TLS reuse drop with keepAliveTimeout=5000ms",
            "Prepared backward-compatible pool diff and verified budget",
          ],
      replyMarkdown: isZh ? AI_REPLY_ZH : AI_REPLY_EN,
      reviewOriginal: "keepAliveTimeoutMs: 5000, maxSocketsPerOrigin: 16",
      reviewProposed: "keepAliveTimeoutMs: 30000, maxSocketsPerOrigin: 64",
      reviewSource: "edge-router.ts:84",
      reviewRationale: isZh
        ? "保持连接池长驻 30s 可减少 72% 重复 TLS 握手开销。"
        : "Keeping warm sockets for 30s eliminates 72% of redundant TLS handshakes.",
      tokensUsed: 28_400,
    },
    {
      id: "t2",
      group: "today",
      codeFilename: "tone-bundler.ts",
      title: isZh ? "Registry 体积优化" : "Registry size audit",
      prompt: isZh
        ? "统计各独立切片的依赖传递体积，定位哪些切片误绑了全量原语包。"
        : "Audit transitive sizes across registry slices and pinpoint accidental full-bundle dependencies.",
      reasoningSteps: isZh
        ? [
            "扫描 tone-bundler.ts 12 个切片的 registryDependencies",
            "定位 charts.json 仅需 motion + format，无需依赖 primitives.json",
            "建议拆分为按需原子 ui/*.json 依赖，预计首包减少 64%",
          ]
        : [
            "Scanned registryDependencies across 12 slices in tone-bundler.ts",
            "Confirmed charts.json only requires motion + format without primitives.json",
            "Proposed atomic ui/*.json links, cutting install footprint by 64%",
          ],
      replyMarkdown: isZh
        ? `审计结果显示 **3 个高频切片** 存在过度捆绑：\n\n- \`ai-stream.json\` 与 \`data-grid.json\` 仅依赖 5 个原子组件，却声明了全量 \`primitives.json\`\n- 改为按需依赖 \`ui/button.json\` 等原子项后，平均安装体积从 **653 KB** 降至 **92 KB**。\n\n| 切片 | 变更前 | 预估变更后 | 变化 |\n| --- | ---: | ---: | ---: |\n| ai-stream.json | 653 KB | 92 KB | −85.9% |\n| data-grid.json | 618 KB | 114 KB | −81.6% |`
        : `Audit flagged **3 high-traffic slices** with oversized transitive bundles:\n\n- \`ai-stream.json\` and \`data-grid.json\` only use 5 primitives yet pull the full \`primitives.json\`\n- Switching to atomic \`ui/*.json\` links shrinks average install payload from **653 KB** to **92 KB**.\n\n| Slice | Before | Projected | Delta |\n| --- | ---: | ---: | ---: |\n| ai-stream.json | 653 KB | 92 KB | −85.9% |\n| data-grid.json | 618 KB | 114 KB | −81.6% |`,
      reviewOriginal: 'registryDependencies: ["base.json", "primitives.json"]',
      reviewProposed: 'registryDependencies: ["base.json", "ui/button.json", "ui/badge.json"]',
      reviewSource: "scripts/tone-bundler.ts:792",
      reviewRationale: isZh
        ? "按需依赖原子 JSON 切片可避免重复写入未使用组件。"
        : "Atomic slice dependencies avoid copying unused primitives into host repos.",
      tokensUsed: 19_200,
    },
    {
      id: "t3",
      group: "today",
      codeFilename: "sqlite-wal.ts",
      title: isZh ? "SQLite WAL 锁排查" : "SQLite WAL lock trace",
      prompt: isZh
        ? "高并发写入时偶发 SQLITE_BUSY，帮我排查读写池配置并给出收口方案。"
        : "Investigate intermittent SQLITE_BUSY under burst writes and propose a safe pool configuration.",
      reasoningSteps: isZh
        ? [
            "检查连接池并发写入数与 checkpoint 触发周期",
            "收口为单写者租约（writer: 1）+ 8 路只读池",
            "补充 busyTimeoutMs: 5000 防止瞬时锁竞争抛错",
          ]
        : [
            "Inspected writer concurrency and WAL checkpoint frequency",
            "Isolated single writer lease (writer: 1) + 8 read connections",
            "Added busyTimeoutMs: 5000 to absorb transient lock contention",
          ],
      replyMarkdown: isZh
        ? `已将读写连接池分离并在写路径启用 \`BEGIN IMMEDIATE\` 串行队列：\n\n- 写事务等待超时提升至 \`5000ms\`，\`wal_autocheckpoint\` 调整为 \`1000\` 页\n- 压测 500 req/s 下 \`SQLITE_BUSY\` 归零。\n\n| 指标 | 变更前 | 预估变更后 | 变化 |\n| --- | ---: | ---: | ---: |\n| 写锁报错率 | 1.8% | 0.0% | −100% |\n| 写事务 P99 | 124 ms | 41 ms | −66.9% |`
        : `Split read/write pools and serialized writes via \`BEGIN IMMEDIATE\`:\n\n- Raised \`busy_timeout\` to \`5000ms\` with \`wal_autocheckpoint = 1000\`\n- Verified zero \`SQLITE_BUSY\` errors at 500 req/s.\n\n| Metric | Before | Projected | Delta |\n| --- | ---: | ---: | ---: |\n| Write Lock Errors | 1.8% | 0.0% | −100% |\n| Write P99 | 124 ms | 41 ms | −66.9% |`,
      reviewOriginal: "createSharedPool(dbPath, { max: 16, mode: 'rw' })",
      reviewProposed: "createWalPool(dbPath, { writer: 1, readers: 8, busyTimeoutMs: 5000 })",
      reviewSource: "src/pool/sqlite-wal.ts:19",
      reviewRationale: isZh
        ? "单写者租约配合多读连接彻底消除 WAL 写锁冲突。"
        : "Single-writer lease paired with concurrent readers eliminates WAL write contention.",
      tokensUsed: 24_600,
    },
    {
      id: "t4",
      group: "yesterday",
      codeFilename: "tls-renew.ts",
      title: isZh ? "SIN-02 证书轮换校验" : "SIN-02 cert rotation check",
      prompt: isZh
        ? "核验 SIN-02 边缘集群 ACME 证书自动续期窗口，避免夜间热重载断连。"
        : "Verify the ACME renewal window on SIN-02 edge nodes to prevent hot-reload connection drops.",
      reasoningSteps: isZh
        ? [
            "检查 SIN-02 边缘节点当前证书到期时间与 OCSP 装订状态",
            "比对热重载优雅排空窗口（当前 3s 偏短）",
            "建议延长排空至 15s 并在到期前 21 天触发预签发",
          ]
        : [
            "Inspected SIN-02 cert expiry and OCSP stapling status",
            "Measured graceful drain window during reload (3s is too short)",
            "Recommended 15s drain and 21-day pre-expiry renewal window",
          ],
      replyMarkdown: isZh
        ? `SIN-02 证书自动续期链路正常，但热重载连接排空窗口偏短：\n\n- 将 \`drainTimeoutMs\` 由 \`3000ms\` 调整至 \`15000ms\`，避免长连接 SSE 在证书切换时被强制重置\n- 续期提前量设为 **21 天**，确保 OCSP 装订缓存平滑衔接。`
        : `SIN-02 renewal pipeline is healthy, though reload drain is too tight:\n\n- Increase \`drainTimeoutMs\` from \`3000ms\` to \`15000ms\` so active SSE streams finish cleanly\n- Renew **21 days** before expiry to keep OCSP stapling warm.`,
      reviewOriginal: "drainTimeoutMs: 3000, renewBeforeDays: 7",
      reviewProposed: "drainTimeoutMs: 15000, renewBeforeDays: 21",
      reviewSource: "infra/edge/tls-renew.ts:42",
      reviewRationale: isZh
        ? "15s 优雅排空可覆盖 99.9% 在途长连接请求。"
        : "A 15s drain window covers 99.9% of inflight long-lived requests.",
      tokensUsed: 16_800,
    },
    {
      id: "t5",
      group: "yesterday",
      codeFilename: "stream-queue.ts",
      title: isZh ? "流式 SSE 背压调优" : "SSE backpressure tuning",
      prompt: isZh
        ? "弱网客户端订阅长输出时内存占用偏高，给出流式分片缓冲上限建议。"
        : "Slow clients cause elevated memory during long SSE streams; recommend chunk buffer bounds.",
      reasoningSteps: isZh
        ? [
            "分析慢消费者堆积队列与高水位线阈值",
            "限制单连接缓冲上限为 64 KB 并启用块合并发送",
            "验证峰值内存占用下降 58%",
          ]
        : [
            "Profiled slow-consumer queue buildup and high-water marks",
            "Capped per-socket buffer at 64 KB with micro-batch flushing",
            "Verified 58% peak RSS reduction under throttled 3G links",
          ],
      replyMarkdown: isZh
        ? `弱网场景下未设高水位线导致未确认分片无限驻留堆内存：\n\n- 将单连接 \`highWaterMark\` 设为 **64 KB**，合并 16ms 窗口内增量 token 帧\n- 超过 250ms 未排空则自动降级为摘要帧并释放缓存。`
        : `Unbounded write queues retain unacked chunks under slow links:\n\n- Cap per-stream \`highWaterMark\` at **64 KB** and coalesce frames over 16ms\n- Shed stale deltas after 250ms backpressure to protect worker RSS.`,
      reviewOriginal: "highWaterMark: Infinity, flushIntervalMs: 0",
      reviewProposed: "highWaterMark: 65536, flushIntervalMs: 16",
      reviewSource: "src/stream/stream-queue.ts:61",
      reviewRationale: isZh
        ? "有界缓冲配合 16ms 合并可降低 58% 峰值内存开销。"
        : "Bounded buffers with 16ms coalescing cut peak memory usage by 58%.",
      tokensUsed: 21_300,
    },
    {
      id: "t6",
      group: "yesterday",
      codeFilename: "turbo.json",
      title: isZh ? "CI 缓存命中率下降" : "CI cache hit regression",
      prompt: isZh
        ? "本周构建缓存命中率从 91% 掉到 64%，定位失效的环境变量输入。"
        : "Build cache hit rate fell from 91% to 64% this week; identify the busting env inputs.",
      reasoningSteps: isZh
        ? [
            "比对最近 20 次 CI 构建哈希差异",
            "定位 BUILD_TIMESTAMP 误写入 globalEnv 导致全量缓存穿透",
            "将其移出哈希输入后缓存命中率恢复至 93%",
          ]
        : [
            "Diffed task hashes across the last 20 CI runs",
            "Found BUILD_TIMESTAMP leaking into globalEnv and busting every build",
            "Moved timestamp to passThroughEnv, restoring 93% cache hit rate",
          ],
      replyMarkdown: isZh
        ? `定位到 \`BUILD_TIMESTAMP\` 被误加入全局哈希输入，每次提交都会穿透全部任务缓存：\n\n- 迁移至 \`passThroughEnv\` 后，类型检查与单测平均耗时从 **4m 18s** 缩短至 **52s**。`
        : `\`BUILD_TIMESTAMP\` was included in global hash inputs, busting all downstream tasks:\n\n- Moving it to \`passThroughEnv\` cuts average CI duration from **4m 18s** to **52s**.`,
      reviewOriginal: 'globalEnv: ["NODE_ENV", "BUILD_TIMESTAMP"]',
      reviewProposed: 'globalEnv: ["NODE_ENV"], passThroughEnv: ["BUILD_TIMESTAMP"]',
      reviewSource: "turbo.json:14",
      reviewRationale: isZh
        ? "移除易变时间戳输入即可恢复 93% 远程缓存命中率。"
        : "Excluding volatile timestamps restores 93% remote cache hit rate.",
      tokensUsed: 14_900,
    },
    {
      id: "t7",
      group: "week",
      codeFilename: "rate-limiter.ts",
      title: isZh ? "边缘限流令牌桶重构" : "Edge token bucket refactor",
      prompt: isZh
        ? "统一匿名与认证请求的突发限流配额，避免冷启动瞬间误拦截健康探测。"
        : "Unify burst rate-limit quotas for anonymous and authed traffic without tripping health probes.",
      reasoningSteps: isZh
        ? [
            "梳理健康探测路径与常规 API 突发曲线",
            "将 /healthz 纳入只读白名单并收口双桶配置",
            "压测确认误拦截率降至 0%",
          ]
        : [
            "Reviewed health probe paths against API burst profiles",
            "Exempted /healthz and unified dual-bucket refill rates",
            "Verified 0% false-positive throttles during cold starts",
          ],
      replyMarkdown: isZh
        ? `已收敛为统一滑动令牌桶，并将只读探测路径独立隔离：\n\n- 认证租户默认 **120 req/s**（突发 240），匿名流量 **30 req/s**（突发 60）\n- 健康探测不再占用业务桶配额。`
        : `Consolidated into a single token bucket with probe isolation:\n\n- Authenticated tenants get **120 req/s** (240 burst); anonymous gets **30 req/s** (60 burst)\n- Health checks bypass tenant quotas cleanly.`,
      reviewOriginal: "burst: 30, bypassPaths: []",
      reviewProposed: 'burst: 60, bypassPaths: ["/healthz", "/readyz"]',
      reviewSource: "src/edge/rate-limiter.ts:28",
      reviewRationale: isZh
        ? "探测路径独立放行可杜绝节点冷启动阶段误报警。"
        : "Bypassing readiness probes eliminates false alerts on cold boot.",
      tokensUsed: 18_100,
    },
    {
      id: "t8",
      group: "week",
      codeFilename: "metrics-index.sql",
      title: isZh ? "慢查询索引覆盖分析" : "Slow query index coverage",
      prompt: isZh
        ? "edge_metrics 按 region + created_at 聚合耗时超过 400ms，评估复合覆盖索引收益。"
        : "Aggregations on edge_metrics by region + created_at exceed 400ms; evaluate a covering index.",
      reasoningSteps: isZh
        ? [
            "解析 EXPLAIN QUERY PLAN，确认存在全表回表扫描",
            "设计 (region, created_at DESC, pool_mode, p95_ms) 覆盖索引",
            "预估 15 分钟窗口聚合耗时从 420ms 降至 14ms",
          ]
        : [
            "Inspected EXPLAIN QUERY PLAN and found full table lookups",
            "Designed covering index on (region, created_at DESC, pool_mode, p95_ms)",
            "Projected 15m window query time drops from 420ms to 14ms",
          ],
      replyMarkdown: isZh
        ? `当前查询命中 \`region\` 单列索引后仍需回表读取 \`p95_ms\` 与 \`pool_mode\`：\n\n- 建立复合覆盖索引后可完全走 **Index-Only Scan**，聚合耗时由 **420 ms** 降至 **14 ms**。`
        : `The single-column \`region\` index still incurs heap fetches for \`p95_ms\` and \`pool_mode\`:\n\n- Adding a covering index enables an **Index-Only Scan**, dropping query latency from **420 ms** to **14 ms**.`,
      reviewOriginal: "CREATE INDEX idx_edge_region ON edge_metrics(region);",
      reviewProposed:
        "CREATE INDEX idx_edge_region_ts ON edge_metrics(region, created_at DESC, pool_mode, p95_ms);",
      reviewSource: "db/migrations/014_metrics_index.sql:6",
      reviewRationale: isZh
        ? "覆盖索引消除回表 IO，使看板 P95 查询稳定在 15ms 以内。"
        : "Covering index avoids table lookups and keeps dashboard queries under 15ms.",
      tokensUsed: 15_400,
    },
  ];
}

function extractCodeText(node: React.ReactNode): string {
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractCodeText).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractCodeText(node.props.children);
  }
  return "";
}

function extractCodeLang(node: React.ReactNode): string {
  if (React.isValidElement<{ className?: string }>(node)) {
    const cls = node.props.className ?? "";
    const match = /language-([^\s]+)/.exec(cls);
    if (match?.[1]) return match[1];
  }
  return "ts";
}

function triggerTextDownload(content: string, filename: string) {
  if (typeof window === "undefined" || !content) return;
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function AiCodeBlockCard({
  code,
  filename,
  isZh,
  locale,
}: {
  code: string;
  filename: string;
  isZh: boolean;
  locale: ToneLocale;
}) {
  return (
    <div className="my-2 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="flex h-8 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5">
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular truncate font-medium text-[var(--tone-ink-secondary)]"
        >
          {filename}
        </span>
        <div className="flex shrink-0 items-center gap-1">
          <ToneCopyButton
            value={code}
            variant="ghost"
            size="icon-xs"
            aria-label={isZh ? "复制代码" : "Copy code"}
            locale={locale}
          />
          <button
            type="button"
            onClick={() => {
              triggerToneHaptic("selection");
              triggerToneSound("confirm");
              triggerTextDownload(code, filename);
            }}
            aria-label={isZh ? `下载 ${filename}` : `Download ${filename}`}
            className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:min-h-[44px] [@media(hover:none),(pointer:coarse)]:min-w-[44px]"
          >
            <Download size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        </div>
      </div>
      <div className="bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
        <pre
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
          className="tone-scrollbar m-0 overflow-x-auto leading-[1.55] text-[var(--tone-ink)]"
        >
          <code className="tone-tabular">{code}</code>
        </pre>
      </div>
    </div>
  );
}

const THREAD_GROUPS: ReadonlyArray<ToneAiWorkspaceThreadGroup> = ["today", "yesterday", "week"];

export function ToneAiWorkspaceBlock({
  contained = true,
  threads: customThreads,
  defaultThreadId,
  onSendPrompt,
  locale,
  className = "",
}: ToneAiWorkspaceBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const resolvedThreads = React.useMemo(
    () => (customThreads && customThreads.length > 0 ? customThreads : buildDefaultAiThreads(isZh)),
    [customThreads, isZh]
  );

  const [activeThreadId, setActiveThreadId] = React.useState(
    () => defaultThreadId ?? resolvedThreads[0]?.id ?? "t1"
  );
  const activeThreadData =
    resolvedThreads.find((t) => t.id === activeThreadId) ?? resolvedThreads[0]!;

  const [prompt, setPrompt] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [streamedChars, setStreamedChars] = React.useState(activeThreadData.replyMarkdown.length);
  const [pillStatus, setPillStatus] = React.useState<ToneDynamicPillStatus>("success");
  const [pillExpanded, setPillExpanded] = React.useState(false);
  const [sharedCopied, setSharedCopied] = React.useState(false);
  const [reviewStatuses, setReviewStatuses] = React.useState<
    Record<string, "pending" | "accepted" | "reverted">
  >({});
  const [followUpsByThread, setFollowUpsByThread] = React.useState<
    Record<string, Array<{ id: string; user: string; assistant: string }>>
  >({});
  const submitTimerRef = React.useRef<number | null>(null);
  const shareTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) window.clearTimeout(submitTimerRef.current);
      if (shareTimerRef.current !== null) window.clearTimeout(shareTimerRef.current);
    };
  }, []);

  const fullMarkdown = activeThreadData.replyMarkdown;
  const reviewStatus = reviewStatuses[activeThreadData.id] ?? "pending";
  const followUps = followUpsByThread[activeThreadData.id] ?? [];

  React.useEffect(() => {
    setStreaming(false);
    setStreamedChars(fullMarkdown.length);
    setPillStatus("success");
  }, [activeThreadData.id, fullMarkdown]);

  React.useEffect(() => {
    if (!streaming) return;
    const id = window.setInterval(() => {
      setStreamedChars((prev) => Math.min(fullMarkdown.length, prev + 22));
    }, 36);
    return () => window.clearInterval(id);
  }, [streaming, fullMarkdown.length]);

  React.useEffect(() => {
    if (streaming && streamedChars >= fullMarkdown.length) {
      setStreaming(false);
      setPillStatus("success");
    }
  }, [streaming, streamedChars, fullMarkdown.length]);

  const regenerateReply = () => {
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    setStreamedChars(18);
    setStreaming(true);
    setPillStatus("loading");
  };

  const handleExportThread = () => {
    triggerToneHaptic("selection");
    triggerToneSound("confirm");
    const report = `# ${activeThreadData.title}\n\n> ${activeThreadData.prompt}\n\n${activeThreadData.replyMarkdown}\n`;
    triggerTextDownload(report, `${activeThreadData.id}-diagnosis.md`);
  };

  const handleShareThread = async () => {
    triggerToneHaptic("selection");
    triggerToneSound("confirm");
    const summary = `${activeThreadData.title}\n\n${activeThreadData.replyMarkdown}`;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(summary);
      } catch {
        // fallback no-op in restricted test environments
      }
    }
    setSharedCopied(true);
    if (shareTimerRef.current !== null) window.clearTimeout(shareTimerRef.current);
    shareTimerRef.current = window.setTimeout(() => {
      setSharedCopied(false);
      shareTimerRef.current = null;
    }, 1600);
  };

  const handleSubmit = () => {
    const trimmed = prompt.trim();
    if (!trimmed) return;
    onSendPrompt?.(activeThreadData.id, trimmed);
    setPrompt("");
    setPillStatus("loading");
    const reply = isZh
      ? `已围绕 **${trimmed.slice(0, 32)}** 完成补充核验：当前配置补丁通过全部回归断言，可在灰度环境直接应用。`
      : `Verified follow-up on **${trimmed.slice(0, 32)}**: patch passes all regression checks and is ready for canary rollout.`;
    setFollowUpsByThread((prev) => ({
      ...prev,
      [activeThreadData.id]: [
        ...(prev[activeThreadData.id] ?? []),
        { id: `fu-${Date.now()}`, user: trimmed, assistant: reply },
      ],
    }));
    if (submitTimerRef.current !== null) {
      window.clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = window.setTimeout(() => {
      setPillStatus("success");
      submitTimerRef.current = null;
    }, 280);
  };

  const hasGroupedThreads = resolvedThreads.some((t) => Boolean(t.group));
  const groupLabels: Record<ToneAiWorkspaceThreadGroup, string> = {
    today: isZh ? "今天" : "Today",
    yesterday: isZh ? "昨天" : "Yesterday",
    week: isZh ? "近 7 天" : "Last 7 days",
  };

  const activeCodeFilename = activeThreadData.codeFilename ?? "edge-pool.ts";

  const markdownComponents = React.useMemo<NonNullable<StreamdownProps["components"]>>(
    () => ({
      pre: ({ children }) => {
        const codeText = extractCodeText(children).replace(/\n$/, "");
        const lang = extractCodeLang(children);
        const filename = activeCodeFilename || `snippet.${lang}`;
        return (
          <AiCodeBlockCard code={codeText} filename={filename} isZh={isZh} locale={activeLocale} />
        );
      },
      table: ({ children, node: _node, ...props }) => (
        <div className="my-2 w-full overflow-x-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <table className="m-0 !table w-full border-collapse" {...props}>
            {children}
          </table>
        </div>
      ),
      thead: ({ children, node: _node, ...props }) => (
        <thead className="bg-[var(--tone-bg-subtle)]" {...props}>
          {children}
        </thead>
      ),
      tbody: ({ children, node: _node, ...props }) => (
        <tbody className="divide-y divide-[var(--tone-border-subtle)]" {...props}>
          {children}
        </tbody>
      ),
      tr: ({ children, node: _node, ...props }) => (
        <tr className="border-0" {...props}>
          {children}
        </tr>
      ),
      th: ({ children, node: _node, ...props }) => (
        <th
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="border-b border-[var(--tone-border)] px-3.5 py-2 font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] not-first:text-end first:text-start"
          {...props}
        >
          {children}
        </th>
      ),
      td: ({ children, node: _node, ...props }) => (
        <td
          style={{ fontSize: "var(--tone-text-caption)" }}
          className="tone-tabular border-0 px-3.5 py-2 text-[var(--tone-ink-secondary)] not-first:text-end first:text-start first:font-medium first:text-[var(--tone-ink)] last:font-medium last:text-[var(--tone-success-ink)]"
          {...props}
        >
          {children}
        </td>
      ),
      strong: ({ children, node: _node, ...props }) => (
        <strong className="tone-tabular font-semibold text-[var(--tone-ink)]" {...props}>
          {children}
        </strong>
      ),
    }),
    [activeCodeFilename, activeLocale, isZh]
  );

  const displayedMarkdown = fullMarkdown.slice(0, streamedChars);
  const MainTag = contained ? "div" : "main";
  const TitleTag = contained ? "span" : "h1";

  const renderThreadButton = (t: ToneAiWorkspaceThread) => {
    const active = t.id === activeThreadData.id;
    return (
      <button
        key={t.id}
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={() => setActiveThreadId(t.id)}
        style={{ fontSize: "var(--tone-text-caption)" }}
        className={toneCn(
          "tone-focus tone-tabular flex shrink-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)] lg:w-full [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
          active
            ? "tone-nav-item-active font-medium text-[var(--tone-ink)]"
            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        )}
      >
        <ToneIcon icon={MessageSquare} size={13} weight={active ? "duotone" : "outline"} />
        <span className="truncate">{t.title}</span>
      </button>
    );
  };

  return (
    <div
      className={toneCn(
        "grid w-full grid-cols-1",
        contained
          ? "tone-card min-h-[560px] overflow-hidden rounded-[var(--tone-radius-xl)] lg:grid-cols-[228px_minmax(0,1fr)]"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] shadow-none lg:h-dvh lg:grid-cols-[260px_minmax(0,1fr)] lg:overflow-hidden",
        className
      )}
    >
      {/* Left Thread Sidebar */}
      <aside
        className={toneCn(
          "flex flex-col border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] p-3 lg:min-h-0 lg:border-e lg:border-b-0",
          !contained && "lg:p-3.5"
        )}
      >
        <div className="mb-2.5 flex shrink-0 items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <ToneIcon icon={Cpu} size="sm" weight="duotone" />
            <span
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="font-semibold text-[var(--tone-ink)]"
            >
              {isZh ? "智能体会话" : "Agent Threads"}
            </span>
          </div>
          <ToneButton
            variant="ghost"
            size="icon"
            aria-label={isZh ? "新建会话" : "New thread"}
            onClick={() => {
              setPrompt("");
              setActiveThreadId(resolvedThreads[0]?.id ?? "t1");
            }}
          >
            <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </ToneButton>
        </div>

        <nav
          aria-label={isZh ? "会话历史" : "Thread history"}
          className="tone-scrollbar flex gap-1 overflow-x-auto pb-1 lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:pb-0"
        >
          {hasGroupedThreads ? (
            <>
              <div className="flex gap-1 lg:hidden">{resolvedThreads.map(renderThreadButton)}</div>
              <div className="hidden space-y-3 lg:block">
                {THREAD_GROUPS.map((groupKey) => {
                  const groupItems = resolvedThreads.filter(
                    (t) => (t.group ?? "today") === groupKey
                  );
                  if (groupItems.length === 0) return null;
                  return (
                    <div key={groupKey} className="space-y-0.5">
                      <div
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="tone-tabular px-2.5 py-1 font-medium text-[var(--tone-ink-muted)]"
                      >
                        {groupLabels[groupKey]}
                      </div>
                      {groupItems.map(renderThreadButton)}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            resolvedThreads.map(renderThreadButton)
          )}
        </nav>

        <div className="mt-3 hidden shrink-0 border-t border-[var(--tone-border-subtle)] pt-3 lg:block">
          <ToneTokenMeter
            usedTokens={(activeThreadData.tokensUsed ?? 28_400) + followUps.length * 1_240}
            maxTokens={128_000}
            cacheHitRate={86}
            model="claude-sonnet"
            locale={activeLocale}
          />
        </div>
      </aside>

      {/* Main Agent Conversation Column */}
      <MainTag className="flex min-h-0 min-w-0 flex-col bg-[var(--tone-bg)]">
        {/* Top Workspace Header Bar */}
        <div
          className={toneCn(
            "flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2",
            !contained && "px-5 py-2.5 sm:px-6"
          )}
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
            <TitleTag
              style={{ fontSize: "var(--tone-text-base)" }}
              className="tone-tabular truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {activeThreadData.title}
            </TitleTag>
            <ToneDynamicPill
              status={pillStatus}
              label={
                pillStatus === "loading"
                  ? isZh
                    ? "正在生成诊断"
                    : "Analyzing trace"
                  : isZh
                    ? "3 项校验通过"
                    : "3 checks passed"
              }
              detail={isZh ? "1.2s · 1,840 tok" : "1.2s · 1,840 tok"}
              expanded={pillExpanded}
              onExpandedChange={setPillExpanded}
              expandedContent={
                <div className="space-y-1 text-[length:var(--tone-text-sm)]">
                  <div className="flex justify-between">
                    <span className="text-[var(--tone-ink-muted)]">trace_edge_latency</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink)]">312 ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--tone-ink-muted)]">inspect_tls_pool</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink)]">184 ms</span>
                  </div>
                </div>
              }
              locale={activeLocale}
            />
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <ToneButton variant="ghost" size="sm" onClick={handleExportThread}>
              <Download size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "导出" : "Export"}</span>
            </ToneButton>
            <ToneButton variant="ghost" size="sm" onClick={handleShareThread}>
              {sharedCopied ? (
                <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              ) : (
                <Share2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              )}
              <span>{sharedCopied ? (isZh ? "已复制" : "Copied") : isZh ? "分享" : "Share"}</span>
            </ToneButton>
          </div>
        </div>

        {/* Scrollable Thread Body */}
        <div
          className={toneCn(
            "tone-scrollbar min-h-0 flex-1 overflow-y-auto",
            contained ? "space-y-3 p-4" : "px-4 py-4 sm:px-8"
          )}
        >
          <div className={contained ? "space-y-3" : "mx-auto w-full max-w-[820px] space-y-3"}>
            <ToneChatMessage
              role="user"
              content={activeThreadData.prompt}
              className="tone-tabular"
            />

            <ToneReasoningPanel
              status={streaming ? "thinking" : "done"}
              durationSec={1.2}
              steps={activeThreadData.reasoningSteps}
              locale={activeLocale}
            />

            <div className="space-y-1.5 px-0.5">
              <ToneStreamMarkdown
                mode="streaming"
                isAnimating={streaming}
                caret={streaming ? "block" : undefined}
                controls={false}
                components={markdownComponents}
                className="tone-tabular [&_ol]:my-1.5 [&_ol]:space-y-1 [&_p]:my-1.5 [&_ul]:my-1.5 [&_ul]:space-y-1"
              >
                {displayedMarkdown}
              </ToneStreamMarkdown>

              <div className="flex items-center gap-1 pt-0.5">
                <ToneCopyButton
                  value={fullMarkdown}
                  variant="ghost"
                  size="icon-xs"
                  aria-label={isZh ? "复制回复" : "Copy response"}
                  locale={activeLocale}
                />
                <button
                  type="button"
                  onClick={regenerateReply}
                  aria-label={isZh ? "重新生成回复" : "Regenerate response"}
                  className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:min-h-[44px] [@media(hover:none),(pointer:coarse)]:min-w-[44px]"
                >
                  <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              </div>
            </div>

            {activeThreadData.reviewOriginal && activeThreadData.reviewProposed && (
              <ToneInlineReview
                compact
                original={activeThreadData.reviewOriginal}
                proposed={activeThreadData.reviewProposed}
                confidence={0.94}
                source={
                  activeThreadData.reviewSource
                    ? { label: activeThreadData.reviewSource }
                    : undefined
                }
                status={reviewStatus}
                onStatusChange={(next) =>
                  setReviewStatuses((prev) => ({ ...prev, [activeThreadData.id]: next }))
                }
                rationale={
                  activeThreadData.reviewRationale ? (
                    <span className="tone-tabular">{activeThreadData.reviewRationale}</span>
                  ) : undefined
                }
                locale={activeLocale}
                className="tone-tabular"
              />
            )}

            {followUps.map((turn) => (
              <div key={turn.id} className="space-y-3">
                <ToneChatMessage role="user" content={turn.user} className="tone-tabular" />
                <ToneChatMessage
                  role="assistant"
                  content={
                    <ToneStreamMarkdown
                      mode="static"
                      controls={false}
                      components={markdownComponents}
                      className="tone-tabular"
                    >
                      {turn.assistant}
                    </ToneStreamMarkdown>
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Prompt Composer */}
        <div
          className={toneCn(
            "shrink-0 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)]",
            contained ? "p-3" : "px-4 py-3 sm:px-8"
          )}
        >
          <div className={contained ? undefined : "mx-auto w-full max-w-[820px]"}>
            <TonePromptComposer
              value={prompt}
              onChange={setPrompt}
              onSubmit={handleSubmit}
              onStop={() => {
                setStreaming(false);
                setPillStatus("idle");
              }}
              streaming={streaming}
              placeholder={
                isZh ? "继续追问或输入 /apply 应用补丁..." : "Ask a follow-up or type /apply..."
              }
              locale={activeLocale}
              className="p-2.5"
            />
          </div>
        </div>
      </MainTag>
    </div>
  );
}
