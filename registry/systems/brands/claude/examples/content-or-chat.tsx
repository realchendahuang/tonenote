import { Check, Copy, RotateCcw, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import * as React from "react";
import {
  ClaudeButton,
  ClaudeComposerShell,
  ClaudeSegmentedPill,
  ClaudeThinkingAccordion,
  WarmRayMark,
} from "../primitives";

type Locale = "zh" | "en";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  content: string;
  thinkingSteps?: string[];
  thinkingSeconds?: number;
  codeBlock?: { filename: string; code: string };
  citations?: string[];
}

const COPY: Record<
  Locale,
  {
    threadTitle: string;
    voiceOptions: Array<{ value: "serif" | "sans"; label: string }>;
    newChat: string;
    share: string;
    emptyTitle: string;
    emptySubtitle: string;
    starters: string[];
    thoughtTitle: string;
    sourcesLabel: string;
    copy: string;
    copied: string;
    placeholder: string;
    effortLabel: string;
    thinkingLabel: string;
    disclaimer: string;
    initialTurns: ChatTurn[];
    replyThinking: string[];
    replyBody: string;
  }
> = {
  en: {
    threadTitle: "Idempotent billing queues & retry budgets",
    voiceOptions: [
      { value: "serif", label: "Serif" },
      { value: "sans", label: "Sans" },
    ],
    newChat: "New chat",
    share: "Share",
    emptyTitle: "What are you working on today?",
    emptySubtitle: "Start with a question, paste a code snippet, or pick a review prompt below.",
    starters: [
      "Compare exponential backoff with jitter vs fixed retry queues",
      "Review our billing API error responses for clear recovery steps",
      "Draft an RFC for isolating webhook retries per tenant",
    ],
    thoughtTitle: "Thought process",
    sourcesLabel: "Sources",
    copy: "Copy",
    copied: "Copied",
    placeholder: "Reply to Solstice...",
    effortLabel: "High",
    thinkingLabel: "Extended thinking",
    disclaimer: "Solstice can make mistakes. Verify critical architectural and production changes.",
    initialTurns: [
      {
        id: "t1",
        role: "user",
        content:
          "Why do background webhook workers still double-process orders during brief upstream timeouts?",
      },
      {
        id: "t2",
        role: "assistant",
        thinkingSeconds: 2.1,
        thinkingSteps: [
          "Tracing retry boundaries between HTTP ingress, queue visibility timeout, and database commit.",
          "Checking whether the deduplication key is scoped to the external event ID or regenerated per worker attempt.",
          "Evaluating atomic upsert semantics with a bounded replay window.",
        ],
        content:
          "Three gaps usually trigger duplicate execution: generating a fresh key inside the retry loop instead of binding to the upstream event ID, setting the queue visibility timeout shorter than the worst-case downstream latency, and acknowledging side effects before the ledger commit lands. Storing an atomic idempotency record in the same transaction removes the race.",
        codeBlock: {
          filename: "idempotency-guard.ts",
          code: `/* Atomic ledger claim prevents duplicate webhook side effects */
export async function claimEvent(db: LedgerDb, eventId: string) {
  const result = await db.insertIgnore("processed_events", {
    event_id: eventId,
    claimed_at: new Date().toISOString(),
  });
  return result.insertedRows === 1;
}`,
        },
        citations: ["ledger-spec.md", "webhook-runbook.md"],
      },
    ],
    replyThinking: [
      "Balancing retry throughput against downstream rate limits.",
      "Keeping dead-letter alerts actionable with replay cursors.",
    ],
    replyBody:
      "Cap automated retries at five attempts with full jitter, record the upstream event ID before dispatching downstream calls, and route exhausted jobs to a dead-letter queue with a one-click replay cursor.",
  },
  zh: {
    threadTitle: "幂等账单队列与重试预算",
    voiceOptions: [
      { value: "serif", label: "衬线" },
      { value: "sans", label: "无衬线" },
    ],
    newChat: "新对话",
    share: "分享",
    emptyTitle: "今天想一起推进什么？",
    emptySubtitle: "直接提出问题、粘贴一段代码，或从下方选择一个审查话题开始。",
    starters: [
      "对比带抖动的指数退避与固定间隔重试队列的吞吐表现",
      "审查账单接口报错文案，确保每条错误都给出明确修复路径",
      "起草一份按租户隔离 Webhook 重试池的技术 RFC",
    ],
    thoughtTitle: "思考过程",
    sourcesLabel: "参考来源",
    copy: "复制",
    copied: "已复制",
    placeholder: "回复 Solstice...",
    effortLabel: "高推理",
    thinkingLabel: "深度思考",
    disclaimer: "Solstice 可能会出错，请核验关键架构决策与生产变更。",
    initialTurns: [
      {
        id: "t1",
        role: "user",
        content: "为什么上游短暂超时后，后台 Webhook 消费队列还是会出现订单重复入账？",
      },
      {
        id: "t2",
        role: "assistant",
        thinkingSeconds: 2.1,
        thinkingSteps: [
          "追踪 HTTP 入口、队列可见性超时与数据库事务提交之间的边界。",
          "核查去重键是绑定上游事件 ID，还是在重试循环里被重新生成。",
          "评估将幂等占坑记录与账本写入合并到同一原子事务的开销。",
        ],
        content:
          "常见根因有三处：一是在重试循环内生成了新幂等键而未绑定上游事件 ID；二是队列可见性超时短于下游长尾响应时间；三是外部副作用先于账本事务落盘。将事件占坑记录与业务写入放进同一事务，即可消除并发重放窗口。",
        codeBlock: {
          filename: "idempotency-guard.ts",
          code: `/* Atomic ledger claim prevents duplicate webhook side effects */
export async function claimEvent(db: LedgerDb, eventId: string) {
  const result = await db.insertIgnore("processed_events", {
    event_id: eventId,
    claimed_at: new Date().toISOString(),
  });
  return result.insertedRows === 1;
}`,
        },
        citations: ["ledger-spec.md", "webhook-runbook.md"],
      },
    ],
    replyThinking: [
      "权衡重试吞吐与下游限流阈值。",
      "确保死信告警附带可回放游标，便于值班快速恢复。",
    ],
    replyBody:
      "建议将自动重试上限设为 5 次并启用 Full Jitter 抖动退避，在调用下游前先落盘上游事件 ID，耗尽重试后统一转入死信队列并附带单键回放游标。",
  },
};

export function ClaudeChatExample({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [turns, setTurns] = React.useState<ChatTurn[]>(t.initialTurns);
  const [draft, setDraft] = React.useState("");
  const [thinkingEnabled, setThinkingEnabled] = React.useState(true);
  const [voice, setVoice] = React.useState<"serif" | "sans">("serif");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setTurns(COPY[locale].initialTurns);
  }, [locale]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1400);
  };

  const submitPrompt = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userTurn: ChatTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const replyTurn: ChatTurn = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      thinkingSeconds: thinkingEnabled ? 1.5 : undefined,
      thinkingSteps: thinkingEnabled ? t.replyThinking : undefined,
      content: t.replyBody,
    };
    setTurns((prev) => [...prev, userTurn, replyTurn]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--claude-bg)",
        color: "var(--claude-ink)",
        fontFamily: "var(--claude-font-sans)",
      }}
      className="cld-surface-app-dark flex min-h-[660px] flex-1 flex-col justify-between"
    >
      {/* Calm Minimal Thread Bar */}
      <header
        style={{ borderColor: "var(--claude-border)" }}
        className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-3 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-2 text-[13px]">
          <span style={{ color: "var(--claude-clay)" }} className="shrink-0">
            <WarmRayMark className="h-4 w-4" />
          </span>
          <span className="truncate font-medium">{t.threadTitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ClaudeSegmentedPill value={voice} onChange={setVoice} options={t.voiceOptions} />
          <ClaudeButton variant="ghost" size="sm" onClick={() => setTurns([])} title={t.newChat}>
            {t.newChat}
          </ClaudeButton>
          <ClaudeButton variant="outline" size="sm">
            <Share2 className="h-3.5 w-3.5" strokeWidth={1.65} />
            <span>{t.share}</span>
          </ClaudeButton>
        </div>
      </header>

      {/* Centered Editorial Reading Stream (64ch max measure) */}
      <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-[64ch] space-y-7">
          {turns.length === 0 ? (
            <div className="py-12 text-center">
              <div
                style={{ color: "var(--claude-clay)" }}
                className="mx-auto mb-4 flex justify-center"
              >
                <WarmRayMark className="h-7 w-7" />
              </div>
              <h2
                style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
                className="text-3xl"
              >
                {t.emptyTitle}
              </h2>
              <p
                style={{ color: "var(--claude-ink-muted)" }}
                className="mx-auto mt-2 max-w-[42ch] text-sm leading-relaxed"
              >
                {t.emptySubtitle}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {t.starters.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => submitPrompt(item)}
                    style={{
                      backgroundColor: "var(--claude-bg-card)",
                      borderColor: "var(--claude-border)",
                      color: "var(--claude-ink-secondary)",
                    }}
                    className="claude-spring-press rounded-[10px] border px-3.5 py-2 text-left text-xs transition-colors hover:border-[var(--claude-border-strong)] hover:text-[var(--claude-ink)]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            turns.map((turn) =>
              turn.role === "user" ? (
                <div key={turn.id} className="flex justify-end">
                  <div
                    style={{
                      backgroundColor: "var(--claude-bg-subtle)",
                      borderColor: "var(--claude-border)",
                    }}
                    className="max-w-[85%] rounded-[14px] border px-4 py-3 text-[15px] leading-[1.65]"
                  >
                    {turn.content}
                  </div>
                </div>
              ) : (
                <article key={turn.id} className="space-y-3.5">
                  {turn.thinkingSteps ? (
                    <ClaudeThinkingAccordion
                      title={t.thoughtTitle}
                      durationSeconds={turn.thinkingSeconds ?? 2.0}
                      steps={turn.thinkingSteps}
                    />
                  ) : null}

                  <p
                    style={{
                      fontFamily:
                        voice === "serif" ? "var(--claude-font-serif)" : "var(--claude-font-sans)",
                      fontWeight: 400,
                    }}
                    className={
                      voice === "serif"
                        ? "text-[17px] leading-[1.78]"
                        : "text-[15.5px] leading-[1.72]"
                    }
                  >
                    {turn.content}
                  </p>

                  {turn.codeBlock ? (
                    <div
                      style={{
                        backgroundColor: "var(--claude-code-bg)",
                        borderColor: "var(--claude-border)",
                      }}
                      className="overflow-hidden rounded-[12px] border"
                    >
                      <div
                        style={{
                          borderColor: "var(--claude-border)",
                          color: "var(--claude-ink-muted)",
                        }}
                        className="flex items-center justify-between border-b px-3.5 py-2 text-xs"
                      >
                        <span style={{ fontFamily: "var(--claude-font-mono)" }}>
                          {turn.codeBlock.filename}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(turn.id, turn.codeBlock!.code)}
                          className="inline-flex items-center gap-1 hover:text-[var(--claude-ink)]"
                        >
                          {copiedId === turn.id ? (
                            <Check
                              className="h-3 w-3 text-[var(--claude-mineral)]"
                              strokeWidth={1.65}
                            />
                          ) : (
                            <Copy className="h-3 w-3" strokeWidth={1.65} />
                          )}
                          <span>{copiedId === turn.id ? t.copied : t.copy}</span>
                        </button>
                      </div>
                      <pre
                        style={{ fontFamily: "var(--claude-font-mono)" }}
                        className="overflow-x-auto p-4 text-xs leading-relaxed"
                      >
                        {turn.codeBlock.code}
                      </pre>
                    </div>
                  ) : null}

                  {turn.citations?.length ? (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span style={{ color: "var(--claude-ink-faint)" }} className="text-xs">
                        {t.sourcesLabel}
                      </span>
                      {turn.citations.map((src) => (
                        <span
                          key={src}
                          style={{
                            backgroundColor: "var(--claude-bg-card)",
                            borderColor: "var(--claude-border)",
                            color: "var(--claude-ink-muted)",
                          }}
                          className="rounded-full border px-2.5 py-0.5 text-[11px]"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div
                    style={{ color: "var(--claude-ink-faint)" }}
                    className="flex items-center gap-1 pt-0.5"
                  >
                    <button
                      type="button"
                      aria-label={t.copy}
                      onClick={() => handleCopy(`${turn.id}-msg`, turn.content)}
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      {copiedId === `${turn.id}-msg` ? (
                        <Check
                          className="h-3.5 w-3.5 text-[var(--claude-mineral)]"
                          strokeWidth={1.65}
                        />
                      ) : (
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.65} />
                      )}
                    </button>
                    <button
                      type="button"
                      aria-label="Helpful"
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      <ThumbsUp className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </button>
                    <button
                      type="button"
                      aria-label="Not helpful"
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      <ThumbsDown className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </button>
                    <button
                      type="button"
                      aria-label="Retry"
                      className="rounded-[6px] p-1.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.65} />
                    </button>
                  </div>
                </article>
              )
            )
          )}
        </div>
      </div>

      {/* Floating Bottom Composer */}
      <div className="px-4 pb-6 sm:px-6">
        <div className="mx-auto max-w-[64ch]">
          <ClaudeComposerShell
            value={draft}
            onChange={setDraft}
            onSubmit={() => submitPrompt(draft)}
            effortLabel={t.effortLabel}
            thinkingLabel={t.thinkingLabel}
            extendedThinking={thinkingEnabled}
            onToggleThinking={() => setThinkingEnabled((v) => !v)}
            placeholder={t.placeholder}
          />
          <p style={{ color: "var(--claude-ink-faint)" }} className="mt-2 text-center text-[11px]">
            {t.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ClaudeChatExample;
