import {
  Atom,
  Check,
  Copy,
  ExternalLink,
  Globe,
  MessageSquarePlus,
  PanelLeft,
  Paperclip,
  RefreshCw,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import * as React from "react";
import {
  DeepCompassMark,
  DsBadge,
  DsIcon,
  DsSendButton,
  DsThinkingTrace,
  DsTogglePill,
} from "../primitives";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  text: { zh: string; en: string };
  thoughtSec?: number;
  thoughtSteps?: { zh: string[]; en: string[] };
  citations?: Array<{ idx: number; title: string; domain: string }>;
  code?: { lang: string; content: string };
}

interface ThreadSpec {
  id: string;
  group: "today" | "week";
  title: { zh: string; en: string };
  turns: ChatTurn[];
}

const INITIAL_THREADS: ThreadSpec[] = [
  {
    id: "moe-kv",
    group: "today",
    title: { zh: "Go 并发限流器令牌桶实现", en: "Lock-free Go Token Bucket Limiter" },
    turns: [
      {
        id: "u1",
        role: "user",
        text: {
          zh: "写一个高并发场景下无锁或低竞争的 Go 令牌桶限流器，并说明避免时钟回拨的边界处理。",
          en: "Write a low-contention Go token-bucket rate limiter and explain how to guard against wall-clock jumps.",
        },
      },
      {
        id: "a1",
        role: "assistant",
        thoughtSec: 18,
        thoughtSteps: {
          zh: [
            "用户需要高并发 Go 令牌桶限流器，并且明确提到了低竞争与时钟回拨防护。",
            "在 Go 中，time.Now() 返回的 time.Time 附带 monotonic clock，使用 time.Since(origin) 天然免疫系统 NTP 校时导致的时钟回拨。",
            "为了降低高并发下的锁竞争，可以用 atomic.Int64 记录理论下一次可用时间（GCRA），通过 CAS 自旋更新，无需 sync.Mutex 阻塞 goroutine。",
            "检查边界情况：首次启动初始化、突发上限 cap 截断、并发 CAS 失败重试逻辑。",
          ],
          en: [
            "The user asks for a low-contention Go token bucket plus protection against wall-clock jumps.",
            "In Go, time.Time embeds a monotonic clock reading; computing elapsed time via time.Since(origin) avoids NTP backward jumps automatically.",
            "Instead of a sync.Mutex, store an atomic virtual timestamp (tatNs) via atomic.Int64 using GCRA — mathematically equivalent to a token bucket with O(1) CAS.",
            "Verify edge cases: burst clamping, elapsed delta overflow, and concurrent CAS retry.",
          ],
        },
        citations: [
          { idx: 1, title: "Go time.Time Monotonic Clocks", domain: "pkg.go.dev" },
          { idx: 2, title: "GCRA Rate Limiting", domain: "brandur.org" },
        ],
        text: {
          zh: "在高并发 Go 服务中，推荐使用基于 **GCRA（通用信元速率算法）+ 单调时钟** 的无锁实现：它与经典令牌桶数学等价，仅需一个 `atomic.Int64` 记录理论下一次可用时间，通过单次 CAS 完成配额扣减，完全消除 `sync.Mutex` 竞争。",
          en: "For high-concurrency Go services, a **GCRA (Generic Cell Rate Algorithm) + monotonic clock** limiter is mathematically equivalent to a token bucket while needing only a single `atomic.Int64` CAS with zero mutex contention.",
        },
        code: {
          lang: "go",
          content: `package limiter

import (
	"sync/atomic"
	"time"
)

type Bucket struct {
	origin    time.Time
	interval  int64 // ns per token
	burstSpan int64 // max burst window in ns
	tatNs     atomic.Int64
}

func New(qps, burst int) *Bucket {
	iv := int64(time.Second) / int64(qps)
	return &Bucket{
		origin:    time.Now(), // captures monotonic clock
		interval:  iv,
		burstSpan: iv * int64(burst),
	}
}

func (b *Bucket) Allow() bool {
	now := int64(time.Since(b.origin)) // immune to NTP jumps
	for {
		tat := b.tatNs.Load()
		allowAt := max(tat-b.burstSpan, 0)
		if now < allowAt {
			return false
		}
		next := max(tat, now) + b.interval
		if b.tatNs.CompareAndSwap(tat, next) {
			return true
		}
	}
}`,
        },
      },
    ],
  },
  {
    id: "cache-prefix",
    group: "today",
    title: { zh: "上下文缓存前缀稳定性排查", en: "Debugging Prefix Cache Stability" },
    turns: [
      {
        id: "u2",
        role: "user",
        text: {
          zh: "为什么我们的 Agent 系统提示词几乎没变，但上下文缓存命中率只有 18%？",
          en: "Our agent system prompt barely changes, yet context cache hit rate stays around 18%. Why?",
        },
      },
      {
        id: "a2",
        role: "assistant",
        thoughtSec: 9,
        thoughtSteps: {
          zh: [
            "缓存命中率低通常只有三个根因：1) 头部插入了秒级变化的时间戳；2) 工具列表 JSON 序列化键序不稳定；3) 历史消息被滑动窗口截断，导致偏移错位。",
          ],
          en: [
            "Low prefix cache hits stem from three common bugs: volatile timestamps in the system header, non-deterministic tool JSON key ordering, or sliding-window truncation shifting early tokens.",
          ],
        },
        text: {
          zh: "请优先排查以下三处前缀破坏点：\n1. **移除头部动态字段**：把 `Current Time` 与 `Trace ID` 移至最后一条 `user` 消息尾部。\n2. **固定工具定义顺序**：对 `tools[]` 按名称字典序稳定排序，防止每次序列化字节偏移。\n3. **按块截断历史**：不要每轮删掉最早 1 条消息，改为累积满 8 轮后整段摘要，确保前 8 轮前缀完全稳定。",
          en: "Check three prefix-breaking sources first:\n1. **Move volatile metadata to the tail**: keep timestamps and trace IDs out of the system message.\n2. **Sort tool schemas deterministically**: prevent JSON key reordering across requests.\n3. **Batch history compaction**: compact every N turns instead of sliding by 1 message per turn.",
        },
      },
    ],
  },
  {
    id: "math-proof",
    group: "week",
    title: { zh: "FP8 混合精度训练数值下溢分析", en: "FP8 Mixed-Precision Underflow Notes" },
    turns: [
      {
        id: "u3",
        role: "user",
        text: {
          zh: "简述细粒度 Tile-wise 缩放因子为什么能显著缓解 FP8 训练中的梯度下溢。",
          en: "Why does fine-grained tile-wise scaling mitigate underflow in FP8 training?",
        },
      },
      {
        id: "a3",
        role: "assistant",
        thoughtSec: 11,
        thoughtSteps: {
          zh: [
            "FP8 E4M3 动态范围窄，如果整张张量共享一个缩放系数，单个离群激活值会迫使绝大部分正常权重被压到零区间。",
          ],
          en: [
            "FP8 E4M3 has a narrow exponent range; per-tensor scaling lets a single outlier crush normal activations into zero.",
          ],
        },
        text: {
          zh: "按 `1×128` 激活块与 `128×128` 权重块分别计算缩放系数，可以把离群值（Outliers）的影响严格隔离在局部 tile 内，使其他正常通道充分占满 E4M3 的有效动态范围，大幅减少量化截断与梯度下溢。",
          en: "Computing scaling factors per `1×128` activation tile and `128×128` weight block isolates outliers locally so regular channels utilize the full E4M3 dynamic range without vanishing gradients.",
        },
      },
    ],
  },
];

function renderRichInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold" style={{ color: "var(--ds-ink)" }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="mx-0.5 px-1.5 py-0.5 text-[0.9em]"
          style={{
            fontFamily: "var(--ds-font-mono)",
            borderRadius: "6px",
            backgroundColor: "var(--ds-bg-subtle)",
            color: "var(--ds-ink)",
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function DeepSeekChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [threads, setThreads] = React.useState<ThreadSpec[]>(INITIAL_THREADS);
  const [activeId, setActiveId] = React.useState<string>(INITIAL_THREADS[0].id);
  const [draft, setDraft] = React.useState("");
  const [deepThink, setDeepThink] = React.useState(true);
  const [webSearch, setWebSearch] = React.useState(true);
  const [streaming, setStreaming] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [vote, setVote] = React.useState<Record<string, "up" | "down">>({});

  const activeThread = threads.find((t) => t.id === activeId) ?? threads[0];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1400);
  };

  const handleSend = () => {
    const content = draft.trim();
    if (!content || streaming) return;
    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      text: { zh: content, en: content },
    };
    setDraft("");
    setStreaming(true);
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, turns: [...t.turns, userTurn] } : t))
    );

    window.setTimeout(() => {
      const replyTurn: ChatTurn = {
        id: `a-${Date.now()}`,
        role: "assistant",
        thoughtSec: deepThink ? 7 : undefined,
        thoughtSteps: deepThink
          ? {
              zh: [
                `收到追问「${content}」，先结合当前上下文拆解实现约束与复杂度边界。`,
                "优先给出可直接落地的核心步骤，保持回答简洁结构化。",
              ],
              en: [
                `Parsing follow-up "${content}" against current thread context and latency constraints.`,
                "Structure a concise, actionable answer with clear trade-offs.",
              ],
            }
          : undefined,
        citations: webSearch
          ? [{ idx: 1, title: "DeepSeek Technical Reference", domain: "api-docs.deepseek.com" }]
          : undefined,
        text: {
          zh: `针对「${content}」，建议先固定核心不变式与超时退避策略，再在压测中核对 P99 延迟与内存分配峰值；如需完整基准测试脚本，可继续告诉我目标并发量。`,
          en: `For "${content}", anchor the core invariants and backoff policy first, then profile P99 latency and allocation peaks under load. Share your target concurrency if you want a benchmark harness.`,
        },
      };
      setThreads((prev) =>
        prev.map((t) => (t.id === activeThread.id ? { ...t, turns: [...t.turns, replyTurn] } : t))
      );
      setStreaming(false);
    }, 620);
  };

  const handleNewChat = () => {
    const newId = `chat-${Date.now()}`;
    const fresh: ThreadSpec = {
      id: newId,
      group: "today",
      title: { zh: "新对话", en: "New Chat" },
      turns: [],
    };
    setThreads((prev) => [fresh, ...prev]);
    setActiveId(newId);
  };

  return (
    <div
      className="flex min-h-[680px] w-full overflow-hidden"
      style={{
        backgroundColor: "var(--ds-bg-canvas)",
        color: "var(--ds-ink)",
        fontFamily: "var(--ds-font-sans)",
      }}
    >
      {/* Left Bluish-Neutral Sidebar Rail */}
      {sidebarOpen ? (
        <aside
          className="hidden w-[256px] shrink-0 flex-col border-r p-3.5 md:flex"
          style={{
            backgroundColor: "var(--ds-bg-sidebar)",
            borderColor: "var(--ds-border)",
          }}
        >
          <div className="mb-4 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--ds-whale-blue)" }}>
                <DeepCompassMark className="h-5 w-5" />
              </span>
              <span
                className="text-[16px] font-semibold tracking-[-0.025em]"
                style={{ fontFamily: "var(--ds-font-display)", color: "var(--ds-ink)" }}
              >
                deepseek
              </span>
            </div>
            <button
              type="button"
              aria-label={isZh ? "收起侧边栏" : "Collapse sidebar"}
              onClick={() => setSidebarOpen(false)}
              className="ds-control inline-flex h-8 w-8 cursor-pointer items-center justify-center hover:opacity-80"
              style={{
                borderRadius: "var(--ds-radius-sm)",
                color: "var(--ds-ink-secondary)",
              }}
            >
              <DsIcon icon={PanelLeft} size="sm" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleNewChat}
            className="ds-control mb-5 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 text-[13.5px] font-medium hover:opacity-90"
            style={{
              borderRadius: "var(--ds-radius-pill)",
              backgroundColor: "var(--ds-primary-soft)",
              border: "1px solid var(--ds-primary-border)",
              color: "var(--ds-primary-text)",
            }}
          >
            <DsIcon icon={MessageSquarePlus} size="sm" />
            <span>{isZh ? "开启新对话" : "New chat"}</span>
          </button>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-0.5">
            {(["today", "week"] as const).map((group) => {
              const items = threads.filter((t) => t.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1">
                  <div
                    className="px-2.5 text-[11.5px] font-medium"
                    style={{ color: "var(--ds-ink-muted)" }}
                  >
                    {group === "today" ? (isZh ? "今天" : "Today") : isZh ? "7 天内" : "Previous 7 Days"}
                  </div>
                  {items.map((thread) => {
                    const selected = thread.id === activeThread.id;
                    return (
                      <button
                        key={thread.id}
                        type="button"
                        onClick={() => setActiveId(thread.id)}
                        className="ds-control block w-full cursor-pointer truncate px-2.5 py-2 text-left text-[13px]"
                        style={{
                          borderRadius: "var(--ds-radius-sm)",
                          backgroundColor: selected ? "var(--ds-bg-hover)" : "transparent",
                          color: selected ? "var(--ds-ink)" : "var(--ds-ink-secondary)",
                          fontWeight: selected ? 500 : 400,
                        }}
                      >
                        {thread.title[locale]}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div
            className="mt-3 flex items-center justify-between border-t pt-3 text-[12px]"
            style={{ borderColor: "var(--ds-border)", color: "var(--ds-ink-muted)" }}
          >
            <span>DeepSeek-R1</span>
            <DsBadge tone="brand">128K</DsBadge>
          </div>
        </aside>
      ) : null}

      {/* Main Conversation Pane */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Minimal Thread Header */}
        <header
          className="flex h-13 items-center justify-between gap-3 border-b px-4 sm:px-6"
          style={{ borderColor: "var(--ds-border-subtle)" }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {!sidebarOpen ? (
              <button
                type="button"
                aria-label={isZh ? "展开侧边栏" : "Expand sidebar"}
                onClick={() => setSidebarOpen(true)}
                className="ds-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={{
                  borderRadius: "var(--ds-radius-sm)",
                  color: "var(--ds-ink-secondary)",
                }}
              >
                <DsIcon icon={PanelLeft} size="sm" />
              </button>
            ) : null}
            <h1 className="truncate text-[14px] font-medium" style={{ color: "var(--ds-ink)" }}>
              {activeThread.title[locale]}
            </h1>
          </div>

          <DsBadge tone={deepThink ? "brand" : "neutral"}>
            {deepThink ? (isZh ? "深度思考 · R1" : "DeepThink · R1") : "DeepSeek-V3.2"}
          </DsBadge>
        </header>

        {/* Thread Scroll Area */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-3xl space-y-7">
            {activeThread.turns.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div
                  className="mb-3 flex h-12 w-12 items-center justify-center"
                  style={{
                    borderRadius: "var(--ds-radius-pill)",
                    backgroundColor: "var(--ds-primary-soft)",
                    color: "var(--ds-primary-text)",
                  }}
                >
                  <DeepCompassMark className="h-7 w-7" />
                </div>
                <p
                  className="text-[20px] font-medium"
                  style={{ fontFamily: "var(--ds-font-display)", color: "var(--ds-ink-display)" }}
                >
                  {isZh ? "我是 DeepSeek，很高兴见到你" : "Hi, I'm DeepSeek. How can I help?"}
                </p>
                <p className="mt-1.5 text-[13.5px]" style={{ color: "var(--ds-ink-muted)" }}>
                  {isZh
                    ? "我可以帮你写代码、读文件、推导复杂问题，并在需要时展开完整思考过程。"
                    : "Ask about code, systems architecture, or complex reasoning with transparent thought steps."}
                </p>
              </div>
            ) : (
              activeThread.turns.map((turn) =>
                turn.role === "user" ? (
                  <div key={turn.id} className="ds-msg-in flex justify-end">
                    <div
                      className="max-w-[85%] px-4 py-2.5 text-[14.5px] leading-[1.65]"
                      style={{
                        borderRadius: "var(--ds-radius-bubble)",
                        backgroundColor: "var(--ds-bg-bubble)",
                        color: "var(--ds-ink)",
                      }}
                    >
                      {turn.text[locale]}
                    </div>
                  </div>
                ) : (
                  <div key={turn.id} className="ds-msg-in flex items-start gap-3.5">
                    <div
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center"
                      style={{
                        borderRadius: "var(--ds-radius-pill)",
                        border: "1px solid var(--ds-border)",
                        backgroundColor: "var(--ds-bg-elevated)",
                        color: "var(--ds-whale-blue)",
                      }}
                    >
                      <DeepCompassMark className="h-4 w-4" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-3.5">
                      {/* Signature Collapsible Chain-of-Thought Trace */}
                      {turn.thoughtSteps ? (
                        <DsThinkingTrace
                          locale={locale}
                          durationSec={turn.thoughtSec ?? 10}
                          steps={turn.thoughtSteps[locale]}
                        />
                      ) : null}

                      {/* Web Citations */}
                      {turn.citations && turn.citations.length > 0 ? (
                        <div className="flex flex-wrap items-center gap-2">
                          {turn.citations.map((cite) => (
                            <span
                              key={cite.idx}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11.5px]"
                              style={{
                                borderRadius: "var(--ds-radius-pill)",
                                backgroundColor: "var(--ds-bg-surface)",
                                border: "1px solid var(--ds-border)",
                                color: "var(--ds-ink-secondary)",
                              }}
                            >
                              <span
                                className="font-mono font-medium"
                                style={{ color: "var(--ds-primary-text)" }}
                              >
                                [{cite.idx}]
                              </span>
                              <span>{cite.title}</span>
                              <DsIcon icon={ExternalLink} size="xs" className="opacity-60" />
                            </span>
                          ))}
                        </div>
                      ) : null}

                      {/* Bubble-Free Crisp Markdown Prose */}
                      <div
                        className="space-y-2.5 text-[15px] leading-[1.72] whitespace-pre-line"
                        style={{ color: "var(--ds-ink-body)" }}
                      >
                        {renderRichInline(turn.text[locale])}
                      </div>

                      {/* Fenced Code Card with Bluish Header Banner */}
                      {turn.code ? (
                        <div
                          className="overflow-hidden border"
                          style={{
                            borderRadius: "var(--ds-radius-md)",
                            borderColor: "var(--ds-border)",
                            backgroundColor: "var(--ds-bg-code)",
                          }}
                        >
                          <div
                            className="flex items-center justify-between border-b px-3.5 py-2 text-[12px]"
                            style={{
                              borderColor: "var(--ds-border)",
                              backgroundColor: "var(--ds-bg-code-banner)",
                              color: "var(--ds-ink-secondary)",
                            }}
                          >
                            <span className="font-mono">{turn.code.lang}</span>
                            <button
                              type="button"
                              onClick={() => handleCopy(`${turn.id}-code`, turn.code!.content)}
                              className="ds-control inline-flex cursor-pointer items-center gap-1.5 px-2 py-0.5 text-[11.5px] font-medium hover:opacity-80"
                              style={{ color: "var(--ds-ink)" }}
                            >
                              <DsIcon
                                icon={copiedId === `${turn.id}-code` ? Check : Copy}
                                size="xs"
                              />
                              <span>
                                {copiedId === `${turn.id}-code`
                                  ? isZh
                                    ? "已复制"
                                    : "Copied"
                                  : isZh
                                    ? "复制"
                                    : "Copy"}
                              </span>
                            </button>
                          </div>
                          <pre
                            className="overflow-x-auto p-3.5 text-[12.5px] leading-[1.6]"
                            style={{
                              fontFamily: "var(--ds-font-mono)",
                              color: "var(--ds-ink)",
                            }}
                          >
                            <code>{turn.code.content}</code>
                          </pre>
                        </div>
                      ) : null}

                      {/* Quiet Action Bar */}
                      <div
                        className="flex items-center gap-1 pt-0.5"
                        style={{ color: "var(--ds-ink-muted)" }}
                      >
                        <button
                          type="button"
                          aria-label={isZh ? "复制回答" : "Copy answer"}
                          onClick={() => handleCopy(turn.id, turn.text[locale])}
                          className="ds-control inline-flex h-7 w-7 cursor-pointer items-center justify-center hover:opacity-80"
                          style={{ borderRadius: "var(--ds-radius-sm)" }}
                        >
                          <DsIcon icon={copiedId === turn.id ? Check : Copy} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "重新生成" : "Regenerate"}
                          className="ds-control inline-flex h-7 w-7 cursor-pointer items-center justify-center hover:opacity-80"
                          style={{ borderRadius: "var(--ds-radius-sm)" }}
                        >
                          <DsIcon icon={RefreshCw} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "赞同" : "Helpful"}
                          onClick={() => setVote((prev) => ({ ...prev, [turn.id]: "up" }))}
                          className="ds-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{
                            borderRadius: "var(--ds-radius-sm)",
                            color:
                              vote[turn.id] === "up"
                                ? "var(--ds-primary-text)"
                                : "var(--ds-ink-muted)",
                          }}
                        >
                          <DsIcon icon={ThumbsUp} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "不满意" : "Not helpful"}
                          onClick={() => setVote((prev) => ({ ...prev, [turn.id]: "down" }))}
                          className="ds-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{
                            borderRadius: "var(--ds-radius-sm)",
                            color:
                              vote[turn.id] === "down"
                                ? "var(--ds-danger-ink)"
                                : "var(--ds-ink-muted)",
                          }}
                        >
                          <DsIcon icon={ThumbsDown} size="xs" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )
            )}

            {streaming ? (
              <div className="flex items-center gap-3 pl-10">
                <span
                  className="ds-think-pulse h-2 w-2 rounded-full"
                  style={{ backgroundColor: "var(--ds-primary-text)" }}
                />
                <span className="text-[13px]" style={{ color: "var(--ds-ink-muted)" }}>
                  {deepThink
                    ? isZh
                      ? "正在深度思考…"
                      : "DeepThink reasoning…"
                    : isZh
                      ? "正在生成回复…"
                      : "Generating reply…"}
                </span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Sticky 24px DeepSeek Composer */}
        <div className="px-4 pt-2 pb-20 sm:px-8">
          <div className="mx-auto max-w-3xl space-y-2">
            <div
              className="ds-composer-ring p-3.5"
              style={{
                borderRadius: "var(--ds-radius-composer)",
                backgroundColor: "var(--ds-bg-surface)",
                border: "1px solid var(--ds-border)",
                boxShadow: "var(--ds-shadow-composer)",
              }}
            >
              <textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={isZh ? "给 DeepSeek 发送消息" : "Message DeepSeek"}
                className="w-full resize-none bg-transparent px-1 text-[14.5px] leading-[1.55] focus:outline-none"
                style={{ color: "var(--ds-ink)" }}
              />
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <DsTogglePill
                    active={deepThink}
                    onClick={() => setDeepThink((v) => !v)}
                    icon={Atom}
                  >
                    {isZh ? "深度思考" : "DeepThink"}
                  </DsTogglePill>
                  <DsTogglePill
                    active={webSearch}
                    onClick={() => setWebSearch((v) => !v)}
                    icon={Globe}
                  >
                    {isZh ? "联网搜索" : "Search"}
                  </DsTogglePill>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isZh ? "上传文件" : "Upload attachment"}
                    className="ds-control inline-flex h-8 w-8 cursor-pointer items-center justify-center hover:opacity-80"
                    style={{
                      borderRadius: "var(--ds-radius-pill)",
                      color: "var(--ds-ink-secondary)",
                    }}
                  >
                    <DsIcon icon={Paperclip} size="sm" />
                  </button>
                  <DsSendButton
                    streaming={streaming}
                    disabled={!draft.trim()}
                    label={streaming ? (isZh ? "停止" : "Stop") : isZh ? "发送" : "Send"}
                    onClick={handleSend}
                  />
                </div>
              </div>
            </div>
            <p className="text-center text-[11.5px]" style={{ color: "var(--ds-ink-muted)" }}>
              {isZh
                ? "内容由 AI 生成，请仔细甄别关键工程细节"
                : "AI-generated output — verify critical engineering details"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
