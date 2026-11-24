import { BookOpen, Code2, Pin, RotateCcw, Search, Sparkles, Terminal, Wrench } from "lucide-react";
import * as React from "react";
import {
  LobeBadge,
  LobeButton,
  LobeCard,
  LobeIcon,
  LobeTextField,
  PrismChatMark,
} from "../primitives";

type AgentCategory = "all" | "engineering" | "research" | "writing";

interface AgentPreset {
  id: string;
  category: Exclude<AgentCategory, "all">;
  model: string;
  temp: number;
  tools: string[];
  name: { zh: string; en: string };
  summary: { zh: string; en: string };
  systemPrompt: { zh: string; en: string };
  pinned?: boolean;
}

const INITIAL_AGENTS: AgentPreset[] = [
  {
    id: "ag-arch",
    category: "engineering",
    model: "prism-4.5-pro",
    temp: 0.2,
    tools: ["repo_search", "sql_explain"],
    name: { zh: "架构审校专家", en: "Systems RFC Reviewer" },
    summary: {
      zh: "针对分布式一致性、队列背压与索引设计输出结构化风险清单。",
      en: "Audits distributed consistency, queue backpressure, and indexing plans.",
    },
    systemPrompt: {
      zh: "你是严谨的系统架构评审员。优先指出数据一致性边界、幂等策略缺失与 P99 尾延迟隐患，所有结论必须给出可验证指标。",
      en: "You are a principal systems reviewer. Prioritize consistency boundaries, idempotency gaps, and P99 tail latency risks with verifiable metrics.",
    },
    pinned: true,
  },
  {
    id: "ag-code",
    category: "engineering",
    model: "helix-r1-reason",
    temp: 0.1,
    tools: ["code_sandbox", "ast_diff"],
    name: { zh: "类型安全重构官", en: "Type-Safe Refactorer" },
    summary: {
      zh: "零破坏式迁移遗留 TypeScript 与 React 并发边界，附带回归用例。",
      en: "Zero-breaking TypeScript and React concurrency refactors with regression specs.",
    },
    systemPrompt: {
      zh: "保持外部导出类型兼容，禁止使用 any，优先通过判别联合收紧状态机并补充边界断言。",
      en: "Preserve public type exports, forbid implicit any, tighten state machines with discriminated unions, and include boundary assertions.",
    },
    pinned: true,
  },
  {
    id: "ag-rag",
    category: "research",
    model: "vesper-3-mini",
    temp: 0.3,
    tools: ["vector_search", "cite_verify"],
    name: { zh: "论文与研报萃取", en: "Citation Research Analyst" },
    summary: {
      zh: "多文档交叉核验关键实验数据，逐条标注原始段落与页码。",
      en: "Cross-checks experimental metrics across papers with strict paragraph citations.",
    },
    systemPrompt: {
      zh: "仅依据检索片段作答。若资料缺失则明确声明未知，不得编造基准分数或引用链接。",
      en: "Answer strictly from retrieved spans. Declare gaps explicitly and never fabricate benchmark scores or citations.",
    },
  },
  {
    id: "ag-copy",
    category: "writing",
    model: "prism-4.5-pro",
    temp: 0.55,
    tools: ["glossary_check"],
    name: { zh: "双语技术布道师", en: "Bilingual Technical Editor" },
    summary: {
      zh: "将底层变更日志转化为克制精准的中英双语产品说明与迁移指南。",
      en: "Turns low-level changelogs into crisp bilingual release notes and upgrade guides.",
    },
    systemPrompt: {
      zh: "保持克制、准确、无营销腔；代码标识与 API 名称保持原文不翻译。",
      en: "Write with technical restraint and zero fluff; keep code identifiers and API symbols verbatim.",
    },
  },
];

export default function LobeWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [agents, setAgents] = React.useState<AgentPreset[]>(INITIAL_AGENTS);
  const [category, setCategory] = React.useState<AgentCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_AGENTS[0].id);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = agents.filter((ag) => {
    if (category !== "all" && ag.category !== category) return false;
    if (!normalizedQuery) return true;
    const haystack =
      `${ag.name.zh} ${ag.name.en} ${ag.summary.zh} ${ag.summary.en} ${ag.model} ${ag.tools.join(" ")}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const selectedAgent = filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? agents[0];

  const togglePin = (id: string) => {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, pinned: !a.pinned } : a)));
  };

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
  };

  const categories: { id: AgentCategory; label: { zh: string; en: string } }[] = [
    { id: "all", label: { zh: "全部预设", en: "All Presets" } },
    { id: "engineering", label: { zh: "工程架构", en: "Engineering" } },
    { id: "research", label: { zh: "知识检索", en: "Research" } },
    { id: "writing", label: { zh: "技术文档", en: "Editorial" } },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--lbe-bg-canvas)",
        color: "var(--lbe-ink)",
        fontFamily: "var(--lbe-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top bar */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <PrismChatMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                className="text-[11px] uppercase tracking-[0.1em]"
              >
                {isZh ? "棱镜对话工坊 · 智能体工作台" : "PRISMCHAT · AGENT LIBRARY"}
              </span>
            </div>
            <h1 className="text-xl font-semibold tracking-[-0.025em] sm:text-2xl">
              {isZh ? "智能体预设与系统提示词库" : "Agent Presets & System Prompts"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LobeBadge tone="neutral">
              {isZh ? `共 ${agents.length} 个预设` : `${agents.length} Presets`}
            </LobeBadge>
            <LobeButton
              variant="secondary"
              size="sm"
              onClick={() => setQuery("quantum-compiler-v9")}
            >
              <span>{isZh ? "预览空状态" : "Preview Empty State"}</span>
            </LobeButton>
          </div>
        </header>

        {/* Filter & Search Rail */}
        <LobeCard surface="panel" className="p-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((c) => {
                const active = category === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCategory(c.id)}
                    style={{
                      backgroundColor: active ? "var(--lbe-primary)" : "var(--lbe-bg-subtle)",
                      color: active ? "var(--lbe-ink-on-primary)" : "var(--lbe-ink-secondary)",
                      border: "1px solid var(--lbe-border)",
                      borderRadius: "var(--lbe-radius-pill)",
                    }}
                    className="lbe-btn-motion lbe-focus-ring cursor-pointer px-3 py-1.5 text-xs font-medium"
                  >
                    {c.label[locale]}
                  </button>
                );
              })}
            </div>

            <div className="w-full min-w-0 md:w-72">
              <LobeTextField
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索智能体、模型或工具名…" : "Search agents, models, or tools…"
                }
                aria-label={isZh ? "搜索智能体预设" : "Search agent presets"}
                trailing={
                  <LobeIcon icon={Search} size="xs" className="text-[var(--lbe-ink-muted)]" />
                }
              />
            </div>
          </div>
        </LobeCard>

        {/* Main split: Catalog or Empty-State Recovery + Inspector */}
        {filtered.length === 0 ? (
          <LobeCard
            surface="panel"
            className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center"
          >
            <div
              style={{
                backgroundColor: "var(--lbe-bg-subtle)",
                border: "1px solid var(--lbe-border-strong)",
                borderRadius: "var(--lbe-radius-md)",
              }}
              className="flex h-11 w-11 items-center justify-center"
            >
              <LobeIcon icon={Search} size="lg" className="text-[var(--lbe-ink-muted)]" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold">
                {isZh ? "未找到匹配的智能体预设" : "No matching agent presets"}
              </h2>
              <p style={{ color: "var(--lbe-ink-secondary)" }} className="max-w-md text-xs">
                {isZh
                  ? `当前关键词 “${query}” 在所选分类下无结果。可重置筛选条件恢复全部智能体模板。`
                  : `No presets matched "${query}" in this category. Reset filters to restore the studio catalog.`}
              </p>
            </div>
            <div className="pt-1">
              <LobeButton variant="primary" size="sm" onClick={resetFilters}>
                <LobeIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清空筛选并恢复列表" : "Reset filters & restore"}</span>
              </LobeButton>
            </div>
          </LobeCard>
        ) : (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Catalog Cards */}
            <div className="grid min-w-0 gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {filtered.map((ag) => {
                const selected = ag.id === selectedAgent.id;
                const CatIcon =
                  ag.category === "engineering"
                    ? Code2
                    : ag.category === "research"
                      ? BookOpen
                      : Sparkles;

                return (
                  <LobeCard
                    key={ag.id}
                    surface="card"
                    style={{
                      borderColor: selected ? "var(--lbe-border-strong)" : "var(--lbe-border)",
                    }}
                    className="flex min-w-0 flex-col justify-between gap-3 p-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedId(ag.id)}
                          className="lbe-focus-ring flex min-w-0 cursor-pointer items-center gap-2 rounded text-left"
                        >
                          <span
                            style={{
                              backgroundColor: "var(--lbe-bg-subtle)",
                              border: "1px solid var(--lbe-border)",
                              borderRadius: "var(--lbe-radius-xs)",
                            }}
                            className="flex h-7 w-7 shrink-0 items-center justify-center"
                          >
                            <LobeIcon icon={CatIcon} size="xs" />
                          </span>
                          <span className="truncate text-sm font-semibold">{ag.name[locale]}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePin(ag.id)}
                          aria-label={isZh ? "固定智能体" : "Pin agent"}
                          style={{
                            color: ag.pinned ? "var(--lbe-ink)" : "var(--lbe-ink-muted)",
                          }}
                          className="lbe-btn-motion lbe-focus-ring shrink-0 cursor-pointer rounded p-1"
                        >
                          <LobeIcon icon={Pin} size="xs" />
                        </button>
                      </div>

                      <p
                        style={{ color: "var(--lbe-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {ag.summary[locale]}
                      </p>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {ag.tools.map((tool) => (
                          <span
                            key={tool}
                            style={{
                              backgroundColor: "var(--lbe-bg-panel)",
                              border: "1px solid var(--lbe-border)",
                              borderRadius: "var(--lbe-radius-xs)",
                              fontFamily: "var(--lbe-font-mono)",
                              color: "var(--lbe-ink-muted)",
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px]"
                          >
                            <LobeIcon icon={Wrench} size="xs" />
                            <span>{tool}</span>
                          </span>
                        ))}
                      </div>
                      <div
                        style={{ borderTop: "1px solid var(--lbe-border)" }}
                        className="flex items-center justify-between gap-2 pt-2.5 text-[11px]"
                      >
                        <span
                          style={{
                            fontFamily: "var(--lbe-font-mono)",
                            color: "var(--lbe-ink-secondary)",
                          }}
                          className="truncate"
                        >
                          {ag.model}
                        </span>
                        <LobeButton
                          variant={selected ? "primary" : "secondary"}
                          size="sm"
                          onClick={() => setSelectedId(ag.id)}
                        >
                          <span>
                            {selected
                              ? isZh
                                ? "检视中"
                                : "Inspecting"
                              : isZh
                                ? "检视"
                                : "Inspect"}
                          </span>
                        </LobeButton>
                      </div>
                    </div>
                  </LobeCard>
                );
              })}
            </div>

            {/* Right: Prompt & Parameter Inspector */}
            <LobeCard surface="panel" className="min-w-0 space-y-4 p-5 lg:col-span-5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--lbe-font-mono)", color: "var(--lbe-ink-muted)" }}
                    className="text-[10px] uppercase tracking-[0.1em]"
                  >
                    {isZh ? "预设检视器" : "PRESET INSPECTOR"}
                  </div>
                  <h2 className="mt-0.5 text-base font-semibold">{selectedAgent.name[locale]}</h2>
                </div>
                <LobeBadge tone={selectedAgent.pinned ? "positive" : "neutral"} dot>
                  {selectedAgent.pinned
                    ? isZh
                      ? "已固定"
                      : "Pinned"
                    : isZh
                      ? "常规预设"
                      : "Standard"}
                </LobeBadge>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div
                  style={{
                    backgroundColor: "var(--lbe-bg-card)",
                    border: "1px solid var(--lbe-border)",
                    borderRadius: "var(--lbe-radius-sm)",
                  }}
                  className="p-3"
                >
                  <div style={{ color: "var(--lbe-ink-muted)" }} className="text-[10px]">
                    {isZh ? "默认模型" : "Default Model"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lbe-font-mono)" }}
                    className="mt-1 truncate font-medium"
                  >
                    {selectedAgent.model}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--lbe-bg-card)",
                    border: "1px solid var(--lbe-border)",
                    borderRadius: "var(--lbe-radius-sm)",
                  }}
                  className="lbe-tabular p-3"
                >
                  <div style={{ color: "var(--lbe-ink-muted)" }} className="text-[10px]">
                    {isZh ? "采样温度 (Temp)" : "Temperature"}
                  </div>
                  <div style={{ fontFamily: "var(--lbe-font-mono)" }} className="mt-1 font-medium">
                    {selectedAgent.temp.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--lbe-ink-muted)" }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium"
                >
                  <LobeIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "系统提示词 (System Role)" : "System Role Prompt"}</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--lbe-bg-code)",
                    border: "1px solid var(--lbe-border)",
                    borderRadius: "var(--lbe-radius-sm)",
                    color: "var(--lbe-ink-secondary)",
                  }}
                  className="p-3.5 text-xs leading-relaxed"
                >
                  {selectedAgent.systemPrompt[locale]}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <LobeButton variant="primary" className="flex-1">
                  <LobeIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "使用此预设发起对话" : "Launch in Chat"}</span>
                </LobeButton>
                <LobeButton variant="secondary" onClick={() => togglePin(selectedAgent.id)}>
                  <span>
                    {selectedAgent.pinned ? (isZh ? "取消固定" : "Unpin") : isZh ? "固定" : "Pin"}
                  </span>
                </LobeButton>
              </div>
            </LobeCard>
          </div>
        )}
      </div>
    </div>
  );
}
