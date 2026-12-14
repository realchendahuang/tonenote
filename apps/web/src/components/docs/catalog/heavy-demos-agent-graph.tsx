import "@xyflow/react/dist/base.css";
import {
  ToneAgentGraph,
  type ToneAgentGraphEdge,
  type ToneAgentGraphNode,
} from "@registry/systems/brands/tone/modules/ai";
import type { Locale } from "@tonenote/core";
import * as React from "react";

export function AgentGraphHeavyDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";

  const nodes = React.useMemo<ToneAgentGraphNode[]>(
    () => [
      {
        id: "planner",
        name: "planner",
        role: isZh ? "任务拆解" : "Coordinator",
        status: "done",
        durationMs: 420,
        tokens: 1850,
        input: { goal: "Ship L3 docs catalog", targets: 3 },
        output: { tracks: ["ai", "charts", "patterns"], parallel: true },
      },
      {
        id: "audit",
        name: "type-auditor",
        role: isZh ? "接口核查" : "Schema Check",
        status: "done",
        durationMs: 780,
        tokens: 3120,
        input: { modules: ["ai.tsx", "charts.tsx", "patterns.tsx"] },
        output: { symbolsVerified: 21, breakingChanges: 0 },
      },
      {
        id: "author",
        name: "demo-author",
        role: isZh ? "示例编写" : "Demo Builder",
        status: "done",
        durationMs: 1460,
        tokens: 8420,
        input: { entries: 21, bilingual: true },
        output: { filesWritten: 3, thumbnails: 21 },
      },
      {
        id: "verify",
        name: "verifier",
        role: isZh ? "类型与规范检查" : "Typecheck & Lint",
        status: "running",
        durationMs: 640,
        tokens: 1290,
        input: { checks: ["tsrs --noEmit", "oxlint"] },
      },
      {
        id: "publish",
        name: "edge-deploy",
        role: isZh ? "预览发布" : "Deploy",
        status: "queued",
        input: { target: "cloudflare-assets" },
      },
    ],
    [isZh]
  );

  const edges = React.useMemo<ToneAgentGraphEdge[]>(
    () => [
      { from: "planner", to: "audit", critical: true },
      { from: "planner", to: "author", critical: true },
      { from: "audit", to: "verify", label: "props" },
      { from: "author", to: "verify", critical: true, label: "3 files" },
      { from: "verify", to: "author", retry: true, label: "fix" },
      { from: "verify", to: "publish", critical: true },
    ],
    []
  );

  return (
    <div className="w-full">
      <ToneAgentGraph
        title={isZh ? "文档构建：多智能体分工" : "Docs Build Agent Pipeline"}
        nodes={nodes}
        edges={edges}
        locale={locale}
      />
    </div>
  );
}
