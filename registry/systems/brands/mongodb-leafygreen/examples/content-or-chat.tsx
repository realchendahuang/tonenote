import {
  ArrowDown,
  ArrowUp,
  Check,
  Compass,
  Copy,
  Play,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  AtlasDocumentMark,
  LfgBadge,
  LfgButton,
  LfgIcon,
  LfgSegmentedControl,
  LfgToggle,
  type LfgBadgeTone,
} from "../primitives";

type OutputView = "bson" | "json" | "explain";

interface PipelineStage {
  id: string;
  op: "$vectorSearch" | "$match" | "$project" | "$limit" | "$sort";
  tone: LfgBadgeTone;
  enabled: boolean;
  desc: { zh: string; en: string };
  body: string;
  latencyMs: number;
  docsOut: number;
}

const INITIAL_STAGES: PipelineStage[] = [
  {
    id: "st-vector",
    op: "$vectorSearch",
    tone: "purple",
    enabled: true,
    desc: {
      zh: "HNSW 1536 维语义检索（index: hnsw_cosine_v3, numCandidates: 120）",
      en: "1536-dim HNSW vector retrieval (index: hnsw_cosine_v3, numCandidates: 120)",
    },
    body: `{
  "index": "hnsw_cosine_v3",
  "path": "embedding",
  "numCandidates": 120,
  "limit": 10
}`,
    latencyMs: 2.8,
    docsOut: 10,
  },
  {
    id: "st-match",
    op: "$match",
    tone: "spring",
    enabled: true,
    desc: {
      zh: "按租户区域与上架状态过滤候选文档",
      en: "Filter candidate documents by tenant region and active catalog status",
    },
    body: `{
  "region": "eu-central-1",
  "inStock": true
}`,
    latencyMs: 0.5,
    docsOut: 6,
  },
  {
    id: "st-project",
    op: "$project",
    tone: "blue",
    enabled: true,
    desc: {
      zh: "裁剪原始 1536 维向量数组并注入 vectorSearchScore",
      en: "Omit raw 1536-dim embedding vector and attach vectorSearchScore",
    },
    body: `{
  "sku": 1,
  "title": 1,
  "category": 1,
  "score": { "$meta": "vectorSearchScore" }
}`,
    latencyMs: 0.3,
    docsOut: 6,
  },
  {
    id: "st-limit",
    op: "$limit",
    tone: "warn",
    enabled: true,
    desc: {
      zh: "截断 Top 4 最高相似度文档以控制下游 Token 预算",
      en: "Cap response to Top 4 highest-scoring documents for downstream RAG context",
    },
    body: `4`,
    latencyMs: 0.1,
    docsOut: 4,
  },
];

const SORT_PRESET: PipelineStage = {
  id: "st-sort",
  op: "$sort",
  tone: "neutral",
  enabled: true,
  desc: {
    zh: "按相似度得分降序并辅以库存更新时间排序",
    en: "Sort descending by cosine score and freshest catalog timestamp",
  },
  body: `{ "score": -1, "updatedAt": -1 }`,
  latencyMs: 0.4,
  docsOut: 4,
};

interface OutputDoc {
  _id: string;
  sku: string;
  title: string;
  category: string;
  region: string;
  score: number;
  vectorPreview: string;
}

const SAMPLE_DOCS: OutputDoc[] = [
  {
    _id: 'ObjectId("673a91e4f02b8c0018c2")',
    sku: "VEC-HNSW-902",
    title: "Quantized Vector Search Node M40",
    category: "vector-search",
    region: "eu-central-1",
    score: 0.964,
    vectorPreview: "[0.021, -0.148, 0.392, ...1533]",
  },
  {
    _id: 'ObjectId("673a91e4f02b8c0018d9")',
    sku: "SHD-GEO-418",
    title: "Multi-Cloud Geo-Sharded Cluster",
    category: "distributed-storage",
    region: "eu-central-1",
    score: 0.941,
    vectorPreview: "[-0.084, 0.219, 0.104, ...1533]",
  },
  {
    _id: 'ObjectId("673a91e4f02b8c00190a")',
    sku: "STR-CHG-204",
    title: "Kafka Change Streams Processor",
    category: "stream-processing",
    region: "eu-central-1",
    score: 0.912,
    vectorPreview: "[0.155, 0.042, -0.271, ...1533]",
  },
  {
    _id: 'ObjectId("673a91e4f02b8c00193f")',
    sku: "SEC-KMS-112",
    title: "Queryable Field-Level Encryption",
    category: "security",
    region: "eu-central-1",
    score: 0.878,
    vectorPreview: "[0.068, -0.310, 0.089, ...1533]",
  },
  {
    _id: 'ObjectId("673a91e4f02b8c00197c")',
    sku: "IDX-TTL-088",
    title: "Rolling Secondary TTL Index Builder",
    category: "indexing",
    region: "us-west-2",
    score: 0.819,
    vectorPreview: "[-0.112, 0.094, 0.228, ...1533]",
  },
];

export default function MongoDbLeafyGreenContentOrChat({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [stages, setStages] = React.useState<PipelineStage[]>(INITIAL_STAGES);
  const [viewMode, setViewMode] = React.useState<OutputView>("bson");
  const [running, setRunning] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const activeStages = stages.filter((s) => s.enabled);
  const hasMatch = activeStages.some((s) => s.op === "$match");
  const hasProject = activeStages.some((s) => s.op === "$project");
  const hasLimit = activeStages.some((s) => s.op === "$limit");
  const hasSort = stages.some((s) => s.id === "st-sort");

  const totalLatency = activeStages.reduce((acc, s) => acc + s.latencyMs, 0);

  let docs = SAMPLE_DOCS;
  if (hasMatch) {
    docs = docs.filter((d) => d.region === "eu-central-1");
  }
  if (hasLimit) {
    docs = docs.slice(0, 4);
  }

  const toggleStage = (id: string, next: boolean) => {
    setStages((prev) => prev.map((st) => (st.id === id ? { ...st, enabled: next } : st)));
  };

  const moveStage = (index: number, delta: -1 | 1) => {
    setStages((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
  };

  const addSortPreset = () => {
    if (hasSort) return;
    setStages((prev) => [...prev, SORT_PRESET]);
  };

  const removeCustomStage = (id: string) => {
    setStages((prev) => prev.filter((s) => s.id !== id));
  };

  const handleRun = () => {
    setRunning(true);
    window.setTimeout(() => setRunning(false), 420);
  };

  const handleCopyPipeline = () => {
    const exported = activeStages.map((s) => `  { "${s.op}": ${s.body} }`).join(",\n");
    const text = `[\n${exported}\n]`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Compass Studio Top Bar */}
      <header
        style={{
          backgroundColor: "var(--lfg-surface)",
          borderColor: "var(--lfg-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
      >
        <div className="flex min-w-0 items-center gap-3">
          <AtlasDocumentMark className="h-7 w-7" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="lfg-serif text-lg font-semibold tracking-[-0.02em]">
                {isZh ? "Compass 聚合管道工作室" : "Compass Aggregation Studio"}
              </h1>
              <LfgBadge tone="purple">catalog.embeddings_v3</LfgBadge>
            </div>
            <div
              style={{ color: "var(--lfg-ink-muted)" }}
              className="flex items-center gap-2 text-[11px]"
            >
              <LfgIcon icon={Compass} size="xs" />
              <span className="lfg-mono">
                {activeStages.length} {isZh ? "个启用阶段" : "active stages"} ·{" "}
                {totalLatency.toFixed(1)} ms
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <LfgButton variant="default" size="sm" disabled={hasSort} onClick={addSortPreset}>
            <LfgIcon icon={Plus} size="xs" />
            <span>{isZh ? "添加 $sort 阶段" : "Add $sort Stage"}</span>
          </LfgButton>
          <LfgButton variant="default" size="sm" onClick={handleCopyPipeline}>
            <LfgIcon icon={copied ? Check : Copy} size="xs" />
            <span>
              {copied ? (isZh ? "已复制管道" : "Copied") : isZh ? "导出 JSON" : "Export JSON"}
            </span>
          </LfgButton>
          <LfgButton variant="primary" size="sm" loading={running} onClick={handleRun}>
            {!running ? <LfgIcon icon={Play} size="xs" /> : null}
            <span>{isZh ? "执行管道" : "Run Pipeline"}</span>
          </LfgButton>
        </div>
      </header>

      {/* Split Pane: Left Pipeline Stage Composer | Right Live Output & Vector Similarity */}
      <div className="grid flex-1 lg:grid-cols-12">
        {/* Left Pane: Multi-Stage Pipeline Builder */}
        <section
          style={{
            borderColor: "var(--lfg-border)",
          }}
          className="min-w-0 space-y-3 border-b p-4 sm:p-5 lg:col-span-6 lg:border-r lg:border-b-0"
        >
          {/* Input Collection Preview Strip */}
          <div
            style={{
              backgroundColor: "var(--lfg-surface)",
              borderColor: "var(--lfg-border)",
              borderRadius: "var(--lfg-radius-md)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <LfgBadge tone="neutral">INPUT</LfgBadge>
              <span className="lfg-mono">catalog.embeddings_v3</span>
            </div>
            <span
              style={{ color: "var(--lfg-ink-muted)" }}
              className="lfg-mono lfg-tabular text-[11px]"
            >
              3,410,900 docs · 1536-dim vectors
            </span>
          </div>

          {/* Stage Cards */}
          <div className="space-y-2.5">
            {stages.map((stage, idx) => (
              <div
                key={stage.id}
                style={{
                  backgroundColor: stage.enabled ? "var(--lfg-surface)" : "var(--lfg-surface-code)",
                  borderColor: stage.enabled ? "var(--lfg-border-strong)" : "var(--lfg-border)",
                  borderRadius: "var(--lfg-radius-md)",
                  opacity: stage.enabled ? 1 : 0.62,
                }}
                className="lfg-panel-in space-y-2.5 border p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ color: "var(--lfg-ink-muted)" }}
                      className="lfg-mono lfg-tabular text-[11px] font-semibold"
                    >
                      0{idx + 1}
                    </span>
                    <LfgBadge tone={stage.tone}>{stage.op}</LfgBadge>
                    <span
                      style={{ color: "var(--lfg-ink-muted)" }}
                      className="lfg-mono lfg-tabular text-[11px]"
                    >
                      {stage.latencyMs.toFixed(1)} ms · {stage.docsOut} docs
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveStage(idx, -1)}
                      aria-label={`Move ${stage.op} up`}
                      style={{ color: "var(--lfg-ink-secondary)" }}
                      className="lfg-focus-ring cursor-pointer rounded p-1 disabled:opacity-30"
                    >
                      <LfgIcon icon={ArrowUp} size="xs" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === stages.length - 1}
                      onClick={() => moveStage(idx, 1)}
                      aria-label={`Move ${stage.op} down`}
                      style={{ color: "var(--lfg-ink-secondary)" }}
                      className="lfg-focus-ring cursor-pointer rounded p-1 disabled:opacity-30"
                    >
                      <LfgIcon icon={ArrowDown} size="xs" />
                    </button>
                    {stage.id === "st-sort" ? (
                      <button
                        type="button"
                        onClick={() => removeCustomStage(stage.id)}
                        aria-label="Remove $sort stage"
                        style={{ color: "var(--lfg-error-ink)" }}
                        className="lfg-focus-ring cursor-pointer rounded p-1"
                      >
                        <LfgIcon icon={Trash2} size="xs" />
                      </button>
                    ) : null}
                    <div className="w-11 pl-1">
                      <LfgToggle
                        checked={stage.enabled}
                        onChange={(next) => toggleStage(stage.id, next)}
                        label=""
                      />
                    </div>
                  </div>
                </div>

                <p style={{ color: "var(--lfg-ink-secondary)" }} className="text-xs">
                  {stage.desc[isZh ? "zh" : "en"]}
                </p>

                <pre
                  style={{
                    backgroundColor: "var(--lfg-surface-code)",
                    borderColor: "var(--lfg-border)",
                    borderRadius: "var(--lfg-radius-sm)",
                    color: "var(--lfg-ink)",
                    fontFamily: "var(--lfg-font-mono)",
                  }}
                  className="overflow-x-auto border px-3 py-2 text-[11px] leading-snug"
                >
                  {stage.body}
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* Right Pane: Live Document Output / JSON / Explain Stats */}
        <section className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <LfgIcon icon={Sparkles} size="sm" className="text-[var(--lfg-purple-ink)]" />
              <h2 className="lfg-serif text-base font-semibold">
                {isZh ? "实时管道输出预览" : "Live Pipeline Output"}
              </h2>
              <LfgBadge tone="spring">{docs.length} docs</LfgBadge>
            </div>
            <LfgSegmentedControl
              value={viewMode}
              onChange={setViewMode}
              ariaLabel="Output view mode"
              options={[
                { value: "bson", label: isZh ? "BSON 文档" : "BSON View" },
                { value: "json", label: "JSON" },
                { value: "explain", label: "Explain" },
              ]}
            />
          </div>

          {/* Pipeline KPI Strip */}
          <div className="grid grid-cols-3 gap-2.5">
            {[
              {
                label: isZh ? "执行耗时" : "Execution",
                val: `${totalLatency.toFixed(1)} ms`,
                color: "var(--lfg-spring-ink)",
              },
              {
                label: isZh ? "最高余弦分" : "Top Cosine",
                val: activeStages.length > 0 ? "0.964" : "—",
                color: "var(--lfg-purple-ink)",
              },
              {
                label: isZh ? "扫描计划" : "Winning Plan",
                val: activeStages.some((s) => s.op === "$vectorSearch") ? "HNSW + IX" : "IXSCAN",
                color: "var(--lfg-blue-ink)",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  backgroundColor: "var(--lfg-surface)",
                  borderColor: "var(--lfg-border)",
                  borderRadius: "var(--lfg-radius-sm)",
                }}
                className="border p-3"
              >
                <div style={{ color: "var(--lfg-ink-muted)" }} className="text-[10px]">
                  {kpi.label}
                </div>
                <div
                  style={{ color: kpi.color }}
                  className="lfg-mono lfg-tabular mt-0.5 text-sm font-semibold"
                >
                  {kpi.val}
                </div>
              </div>
            ))}
          </div>

          {activeStages.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                color: "var(--lfg-ink-muted)",
              }}
              className="border p-8 text-center text-xs"
            >
              {isZh
                ? "请至少启用左侧一个聚合阶段以预览文档输出。"
                : "Enable at least one pipeline stage on the left to preview live output."}
            </div>
          ) : viewMode === "bson" ? (
            <div className="space-y-2.5">
              {docs.map((doc) => (
                <div
                  key={doc.sku}
                  style={{
                    backgroundColor: "var(--lfg-surface)",
                    borderColor: "var(--lfg-border)",
                    borderRadius: "var(--lfg-radius-md)",
                  }}
                  className="space-y-2.5 border p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="lfg-mono text-xs font-semibold">{doc.sku}</span>
                      <LfgBadge tone="neutral">{doc.category}</LfgBadge>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{ color: "var(--lfg-ink-muted)" }} className="text-[10px]">
                        vectorSearchScore
                      </span>
                      <span
                        style={{ color: "var(--lfg-purple-ink)" }}
                        className="lfg-mono lfg-tabular text-xs font-bold"
                      >
                        {doc.score.toFixed(3)}
                      </span>
                    </div>
                  </div>

                  {/* Vector Similarity Bar */}
                  <div
                    style={{
                      backgroundColor: "var(--lfg-surface-code)",
                      borderRadius: "var(--lfg-radius-pill)",
                    }}
                    className="h-1.5 w-full overflow-hidden"
                  >
                    <div
                      style={{
                        width: `${Math.round(doc.score * 100)}%`,
                        backgroundColor: "var(--lfg-purple)",
                      }}
                      className="h-full"
                    />
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--lfg-surface-code)",
                      borderColor: "var(--lfg-border)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="lfg-mono space-y-0.5 overflow-x-auto border px-3 py-2 text-[11px]"
                  >
                    <div>
                      <span style={{ color: "var(--lfg-ink-muted)" }}>_id: </span>
                      <span style={{ color: "var(--lfg-spring-ink)" }}>{doc._id}</span>
                    </div>
                    <div>
                      <span style={{ color: "var(--lfg-ink-muted)" }}>title: </span>
                      <span>&quot;{doc.title}&quot;</span>
                    </div>
                    {!hasProject ? (
                      <div>
                        <span style={{ color: "var(--lfg-ink-muted)" }}>embedding: </span>
                        <span style={{ color: "var(--lfg-purple-ink)" }}>{doc.vectorPreview}</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          ) : viewMode === "json" ? (
            <pre
              style={{
                backgroundColor: "var(--lfg-surface-code)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                color: "var(--lfg-ink)",
                fontFamily: "var(--lfg-font-mono)",
              }}
              className="overflow-x-auto border p-4 text-xs leading-relaxed"
            >
              {JSON.stringify(
                docs.map((d) =>
                  hasProject
                    ? { sku: d.sku, title: d.title, category: d.category, score: d.score }
                    : {
                        _id: d._id,
                        sku: d.sku,
                        title: d.title,
                        region: d.region,
                        score: d.score,
                        embedding: d.vectorPreview,
                      }
                ),
                null,
                2
              )}
            </pre>
          ) : (
            <div
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="text-xs font-semibold">
                {isZh
                  ? '各阶段 explain("executionStats") 耗时拆解'
                  : "Stage-by-Stage Execution Stats"}
              </div>
              <div className="space-y-2.5">
                {activeStages.map((s) => {
                  const pct =
                    totalLatency > 0
                      ? Math.max(8, Math.round((s.latencyMs / totalLatency) * 100))
                      : 0;
                  return (
                    <div key={s.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="lfg-mono font-semibold">{s.op}</span>
                        <span
                          style={{ color: "var(--lfg-ink-muted)" }}
                          className="lfg-mono lfg-tabular text-[11px]"
                        >
                          {s.latencyMs.toFixed(1)} ms · {s.docsOut} docs out
                        </span>
                      </div>
                      <div
                        style={{
                          backgroundColor: "var(--lfg-surface-code)",
                          borderRadius: "var(--lfg-radius-pill)",
                        }}
                        className="h-2 w-full overflow-hidden"
                      >
                        <div
                          style={{
                            width: `${pct}%`,
                            backgroundColor:
                              s.op === "$vectorSearch"
                                ? "var(--lfg-purple)"
                                : s.op === "$match"
                                  ? "var(--lfg-spring)"
                                  : "var(--lfg-blue)",
                          }}
                          className="h-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
