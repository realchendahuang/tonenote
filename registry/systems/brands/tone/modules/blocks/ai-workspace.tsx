"use client";

import { Check, Cpu, Download, MessageSquare, Plus, RotateCcw, Share2 } from "lucide-react";
import * as React from "react";
import type { StreamdownProps } from "streamdown";
import { ToneReasoningPanel, ToneTokenMeter } from "../ai";
import { ToneInlineReview, ToneStreamMarkdown } from "../ai-stream";
import { toneCn } from "../cn";
import { ToneDynamicPill, type ToneDynamicPillStatus } from "../fluid";
import { triggerToneSound, type ToneLocale } from "../format";
import { ToneGlass, ToneScrollHeader } from "../glass";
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

const AI_REPLY_ZH = `**HKG-01** 尾延迟溯源：\`keepAliveTimeout\` 仅 \`5000ms\` 导致频繁重建 TLS。建议调至 \`30000ms\` 并启用 singleflight，P95 预计降 **38%**。

\`\`\`ts
export const edgePoolConfig = {
  keepAliveTimeoutMs: 30_000,
  maxSocketsPerOrigin: 64,
  coalesceInflight: true,
};
\`\`\`

| 指标 | 变更前 | 预估 | 变化 |
| --- | ---: | ---: | ---: |
| P95 延迟 | 84 ms | 52 ms | −38.1% |
| TLS 复用率 | 71.4% | 96.8% | +25.4pp |`;

const AI_REPLY_EN = `**HKG-01** trace: \`keepAliveTimeout\` at \`5000ms\` triggers frequent TLS handshakes. Raise to \`30000ms\` with inflight coalescing for **−38%** P95.

\`\`\`ts
export const edgePoolConfig = {
  keepAliveTimeoutMs: 30_000,
  maxSocketsPerOrigin: 64,
  coalesceInflight: true,
};
\`\`\`

| Metric | Before | After | Delta |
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
        ? "排查 HKG-01 近 15m P95 飙升，给出最小补丁。"
        : "Trace HKG-01 15m P95 spike and propose minimal fix.",
      reasoningSteps: isZh
        ? [
            "采样 HKG-01 P95（84ms vs 基线 34ms）",
            "定位 keepAliveTimeout=5000ms 导致 TLS 重建",
            "生成向后兼容连接池补丁",
          ]
        : [
            "Sampled HKG-01 P95 (84ms vs 34ms)",
            "Traced TLS drops to keepAliveTimeout=5000ms",
            "Prepared backward-compatible pool diff",
          ],
      replyMarkdown: isZh ? AI_REPLY_ZH : AI_REPLY_EN,
      reviewOriginal: "keepAliveTimeoutMs: 5000, maxSocketsPerOrigin: 16",
      reviewProposed: "keepAliveTimeoutMs: 30000, maxSocketsPerOrigin: 64",
      reviewSource: "edge-router.ts:84",
      reviewRationale: isZh
        ? "长驻 30s 减少 72% TLS 握手。"
        : "30s keepalive cuts TLS handshakes by 72%.",
      tokensUsed: 28_400,
    },
    {
      id: "t2",
      group: "today",
      codeFilename: "tone-bundler.ts",
      title: isZh ? "Registry 体积优化" : "Registry size audit",
      prompt: isZh
        ? "审计切片依赖体积，找出误绑 primitives.json 的项。"
        : "Audit slice bundle sizes for accidental primitives.json links.",
      reasoningSteps: isZh
        ? [
            "扫描 12 个切片 registryDependencies",
            "确认 charts.json 无需 primitives.json",
            "拆分为原子 ui/*.json 依赖（−64%）",
          ]
        : [
            "Scanned 12 slices in tone-bundler.ts",
            "Confirmed charts.json skips primitives.json",
            "Switched to atomic ui/*.json (−64%)",
          ],
      replyMarkdown: isZh
        ? `**3 个切片** 存在过度捆绑：改为按需依赖 \`ui/*.json\` 后，平均安装体积 **653 KB → 92 KB**。\n\n| 切片 | 变更前 | 预估 | 变化 |\n| --- | ---: | ---: | ---: |\n| ai-stream.json | 653 KB | 92 KB | −85.9% |\n| data-grid.json | 618 KB | 114 KB | −81.6% |`
        : `**3 slices** over-bundle \`primitives.json\`. Switching to atomic \`ui/*.json\` cuts average install **653 KB → 92 KB**.\n\n| Slice | Before | After | Delta |\n| --- | ---: | ---: | ---: |\n| ai-stream.json | 653 KB | 92 KB | −85.9% |\n| data-grid.json | 618 KB | 114 KB | −81.6% |`,
      reviewOriginal: 'registryDependencies: ["base.json", "primitives.json"]',
      reviewProposed: 'registryDependencies: ["base.json", "ui/button.json", "ui/badge.json"]',
      reviewSource: "scripts/tone-bundler.ts:792",
      reviewRationale: isZh
        ? "按需原子依赖避免拷贝未用组件。"
        : "Atomic links skip unused primitives.",
      tokensUsed: 19_200,
    },
    {
      id: "t3",
      group: "today",
      codeFilename: "sqlite-wal.ts",
      title: isZh ? "SQLite WAL 锁排查" : "SQLite WAL lock trace",
      prompt: isZh
        ? "高并发写偶发 SQLITE_BUSY，给出读写池收口方案。"
        : "Fix intermittent SQLITE_BUSY under burst writes.",
      reasoningSteps: isZh
        ? [
            "核查写并发与 checkpoint 周期",
            "拆分为单写者（1）+ 8 路只读池",
            "设置 busyTimeoutMs: 5000",
          ]
        : [
            "Checked writer concurrency & checkpoints",
            "Split into 1 writer + 8 readers",
            "Added busyTimeoutMs: 5000",
          ],
      replyMarkdown: isZh
        ? `分离读写池并串行 \`BEGIN IMMEDIATE\`，\`busy_timeout=5000ms\`，500 req/s 下 \`SQLITE_BUSY\` 归零。\n\n| 指标 | 变更前 | 预估 | 变化 |\n| --- | ---: | ---: | ---: |\n| 写锁报错 | 1.8% | 0.0% | −100% |\n| 写入 P99 | 124 ms | 41 ms | −66.9% |`
        : `Isolated writer with \`BEGIN IMMEDIATE\` and \`busy_timeout=5000ms\`; zero \`SQLITE_BUSY\` at 500 req/s.\n\n| Metric | Before | After | Delta |\n| --- | ---: | ---: | ---: |\n| Lock Errors | 1.8% | 0.0% | −100% |\n| Write P99 | 124 ms | 41 ms | −66.9% |`,
      reviewOriginal: "createSharedPool(dbPath, { max: 16, mode: 'rw' })",
      reviewProposed: "createWalPool(dbPath, { writer: 1, readers: 8, busyTimeoutMs: 5000 })",
      reviewSource: "src/pool/sqlite-wal.ts:19",
      reviewRationale: isZh
        ? "单写者 + 多读池消除 WAL 写锁冲突。"
        : "Single writer + read pool eliminates WAL lock contention.",
      tokensUsed: 24_600,
    },
    {
      id: "t4",
      group: "yesterday",
      codeFilename: "tls-renew.ts",
      title: isZh ? "SIN-02 证书轮换校验" : "SIN-02 cert rotation check",
      prompt: isZh
        ? "核验 SIN-02 证书续期窗口，防热重载断连。"
        : "Check SIN-02 ACME renewal window to prevent reload drops.",
      reasoningSteps: isZh
        ? ["检查证书到期与 OCSP 状态", "当前热重载排空 3s 偏短", "延长排空至 15s、提前 21 天续期"]
        : [
            "Checked cert expiry & OCSP status",
            "3s reload drain is too tight",
            "Set 15s drain & 21d pre-renewal",
          ],
      replyMarkdown: isZh
        ? `续期链路正常，建议 \`drainTimeoutMs\` 调至 \`15000ms\` 保护在途 SSE，并提前 **21 天** 续期。`
        : `Renewal is healthy. Raise \`drainTimeoutMs\` to \`15000ms\` for active SSE streams and renew **21d** early.`,
      reviewOriginal: "drainTimeoutMs: 3000, renewBeforeDays: 7",
      reviewProposed: "drainTimeoutMs: 15000, renewBeforeDays: 21",
      reviewSource: "infra/edge/tls-renew.ts:42",
      reviewRationale: isZh
        ? "15s 排空覆盖 99.9% 在途长连接。"
        : "15s drain covers 99.9% of inflight streams.",
      tokensUsed: 16_800,
    },
    {
      id: "t5",
      group: "yesterday",
      codeFilename: "stream-queue.ts",
      title: isZh ? "流式 SSE 背压调优" : "SSE backpressure tuning",
      prompt: isZh
        ? "弱网 SSE 订阅内存偏高，给出缓冲上限建议。"
        : "Cap SSE chunk buffers for slow clients.",
      reasoningSteps: isZh
        ? ["分析慢消费者队列高水位", "单连接上限 64 KB + 16ms 合并", "峰值 RSS 下降 58%"]
        : ["Profiled slow-consumer queues", "Capped at 64 KB + 16ms batching", "Peak RSS down 58%"],
      replyMarkdown: isZh
        ? `单连接 \`highWaterMark\` 设为 **64 KB** 并按 16ms 合并帧，超 250ms 降级摘要以控内存。`
        : `Cap \`highWaterMark\` at **64 KB** with 16ms coalescing; shed stale deltas after 250ms.`,
      reviewOriginal: "highWaterMark: Infinity, flushIntervalMs: 0",
      reviewProposed: "highWaterMark: 65536, flushIntervalMs: 16",
      reviewSource: "src/stream/stream-queue.ts:61",
      reviewRationale: isZh
        ? "有界缓冲 + 16ms 合并降 58% 内存。"
        : "Bounded buffers + 16ms batching cut RSS 58%.",
      tokensUsed: 21_300,
    },
    {
      id: "t6",
      group: "yesterday",
      codeFilename: "turbo.json",
      title: isZh ? "CI 缓存命中率下降" : "CI cache hit regression",
      prompt: isZh
        ? "CI 缓存命中率从 91% 跌至 64%，定位失效变量。"
        : "CI cache hit dropped 91% → 64%; find busting env.",
      reasoningSteps: isZh
        ? ["比对近 20 次构建哈希", "定位 BUILD_TIMESTAMP 误入 globalEnv", "移出后命中率恢复 93%"]
        : [
            "Diffed last 20 CI hashes",
            "BUILD_TIMESTAMP leaked into globalEnv",
            "Moved to passThroughEnv (93% hit)",
          ],
      replyMarkdown: isZh
        ? `\`BUILD_TIMESTAMP\` 误入 \`globalEnv\` 导致缓存穿透；移至 \`passThroughEnv\` 后平均耗时 **4m 18s → 52s**。`
        : `\`BUILD_TIMESTAMP\` in \`globalEnv\` busted all tasks. Moving it to \`passThroughEnv\` cuts CI **4m 18s → 52s**.`,
      reviewOriginal: 'globalEnv: ["NODE_ENV", "BUILD_TIMESTAMP"]',
      reviewProposed: 'globalEnv: ["NODE_ENV"], passThroughEnv: ["BUILD_TIMESTAMP"]',
      reviewSource: "turbo.json:14",
      reviewRationale: isZh
        ? "移除时间戳输入恢复 93% 命中率。"
        : "Excluding timestamp restores 93% cache hit.",
      tokensUsed: 14_900,
    },
    {
      id: "t7",
      group: "week",
      codeFilename: "rate-limiter.ts",
      title: isZh ? "边缘限流令牌桶重构" : "Edge token bucket refactor",
      prompt: isZh
        ? "统一边缘限流桶并放行健康探测。"
        : "Unify edge rate limits and exempt health probes.",
      reasoningSteps: isZh
        ? ["对比探测路径与突发曲线", "放行 /healthz 与 /readyz", "冷启动误拦截降至 0%"]
        : [
            "Mapped probe paths vs bursts",
            "Exempted /healthz & /readyz",
            "0% cold-start false throttles",
          ],
      replyMarkdown: isZh
        ? `收敛为滑动令牌桶：认证 **120 req/s**（突发 240），匿名 **30 req/s**（突发 60），探测路径免限流。`
        : `Unified bucket: authed **120 req/s** (240 burst), anon **30 req/s** (60 burst); probes exempt.`,
      reviewOriginal: "burst: 30, bypassPaths: []",
      reviewProposed: 'burst: 60, bypassPaths: ["/healthz", "/readyz"]',
      reviewSource: "src/edge/rate-limiter.ts:28",
      reviewRationale: isZh
        ? "放行探测路径消除冷启动误报。"
        : "Probe bypass stops cold-boot false alerts.",
      tokensUsed: 18_100,
    },
    {
      id: "t8",
      group: "week",
      codeFilename: "metrics-index.sql",
      title: isZh ? "慢查询索引覆盖分析" : "Slow query index coverage",
      prompt: isZh
        ? "edge_metrics 按 region + created_at 聚合 >400ms，评估覆盖索引。"
        : "Evaluate covering index for >400ms edge_metrics queries.",
      reasoningSteps: isZh
        ? [
            "EXPLAIN 显示存在回表扫描",
            "设计 (region, created_at DESC, pool_mode, p95_ms)",
            "聚合耗时 420ms → 14ms",
          ]
        : [
            "EXPLAIN showed heap fetches",
            "Designed covering index on 4 cols",
            "Latency 420ms → 14ms",
          ],
      replyMarkdown: isZh
        ? `单列 \`region\` 索引仍需回表；改用复合覆盖索引走 **Index-Only Scan**，耗时 **420 ms → 14 ms**。`
        : `Single-col \`region\` index incurs heap fetches. Covering index enables **Index-Only Scan** (**420 ms → 14 ms**).`,
      reviewOriginal: "CREATE INDEX idx_edge_region ON edge_metrics(region);",
      reviewProposed:
        "CREATE INDEX idx_edge_region_ts ON edge_metrics(region, created_at DESC, pool_mode, p95_ms);",
      reviewSource: "db/migrations/014_metrics_index.sql:6",
      reviewRationale: isZh
        ? "消除回表 IO，查询稳在 15ms 内。"
        : "Eliminates heap IO; queries stay <15ms.",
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
  const threadScrollRef = React.useRef<HTMLDivElement | null>(null);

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
      ? `已核验 **${trimmed.slice(0, 32)}**：回归通过，可进入灰度。`
      : `Verified **${trimmed.slice(0, 32)}**: regression green, ready for canary.`;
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
      <MainTag className="relative flex min-h-0 min-w-0 flex-col bg-[var(--tone-bg)]">
        {/* Top Workspace Header Bar */}
        {contained ? (
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2">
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
        ) : (
          <ToneScrollHeader
            scrollTarget={threadScrollRef}
            borderedAtRest
            className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-5 py-2.5 sm:px-6"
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
          </ToneScrollHeader>
        )}

        {/* Scrollable Thread Body */}
        <div
          ref={threadScrollRef}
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
            "shrink-0",
            contained
              ? "border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] p-3"
              : "bg-transparent px-4 py-3 sm:px-8"
          )}
        >
          <div className={contained ? undefined : "mx-auto w-full max-w-[820px]"}>
            {contained ? (
              <TonePromptComposer
                value={prompt}
                onChange={setPrompt}
                onSubmit={handleSubmit}
                onStop={() => {
                  setStreaming(false);
                  setPillStatus("idle");
                }}
                streaming={streaming}
                placeholder={isZh ? "追问或输入 /apply…" : "Follow up or /apply…"}
                locale={activeLocale}
                className="p-2.5"
              />
            ) : (
              <ToneGlass tier="floating" rounded="xl" className="w-full">
                <TonePromptComposer
                  value={prompt}
                  onChange={setPrompt}
                  onSubmit={handleSubmit}
                  onStop={() => {
                    setStreaming(false);
                    setPillStatus("idle");
                  }}
                  streaming={streaming}
                  placeholder={isZh ? "追问或输入 /apply…" : "Follow up or /apply…"}
                  locale={activeLocale}
                  className="rounded-none border-0 bg-transparent p-2.5 shadow-none"
                />
              </ToneGlass>
            )}
          </div>
        </div>
      </MainTag>
    </div>
  );
}
