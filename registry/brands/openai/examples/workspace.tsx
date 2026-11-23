import { Check, Copy, Play, RotateCcw, Search, Sliders, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  OAI_MODELS,
  OaiBadge,
  OaiButton,
  OaiCard,
  OaiHealthDot,
  OaiIcon,
  type OaiModelSpec,
  OaiSkeleton,
  VeritasMark,
} from "../primitives";

interface PromptPreset {
  id: string;
  category: "extraction" | "coding" | "editorial";
  title: { zh: string; en: string };
  system: { zh: string; en: string };
  user: { zh: string; en: string };
  model: OaiModelSpec["id"];
  temperature: number;
}

const PRESETS: PromptPreset[] = [
  {
    id: "json-triage",
    category: "extraction",
    title: { zh: "工单 JSON 结构化抽取", en: "Structured Ticket JSON Extractor" },
    system: {
      zh: "你是一名严谨的 SRE 分类器，仅输出符合 schema 的紧凑 JSON，严禁多余解释。",
      en: "You are a strict SRE triage parser. Output compact JSON matching the schema with zero prose.",
    },
    user: {
      zh: "用户反馈：东京区域 /v1/responses 端点 p99 延迟从 220ms 升至 1.4s，持续 6 分钟。",
      en: "Incident note: Tokyo /v1/responses p99 latency rose from 220ms to 1.4s over the last 6 minutes.",
    },
    model: "veritas-mini",
    temperature: 0.1,
  },
  {
    id: "sql-audit",
    category: "coding",
    title: { zh: "PostgreSQL 慢查询索引诊断", en: "PostgreSQL Query Plan Auditor" },
    system: {
      zh: "你是数据库性能顾问。指出索引缺失并给出零停机 CONCURRENTLY 建索引语句。",
      en: "You are a database performance engineer. Identify missing indexes and provide zero-downtime CONCURRENTLY DDL.",
    },
    user: {
      zh: "SELECT id, tokens_used FROM api_events WHERE org_id = $1 AND created_at > now() - interval '7 days' ORDER BY created_at DESC LIMIT 50;",
      en: "SELECT id, tokens_used FROM api_events WHERE org_id = $1 AND created_at > now() - interval '7 days' ORDER BY created_at DESC LIMIT 50;",
    },
    model: "veritas-o3",
    temperature: 0.2,
  },
  {
    id: "release-edit",
    category: "editorial",
    title: { zh: "产品变更日志精炼", en: "Calm Changelog Editor" },
    system: {
      zh: "用克制、客观、极简的工程师语言重写发布说明，去掉所有形容词堆砌。",
      en: "Rewrite release notes in calm, precise engineering prose with zero marketing hype.",
    },
    user: {
      zh: "我们全新升级了流式接口，现在支持中断恢复、token 实时回调与更低的冷启动耗时。",
      en: "We supercharged streaming with resumable cursors, live token callbacks, and lower cold-start overhead.",
    },
    model: "veritas-4.5",
    temperature: 0.5,
  },
];

export default function OpenAIWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedPresetId, setSelectedPresetId] = React.useState<string>(PRESETS[0].id);
  const [modelId, setModelId] = React.useState<OaiModelSpec["id"]>(PRESETS[0].model);
  const [temperature, setTemperature] = React.useState<number>(PRESETS[0].temperature);
  const [maxTokens, setMaxTokens] = React.useState<number>(1024);
  const [systemPrompt, setSystemPrompt] = React.useState<string>(PRESETS[0].system[locale]);
  const [userPrompt, setUserPrompt] = React.useState<string>(PRESETS[0].user[locale]);
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [categoryFilter, setCategoryFilter] = React.useState<"all" | PromptPreset["category"]>(
    "all"
  );
  const [running, setRunning] = React.useState<boolean>(false);
  const [copiedCurl, setCopiedCurl] = React.useState<boolean>(false);
  const [output, setOutput] = React.useState<string>(
    `{\n  "severity": "p2",\n  "region": "ap-northeast-1",\n  "endpoint": "/v1/responses",\n  "p99_ms": 1400,\n  "action": "inspect_upstream_pool"\n}`
  );

  const activeModel = OAI_MODELS.find((m) => m.id === modelId) ?? OAI_MODELS[0];

  const estPromptTokens = Math.max(
    18,
    Math.round((systemPrompt.length + userPrompt.length) * 0.42)
  );
  const estOutputTokens = Math.min(maxTokens, Math.max(36, Math.round(output.length * 0.38)));
  const totalTokens = estPromptTokens + estOutputTokens;
  const estCostUsd =
    (estPromptTokens / 1_000_000) * activeModel.inputPer1M +
    (estOutputTokens / 1_000_000) * activeModel.outputPer1M;

  const filteredPresets = PRESETS.filter((p) => {
    if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.zh.toLowerCase().includes(q) ||
      p.title.en.toLowerCase().includes(q) ||
      p.model.toLowerCase().includes(q)
    );
  });

  const applyPreset = (p: PromptPreset) => {
    setSelectedPresetId(p.id);
    setModelId(p.model);
    setTemperature(p.temperature);
    setSystemPrompt(p.system[locale]);
    setUserPrompt(p.user[locale]);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("all");
  };

  const handleRun = () => {
    setRunning(true);
    window.setTimeout(() => {
      setRunning(false);
      if (modelId === "veritas-o3") {
        setOutput(
          `CREATE INDEX CONCURRENTLY idx_api_events_org_created\n  ON api_events (org_id, created_at DESC)\n  INCLUDE (tokens_used);\n-- Estimated scan reduction: 94.2% (Seq Scan -> Index Only Scan)`
        );
      } else if (modelId === "veritas-4.5") {
        setOutput(
          isZh
            ? "• 流式响应新增断点续传游标（resumable_cursor），断网重连不再重复计费。\n• 响应体支持实时 token_usage 增量回调。\n• 边缘节点冷启动中位耗时下降 38%。"
            : "• Added resumable_cursor support for lossless stream reconnects.\n• Added incremental token_usage callbacks on SSE frames.\n• Reduced median edge cold-start latency by 38%."
        );
      } else {
        setOutput(
          `{\n  "severity": "p2",\n  "region": "ap-northeast-1",\n  "endpoint": "/v1/responses",\n  "p99_ms": 1400,\n  "action": "inspect_upstream_pool"\n}`
        );
      }
    }, 520);
  };

  const handleCopyCurl = () => {
    setCopiedCurl(true);
    window.setTimeout(() => setCopiedCurl(false), 1500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--oai-bg-canvas)",
        color: "var(--oai-ink)",
        fontFamily: "var(--oai-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Playground Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--oai-border)] pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <VeritasMark className="h-6 w-6 text-[var(--oai-ink)]" />
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold tracking-[-0.02em]">
                {isZh ? "Veritas API 令牌演练台" : "Veritas API Token Playground"}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--oai-ink-muted)]">
                <span style={{ fontFamily: "var(--oai-font-mono)" }}>POST /v1/responses</span>
                <span>·</span>
                <OaiHealthDot status="healthy" label={`${activeModel.latencyMs}ms TTFT`} />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OaiButton variant="outline" size="sm" onClick={handleCopyCurl}>
              <OaiIcon icon={copiedCurl ? Check : Copy} size="xs" />
              <span>
                {copiedCurl
                  ? isZh
                    ? "已复制 cURL"
                    : "Copied cURL"
                  : isZh
                    ? "复制 cURL"
                    : "Copy cURL"}
              </span>
            </OaiButton>
            <OaiButton variant="primary" size="sm" loading={running} onClick={handleRun}>
              <OaiIcon icon={Play} size="xs" />
              <span>{running ? (isZh ? "运行中…" : "Running…") : isZh ? "运行请求" : "Run"}</span>
            </OaiButton>
          </div>
        </header>

        {/* Main 12-Col Split: Presets + Prompt Panes + Parameters */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Rail: Filterable Preset Library with Empty-State Recovery */}
          <aside className="min-w-0 space-y-3 lg:col-span-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--oai-ink)]">
                {isZh ? "提示词模板库" : "Prompt Presets"}
              </span>
              <span className="oai-tabular text-[11px] text-[var(--oai-ink-muted)]">
                {filteredPresets.length}/{PRESETS.length}
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--oai-bg-surface)",
                borderColor: "var(--oai-border)",
                borderRadius: "var(--oai-radius-md)",
              }}
              className="oai-composer-ring flex items-center gap-2 border px-2.5 py-1.5"
            >
              <OaiIcon icon={Search} size="xs" className="text-[var(--oai-ink-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={isZh ? "搜索提示词模板" : "Search presets"}
                placeholder={isZh ? "搜索模板或模型…" : "Filter presets…"}
                className="min-w-0 flex-1 bg-transparent text-xs text-[var(--oai-ink)] outline-none placeholder:text-[var(--oai-ink-muted)]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All" },
                  { id: "extraction", label: "JSON" },
                  { id: "coding", label: isZh ? "代码" : "Code" },
                  { id: "editorial", label: isZh ? "写作" : "Edit" },
                ] as const
              ).map((tab) => {
                const active = tab.id === categoryFilter;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--oai-action)" : "var(--oai-bg-surface)",
                      color: active ? "var(--oai-action-ink)" : "var(--oai-ink-secondary)",
                    }}
                    className="oai-control cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {filteredPresets.length === 0 ? (
              <OaiCard subtle className="space-y-3 p-4 text-center">
                <div className="text-xs font-semibold text-[var(--oai-ink)]">
                  {isZh ? "未找到匹配的提示词模板" : "No matching presets"}
                </div>
                <p className="text-[11px] leading-relaxed text-[var(--oai-ink-muted)]">
                  {isZh
                    ? `当前筛选条件「${searchQuery || categoryFilter}」无匹配项，可一键重置恢复全部模板。`
                    : `No templates matched "${searchQuery || categoryFilter}". Reset filters to restore all presets.`}
                </p>
                <OaiButton variant="outline" size="sm" onClick={resetFilters}>
                  <OaiIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置筛选条件" : "Reset filters"}</span>
                </OaiButton>
              </OaiCard>
            ) : (
              <div className="space-y-2">
                {filteredPresets.map((p) => {
                  const active = p.id === selectedPresetId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyPreset(p)}
                      style={{
                        backgroundColor: active
                          ? "var(--oai-bg-surface)"
                          : "var(--oai-bg-elevated)",
                        borderColor: active ? "var(--oai-border-strong)" : "var(--oai-border)",
                        borderRadius: "var(--oai-radius-md)",
                      }}
                      className="oai-control block w-full cursor-pointer border p-3 text-left hover:bg-[var(--oai-bg-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--oai-border-focus)]"
                    >
                      <div className="truncate text-xs font-semibold text-[var(--oai-ink)]">
                        {p.title[locale]}
                      </div>
                      <div
                        style={{ fontFamily: "var(--oai-font-mono)" }}
                        className="mt-1 text-[10px] text-[var(--oai-ink-muted)]"
                      >
                        {p.model} · T={p.temperature}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          {/* Center: System Prompt, User Prompt & Live Completion Output */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <OaiCard subtle className="min-w-0 space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="oai-system-prompt"
                  className="text-[11px] font-semibold tracking-[0.04em] text-[var(--oai-ink-secondary)] uppercase"
                >
                  {isZh ? "System 系统指令" : "System Instructions"}
                </label>
                <OaiBadge tone="neutral">developer</OaiBadge>
              </div>
              <textarea
                id="oai-system-prompt"
                rows={2}
                value={systemPrompt}
                onChange={(e) => setSystemPrompt(e.target.value)}
                className="w-full resize-none bg-transparent text-xs leading-relaxed text-[var(--oai-ink)] outline-none"
              />
            </OaiCard>

            <OaiCard className="min-w-0 space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="oai-user-prompt"
                  className="text-[11px] font-semibold tracking-[0.04em] text-[var(--oai-ink-secondary)] uppercase"
                >
                  {isZh ? "User 输入载荷" : "User Message"}
                </label>
                <span className="oai-tabular text-[11px] text-[var(--oai-ink-muted)]">
                  ~{estPromptTokens} tokens
                </span>
              </div>
              <textarea
                id="oai-user-prompt"
                rows={3}
                value={userPrompt}
                onChange={(e) => setUserPrompt(e.target.value)}
                style={{ fontFamily: "var(--oai-font-mono)" }}
                className="w-full resize-none bg-transparent text-xs leading-relaxed text-[var(--oai-ink)] outline-none"
              />
            </OaiCard>

            <OaiCard className="min-w-0 space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--oai-ink)]">
                  <OaiIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "流式输出响应" : "Completion Output"}</span>
                </div>
                <OaiBadge tone="health" dot pulse={running}>
                  {running ? (isZh ? "生成中" : "Streaming") : "200 OK"}
                </OaiBadge>
              </div>

              {running ? (
                <div className="space-y-2 py-2">
                  <OaiSkeleton className="h-3 w-3/4" />
                  <OaiSkeleton className="h-3 w-full" />
                  <OaiSkeleton className="h-3 w-2/3" />
                </div>
              ) : (
                <pre
                  style={{
                    backgroundColor: "var(--oai-bg-code)",
                    borderColor: "var(--oai-border)",
                    borderRadius: "var(--oai-radius-sm)",
                    fontFamily: "var(--oai-font-mono)",
                  }}
                  className="overflow-x-auto border p-3.5 text-xs leading-relaxed text-[var(--oai-ink)]"
                >
                  <code>{output}</code>
                </pre>
              )}
            </OaiCard>
          </div>

          {/* Right Rail: Model Parameters & Token Budget Meter */}
          <aside className="min-w-0 space-y-4 lg:col-span-3">
            <OaiCard subtle className="min-w-0 space-y-4 p-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--oai-ink)]">
                <OaiIcon icon={Sliders} size="xs" />
                <span>{isZh ? "推理参数配置" : "Model Parameters"}</span>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="oai-model-select"
                  className="block text-[11px] font-medium text-[var(--oai-ink-secondary)]"
                >
                  {isZh ? "模型版本" : "Model"}
                </label>
                <select
                  id="oai-model-select"
                  value={modelId}
                  onChange={(e) => setModelId(e.target.value as OaiModelSpec["id"])}
                  style={{
                    backgroundColor: "var(--oai-bg-elevated)",
                    borderColor: "var(--oai-border-strong)",
                    borderRadius: "var(--oai-radius-sm)",
                    color: "var(--oai-ink)",
                  }}
                  className="w-full cursor-pointer border px-2.5 py-2 text-xs font-medium outline-none"
                >
                  {OAI_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label} ({m.contextWindow})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[var(--oai-ink-secondary)]">Temperature</span>
                  <span
                    style={{ fontFamily: "var(--oai-font-mono)" }}
                    className="oai-tabular font-semibold"
                  >
                    {temperature.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1.2}
                  step={0.05}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  aria-label="Temperature"
                  style={{ accentColor: "var(--oai-action)" }}
                  className="w-full cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[var(--oai-ink-secondary)]">Max output tokens</span>
                  <span
                    style={{ fontFamily: "var(--oai-font-mono)" }}
                    className="oai-tabular font-semibold"
                  >
                    {maxTokens}
                  </span>
                </div>
                <input
                  type="range"
                  min={256}
                  max={4096}
                  step={128}
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(Number(e.target.value))}
                  aria-label="Max output tokens"
                  style={{ accentColor: "var(--oai-action)" }}
                  className="w-full cursor-pointer"
                />
              </div>

              {/* Token & Cost Meter */}
              <div className="space-y-2 border-t border-[var(--oai-border)] pt-3.5 text-xs">
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--oai-ink)]">
                  <OaiIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "本次调用 Token 计量" : "Live Token Meter"}</span>
                </div>
                <div className="oai-tabular space-y-1 text-[11px] text-[var(--oai-ink-secondary)]">
                  <div className="flex justify-between">
                    <span>{isZh ? "输入 Prompt" : "Input"}</span>
                    <span style={{ fontFamily: "var(--oai-font-mono)" }}>
                      {estPromptTokens} tok
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>{isZh ? "输出 Completion" : "Output"}</span>
                    <span style={{ fontFamily: "var(--oai-font-mono)" }}>
                      {estOutputTokens} tok
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--oai-border)] pt-1.5 font-semibold text-[var(--oai-ink)]">
                    <span>{isZh ? "预估费用" : "Est. Cost"}</span>
                    <span style={{ fontFamily: "var(--oai-font-mono)" }}>
                      ${estCostUsd.toFixed(6)}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--oai-bg-hover)]">
                  <div
                    style={{
                      width: `${Math.min(100, Math.max(8, Math.round((totalTokens / maxTokens) * 100)))}%`,
                      backgroundColor: "var(--oai-action)",
                    }}
                    className="h-full rounded-full transition-all duration-200"
                  />
                </div>
              </div>
            </OaiCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
