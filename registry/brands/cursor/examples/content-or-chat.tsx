import { ArrowUp, AtSign, Check, Command, FileCode2, Sparkles, X } from "lucide-react";
import * as React from "react";
import {
  CRS_MODELS,
  CrsBadge,
  CrsButton,
  CrsDiffLine,
  CrsIcon,
  CrsKbd,
  type CrsModelOption,
  CrsPanel,
  TraceMark,
} from "../primitives";

interface InlinePreset {
  id: string;
  label: { zh: string; en: string };
  delCode: string;
  addLines: string[];
}

const INLINE_PRESETS: InlinePreset[] = [
  {
    id: "timeout",
    label: { zh: "补充 8s AbortSignal 超时", en: "Add 8s AbortSignal timeout" },
    delCode: "  const res = await fetch(endpoint, { method: 'POST', body });",
    addLines: [
      "  const signal = AbortSignal.timeout(8_000);",
      "  const res = await fetch(endpoint, { method: 'POST', body, signal });",
    ],
  },
  {
    id: "result",
    label: { zh: "改为安全 Result 元组返回", en: "Return typed Result tuple" },
    delCode: "  return (await res.json()) as TokenUsage;",
    addLines: [
      "  if (!res.ok) return { ok: false, status: res.status } as const;",
      "  return { ok: true, data: (await res.json()) as TokenUsage } as const;",
    ],
  },
];

interface AgentNote {
  id: string;
  role: "user" | "agent";
  text: { zh: string; en: string };
  files?: string[];
}

const INITIAL_NOTES: AgentNote[] = [
  {
    id: "n-1",
    role: "user",
    text: {
      zh: "检查 @client.ts 里是否有未释放的请求句柄，并用 ⌘K 给出最小改动。",
      en: "Audit @client.ts for hung fetches and propose the minimal ⌘K diff.",
    },
    files: ["@client.ts"],
  },
  {
    id: "n-2",
    role: "agent",
    text: {
      zh: "已定位第 22 行缺少超时控制。建议采用原生 AbortSignal.timeout(8_000) 替代手写定时器，零内存泄漏风险；左侧已生成行内 Diff 丝带，按 Tab 或点击采纳即可生效。",
      en: "Found an unbounded fetch on line 22. Using native AbortSignal.timeout(8_000) eliminates manual timer cleanup. The inline diff ribbon is staged on the left — accept with Tab or click below.",
    },
  },
];

export default function CursorContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState<string>(INLINE_PRESETS[0].id);
  const [cmdkInput, setCmdkInput] = React.useState<string>(INLINE_PRESETS[0].label[locale]);
  const [applied, setApplied] = React.useState<boolean>(false);
  const [ghostOn, setGhostOn] = React.useState<boolean>(true);
  const [modelId, setModelId] = React.useState<CrsModelOption["id"]>("trace-composer-2");
  const [notes, setNotes] = React.useState<AgentNote[]>(INITIAL_NOTES);
  const [chatDraft, setChatDraft] = React.useState<string>("");

  const activePreset = INLINE_PRESETS.find((p) => p.id === presetId) ?? INLINE_PRESETS[0];

  const handleSelectPreset = (p: InlinePreset) => {
    setPresetId(p.id);
    setCmdkInput(p.label[locale]);
    setApplied(false);
  };

  const handleAskAgent = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = chatDraft.trim();
    if (!clean) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        role: "user",
        text: { zh: clean, en: clean },
        files: ["@client.ts"],
      },
      {
        id: `a-${Date.now() + 1}`,
        role: "agent",
        text: {
          zh: `已结合 @client.ts 与 ${modelId} 完成上下文校验：改动仅影响当前 2 行，未破坏导出函数签名。`,
          en: `Verified against @client.ts using ${modelId}: the 2-line inline diff preserves the exported signature cleanly.`,
        },
      },
    ]);
    setChatDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--crs-bg-canvas)",
        color: "var(--crs-ink)",
        fontFamily: "var(--crs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-12">
        {/* LEFT: Code Editor with Floating ⌘K Composer Pill & Tab Ghost */}
        <CrsPanel className="min-w-0 overflow-hidden lg:col-span-7">
          {/* File Tab Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--crs-border)] px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2 font-mono text-xs">
              <CrsIcon icon={FileCode2} size="sm" className="text-[var(--crs-accent-ink)]" />
              <span className="truncate font-medium text-[var(--crs-ink)]">src/api/client.ts</span>
              <CrsBadge tone={applied ? "add" : "accent"}>
                {applied ? (isZh ? "已应用" : "Applied") : "⌘K Active"}
              </CrsBadge>
            </div>
            <div className="flex items-center gap-1.5">
              {INLINE_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p)}
                  style={{
                    backgroundColor: p.id === presetId ? "var(--crs-bg-elevated)" : "transparent",
                    borderColor:
                      p.id === presetId ? "var(--crs-border-strong)" : "var(--crs-border)",
                    borderRadius: "var(--crs-radius-xs)",
                  }}
                  className="crs-btn cursor-pointer border px-2 py-0.5 text-[11px] font-medium text-[var(--crs-ink-secondary)] hover:text-[var(--crs-ink)]"
                >
                  {p.label[locale]}
                </button>
              ))}
            </div>
          </div>

          {/* Code Buffer + Floating ⌘K Pill */}
          <div style={{ backgroundColor: "var(--crs-bg-canvas)" }} className="space-y-3 p-4">
            {/* Floating ⌘K Inline Composer Pill */}
            <div
              style={{
                backgroundColor: "var(--crs-bg-composer)",
                borderColor: "var(--crs-border-strong)",
                borderRadius: "var(--crs-radius-lg)",
                boxShadow: "var(--crs-shadow-composer)",
              }}
              className="crs-input-ring space-y-2.5 border p-3"
            >
              <div className="flex items-center gap-2">
                <CrsKbd>⌘K</CrsKbd>
                <input
                  type="text"
                  value={cmdkInput}
                  onChange={(e) => {
                    setCmdkInput(e.target.value);
                    setApplied(false);
                  }}
                  aria-label={isZh ? "⌘K 行内编辑指令" : "Cmd+K edit instruction"}
                  className="min-w-0 flex-1 bg-transparent text-xs text-[var(--crs-ink)] outline-none"
                />
                <CrsIcon icon={Command} size="xs" className="text-[var(--crs-ink-muted)]" />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--crs-border)] pt-2">
                <span className="text-[11px] text-[var(--crs-ink-muted)]">
                  {isZh
                    ? "选中范围：L20–L24 · 最小 Diff 改写"
                    : "Selection: L20–L24 · Minimal inline diff"}
                </span>
                <div className="flex items-center gap-1.5">
                  <CrsButton variant="accept" size="xs" onClick={() => setApplied(true)}>
                    <CrsIcon icon={Check} size="xs" />
                    <span>{isZh ? "采纳 Diff" : "Accept"}</span>
                  </CrsButton>
                  <CrsButton variant="reject" size="xs" onClick={() => setApplied(false)}>
                    <CrsIcon icon={X} size="xs" />
                    <span>{isZh ? "还原" : "Revert"}</span>
                  </CrsButton>
                </div>
              </div>
            </div>

            {/* Monospace Code & Diff Ribbon */}
            <div className="crs-diff-settle overflow-hidden rounded-[6px] border border-[var(--crs-border)] py-1.5">
              <CrsDiffLine
                lineNo={20}
                type="ctx"
                code="export async function postUsage(endpoint: string, payload: unknown) {"
              />
              <CrsDiffLine lineNo={21} type="ctx" code="  const body = JSON.stringify(payload);" />
              {!applied ? <CrsDiffLine lineNo={22} type="del" code={activePreset.delCode} /> : null}
              {activePreset.addLines.map((line, idx) => (
                <CrsDiffLine
                  key={line}
                  lineNo={22 + idx}
                  type={applied ? "ctx" : "add"}
                  code={line}
                />
              ))}
              <div
                style={{ fontFamily: "var(--crs-font-mono)" }}
                className="flex items-baseline gap-2.5 px-3 py-0.5 text-xs leading-6"
              >
                <span className="crs-tabular w-6 shrink-0 text-right text-[10px] text-[var(--crs-ink-muted)]">
                  24
                </span>
                <span className="w-3 shrink-0" />
                <span className="min-w-0 flex-1 overflow-x-auto whitespace-pre">
                  <span className="text-[var(--crs-ink-secondary)]">{"  "}</span>
                  {ghostOn ? (
                    <span className="crs-ghost-in italic text-[var(--crs-ink-ghost)]">
                      logger.debug("usage.sent", {"{ bytes: body.length }"}); // Tab
                    </span>
                  ) : (
                    <span className="text-[var(--crs-ink)]">
                      logger.debug("usage.sent", {"{ bytes: body.length }"});
                    </span>
                  )}
                  <span
                    style={{ backgroundColor: "var(--crs-accent)" }}
                    className="crs-caret ml-0.5 inline-block h-3.5 w-[2px] align-middle"
                  />
                </span>
              </div>
              <CrsDiffLine lineNo={25} type="ctx" code="}" />
            </div>

            {/* Tab Autocomplete Ghost Toggle Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--crs-ink-secondary)]">
              <div className="inline-flex items-center gap-1.5">
                <CrsKbd>Tab</CrsKbd>
                <span>
                  {ghostOn
                    ? isZh
                      ? "第 24 行幽灵日志补全就绪"
                      : "Line 24 ghost telemetry suggestion ready"
                    : isZh
                      ? "已采纳幽灵补全行"
                      : "Ghost suggestion committed"}
                </span>
              </div>
              <CrsButton variant="subtle" size="xs" onClick={() => setGhostOn((v) => !v)}>
                <span>
                  {ghostOn
                    ? isZh
                      ? "采纳 Tab"
                      : "Accept Tab"
                    : isZh
                      ? "恢复幽灵预览"
                      : "Show Ghost"}
                </span>
              </CrsButton>
            </div>
          </div>
        </CrsPanel>

        {/* RIGHT: Context-Aware Agent Composer Rail */}
        <CrsPanel className="flex min-w-0 flex-col justify-between overflow-hidden lg:col-span-5">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--crs-border)] px-4 py-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold">
              <TraceMark className="h-4.5 w-4.5 text-[var(--crs-ink)]" />
              <span>{isZh ? "Agent 协作对话" : "Agent Composer"}</span>
            </div>
            <select
              aria-label={isZh ? "选择 Agent 模型" : "Select agent model"}
              value={modelId}
              onChange={(e) => setModelId(e.target.value as CrsModelOption["id"])}
              style={{
                backgroundColor: "var(--crs-bg-subtle)",
                borderColor: "var(--crs-border)",
                borderRadius: "var(--crs-radius-xs)",
                color: "var(--crs-ink)",
                fontFamily: "var(--crs-font-mono)",
              }}
              className="cursor-pointer border px-2 py-0.5 text-[11px] outline-none"
            >
              {CRS_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 space-y-3 p-4">
            {notes.map((n) => (
              <div
                key={n.id}
                style={{
                  backgroundColor:
                    n.role === "user" ? "var(--crs-bg-elevated)" : "var(--crs-bg-canvas)",
                  borderColor: "var(--crs-border)",
                  borderRadius: "var(--crs-radius-sm)",
                }}
                className="crs-diff-settle space-y-1.5 border p-3 text-xs leading-relaxed"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--crs-ink)]">
                    {n.role === "agent" ? (
                      <CrsIcon icon={Sparkles} size="xs" className="text-[var(--crs-accent-ink)]" />
                    ) : null}
                    <span>{n.role === "user" ? (isZh ? "开发者" : "You") : "Trace Agent"}</span>
                  </span>
                  {n.files ? (
                    <div className="flex gap-1">
                      {n.files.map((f) => (
                        <CrsBadge key={f} tone="neutral">
                          {f}
                        </CrsBadge>
                      ))}
                    </div>
                  ) : null}
                </div>
                <p className="text-[var(--crs-ink-secondary)]">{n.text[locale]}</p>
              </div>
            ))}
          </div>

          {/* Agent Bottom Prompt Input */}
          <form onSubmit={handleAskAgent} className="border-t border-[var(--crs-border)] p-3">
            <div
              style={{
                backgroundColor: "var(--crs-bg-canvas)",
                borderColor: "var(--crs-border-strong)",
                borderRadius: "var(--crs-radius-md)",
              }}
              className="crs-input-ring space-y-2 border p-2.5"
            >
              <div className="flex flex-wrap items-center gap-1">
                <CrsBadge tone="accent">
                  <CrsIcon icon={AtSign} size="xs" />
                  <span>client.ts</span>
                </CrsBadge>
                <CrsBadge tone="neutral">
                  <CrsIcon icon={AtSign} size="xs" />
                  <span>types.ts</span>
                </CrsBadge>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={chatDraft}
                  onChange={(e) => setChatDraft(e.target.value)}
                  aria-label={isZh ? "向 Agent 提问" : "Ask Agent"}
                  placeholder={
                    isZh
                      ? "输入 @ 引用文件或追问 Diff 细节…"
                      : "Type @ to cite files or ask about this diff…"
                  }
                  className="min-w-0 flex-1 bg-transparent text-xs text-[var(--crs-ink)] outline-none placeholder:text-[var(--crs-ink-muted)]"
                />
                <CrsButton
                  type="submit"
                  variant="primary"
                  size="xs"
                  disabled={chatDraft.trim().length === 0}
                  aria-label={isZh ? "发送给 Agent" : "Send to Agent"}
                >
                  <CrsIcon icon={ArrowUp} size="xs" />
                </CrsButton>
              </div>
            </div>
          </form>
        </CrsPanel>
      </div>
    </div>
  );
}
