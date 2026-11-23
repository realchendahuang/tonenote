import { Check, Copy, Play } from "lucide-react";
import * as React from "react";
import {
  CanopyBracketMark,
  LfgBadge,
  LfgButton,
  LfgCard,
  LfgIcon,
  LfgToggle,
  type LfgBadgeTone,
} from "../primitives";

interface StageSpec {
  id: string;
  op: "$vectorSearch" | "$match" | "$group" | "$project";
  tone: LfgBadgeTone;
  desc: { zh: string; en: string };
  snippet: string;
  latencyMs: number;
  docsOut: number;
}

const STAGES: StageSpec[] = [
  {
    id: "vector",
    op: "$vectorSearch",
    tone: "purple",
    desc: {
      zh: "HNSW 1536 维语义召回（numCandidates: 120, limit: 12）",
      en: "1536-dim HNSW vector recall (numCandidates: 120, limit: 12)",
    },
    snippet: `{ "$vectorSearch": { "index": "hnsw_prod_v3", "path": "embedding", "numCandidates": 120, "limit": 12 } }`,
    latencyMs: 3.1,
    docsOut: 12,
  },
  {
    id: "match",
    op: "$match",
    tone: "spring",
    desc: {
      zh: "按租户区域与生效状态预过滤文档",
      en: "Filter active documents scoped to eu-central tenant",
    },
    snippet: `{ "$match": { "tenantRegion": "eu-central", "archived": false } }`,
    latencyMs: 0.7,
    docsOut: 9,
  },
  {
    id: "group",
    op: "$group",
    tone: "blue",
    desc: {
      zh: "按产品类目聚合文档数与平均相似度分值",
      en: "Group by product category and compute mean similarity score",
    },
    snippet: `{ "$group": { "_id": "$category", "hits": { "$sum": 1 }, "avgScore": { "$avg": "$score" } } }`,
    latencyMs: 0.8,
    docsOut: 3,
  },
  {
    id: "project",
    op: "$project",
    tone: "warn",
    desc: {
      zh: "裁剪原始 1536 维向量数组，仅输出精简响应字段",
      en: "Strip raw 1536-dim vectors and project concise payload fields",
    },
    snippet: `{ "$project": { "_id": 0, "category": "$_id", "hits": 1, "avgScore": { "$round": ["$avgScore", 3] } } }`,
    latencyMs: 0.2,
    docsOut: 3,
  },
];

export default function MongoDbLeafyGreenContentOrChat({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [enabled, setEnabled] = React.useState<Record<string, boolean>>({
    vector: true,
    match: true,
    group: true,
    project: true,
  });
  const [executing, setExecuting] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const activeStages = STAGES.filter((s) => enabled[s.id]);
  const totalLatency = activeStages.reduce((acc, s) => acc + s.latencyMs, 0).toFixed(1);
  const returnedDocs = activeStages.length > 0 ? activeStages[activeStages.length - 1].docsOut : 0;

  const sampleOutput = enabled.group
    ? [
        { category: "distributed-storage", hits: 4, avgScore: 0.942 },
        { category: "vector-indexing", hits: 3, avgScore: 0.918 },
        { category: "schema-governance", hits: 2, avgScore: 0.884 },
      ]
    : [
        {
          _id: 'ObjectId("66f1a9c284e01b0012a9")',
          sku: "CNPY-VEC-902",
          tenantRegion: "eu-central",
          score: 0.942,
        },
        {
          _id: 'ObjectId("66f1a9c284e01b0012b4")',
          sku: "CNPY-SHD-418",
          tenantRegion: "eu-central",
          score: 0.918,
        },
      ];

  const handleRun = () => {
    setExecuting(true);
    window.setTimeout(() => setExecuting(false), 420);
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1100);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <header
          style={{
            backgroundColor: "var(--lfg-surface)",
            borderColor: "var(--lfg-border)",
            borderRadius: "var(--lfg-radius-md)",
            boxShadow: "var(--lfg-shadow-card)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <CanopyBracketMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="lfg-serif text-base font-semibold">
                  {isZh ? "聚合管道与 BSON 文档检视器" : "Aggregation Pipeline & BSON Inspector"}
                </h1>
                <LfgBadge tone="purple">catalog.embeddings_v3</LfgBadge>
              </div>
              <p style={{ color: "var(--lfg-ink-muted)" }} className="text-xs">
                {isZh
                  ? "实时开关管道阶段并查看 explain() 耗时与精简 BSON 输出。"
                  : "Toggle pipeline stages live to inspect explain() execution timings and BSON output."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LfgButton variant="secondary" size="sm" onClick={handleCopy}>
              <LfgIcon icon={copied ? Check : Copy} size="xs" />
              {copied ? (isZh ? "已复制管道" : "Copied") : isZh ? "复制 JSON" : "Copy Pipeline"}
            </LfgButton>
            <LfgButton variant="spring" size="sm" loading={executing} onClick={handleRun}>
              {!executing && <LfgIcon icon={Play} size="xs" />}
              {isZh ? "执行管道" : "Run Pipeline"}
            </LfgButton>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Toggleable Aggregation Stages */}
          <LfgCard
            title={isZh ? "管道阶段编排" : "Pipeline Stages"}
            serifTitle
            right={
              <LfgBadge tone="spring">
                {activeStages.length} / {STAGES.length} {isZh ? "启用" : "ON"}
              </LfgBadge>
            }
            className="lg:col-span-6"
            bodyClassName="space-y-3 p-4"
          >
            {STAGES.map((stage, idx) => {
              const isOn = Boolean(enabled[stage.id]);
              return (
                <div
                  key={stage.id}
                  style={{
                    backgroundColor: isOn ? "var(--lfg-surface-code)" : "var(--lfg-surface)",
                    borderColor: isOn ? "var(--lfg-border-strong)" : "var(--lfg-border)",
                    borderRadius: "var(--lfg-radius-sm)",
                    opacity: isOn ? 1 : 0.6,
                  }}
                  className="space-y-2 border p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          color: "var(--lfg-ink-muted)",
                          fontFamily: "var(--lfg-font-mono)",
                        }}
                        className="text-[11px]"
                      >
                        0{idx + 1}
                      </span>
                      <LfgBadge tone={stage.tone}>{stage.op}</LfgBadge>
                      <span
                        style={{
                          color: "var(--lfg-ink-muted)",
                          fontFamily: "var(--lfg-font-mono)",
                        }}
                        className="lfg-tabular text-[10px]"
                      >
                        {stage.latencyMs.toFixed(1)} ms
                      </span>
                    </div>
                    <div className="w-12 shrink-0">
                      <LfgToggle
                        checked={isOn}
                        onChange={(next) => setEnabled((prev) => ({ ...prev, [stage.id]: next }))}
                        label=""
                      />
                    </div>
                  </div>
                  <p style={{ color: "var(--lfg-ink-secondary)" }} className="text-xs">
                    {stage.desc[isZh ? "zh" : "en"]}
                  </p>
                  <pre
                    style={{
                      color: "var(--lfg-ink-muted)",
                      fontFamily: "var(--lfg-font-mono)",
                    }}
                    className="overflow-x-auto text-[11px] leading-snug"
                  >
                    {stage.snippet}
                  </pre>
                </div>
              );
            })}
          </LfgCard>

          {/* Right: Live JSON Output & Explain Metrics */}
          <LfgCard
            title={isZh ? "实时文档输出与 explain()" : "Live BSON Output & explain()"}
            serifTitle
            right={<LfgBadge tone="blue">IXSCAN + HNSW</LfgBadge>}
            className="lg:col-span-6"
            bodyClassName="space-y-4 p-4"
          >
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: isZh ? "总执行耗时" : "Exec Time", val: `${totalLatency} ms` },
                { label: isZh ? "输出文档数" : "Docs Out", val: String(returnedDocs) },
                { label: isZh ? "索引扫描策略" : "Winning Plan", val: "IXSCAN" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: "var(--lfg-surface-elevated)",
                    borderColor: "var(--lfg-border)",
                    borderRadius: "var(--lfg-radius-sm)",
                  }}
                  className="border p-2.5"
                >
                  <div style={{ color: "var(--lfg-ink-muted)" }} className="text-[10px]">
                    {stat.label}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lfg-font-mono)", color: "var(--lfg-spring-ink)" }}
                    className="lfg-tabular mt-0.5 text-sm font-semibold"
                  >
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--lfg-surface-code)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-sm)",
              }}
              className="overflow-x-auto border p-3.5"
            >
              <pre
                style={{ fontFamily: "var(--lfg-font-mono)", color: "var(--lfg-ink)" }}
                className="text-xs leading-relaxed"
              >
                {activeStages.length === 0
                  ? "// Enable at least one aggregation stage to preview documents"
                  : JSON.stringify(sampleOutput, null, 2)}
              </pre>
            </div>
          </LfgCard>
        </div>
      </div>
    </div>
  );
}
