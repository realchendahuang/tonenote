import "@xyflow/react/dist/base.css";
import {
  ToneAgentGraph,
  type ToneAgentGraphEdge,
  type ToneAgentGraphNode,
} from "@registry/systems/brands/tone/modules/ai";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { isChineseLocale } from "@/lib/i18n";

export function AgentGraphHeavyDemo({ locale }: { locale: Locale }) {
  const isZh = isChineseLocale(locale);

  const nodes = React.useMemo<ToneAgentGraphNode[]>(
    () => [
      {
        id: "planner",
        name: "dispatch-planner",
        role: isZh ? "调度拆解" : "Coordinator",
        status: "done",
        durationMs: 420,
        tokens: 1850,
        input: { site: "qinghai-b3", horizonHours: 24 },
        output: { tracks: ["telemetry", "tariff", "pcs-limits"], parallel: true },
      },
      {
        id: "audit",
        name: "tariff-auditor",
        role: isZh ? "电价规则核查" : "Tariff Check",
        status: "done",
        durationMs: 780,
        tokens: 3120,
        input: { rules: ["tariff-rules.ts", "charge-curve.ts"] },
        output: { windowsVerified: 96, conflicts: 0 },
      },
      {
        id: "author",
        name: "schedule-builder",
        role: isZh ? "充放计划生成" : "Schedule Builder",
        status: "done",
        durationMs: 1460,
        tokens: 8420,
        input: { stations: 46, cRateCap: "0.42C" },
        output: { schedules: 46, expectedNetUsd: 48390 },
      },
      {
        id: "verify",
        name: "pcs-verifier",
        role: isZh ? "PCS 限幅校验" : "PCS Safety Check",
        status: "running",
        durationMs: 640,
        tokens: 1290,
        input: { checks: ["alder-cli rebalance --dry-run", "voltage-guard"] },
      },
      {
        id: "publish",
        name: "gateway-push",
        role: isZh ? "灰度下发" : "Canary Push",
        status: "queued",
        input: { target: "cn-northwest-1" },
      },
    ],
    [isZh]
  );

  const edges = React.useMemo<ToneAgentGraphEdge[]>(
    () => [
      { from: "planner", to: "audit", critical: true },
      { from: "planner", to: "author", critical: true },
      { from: "audit", to: "verify", label: "tariffs" },
      { from: "author", to: "verify", critical: true, label: "46 sites" },
      { from: "verify", to: "author", retry: true, label: "clamp" },
      { from: "verify", to: "publish", critical: true },
    ],
    []
  );

  return (
    <div className="w-full">
      <ToneAgentGraph
        title={isZh ? "场站调频巡检：多智能体协同" : "Grid Dispatch Agent Pipeline"}
        nodes={nodes}
        edges={edges}
        locale={locale}
      />
    </div>
  );
}
