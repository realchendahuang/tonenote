/**
 * 100% Pure-Static Offline Generative UI DevTools (`ToneGenUIDevtools`).
 *
 * Non-negotiable Tone UI invariants:
 * - Zero external CDN dynamic imports, zero network calls, zero telemetry, zero commercial CTAs.
 * - Pure `--tone-*` semantic CSS variables only (strict monochrome surfaces, explicit CSS
 *   property transitions, zero third-party UI primitives, zero decorative glow effects).
 * - Decoupled from concrete renderer upgrades via `renderPreview` injection + built-in runtime preview.
 */

import * as React from "react";
import { toneCatalog, type TonePromptOptions } from "../catalog.ts";
import {
  countSpecComponentUsage,
  createToneGenUIEventBus,
  createToneRendererRuntime,
  createToneStreamParser,
  estimatePromptTokens,
  evaluateVisibility,
  findForbiddenPropViolation,
  isBindStateRef,
  isFnExpr,
  isForbiddenObjectKey,
  isPlainObject,
  isSafeCatalogUrl,
  isStateRef,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  parseToneSpecStream,
  type ToneActionHandler,
  type ToneApprovalDecision,
  type ToneApprovalHandler,
  type ToneApprovalRequest,
  type ToneCatalogLike,
  type ToneComponentCategory,
  type ToneGenUIEventBus,
  type ToneGenUIObservabilityStats,
  type ToneRendererRuntime,
  type ToneRendererRuntimeSnapshot,
  type ToneResolvedNode,
  type ToneSpec,
  type ToneSpecElement,
  type ToneStateChange,
  type ToneStreamFormat,
  type ToneStreamSnapshot,
} from "../core/index.ts";
import {
  TONE_CHUNK_STRATEGIES,
  verifyStreamConvergence,
  type ToneChunkStrategy,
  type ToneStreamConvergenceResult,
} from "./chunker.ts";
import {
  createMockActionHandler,
  type ToneMockActionLogEntry,
  type ToneMockActionOverride,
} from "./mock-actions.ts";

export type ToneDevtoolsTab = "render" | "stream" | "tree" | "validation" | "prompt";

export type ToneDevtoolsApprovalMode = "prompt" | "deny" | "allow";

export interface ToneDevtoolsCatalogComponentMeta {
  readonly category?: ToneComponentCategory;
  readonly description?: string;
}

export interface ToneDevtoolsCatalog extends ToneCatalogLike {
  readonly components: Readonly<Record<string, ToneDevtoolsCatalogComponentMeta>>;
  prompt(options?: TonePromptOptions): string;
}

export interface ToneDevtoolsPreset {
  readonly id: string;
  readonly label: string;
  readonly format: ToneStreamFormat;
  readonly description: string;
  readonly source: string;
}

export interface ToneDevtoolsRenderPreviewProps {
  readonly spec: ToneSpec;
  readonly state: Readonly<Record<string, unknown>>;
  readonly isStreaming: boolean;
  readonly catalog: ToneDevtoolsCatalog;
  readonly actionHandlers: Readonly<Record<string, ToneActionHandler>>;
  readonly onApprovalRequired: ToneApprovalHandler;
  readonly onAction: (action: string, params?: Record<string, unknown>) => Promise<void>;
  readonly onStateChange: (
    nextState: Readonly<Record<string, unknown>>,
    changes: readonly ToneStateChange[]
  ) => void;
  readonly eventBus: ToneGenUIEventBus;
  readonly runtimeSnapshot: ToneRendererRuntimeSnapshot;
}

export type ToneDevtoolsLocale = "en" | "zh";

export interface ToneDevtoolsLabels {
  readonly defaultTitle: string;
  readonly componentCount: string;
  readonly converged: string;
  readonly diverged: string;
  readonly validSpec: string;
  readonly issueCount: string;
  readonly sourceEditorAria: string;
  readonly sourceTextareaAria: string;
  readonly inspectorPanelsAria: string;
  readonly tablistAria: string;
  readonly formatJson: string;
  readonly tabRender: string;
  readonly tabStream: string;
  readonly tabTree: string;
  readonly tabValidation: string;
  readonly tabPrompt: string;
  readonly approvalRequired: string;
  readonly approve: string;
  readonly reject: string;
  readonly livePreview: string;
  readonly streaming: string;
  readonly settled: string;
  readonly waitingForRoot: string;
  readonly actionSandbox: string;
  readonly destructiveGate: string;
  readonly destructiveGateAria: string;
  readonly gatePrompt: string;
  readonly gateDeny: string;
  readonly gateAllow: string;
  readonly delay: string;
  readonly delayAria: string;
  readonly clearLog: string;
  readonly emptyActionLog: string;
  readonly colAction: string;
  readonly colRisk: string;
  readonly colApproval: string;
  readonly colDuration: string;
  readonly colParams: string;
  readonly liveStateJson: string;
  readonly streamReplay: string;
  readonly chunkSummary: string;
  readonly strategy: string;
  readonly strategyAria: string;
  readonly seed: string;
  readonly seedAria: string;
  readonly speed: string;
  readonly speedAria: string;
  readonly speedInstant: string;
  readonly play: string;
  readonly pause: string;
  readonly step: string;
  readonly runToEnd: string;
  readonly reset: string;
  readonly stepProgress: string;
  readonly chunkTimeline: string;
  readonly colIdx: string;
  readonly colChunk: string;
  readonly colBytes: string;
  readonly colElements: string;
  readonly colPatches: string;
  readonly colDiags: string;
  readonly elementTree: string;
  readonly expandAll: string;
  readonly collapseAll: string;
  readonly expandNodeAria: string;
  readonly collapseNodeAria: string;
  readonly noRootElement: string;
  readonly selectedElement: string;
  readonly missing: string;
  readonly cycle: string;
  readonly validationTitle: string;
  readonly validateFormFields: string;
  readonly zeroViolations: string;
  readonly violationCount: string;
  readonly allChecksPassed: string;
  readonly promptCompiler: string;
  readonly promptModeAria: string;
  readonly characters: string;
  readonly estTokens: string;
  readonly savingsVsVerbose: string;
  readonly localTelemetry: string;
  readonly clearHistory: string;
  readonly avgTtft: string;
  readonly avgDuration: string;
  readonly errorsStreamRender: string;
  readonly actionsApprovals: string;
  readonly componentUsage: string;
  readonly sourceEventBus: string;
  readonly sourceActiveSpec: string;
  readonly noComponentsYet: string;
}

const DEFAULT_DEVTOOLS_LABELS_EN: ToneDevtoolsLabels = {
  defaultTitle: "Tone GenUI DevTools",
  componentCount: "{count} components",
  converged: "converged",
  diverged: "diverged",
  validSpec: "Valid Spec",
  issueCount: "{count} Issue(s)",
  sourceEditorAria: "GenUI Source Editor",
  sourceTextareaAria: "Spec or JSONL Source",
  inspectorPanelsAria: "GenUI Inspector Panels",
  tablistAria: "DevTools Panels",
  formatJson: "Format JSON",
  tabRender: "Render",
  tabStream: "Stream",
  tabTree: "Tree",
  tabValidation: "Validation",
  tabPrompt: "Prompt",
  approvalRequired: "Approval Required: {action} ({risk})",
  approve: "Approve",
  reject: "Reject",
  livePreview: "Live Preview",
  streaming: "Streaming",
  settled: "Settled",
  waitingForRoot: "Waiting for root element...",
  actionSandbox: "Action Sandbox & Log",
  destructiveGate: "Destructive Gate:",
  destructiveGateAria: "Destructive Approval Mode",
  gatePrompt: "Interactive Prompt",
  gateDeny: "Fail-Closed Deny",
  gateAllow: "Auto-Approve",
  delay: "Delay:",
  delayAria: "Mock Action Delay",
  clearLog: "Clear Log",
  emptyActionLog: "Trigger any action in the preview to capture mock dispatch logs.",
  colAction: "Action",
  colRisk: "Risk",
  colApproval: "Approval",
  colDuration: "Duration",
  colParams: "Params",
  liveStateJson: "Live State JSON",
  streamReplay: "Deterministic Stream Replay",
  chunkSummary: "{status} ({chunks} chunks · {ms}ms sim)",
  strategy: "Strategy:",
  strategyAria: "Chunk Strategy",
  seed: "Seed:",
  seedAria: "PRNG Seed",
  speed: "Speed:",
  speedAria: "Replay Speed",
  speedInstant: "Instant",
  play: "Play",
  pause: "Pause",
  step: "Step",
  runToEnd: "Run to End",
  reset: "Reset",
  stepProgress: "Step {current} / {total}",
  chunkTimeline: "Chunk Evolution Timeline ({count} chunks)",
  colIdx: "Idx",
  colChunk: "Chunk",
  colBytes: "Bytes",
  colElements: "Elements",
  colPatches: "Patches",
  colDiags: "Diags",
  elementTree: "ElementNode Tree ({count} elements)",
  expandAll: "Expand All",
  collapseAll: "Collapse All",
  expandNodeAria: "Expand {id}",
  collapseNodeAria: "Collapse {id}",
  noRootElement: "No root element in current spec.",
  selectedElement: "Selected Element: {id}",
  missing: "MISSING",
  cycle: "CYCLE",
  validationTitle: "Structural & Security Checks",
  validateFormFields: "Validate Form Fields",
  zeroViolations: "0 Violations",
  violationCount: "{count} Violation(s)",
  allChecksPassed:
    "All structural, catalog schema, URL allowlist, prototype-safety, and form checks passed.",
  promptCompiler: "System Prompt Compiler",
  promptModeAria: "Prompt Mode",
  characters: "Characters",
  estTokens: "Est. Tokens",
  savingsVsVerbose: "Savings vs Verbose",
  localTelemetry: "Local EventBus Telemetry",
  clearHistory: "Clear History",
  avgTtft: "Avg TTFT",
  avgDuration: "Avg Duration",
  errorsStreamRender: "Errors (Stream/Render)",
  actionsApprovals: "Actions / Approvals",
  componentUsage: "Component Usage ({source})",
  sourceEventBus: "EventBus",
  sourceActiveSpec: "Active Spec",
  noComponentsYet: "No components observed yet.",
};

const DEFAULT_DEVTOOLS_LABELS_ZH: ToneDevtoolsLabels = {
  defaultTitle: "Tone GenUI 调试台",
  componentCount: "{count} 个组件",
  converged: "已收敛",
  diverged: "未收敛",
  validSpec: "校验通过",
  issueCount: "{count} 项问题",
  sourceEditorAria: "GenUI 源码编辑器",
  sourceTextareaAria: "Spec 或 JSONL 源码",
  inspectorPanelsAria: "GenUI 检查面板",
  tablistAria: "调试面板",
  formatJson: "格式化",
  tabRender: "预览",
  tabStream: "流回放",
  tabTree: "节点树",
  tabValidation: "校验",
  tabPrompt: "提示词",
  approvalRequired: "需审批：{action}（{risk}）",
  approve: "批准",
  reject: "拒绝",
  livePreview: "实时预览",
  streaming: "流式输出中",
  settled: "已完成",
  waitingForRoot: "等待根节点…",
  actionSandbox: "动作沙盒与日志",
  destructiveGate: "高危门禁",
  destructiveGateAria: "高危动作审批模式",
  gatePrompt: "交互审批",
  gateDeny: "默认拒绝",
  gateAllow: "自动放行",
  delay: "延迟",
  delayAria: "模拟动作延迟",
  clearLog: "清空日志",
  emptyActionLog: "点击预览中的任意动作即可记录模拟调用日志。",
  colAction: "动作",
  colRisk: "风险",
  colApproval: "审批",
  colDuration: "耗时",
  colParams: "参数",
  liveStateJson: "实时状态 JSON",
  streamReplay: "确定性流式回放",
  chunkSummary: "{status}（{chunks} 分片 · 模拟 {ms}ms）",
  strategy: "切分策略",
  strategyAria: "分片策略",
  seed: "种子",
  seedAria: "随机种子",
  speed: "倍速",
  speedAria: "回放速度",
  speedInstant: "即时",
  play: "播放",
  pause: "暂停",
  step: "单步",
  runToEnd: "直达末尾",
  reset: "重置",
  stepProgress: "第 {current} / {total} 步",
  chunkTimeline: "分片演进时间线（{count}）",
  colIdx: "序号",
  colChunk: "分片",
  colBytes: "字节",
  colElements: "节点",
  colPatches: "补丁",
  colDiags: "诊断",
  elementTree: "节点树（{count}）",
  expandAll: "全部展开",
  collapseAll: "全部收起",
  expandNodeAria: "展开 {id}",
  collapseNodeAria: "收起 {id}",
  noRootElement: "当前 Spec 缺少根节点。",
  selectedElement: "已选节点：{id}",
  missing: "缺失",
  cycle: "循环引用",
  validationTitle: "结构与安全检查",
  validateFormFields: "校验表单字段",
  zeroViolations: "0 项违规",
  violationCount: "{count} 项违规",
  allChecksPassed: "结构、Schema、URL 白名单、原型安全与表单校验全部通过。",
  promptCompiler: "系统提示词编译",
  promptModeAria: "提示词模式",
  characters: "字符数",
  estTokens: "预估 Token",
  savingsVsVerbose: "相比冗长版节省",
  localTelemetry: "本地事件总线统计",
  clearHistory: "清空记录",
  avgTtft: "平均首帧",
  avgDuration: "平均耗时",
  errorsStreamRender: "错误（流 / 渲染）",
  actionsApprovals: "动作 / 审批",
  componentUsage: "组件使用分布（{source}）",
  sourceEventBus: "事件总线",
  sourceActiveSpec: "当前 Spec",
  noComponentsYet: "暂无组件观测记录。",
};

function resolveDevtoolsLabels(
  locale: string | undefined,
  overrides: Partial<ToneDevtoolsLabels> | undefined
): ToneDevtoolsLabels {
  const normalized = (locale ?? "en").trim().toLowerCase();
  const base =
    normalized === "zh" || normalized.startsWith("zh-")
      ? DEFAULT_DEVTOOLS_LABELS_ZH
      : DEFAULT_DEVTOOLS_LABELS_EN;
  return overrides ? { ...base, ...overrides } : base;
}

function fmtLabel(template: string, vars: Readonly<Record<string, string | number>>): string {
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key: string) =>
    Object.hasOwn(vars, key) ? String(vars[key]) : match
  );
}

export interface ToneGenUIDevtoolsProps {
  readonly initialSource?: string;
  readonly initialSpec?: ToneSpec;
  readonly initialTab?: ToneDevtoolsTab;
  readonly catalog?: ToneDevtoolsCatalog;
  readonly presets?: readonly ToneDevtoolsPreset[];
  readonly renderPreview?: (props: ToneDevtoolsRenderPreviewProps) => React.ReactNode;
  readonly mockActionDelayMs?: number;
  readonly mockActionOverrides?: Readonly<Record<string, ToneMockActionOverride>>;
  readonly eventBus?: ToneGenUIEventBus;
  readonly className?: string;
  readonly style?: React.CSSProperties;
  readonly title?: string;
  readonly locale?: string;
  readonly labels?: Partial<ToneDevtoolsLabels>;
}

interface PendingApprovalPrompt {
  readonly id: string;
  readonly request: ToneApprovalRequest;
  readonly resolve: (decision: ToneApprovalDecision) => void;
}

interface ValidationFinding {
  readonly id: string;
  readonly category: "parser" | "structure" | "security" | "catalog" | "form";
  readonly code: string;
  readonly elementKey?: string;
  readonly message: string;
}

const ALL_COMPONENT_CATEGORIES: readonly ToneComponentCategory[] = [
  "layout",
  "feedback",
  "input",
  "navigation",
  "data",
  "charts",
  "overlay",
  "ai",
];

const REPLAY_SPEEDS: readonly { readonly label: string; readonly factor: number }[] = [
  { label: "0.5x", factor: 0.5 },
  { label: "1x", factor: 1 },
  { label: "2x", factor: 2 },
  { label: "4x", factor: 4 },
  { label: "Instant", factor: 0 },
];

const URL_AUDIT_KEYS = new Set(["href", "src", "action", "formAction", "to", "url"]);

export const DEFAULT_TONE_DEVTOOLS_PRESETS: readonly ToneDevtoolsPreset[] = [
  {
    id: "interactive-spec",
    label: "JSON Spec",
    format: "json",
    description:
      "Interactive release control card with two-way bindings, validation, and destructive approval.",
    source: JSON.stringify(
      {
        root: "release-card",
        state: {
          form: {
            email: "ops@tonenote.dev",
            canary: true,
          },
          metrics: {
            regions: ["us-west", "eu-central", "ap-east"],
          },
        },
        elements: {
          "release-card": {
            type: "Card",
            props: {
              title: "Release Gate",
              description: "Offline GenUI inspection with live state & fail-closed actions.",
              variant: "default",
            },
            children: ["status-row", "email-input", "canary-switch", "canary-note", "action-row"],
          },
          "status-row": {
            type: "Stack",
            props: { direction: "horizontal", gap: "sm", align: "center", justify: "between" },
            children: ["region-summary", "canary-badge"],
          },
          "region-summary": {
            type: "Text",
            props: {
              variant: "muted",
              content: {
                $template: "Owner: ${/form/email}",
              },
            },
          },
          "canary-badge": {
            type: "Badge",
            props: {
              label: {
                $cond: { $state: "/form/canary" },
                $then: "Canary Enabled",
                $else: "Direct Rollout",
              },
              tone: {
                $cond: { $state: "/form/canary" },
                $then: "success",
                $else: "warning",
              },
            },
          },
          "email-input": {
            type: "Input",
            props: {
              label: "Release Owner Email",
              type: "email",
              placeholder: "ops@tonenote.dev",
              value: { $bindState: "/form/email" },
            },
            validate: {
              required: "Release owner email is required.",
              email: "Enter a valid release owner email.",
            },
          },
          "canary-switch": {
            type: "Switch",
            props: {
              label: "Progressive Canary Rollout",
              description: "Verify 10% traffic before full promotion.",
              checked: { $bindState: "/form/canary" },
            },
          },
          "canary-note": {
            type: "Alert",
            visible: { $state: "/form/canary" },
            props: {
              tone: "info",
              title: "Canary Gate Active",
              message: "Automated health probes run before promoting across regions.",
            },
          },
          "action-row": {
            type: "Stack",
            props: { direction: "horizontal", gap: "sm", align: "center", wrap: true },
            children: ["submit-btn", "delete-btn"],
          },
          "submit-btn": {
            type: "Button",
            props: { label: "Approve Release", variant: "primary" },
            on: {
              press: {
                action: "submitForm",
                params: {
                  formId: "release-gate",
                  payload: {
                    email: { $state: "/form/email" },
                    canary: { $state: "/form/canary" },
                    regionCount: { $fn: "count", args: [{ $state: "/metrics/regions" }] },
                  },
                },
              },
            },
          },
          "delete-btn": {
            type: "Button",
            props: { label: "Purge Deployment", variant: "destructive" },
            on: {
              press: {
                action: "deleteResource",
                params: {
                  resourceType: "deployment",
                  resourceId: "dep-2026-04",
                  reason: "Manual purge from DevTools sandbox",
                },
              },
            },
          },
        },
      },
      null,
      2
    ),
  },
  {
    id: "jsonl-stream",
    label: "RFC 6902 JSONL",
    format: "jsonl",
    description: "Top-down incremental RFC 6902 patch stream for deterministic convergence replay.",
    source: [
      JSON.stringify({ op: "add", path: "/root", value: "stream-card" }),
      JSON.stringify({
        op: "add",
        path: "/state",
        value: { progress: 72, status: "Streaming patches" },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/stream-card",
        value: {
          type: "Card",
          props: {
            title: "Incremental Pipeline",
            description: "Constructed progressively from RFC 6902 JSONL lines.",
          },
          children: ["stream-status", "stream-progress", "stream-action"],
        },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/stream-status",
        value: {
          type: "Text",
          props: { content: { $template: "Phase: ${/status}" }, variant: "muted" },
        },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/stream-progress",
        value: {
          type: "Progress",
          props: {
            label: "Verification Coverage",
            value: { $state: "/progress" },
            showValue: true,
          },
        },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/stream-action",
        value: {
          type: "Button",
          props: { label: "Bump Progress", variant: "secondary" },
          on: {
            press: {
              action: "setState",
              params: { statePath: "/progress", value: 100 },
            },
          },
        },
      }),
    ].join("\n"),
  },
  {
    id: "markdown-fence",
    label: "Markdown + Fence",
    format: "mixed",
    description: "Mixed prose and fenced tone-ui block with repeat list expansion.",
    source: [
      "Here is the active incident checklist rendered from structured state:",
      "",
      "```tone-ui",
      JSON.stringify({
        root: "incident-card",
        state: {
          items: [
            { id: "chk-1", label: "Verify read replica lag" },
            { id: "chk-2", label: "Confirm canary rollback script" },
            { id: "chk-3", label: "Notify on-call channel" },
          ],
        },
        elements: {
          "incident-card": {
            type: "Card",
            props: { title: "Incident Checklist", variant: "subtle" },
            children: ["checklist-stack"],
          },
          "checklist-stack": {
            type: "Stack",
            props: { direction: "vertical", gap: "sm" },
            children: ["checklist-row"],
          },
          "checklist-row": {
            type: "Text",
            repeat: { statePath: "/items", key: "id" },
            props: {
              variant: "body",
              content: { $template: "${$index}. ${$item/label}" },
            },
          },
        },
      }),
      "```",
      "",
      "Toggle or edit any line above to inspect live tree and convergence updates.",
    ].join("\n"),
  },
  {
    id: "security-audit",
    label: "Security Audit",
    format: "json",
    description:
      "Deliberately invalid spec showcasing missing elements, unsafe URLs, and forbidden props.",
    source: JSON.stringify(
      {
        root: "audit-root",
        elements: {
          "audit-root": {
            type: "Card",
            props: {
              title: "Unsafe Spec Sample",
              dangerouslySetInnerHTML: { __html: "blocked" },
            },
            children: ["bad-avatar", "missing-node"],
          },
          "bad-avatar": {
            type: "Avatar",
            props: {
              name: "Test User",
              src: "javascript:alert(1)",
            },
          },
        },
      },
      null,
      2
    ),
  },
];

// ── Shared Tone Token Styles (100% --tone-* Variables, Zero Hardcoded Colors) ──

const TONE_TRANSITION_FAST =
  "background-color var(--tone-dur-micro) var(--tone-ease-out), border-color var(--tone-dur-micro) var(--tone-ease-out), color var(--tone-dur-micro) var(--tone-ease-out), box-shadow var(--tone-dur-micro) var(--tone-ease-out)";

const TONE_CAPSULE_GEOMETRY = {
  borderRadius: "var(--tone-radius-pill)",
  cornerShape: "superellipse(1.06)",
} as React.CSSProperties;

const TONE_RECT_GEOMETRY = {
  cornerShape: "var(--tone-corner-shape, superellipse(1.75))",
} as React.CSSProperties;

const TONE_INHERIT_GEOMETRY = {
  borderRadius: "inherit",
  cornerShape: "inherit",
} as React.CSSProperties;

const STYLES = {
  shell: {
    display: "flex",
    flexDirection: "column" as const,
    backgroundColor: "var(--tone-bg)",
    color: "var(--tone-ink)",
    border: "1px solid var(--tone-border)",
    borderRadius: "var(--tone-radius-lg)",
    ...TONE_RECT_GEOMETRY,
    fontFamily: "var(--tone-font-sans)",
    fontSize: "var(--tone-text-sm)",
    lineHeight: "var(--tone-leading-snug)",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    flexWrap: "wrap" as const,
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    padding: "10px 14px",
    backgroundColor: "var(--tone-bg-surface)",
    borderBottom: "1px solid var(--tone-border)",
  },
  titleGroup: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  title: {
    margin: 0,
    fontSize: "var(--tone-text-base)",
    fontWeight: "var(--tone-weight-semibold)",
    color: "var(--tone-ink)",
    letterSpacing: "var(--tone-tracking-heading)",
  },
  metaText: {
    color: "var(--tone-ink-muted)",
    fontSize: "var(--tone-text-xs)",
    fontFamily: "var(--tone-font-mono)",
    fontVariantNumeric: "tabular-nums" as const,
  },
  bodyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
    gap: "1px",
    backgroundColor: "var(--tone-border)",
    minHeight: "480px",
  },
  leftPane: {
    display: "flex",
    flexDirection: "column" as const,
    backgroundColor: "var(--tone-bg-surface)",
    minWidth: 0,
  },
  rightPane: {
    display: "flex",
    flexDirection: "column" as const,
    backgroundColor: "var(--tone-bg)",
    minWidth: 0,
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap" as const,
    alignItems: "center",
    justifyContent: "space-between",
    gap: "6px",
    padding: "8px 12px",
    borderBottom: "1px solid var(--tone-border)",
    backgroundColor: "var(--tone-bg-subtle)",
  },
  tabBarWrap: {
    padding: "6px 10px",
    borderBottom: "1px solid var(--tone-border)",
    backgroundColor: "var(--tone-bg-surface)",
  },
  tabBar: {
    display: "flex",
    flexWrap: "wrap" as const,
    alignItems: "center",
    gap: "4px",
    backgroundColor: "transparent",
  },
  tabButton: (active: boolean): React.CSSProperties => ({
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "5px 11px",
    ...TONE_CAPSULE_GEOMETRY,
    border: active ? "1px solid var(--tone-border)" : "1px solid transparent",
    backgroundColor: active ? "var(--tone-bg-subtle)" : "transparent",
    color: active ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
    fontSize: "var(--tone-text-xs)",
    fontWeight: "var(--tone-weight-medium)",
    cursor: "pointer",
    transition: TONE_TRANSITION_FAST,
  }),
  chipButton: (active = false): React.CSSProperties => ({
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    padding: "4px 9px",
    borderRadius: "var(--tone-radius-sm)",
    border: active ? "1px solid var(--tone-primary)" : "1px solid var(--tone-border)",
    backgroundColor: active ? "var(--tone-primary)" : "var(--tone-bg-surface)",
    color: active ? "var(--tone-ink-on-primary)" : "var(--tone-ink-secondary)",
    fontSize: "var(--tone-text-xs)",
    fontWeight: "var(--tone-weight-medium)",
    cursor: "pointer",
    transition: TONE_TRANSITION_FAST,
  }),
  textarea: {
    flex: 1,
    width: "100%",
    minHeight: "340px",
    padding: "12px 14px",
    border: "none",
    outline: "none",
    resize: "vertical" as const,
    whiteSpace: "pre" as const,
    overflowX: "auto" as const,
    tabSize: 2,
    backgroundColor: "var(--tone-bg-input)",
    color: "var(--tone-ink)",
    fontFamily: "var(--tone-font-mono)",
    fontSize: "var(--tone-text-xs)",
    lineHeight: "var(--tone-leading-normal)",
    boxSizing: "border-box" as const,
  },
  panelScroll: {
    flex: 1,
    padding: "14px 16px",
    overflow: "auto" as const,
    display: "flex",
    flexDirection: "column" as const,
    gap: "16px",
  },
  sectionCard: {
    paddingBottom: "16px",
    borderBottom: "1px solid var(--tone-border-subtle)",
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },
  sectionCardLast: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "10px",
  },
  metricCell: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "2px",
    paddingTop: "8px",
    borderTop: "1px solid var(--tone-border-subtle)",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "var(--tone-text-sm)",
    fontWeight: "var(--tone-weight-semibold)",
    color: "var(--tone-ink-secondary)",
  },
  preBlock: {
    margin: 0,
    padding: "10px",
    borderRadius: "var(--tone-radius-sm)",
    border: "1px solid var(--tone-border)",
    backgroundColor: "var(--tone-bg-recessed)",
    color: "var(--tone-ink)",
    fontFamily: "var(--tone-font-mono)",
    fontSize: "var(--tone-text-xs)",
    lineHeight: "var(--tone-leading-snug)",
    overflowX: "auto" as const,
    whiteSpace: "pre-wrap" as const,
    wordBreak: "break-word" as const,
  },
  statusBadge: (
    tone: "neutral" | "success" | "danger" | "warning" | "info"
  ): React.CSSProperties => {
    if (tone === "danger") {
      return {
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        ...TONE_CAPSULE_GEOMETRY,
        backgroundColor: "var(--tone-bg-subtle)",
        color: "var(--tone-danger-ink)",
        border: "1px solid var(--tone-danger-border)",
        fontSize: "var(--tone-text-xs)",
        fontWeight: "var(--tone-weight-medium)",
      };
    }
    if (tone === "warning") {
      return {
        display: "inline-flex",
        alignItems: "center",
        padding: "2px 8px",
        ...TONE_CAPSULE_GEOMETRY,
        backgroundColor: "var(--tone-bg-subtle)",
        color: "var(--tone-warning-ink)",
        border: "1px solid var(--tone-border)",
        fontSize: "var(--tone-text-xs)",
        fontWeight: "var(--tone-weight-medium)",
      };
    }
    return {
      display: "inline-flex",
      alignItems: "center",
      padding: "2px 8px",
      ...TONE_CAPSULE_GEOMETRY,
      backgroundColor: "var(--tone-bg-subtle)",
      color:
        tone === "success" || tone === "info" ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
      border: "1px solid var(--tone-border)",
      fontSize: "var(--tone-text-xs)",
      fontWeight: "var(--tone-weight-medium)",
    };
  },
  inputControl: {
    padding: "4px 8px",
    borderRadius: "var(--tone-radius-sm)",
    border: "1px solid var(--tone-border-strong)",
    backgroundColor: "var(--tone-bg-input)",
    color: "var(--tone-ink)",
    fontFamily: "var(--tone-font-sans)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    fontSize: "var(--tone-text-xs)",
  },
  th: {
    textAlign: "start" as const,
    padding: "6px 8px",
    borderBottom: "1px solid var(--tone-border)",
    color: "var(--tone-ink-muted)",
    fontWeight: "var(--tone-weight-semibold)",
    backgroundColor: "var(--tone-bg-subtle)",
  },
  td: {
    padding: "6px 8px",
    borderBottom: "1px solid var(--tone-border-subtle)",
    color: "var(--tone-ink)",
    verticalAlign: "top" as const,
  },
};

// ── Static & Runtime Validation Scanner ──────────────────────────────────────

function scanUrlsRecursively(
  value: unknown,
  path: string,
  out: ValidationFinding[],
  elementKey: string,
  depth = 0
): void {
  if (depth > MAX_SPEC_DEPTH) return;
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      scanUrlsRecursively(value[i], `${path}[${i}]`, out, elementKey, depth + 1);
    }
    return;
  }
  if (!isPlainObject(value)) return;
  for (const key of Object.keys(value)) {
    const entry = value[key];
    const nextPath = path ? `${path}.${key}` : key;
    if (URL_AUDIT_KEYS.has(key) && typeof entry === "string" && !isSafeCatalogUrl(entry)) {
      out.push({
        id: `url-${elementKey}-${nextPath}`,
        category: "security",
        code: "UNSAFE_URL",
        elementKey,
        message: `[${elementKey}] Unsafe URL scheme blocked at "${nextPath}": "${entry}".`,
      });
    }
    scanUrlsRecursively(entry, nextPath, out, elementKey, depth + 1);
  }
}

function collectValidationFindings(
  streamSnapshot: ToneStreamSnapshot,
  catalog: ToneDevtoolsCatalog,
  runtimeSnapshot: ToneRendererRuntimeSnapshot
): readonly ValidationFinding[] {
  const findings: ValidationFinding[] = [];
  const seen = new Set<string>();
  const addFinding = (finding: ValidationFinding): void => {
    const key = `${finding.category}:${finding.code}:${finding.elementKey ?? ""}:${finding.message}`;
    if (seen.has(key)) return;
    seen.add(key);
    findings.push(finding);
  };

  for (let i = 0; i < streamSnapshot.diagnostics.length; i += 1) {
    const diag = streamSnapshot.diagnostics[i]!;
    addFinding({
      id: `parser-${i}-${diag.code}`,
      category: "parser",
      code: diag.code,
      message: diag.line ? `Line ${diag.line}: ${diag.message}` : diag.message,
    });
  }

  const spec = streamSnapshot.spec;
  if (streamSnapshot.hasSpec || (spec && spec.root)) {
    const catalogResult = catalog.validateSpec(spec);
    if (!catalogResult.ok) {
      for (let i = 0; i < catalogResult.issues.length; i += 1) {
        const msg = catalogResult.issues[i]!;
        const category =
          catalogResult.code === "FORBIDDEN_PROP"
            ? "security"
            : catalogResult.code === "MISSING_ELEMENT" || catalogResult.code === "CYCLE_DETECTED"
              ? "structure"
              : "catalog";
        addFinding({
          id: `catalog-${i}-${catalogResult.code}`,
          category,
          code: catalogResult.code,
          message: msg,
        });
      }
    }

    if (isPlainObject(spec.elements)) {
      for (const [elKey, el] of Object.entries(spec.elements)) {
        if (isForbiddenObjectKey(elKey)) {
          addFinding({
            id: `forbidden-key-${elKey}`,
            category: "security",
            code: "FORBIDDEN_PROP",
            elementKey: elKey,
            message: `Forbidden object key "${elKey}" detected in spec.elements.`,
          });
          continue;
        }
        if (!el || !isPlainObject(el.props)) continue;
        const propViolation = findForbiddenPropViolation(el.props);
        if (propViolation) {
          addFinding({
            id: `security-prop-${elKey}`,
            category: "security",
            code: "FORBIDDEN_PROP",
            elementKey: elKey,
            message: `[${elKey}] ${propViolation}`,
          });
        }
        scanUrlsRecursively(el.props, "props", findings, elKey);
      }

      // Explicit depth & node budget guardrails
      const visited = new Set<string>();
      const checkGraph = (nodeId: string, depth: number): number => {
        if (depth > MAX_SPEC_DEPTH) {
          addFinding({
            id: `depth-${nodeId}`,
            category: "structure",
            code: "MAX_DEPTH_EXCEEDED",
            elementKey: nodeId,
            message: `Nesting depth exceeded limit (${MAX_SPEC_DEPTH}) at "${nodeId}".`,
          });
          return 1;
        }
        if (visited.has(nodeId)) {
          addFinding({
            id: `cycle-${nodeId}`,
            category: "structure",
            code: "CYCLE_DETECTED",
            elementKey: nodeId,
            message: `Circular reference detected involving "${nodeId}".`,
          });
          return 1;
        }
        const node = spec.elements[nodeId];
        if (!node) return 0;
        visited.add(nodeId);
        let count = 1;
        if (Array.isArray(node.children)) {
          for (const childId of node.children) {
            if (!Object.hasOwn(spec.elements, childId)) {
              addFinding({
                id: `missing-${nodeId}-${childId}`,
                category: "structure",
                code: "MISSING_ELEMENT",
                elementKey: childId,
                message: `[${nodeId}] references missing child element "${childId}".`,
              });
            } else {
              count += checkGraph(childId, depth + 1);
            }
          }
        }
        visited.delete(nodeId);
        return count;
      };

      if (spec.root && Object.hasOwn(spec.elements, spec.root)) {
        const total = checkGraph(spec.root, 0);
        if (total > MAX_RENDER_NODES) {
          addFinding({
            id: "node-budget",
            category: "structure",
            code: "MAX_RENDER_NODES",
            message: `Expanded tree exceeds node budget (${total} > ${MAX_RENDER_NODES}).`,
          });
        }
      }
    }
  }

  for (const [fieldKey, errMsg] of Object.entries(runtimeSnapshot.fieldErrors)) {
    addFinding({
      id: `form-${fieldKey}`,
      category: "form",
      code: "FORM_VALIDATION_FAILED",
      elementKey: fieldKey,
      message: `${fieldKey}: ${errMsg}`,
    });
  }

  return findings;
}

// ── ElementNode Metadata Helpers (for Tree Panel) ────────────────────────────

function extractBindingSummaries(element: ToneSpecElement): readonly string[] {
  const out: string[] = [];
  if (!isPlainObject(element.props)) return out;
  for (const [propKey, value] of Object.entries(element.props)) {
    if (isBindStateRef(value)) {
      out.push(`$bindState:${propKey}=${value.$bindState}`);
    } else if (isStateRef(value)) {
      out.push(`$state:${propKey}=${value.$state}`);
    } else if (isFnExpr(value)) {
      out.push(`$fn:${propKey}=${value.$fn}()`);
    }
  }
  return out;
}

function toDisplayText(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}

// ── Built-in Offline Lightweight Preview Renderer ────────────────────────────

function BuiltinToneNodePreview({ node }: { readonly node: ToneResolvedNode }): React.ReactNode {
  if (node.blocked) {
    return (
      <div
        data-tone-devtools-blocked={node.elementKey}
        style={{
          padding: "8px 10px",
          borderRadius: "var(--tone-radius-sm)",
          border: "1px solid var(--tone-danger-border)",
          backgroundColor: "var(--tone-bg-subtle)",
          color: "var(--tone-danger-ink)",
          fontSize: "var(--tone-text-xs)",
        }}
      >
        <strong>[{node.blocked.code}]</strong> {node.blocked.message}
      </div>
    );
  }

  const renderChildren = (childrenNodes: readonly ToneResolvedNode[] = node.children) =>
    childrenNodes.map((child) => <BuiltinToneNodePreview key={child.instanceKey} node={child} />);

  const props = node.props;

  switch (node.type) {
    case "Card":
      return (
        <section
          data-tone-preview-type="Card"
          style={{
            border: "1px solid var(--tone-border)",
            borderRadius: "var(--tone-radius-md)",
            backgroundColor:
              props.variant === "subtle" ? "var(--tone-bg-subtle)" : "var(--tone-bg-surface)",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {props.title || props.description ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {typeof props.title === "string" ? (
                <div
                  style={{
                    fontWeight: "var(--tone-weight-semibold)",
                    fontSize: "var(--tone-text-base)",
                    color: "var(--tone-ink)",
                  }}
                >
                  {props.title}
                </div>
              ) : null}
              {typeof props.description === "string" ? (
                <div style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}>
                  {props.description}
                </div>
              ) : null}
            </div>
          ) : null}
          {renderChildren()}
        </section>
      );

    case "Stack": {
      const direction = props.direction === "horizontal" ? "row" : "column";
      const gapMap: Record<string, string> = { xs: "4px", sm: "8px", md: "12px", lg: "16px" };
      const gap = typeof props.gap === "string" && gapMap[props.gap] ? gapMap[props.gap] : "8px";
      const justifyMap: Record<string, string> = {
        start: "flex-start",
        between: "space-between",
        end: "flex-end",
      };
      const alignMap: Record<string, string> = {
        start: "flex-start",
        center: "center",
        end: "flex-end",
        stretch: "stretch",
      };
      return (
        <div
          data-tone-preview-type="Stack"
          style={{
            display: "flex",
            flexDirection: direction,
            flexWrap: props.wrap ? "wrap" : "nowrap",
            gap,
            alignItems:
              typeof props.align === "string" && alignMap[props.align]
                ? alignMap[props.align]
                : undefined,
            justifyContent:
              typeof props.justify === "string" && justifyMap[props.justify]
                ? justifyMap[props.justify]
                : undefined,
          }}
        >
          {renderChildren()}
        </div>
      );
    }

    case "Form":
      return (
        <form
          data-tone-preview-type="Form"
          onSubmit={(e) => {
            e.preventDefault();
            void node.emit("submit");
          }}
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          {renderChildren()}
        </form>
      );

    case "Text":
      return (
        <p
          data-tone-preview-type="Text"
          style={{
            margin: 0,
            color: props.variant === "muted" ? "var(--tone-ink-muted)" : "var(--tone-ink)",
            fontFamily:
              props.variant === "mono" ? "var(--tone-font-mono)" : "var(--tone-font-sans)",
            fontWeight:
              props.variant === "heading"
                ? "var(--tone-weight-semibold)"
                : "var(--tone-weight-regular)",
            fontSize: props.variant === "caption" ? "var(--tone-text-xs)" : "var(--tone-text-sm)",
          }}
        >
          {toDisplayText(props.content)}
        </p>
      );

    case "Label":
      return (
        <label
          data-tone-preview-type="Label"
          htmlFor={typeof props.htmlFor === "string" ? props.htmlFor : undefined}
          style={{
            fontSize: "var(--tone-text-xs)",
            fontWeight: "var(--tone-weight-medium)",
            color: "var(--tone-ink-secondary)",
          }}
        >
          {toDisplayText(props.text)}
        </label>
      );

    case "Separator":
      return (
        <hr
          data-tone-preview-type="Separator"
          style={{
            border: "none",
            borderTop: "1px solid var(--tone-border)",
            margin: "4px 0",
            width: "100%",
          }}
        />
      );

    case "Badge": {
      const toneVal = props.tone;
      const badgeTone =
        toneVal === "success" || toneVal === "warning" || toneVal === "info"
          ? toneVal
          : toneVal === "destructive"
            ? "danger"
            : "neutral";
      return (
        <span data-tone-preview-type="Badge" style={STYLES.statusBadge(badgeTone)}>
          {toDisplayText(props.label)}
        </span>
      );
    }

    case "Alert":
    case "Callout":
    case "Banner": {
      const toneVal = props.tone;
      const toneStyle =
        toneVal === "destructive"
          ? {
              bg: "var(--tone-bg-subtle)",
              border: "var(--tone-danger-border)",
              ink: "var(--tone-danger-ink)",
            }
          : toneVal === "warning"
            ? {
                bg: "var(--tone-bg-subtle)",
                border: "var(--tone-border)",
                ink: "var(--tone-warning-ink)",
              }
            : {
                bg: "var(--tone-bg-subtle)",
                border: "var(--tone-border)",
                ink: "var(--tone-ink)",
              };
      return (
        <div
          data-tone-preview-type={node.type}
          role="status"
          style={{
            padding: "8px 10px",
            borderRadius: "var(--tone-radius-sm)",
            border: `1px solid ${toneStyle.border}`,
            backgroundColor: toneStyle.bg,
            color: toneStyle.ink,
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}
        >
          {typeof props.title === "string" ? (
            <strong style={{ fontSize: "var(--tone-text-xs)" }}>{props.title}</strong>
          ) : null}
          {typeof props.message === "string" ? (
            <span style={{ fontSize: "var(--tone-text-xs)" }}>{props.message}</span>
          ) : null}
          {renderChildren()}
        </div>
      );
    }

    case "Progress":
    case "Meter": {
      const max = typeof props.max === "number" && props.max > 0 ? props.max : 100;
      const val = typeof props.value === "number" ? Math.max(0, Math.min(max, props.value)) : 0;
      const pct = Math.round((val / max) * 100);
      return (
        <div
          data-tone-preview-type={node.type}
          style={{ display: "flex", flexDirection: "column", gap: "4px" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "var(--tone-text-xs)",
              color: "var(--tone-ink-secondary)",
            }}
          >
            <span>{typeof props.label === "string" ? props.label : node.type}</span>
            {props.showValue ? <span>{pct}%</span> : null}
          </div>
          <div
            style={{
              height: "6px",
              ...TONE_CAPSULE_GEOMETRY,
              backgroundColor: "var(--tone-bg-muted)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                ...TONE_INHERIT_GEOMETRY,
                backgroundColor: "var(--tone-primary)",
                transition: "width var(--tone-dur-control) var(--tone-ease-out)",
              }}
            />
          </div>
        </div>
      );
    }

    case "Input": {
      const val = typeof props.value === "string" ? props.value : "";
      const errText =
        node.validationError ?? (typeof props.error === "string" ? props.error : undefined);
      return (
        <div
          data-tone-preview-type="Input"
          style={{ display: "flex", flexDirection: "column", gap: "4px" }}
        >
          {typeof props.label === "string" ? (
            <label
              htmlFor={`devtools-input-${node.instanceKey}`}
              style={{
                fontSize: "var(--tone-text-xs)",
                fontWeight: "var(--tone-weight-medium)",
                color: "var(--tone-ink-secondary)",
              }}
            >
              {props.label}
            </label>
          ) : null}
          <input
            id={`devtools-input-${node.instanceKey}`}
            type={typeof props.type === "string" ? props.type : "text"}
            className="tone-mobile-no-zoom"
            value={val}
            placeholder={typeof props.placeholder === "string" ? props.placeholder : undefined}
            disabled={Boolean(props.disabled)}
            onChange={(e) => {
              node.bindings.value?.(e.target.value);
              void node.emit("change", { value: e.target.value });
            }}
            style={{
              ...STYLES.inputControl,
              borderColor: errText ? "var(--tone-danger-border)" : "var(--tone-border-strong)",
              padding: "6px 10px",
            }}
          />
          {errText ? (
            <span style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-danger-ink)" }}>
              {errText}
            </span>
          ) : null}
        </div>
      );
    }

    case "Textarea": {
      const val = typeof props.value === "string" ? props.value : "";
      const errText =
        node.validationError ?? (typeof props.error === "string" ? props.error : undefined);
      return (
        <div
          data-tone-preview-type="Textarea"
          style={{ display: "flex", flexDirection: "column", gap: "4px" }}
        >
          {typeof props.label === "string" ? (
            <label
              htmlFor={`devtools-textarea-${node.instanceKey}`}
              style={{
                fontSize: "var(--tone-text-xs)",
                fontWeight: "var(--tone-weight-medium)",
                color: "var(--tone-ink-secondary)",
              }}
            >
              {props.label}
            </label>
          ) : null}
          <textarea
            id={`devtools-textarea-${node.instanceKey}`}
            rows={typeof props.rows === "number" ? props.rows : 3}
            className="tone-mobile-no-zoom"
            value={val}
            placeholder={typeof props.placeholder === "string" ? props.placeholder : undefined}
            disabled={Boolean(props.disabled)}
            onChange={(e) => {
              node.bindings.value?.(e.target.value);
              void node.emit("change", { value: e.target.value });
            }}
            style={{ ...STYLES.inputControl, padding: "6px 10px" }}
          />
          {errText ? (
            <span style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-danger-ink)" }}>
              {errText}
            </span>
          ) : null}
        </div>
      );
    }

    case "Switch":
    case "Checkbox": {
      const checked = Boolean(props.checked);
      return (
        <label
          data-tone-preview-type={node.type}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            cursor: props.disabled ? "not-allowed" : "pointer",
            fontSize: "var(--tone-text-xs)",
            color: "var(--tone-ink)",
          }}
        >
          <input
            type="checkbox"
            checked={checked}
            disabled={Boolean(props.disabled)}
            onChange={(e) => {
              node.bindings.checked?.(e.target.checked);
              void node.emit("change", { checked: e.target.checked });
            }}
          />
          <span>{typeof props.label === "string" ? props.label : node.elementKey}</span>
        </label>
      );
    }

    case "Select": {
      const options = Array.isArray(props.options)
        ? (props.options as Array<{ readonly value: string; readonly label: string }>)
        : [];
      const val = typeof props.value === "string" ? props.value : (options[0]?.value ?? "");
      return (
        <div
          data-tone-preview-type="Select"
          style={{ display: "flex", flexDirection: "column", gap: "4px" }}
        >
          {typeof props.label === "string" ? (
            <label
              htmlFor={`devtools-select-${node.instanceKey}`}
              style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-secondary)" }}
            >
              {props.label}
            </label>
          ) : null}
          <select
            id={`devtools-select-${node.instanceKey}`}
            value={val}
            className="tone-mobile-no-zoom"
            disabled={Boolean(props.disabled)}
            onChange={(e) => {
              node.bindings.value?.(e.target.value);
              void node.emit("change", { value: e.target.value });
            }}
            style={{ ...STYLES.inputControl, padding: "6px 10px" }}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );
    }

    case "Button": {
      const isPrimary = props.variant === "primary" || props.variant === "accent";
      const isDestructive = props.variant === "destructive";
      return (
        <button
          data-tone-preview-type="Button"
          type={props.type === "submit" || props.type === "reset" ? props.type : "button"}
          disabled={Boolean(props.disabled || props.loading)}
          onClick={() => {
            void node.emit("press");
          }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "6px 12px",
            borderRadius: "var(--tone-radius-sm)",
            border: isDestructive
              ? "1px solid var(--tone-danger-border)"
              : isPrimary
                ? "1px solid var(--tone-primary)"
                : "1px solid var(--tone-border-strong)",
            backgroundColor: isDestructive
              ? "var(--tone-bg-surface)"
              : isPrimary
                ? "var(--tone-primary)"
                : "var(--tone-secondary)",
            color: isDestructive
              ? "var(--tone-danger-ink)"
              : isPrimary
                ? "var(--tone-ink-on-primary)"
                : "var(--tone-ink-on-secondary)",
            fontSize: "var(--tone-text-xs)",
            fontWeight: "var(--tone-weight-semibold)",
            cursor: props.disabled ? "not-allowed" : "pointer",
            transition: TONE_TRANSITION_FAST,
          }}
        >
          {toDisplayText(props.label, "Action")}
        </button>
      );
    }

    case "Tabs": {
      const tabs = Array.isArray(props.items)
        ? (props.items as Array<{ readonly value: string; readonly label: string }>)
        : Array.isArray(props.tabs)
          ? (props.tabs as Array<{ readonly value: string; readonly label: string }>)
          : [];
      const activeTab =
        typeof props.value === "string" ? props.value : (tabs[0]?.value ?? undefined);
      const visibleChildren = activeTab
        ? node.children.filter((c) => !c.slot || c.slot === activeTab)
        : node.children;
      return (
        <div
          data-tone-preview-type="Tabs"
          style={{ display: "flex", flexDirection: "column", gap: "8px" }}
        >
          {tabs.length > 0 ? (
            <div
              style={{ display: "flex", gap: "4px", borderBottom: "1px solid var(--tone-border)" }}
            >
              {tabs.map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    node.bindings.value?.(tab.value);
                    void node.emit("change", { value: tab.value });
                  }}
                  style={STYLES.tabButton(tab.value === activeTab)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          ) : null}
          {renderChildren(visibleChildren)}
        </div>
      );
    }

    default:
      return (
        <div
          data-tone-preview-type={node.type}
          style={{
            border: "1px dashed var(--tone-border-strong)",
            borderRadius: "var(--tone-radius-sm)",
            padding: "8px 10px",
            backgroundColor: "var(--tone-bg-subtle)",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={STYLES.statusBadge("neutral")}>{node.type}</span>
            <span style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}>
              {node.elementKey}
            </span>
          </div>
          {renderChildren()}
        </div>
      );
  }
}

// ── Collapsible ElementNode Tree Row ─────────────────────────────────────────

function ElementTreeRow({
  spec,
  elementKey,
  state,
  depth,
  ancestors,
  collapsed,
  selectedId,
  onToggle,
  onSelect,
  labels,
}: {
  readonly spec: ToneSpec;
  readonly elementKey: string;
  readonly state: Record<string, unknown>;
  readonly depth: number;
  readonly ancestors: ReadonlySet<string>;
  readonly collapsed: ReadonlySet<string>;
  readonly selectedId: string | null;
  readonly onToggle: (id: string) => void;
  readonly onSelect: (id: string) => void;
  readonly labels: ToneDevtoolsLabels;
}): React.ReactNode {
  const isCycle = ancestors.has(elementKey);
  const exists = Object.hasOwn(spec.elements, elementKey);
  const element = exists ? spec.elements[elementKey] : undefined;
  const children = !isCycle && element?.children ? element.children : [];
  const hasChildren = children.length > 0;
  const isCollapsed = collapsed.has(elementKey);
  const isSelected = selectedId === elementKey;

  let visibleEval = true;
  if (element?.visible !== undefined) {
    try {
      visibleEval = evaluateVisibility(element.visible, state);
    } catch {
      visibleEval = false;
    }
  }
  const bindings = element ? extractBindingSummaries(element) : [];

  const nextAncestors = new Set(ancestors);
  nextAncestors.add(elementKey);

  return (
    <div>
      <div
        data-tone-tree-node={elementKey}
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "6px",
          padding: "5px 8px",
          paddingInlineStart: `${8 + depth * 16}px`,
          borderRadius: "var(--tone-radius-sm)",
          backgroundColor: isSelected ? "var(--tone-bg-selected)" : "transparent",
          cursor: "pointer",
          transition: TONE_TRANSITION_FAST,
        }}
        onClick={() => onSelect(elementKey)}
      >
        {hasChildren ? (
          <button
            type="button"
            aria-label={fmtLabel(isCollapsed ? labels.expandNodeAria : labels.collapseNodeAria, {
              id: elementKey,
            })}
            onClick={(e) => {
              e.stopPropagation();
              onToggle(elementKey);
            }}
            style={{
              width: "18px",
              height: "18px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid var(--tone-border)",
              borderRadius: "var(--tone-radius-sm)",
              backgroundColor: "var(--tone-bg-surface)",
              color: "var(--tone-ink-secondary)",
              fontSize: "var(--tone-text-xs)",
              cursor: "pointer",
              padding: 0,
            }}
          >
            {isCollapsed ? "+" : "-"}
          </button>
        ) : (
          <span style={{ width: "18px", display: "inline-block" }} />
        )}

        <span
          style={{
            fontFamily: "var(--tone-font-mono)",
            fontSize: "var(--tone-text-xs)",
            fontWeight: "var(--tone-weight-semibold)",
            color: "var(--tone-ink)",
          }}
        >
          {elementKey}
        </span>

        {element ? (
          <span style={STYLES.statusBadge("neutral")}>{element.type}</span>
        ) : (
          <span style={STYLES.statusBadge("danger")}>{labels.missing}</span>
        )}

        {isCycle ? <span style={STYLES.statusBadge("danger")}>{labels.cycle}</span> : null}

        {element?.slot ? <span style={STYLES.statusBadge("info")}>slot:{element.slot}</span> : null}

        {element?.repeat ? (
          <span style={STYLES.statusBadge("info")}>repeat:{element.repeat.statePath}</span>
        ) : null}

        {element?.visible !== undefined ? (
          <span style={STYLES.statusBadge(visibleEval ? "success" : "warning")}>
            visible:{String(visibleEval)}
          </span>
        ) : null}

        {element?.validate ? <span style={STYLES.statusBadge("neutral")}>validate</span> : null}

        {bindings.map((b) => (
          <span
            key={b}
            style={{
              fontFamily: "var(--tone-font-mono)",
              fontSize: "var(--tone-text-xs)",
              color: "var(--tone-ink-muted)",
            }}
          >
            {b}
          </span>
        ))}
      </div>

      {hasChildren && !isCollapsed ? (
        <div>
          {children.map((childId, idx) => (
            <ElementTreeRow
              key={`${elementKey}-${childId}-${idx}`}
              spec={spec}
              elementKey={childId}
              state={state}
              depth={depth + 1}
              ancestors={nextAncestors}
              collapsed={collapsed}
              selectedId={selectedId}
              onToggle={onToggle}
              onSelect={onSelect}
              labels={labels}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

// ── Main Offline DevTools Component ──────────────────────────────────────────

export function ToneGenUIDevtools(props: ToneGenUIDevtoolsProps): React.ReactElement {
  const labels = React.useMemo(
    () => resolveDevtoolsLabels(props.locale, props.labels),
    [props.locale, props.labels]
  );
  const catalog: ToneDevtoolsCatalog =
    props.catalog ?? (toneCatalog as unknown as ToneDevtoolsCatalog);
  const presets = props.presets ?? DEFAULT_TONE_DEVTOOLS_PRESETS;

  const resolveInitialSource = (): string => {
    if (props.initialSource !== undefined) return props.initialSource;
    if (props.initialSpec !== undefined) return JSON.stringify(props.initialSpec, null, 2);
    return presets[0]?.source ?? JSON.stringify({ root: "", elements: {} }, null, 2);
  };

  const [source, setSource] = React.useState<string>(resolveInitialSource);
  const [activeTab, setActiveTab] = React.useState<ToneDevtoolsTab>(props.initialTab ?? "render");

  // Stream replay controller state
  const [strategy, setStrategy] = React.useState<ToneChunkStrategy>("llm-like");
  const [seed, setSeed] = React.useState<number>(42);
  const [speedFactor, setSpeedFactor] = React.useState<number>(1);
  const [isReplaying, setIsReplaying] = React.useState<boolean>(false);
  const [replayStep, setReplayStep] = React.useState<number | null>(null);
  const [replaySnapshot, setReplaySnapshot] = React.useState<ToneStreamSnapshot | null>(null);
  const replayParserRef = React.useRef<ReturnType<typeof createToneStreamParser> | null>(null);

  // Tree state
  const [collapsedNodes, setCollapsedNodes] = React.useState<ReadonlySet<string>>(new Set());
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | null>(null);

  // Prompt inspector state
  const [selectedGroups, setSelectedGroups] =
    React.useState<readonly ToneComponentCategory[]>(ALL_COMPONENT_CATEGORIES);
  const [promptFormat, setPromptFormat] = React.useState<"compact" | "verbose">("compact");
  const [promptMode, setPromptMode] = React.useState<"standalone" | "chat">("standalone");

  // Mock Action Sandbox state
  const [approvalMode, setApprovalMode] = React.useState<ToneDevtoolsApprovalMode>("prompt");
  const [mockDelayMs, setMockDelayMs] = React.useState<number>(props.mockActionDelayMs ?? 0);
  const [pendingApproval, setPendingApproval] = React.useState<PendingApprovalPrompt | null>(null);
  const [actionLogs, setActionLogs] = React.useState<readonly ToneMockActionLogEntry[]>([]);

  // Observability Event Bus (100% local)
  const internalEventBusRef = React.useRef<ToneGenUIEventBus | null>(null);
  if (!internalEventBusRef.current) {
    internalEventBusRef.current = createToneGenUIEventBus({ maxHistory: 250 });
  }
  const eventBus = props.eventBus ?? internalEventBusRef.current;

  const [telemetryStats, setTelemetryStats] = React.useState<ToneGenUIObservabilityStats>(() =>
    eventBus.getStats()
  );

  React.useEffect(() => {
    setTelemetryStats(eventBus.getStats());
    return eventBus.onAny(() => {
      setTelemetryStats(eventBus.getStats());
    });
  }, [eventBus]);

  // Keep approval mode accessible to stable callback without recreating sandbox
  const approvalModeRef = React.useRef<ToneDevtoolsApprovalMode>(approvalMode);
  approvalModeRef.current = approvalMode;

  const approvalPromptSeqRef = React.useRef<number>(0);

  const mockSandboxRef = React.useRef<ReturnType<typeof createMockActionHandler> | null>(null);
  if (!mockSandboxRef.current) {
    mockSandboxRef.current = createMockActionHandler({
      delayMs: mockDelayMs,
      overrides: props.mockActionOverrides,
      catalog,
      autoApproveDestructive: false,
      approvalHandler: async (request) => {
        const mode = approvalModeRef.current;
        if (mode === "allow") {
          return { approved: true, reason: "Auto-approved by DevTools sandbox." };
        }
        if (mode === "deny") {
          return { approved: false, reason: "Denied by fail-closed DevTools sandbox." };
        }
        return new Promise<ToneApprovalDecision>((resolve) => {
          approvalPromptSeqRef.current += 1;
          setPendingApproval({
            id: `approval-${approvalPromptSeqRef.current}`,
            request,
            resolve,
          });
        });
      },
    });
  }
  const mockSandbox = mockSandboxRef.current;

  React.useEffect(() => {
    mockSandbox.setDelayMs(mockDelayMs);
  }, [mockSandbox, mockDelayMs]);

  React.useEffect(() => {
    setActionLogs(mockSandbox.getLogs());
    return mockSandbox.subscribe((entries) => {
      setActionLogs(entries);
    });
  }, [mockSandbox]);

  // Convergence verification (pure deterministic calculation)
  const convergence: ToneStreamConvergenceResult = React.useMemo(
    () => verifyStreamConvergence(source, strategy, seed),
    [source, strategy, seed]
  );

  // Batch parsed snapshot from current source editor
  const batchSnapshot: ToneStreamSnapshot = React.useMemo(
    () => parseToneSpecStream(source),
    [source]
  );

  // Active snapshot: either progressive replay snapshot or settled batch snapshot
  const activeStreamSnapshot = replaySnapshot ?? batchSnapshot;
  const activeSpec = activeStreamSnapshot.spec;
  const activeIsStreaming = activeStreamSnapshot.isStreaming;

  // Framework-agnostic Core Runtime driving Render preview, State JSON & Form validation
  const runtimeRef = React.useRef<ToneRendererRuntime | null>(null);
  if (!runtimeRef.current) {
    runtimeRef.current = createToneRendererRuntime({
      spec: activeSpec,
      catalog,
      isStreaming: activeIsStreaming,
      actionHandlers: mockSandbox.handlers,
      onApprovalRequired: mockSandbox.onApprovalRequired,
      eventBus,
    });
  }
  const runtime = runtimeRef.current;

  const [runtimeSnapshot, setRuntimeSnapshot] = React.useState<ToneRendererRuntimeSnapshot>(() =>
    runtime.getSnapshot()
  );

  React.useEffect(() => {
    const unsubscribe = runtime.subscribe(() => {
      setRuntimeSnapshot(runtime.getSnapshot());
    });
    return () => {
      unsubscribe();
    };
  }, [runtime]);

  React.useEffect(() => {
    runtime.setSpec(activeSpec, { isStreaming: activeIsStreaming });
    setRuntimeSnapshot(runtime.getSnapshot());
  }, [runtime, activeSpec, activeIsStreaming]);

  // Reset replay when source, strategy, or seed changes
  React.useEffect(() => {
    setIsReplaying(false);
    setReplayStep(null);
    setReplaySnapshot(null);
    replayParserRef.current = null;
  }, [source, strategy, seed]);

  // Deterministic replay step engine
  const advanceReplayStep = React.useCallback((): boolean => {
    const chunks = convergence.chunks;
    if (chunks.length === 0) {
      setIsReplaying(false);
      return false;
    }

    let parser = replayParserRef.current;
    let currentStep = replayStep ?? 0;

    if (!parser || currentStep === 0) {
      parser = createToneStreamParser({ eventBus });
      replayParserRef.current = parser;
      currentStep = 0;
    }

    if (currentStep >= chunks.length) {
      const settled = parser.end();
      setReplaySnapshot(settled);
      setIsReplaying(false);
      return false;
    }

    const chunk = chunks[currentStep]!;
    const nextSnap = parser.push(chunk.text);
    const nextIndex = currentStep + 1;

    if (nextIndex >= chunks.length) {
      const settled = parser.end();
      setReplayStep(nextIndex);
      setReplaySnapshot(settled);
      setIsReplaying(false);
      return false;
    }

    setReplayStep(nextIndex);
    setReplaySnapshot(nextSnap);
    return true;
  }, [convergence.chunks, eventBus, replayStep]);

  React.useEffect(() => {
    if (!isReplaying) return;
    const chunks = convergence.chunks;
    const currentIndex = replayStep ?? 0;
    if (currentIndex >= chunks.length) {
      if (replayParserRef.current) {
        setReplaySnapshot(replayParserRef.current.end());
      }
      setIsReplaying(false);
      return;
    }
    const rawDelay = chunks[currentIndex]?.delayMs ?? 16;
    const wait = speedFactor === 0 ? 0 : Math.max(4, Math.round(rawDelay / speedFactor));
    const timer = setTimeout(() => {
      advanceReplayStep();
    }, wait);
    return () => clearTimeout(timer);
  }, [isReplaying, replayStep, convergence.chunks, speedFactor, advanceReplayStep]);

  const handlePlayPause = (): void => {
    if (isReplaying) {
      setIsReplaying(false);
      return;
    }
    if (replayStep !== null && replayStep >= convergence.chunks.length) {
      replayParserRef.current = null;
      setReplayStep(0);
      setReplaySnapshot(null);
    }
    setIsReplaying(true);
  };

  const handleResetReplay = (): void => {
    setIsReplaying(false);
    replayParserRef.current = null;
    setReplayStep(null);
    setReplaySnapshot(null);
  };

  const handleRunToEnd = (): void => {
    setIsReplaying(false);
    const parser = createToneStreamParser({ eventBus });
    for (const chunk of convergence.chunks) {
      parser.push(chunk.text);
    }
    const settled = parser.end();
    replayParserRef.current = parser;
    setReplayStep(convergence.chunks.length);
    setReplaySnapshot(settled);
  };

  // Validation findings
  const validationFindings = React.useMemo(
    () => collectValidationFindings(activeStreamSnapshot, catalog, runtimeSnapshot),
    [activeStreamSnapshot, catalog, runtimeSnapshot]
  );

  // Prompt & Token savings calculation
  const groupCounts = React.useMemo(() => {
    const counts: Record<ToneComponentCategory, number> = {
      layout: 0,
      feedback: 0,
      input: 0,
      navigation: 0,
      data: 0,
      charts: 0,
      overlay: 0,
      ai: 0,
    };
    for (const comp of Object.values(catalog.components)) {
      if (comp.category && Object.hasOwn(counts, comp.category)) {
        counts[comp.category] += 1;
      }
    }
    return counts;
  }, [catalog]);

  const promptAnalysis = React.useMemo(() => {
    const generated = catalog.prompt({
      format: promptFormat,
      mode: promptMode,
      includeGroups: selectedGroups.length > 0 ? selectedGroups : undefined,
    });
    const baselineVerbose = catalog.prompt({
      format: "verbose",
      mode: promptMode,
    });
    const chars = generated.length;
    const tokens = estimatePromptTokens(generated);
    const baselineChars = baselineVerbose.length;
    const baselineTokens = Math.max(1, estimatePromptTokens(baselineVerbose));
    const savingsPct = Math.round(((baselineTokens - tokens) / baselineTokens) * 1000) / 10;
    return {
      generated,
      chars,
      tokens,
      baselineChars,
      baselineTokens,
      savingsPct,
    };
  }, [catalog, promptFormat, promptMode, selectedGroups]);

  const componentUsageEntries = React.useMemo(() => {
    const fromBus = telemetryStats.componentUsage;
    const hasBusData = Object.keys(fromBus).length > 0;
    const sourceMap = hasBusData ? fromBus : countSpecComponentUsage(activeSpec);
    const entries = Object.entries(sourceMap).sort((a, b) => b[1] - a[1]);
    const maxVal = entries.reduce((acc, [, count]) => Math.max(acc, count), 1);
    return { entries, maxVal, fromBus: hasBusData };
  }, [telemetryStats.componentUsage, activeSpec]);

  const toggleGroup = (group: ToneComponentCategory): void => {
    setSelectedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    );
  };

  const handleTreeToggle = (id: string): void => {
    setCollapsedNodes((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDispatchFromPreview = React.useCallback(
    async (action: string, params?: Record<string, unknown>) => {
      await runtime.dispatchAction({ action, params });
    },
    [runtime]
  );

  const handleFormatJson = (): void => {
    try {
      const parsed = JSON.parse(source) as unknown;
      setSource(JSON.stringify(parsed, null, 2));
    } catch {
      // Leave non-JSON (JSONL / mixed markdown) untouched
    }
  };

  const lineCount = source.length === 0 ? 0 : source.split("\n").length;
  const totalActionCount = Object.values(telemetryStats.actionDispatches).reduce(
    (sum, n) => sum + n,
    0
  );

  return (
    <div
      data-tone-devtools="root"
      className={props.className}
      style={{ ...STYLES.shell, ...props.style }}
    >
      {/* Top Bar */}
      <header style={STYLES.header}>
        <div style={STYLES.titleGroup}>
          <h2 style={STYLES.title}>{props.title ?? labels.defaultTitle}</h2>
          <span style={STYLES.metaText}>
            {fmtLabel(labels.componentCount, {
              count: Object.keys(catalog.components).length,
            })}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
          <span
            data-tone-devtools-convergence-badge={convergence.status}
            style={STYLES.statusBadge(convergence.converged ? "success" : "danger")}
          >
            {convergence.converged ? labels.converged : labels.diverged}
          </span>
          <span
            data-tone-devtools-validation-summary={
              validationFindings.length === 0 ? "pass" : "fail"
            }
            style={STYLES.statusBadge(validationFindings.length === 0 ? "success" : "danger")}
          >
            {validationFindings.length === 0
              ? labels.validSpec
              : fmtLabel(labels.issueCount, { count: validationFindings.length })}
          </span>
        </div>
      </header>

      {/* Main Split Body */}
      <div style={STYLES.bodyGrid}>
        {/* Left Pane: Source Editor + Presets */}
        <section aria-label={labels.sourceEditorAria} style={STYLES.leftPane}>
          <div style={STYLES.toolbar}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {presets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  data-tone-devtools-preset={preset.id}
                  onClick={() => setSource(preset.source)}
                  title={preset.description}
                  style={STYLES.chipButton(source === preset.source)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <button type="button" onClick={handleFormatJson} style={STYLES.chipButton(false)}>
                {labels.formatJson}
              </button>
              <span
                style={{
                  fontSize: "var(--tone-text-xs)",
                  fontFamily: "var(--tone-font-mono)",
                  color: "var(--tone-ink-faint)",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {lineCount}L · {source.length}c
              </span>
            </div>
          </div>

          <textarea
            aria-label={labels.sourceTextareaAria}
            data-tone-devtools-editor="source"
            className="tone-mobile-no-zoom"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            spellCheck={false}
            style={STYLES.textarea}
          />
        </section>

        {/* Right Pane: 5 Inspection Panels */}
        <section aria-label={labels.inspectorPanelsAria} style={STYLES.rightPane}>
          <div style={STYLES.tabBarWrap}>
            <div role="tablist" aria-label={labels.tablistAria} style={STYLES.tabBar}>
              {(
                [
                  { id: "render", label: labels.tabRender },
                  { id: "stream", label: labels.tabStream },
                  { id: "tree", label: labels.tabTree },
                  {
                    id: "validation",
                    label:
                      validationFindings.length > 0
                        ? `${labels.tabValidation} (${validationFindings.length})`
                        : labels.tabValidation,
                  },
                  { id: "prompt", label: labels.tabPrompt },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`tone-devtools-tab-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  aria-controls={`tone-devtools-panel-${tab.id}`}
                  data-tone-devtools-tab={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={STYLES.tabButton(activeTab === tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 1. Render Panel */}
          {activeTab === "render" ? (
            <div
              role="tabpanel"
              id="tone-devtools-panel-render"
              aria-labelledby="tone-devtools-tab-render"
              data-tone-devtools-panel="render"
              style={STYLES.panelScroll}
            >
              {/* Pending Human Approval Prompt Banner */}
              {pendingApproval ? (
                <div
                  data-tone-devtools-approval-prompt="active"
                  style={{
                    padding: "10px 12px",
                    borderRadius: "var(--tone-radius-md)",
                    border: "1px solid var(--tone-danger-border)",
                    backgroundColor: "var(--tone-bg-surface)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                      flexWrap: "wrap",
                    }}
                  >
                    <strong style={{ color: "var(--tone-warning-ink)" }}>
                      {fmtLabel(labels.approvalRequired, {
                        action: pendingApproval.request.action,
                        risk: pendingApproval.request.risk,
                      })}
                    </strong>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button
                        type="button"
                        data-tone-devtools-approve="true"
                        onClick={() => {
                          const current = pendingApproval;
                          setPendingApproval(null);
                          current.resolve({
                            approved: true,
                            reason: "Approved manually in DevTools.",
                          });
                        }}
                        style={STYLES.chipButton(true)}
                      >
                        {labels.approve}
                      </button>
                      <button
                        type="button"
                        data-tone-devtools-reject="true"
                        onClick={() => {
                          const current = pendingApproval;
                          setPendingApproval(null);
                          current.resolve({
                            approved: false,
                            reason: "Rejected manually in DevTools.",
                          });
                        }}
                        style={STYLES.chipButton(false)}
                      >
                        {labels.reject}
                      </button>
                    </div>
                  </div>
                  <pre style={STYLES.preBlock}>
                    {JSON.stringify(pendingApproval.request.params, null, 2)}
                  </pre>
                </div>
              ) : null}

              {/* Live Render Preview */}
              <div style={STYLES.sectionCard}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <h3 style={STYLES.sectionTitle}>{labels.livePreview}</h3>
                  <span style={STYLES.statusBadge(activeIsStreaming ? "info" : "neutral")}>
                    {activeIsStreaming ? labels.streaming : labels.settled}
                  </span>
                </div>

                {activeStreamSnapshot.markdown.trim().length > 0 ? (
                  <div
                    data-tone-devtools-markdown="preview"
                    style={{
                      padding: "8px 10px",
                      borderRadius: "var(--tone-radius-sm)",
                      backgroundColor: "var(--tone-bg-subtle)",
                      color: "var(--tone-ink-secondary)",
                      fontSize: "var(--tone-text-xs)",
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {activeStreamSnapshot.markdown}
                  </div>
                ) : null}

                {props.renderPreview ? (
                  props.renderPreview({
                    spec: activeSpec,
                    state: runtimeSnapshot.state,
                    isStreaming: activeIsStreaming,
                    catalog,
                    actionHandlers: mockSandbox.handlers,
                    onApprovalRequired: mockSandbox.onApprovalRequired,
                    onAction: handleDispatchFromPreview,
                    onStateChange: (_nextState, changes) => {
                      for (const change of changes) {
                        runtime.setState(change.path, change.value);
                      }
                      setRuntimeSnapshot(runtime.getSnapshot());
                    },
                    eventBus,
                    runtimeSnapshot,
                  })
                ) : runtimeSnapshot.tree ? (
                  <div data-tone-devtools-builtin-preview="tree">
                    <BuiltinToneNodePreview node={runtimeSnapshot.tree} />
                  </div>
                ) : runtimeSnapshot.rootViolation ? (
                  <div
                    style={{
                      padding: "8px 10px",
                      borderRadius: "var(--tone-radius-sm)",
                      border: "1px solid var(--tone-danger-border)",
                      backgroundColor: "var(--tone-bg-surface)",
                      color: "var(--tone-danger-ink)",
                      fontSize: "var(--tone-text-xs)",
                    }}
                  >
                    [{runtimeSnapshot.rootViolation.code}] {runtimeSnapshot.rootViolation.message}
                  </div>
                ) : (
                  <div style={{ color: "var(--tone-ink-muted)", fontSize: "var(--tone-text-xs)" }}>
                    {labels.waitingForRoot}
                  </div>
                )}
              </div>

              {/* Proxy Mock Action Sandbox & Action/Approval Log */}
              <div style={STYLES.sectionCard}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <h3 style={STYLES.sectionTitle}>{labels.actionSandbox}</h3>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}
                  >
                    <label
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "var(--tone-text-xs)",
                        color: "var(--tone-ink-muted)",
                      }}
                    >
                      {labels.destructiveGate}
                      <select
                        aria-label={labels.destructiveGateAria}
                        className="tone-mobile-no-zoom"
                        value={approvalMode}
                        onChange={(e) =>
                          setApprovalMode(e.target.value as ToneDevtoolsApprovalMode)
                        }
                        style={STYLES.inputControl}
                      >
                        <option value="prompt">{labels.gatePrompt}</option>
                        <option value="deny">{labels.gateDeny}</option>
                        <option value="allow">{labels.gateAllow}</option>
                      </select>
                    </label>
                    <label
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "var(--tone-text-xs)",
                        color: "var(--tone-ink-muted)",
                      }}
                    >
                      {labels.delay}
                      <select
                        aria-label={labels.delayAria}
                        className="tone-mobile-no-zoom"
                        value={String(mockDelayMs)}
                        onChange={(e) => setMockDelayMs(Number(e.target.value))}
                        style={STYLES.inputControl}
                      >
                        <option value="0">0ms</option>
                        <option value="120">120ms</option>
                        <option value="350">350ms</option>
                      </select>
                    </label>
                    <button
                      type="button"
                      onClick={() => mockSandbox.clearLogs()}
                      style={STYLES.chipButton(false)}
                    >
                      {labels.clearLog}
                    </button>
                  </div>
                </div>

                {actionLogs.length === 0 ? (
                  <div style={{ color: "var(--tone-ink-muted)", fontSize: "var(--tone-text-xs)" }}>
                    {labels.emptyActionLog}
                  </div>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table style={STYLES.table} data-tone-devtools-action-log="table">
                      <thead>
                        <tr>
                          <th style={STYLES.th}>{labels.colAction}</th>
                          <th style={STYLES.th}>{labels.colRisk}</th>
                          <th style={STYLES.th}>{labels.colApproval}</th>
                          <th style={STYLES.th}>{labels.colDuration}</th>
                          <th style={STYLES.th}>{labels.colParams}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {actionLogs.map((entry) => (
                          <tr key={entry.id}>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {entry.action}
                            </td>
                            <td style={STYLES.td}>
                              <span
                                style={STYLES.statusBadge(
                                  entry.risk === "destructive"
                                    ? "danger"
                                    : entry.risk === "read"
                                      ? "info"
                                      : "neutral"
                                )}
                              >
                                {entry.risk}
                              </span>
                            </td>
                            <td style={STYLES.td}>
                              <span
                                style={STYLES.statusBadge(
                                  entry.approvalResult === "approved"
                                    ? "success"
                                    : entry.approvalResult === "rejected" ||
                                        entry.approvalResult === "blocked"
                                      ? "danger"
                                      : "neutral"
                                )}
                              >
                                {entry.approvalResult}
                              </span>
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {entry.durationMs}ms
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {JSON.stringify(entry.params)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Live State JSON */}
              <div style={STYLES.sectionCardLast}>
                <h3 style={STYLES.sectionTitle}>{labels.liveStateJson}</h3>
                <pre data-tone-devtools-state="json" style={STYLES.preBlock}>
                  {JSON.stringify(runtimeSnapshot.state, null, 2)}
                </pre>
              </div>
            </div>
          ) : null}

          {/* 2. Stream Panel */}
          {activeTab === "stream" ? (
            <div
              role="tabpanel"
              id="tone-devtools-panel-stream"
              aria-labelledby="tone-devtools-tab-stream"
              data-tone-devtools-panel="stream"
              style={STYLES.panelScroll}
            >
              {/* Replay Controls & Convergence Header */}
              <div style={STYLES.sectionCard}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <h3 style={STYLES.sectionTitle}>{labels.streamReplay}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span
                      data-tone-devtools-stream-convergence={convergence.status}
                      style={STYLES.statusBadge(convergence.converged ? "success" : "danger")}
                    >
                      {fmtLabel(labels.chunkSummary, {
                        status: convergence.converged ? labels.converged : labels.diverged,
                        chunks: convergence.chunkCount,
                        ms: convergence.totalSimulatedMs,
                      })}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <label
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "var(--tone-text-xs)",
                      color: "var(--tone-ink-muted)",
                    }}
                  >
                    {labels.strategy}
                    <select
                      aria-label={labels.strategyAria}
                      data-tone-devtools-strategy="select"
                      className="tone-mobile-no-zoom"
                      value={strategy}
                      onChange={(e) => setStrategy(e.target.value as ToneChunkStrategy)}
                      style={STYLES.inputControl}
                    >
                      {TONE_CHUNK_STRATEGIES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "var(--tone-text-xs)",
                      color: "var(--tone-ink-muted)",
                    }}
                  >
                    {labels.seed}
                    <input
                      aria-label={labels.seedAria}
                      data-tone-devtools-seed="input"
                      type="number"
                      className="tone-mobile-no-zoom"
                      value={seed}
                      onChange={(e) => setSeed(Number(e.target.value) || 0)}
                      style={{ ...STYLES.inputControl, width: "76px" }}
                    />
                  </label>

                  <label
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "var(--tone-text-xs)",
                      color: "var(--tone-ink-muted)",
                    }}
                  >
                    {labels.speed}
                    <select
                      aria-label={labels.speedAria}
                      className="tone-mobile-no-zoom"
                      value={String(speedFactor)}
                      onChange={(e) => setSpeedFactor(Number(e.target.value))}
                      style={STYLES.inputControl}
                    >
                      {REPLAY_SPEEDS.map((sp) => (
                        <option key={sp.label} value={String(sp.factor)}>
                          {sp.factor === 0 ? labels.speedInstant : sp.label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div
                  style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px" }}
                >
                  <button
                    type="button"
                    data-tone-devtools-replay-toggle="true"
                    onClick={handlePlayPause}
                    style={STYLES.chipButton(isReplaying)}
                  >
                    {isReplaying ? labels.pause : labels.play}
                  </button>
                  <button
                    type="button"
                    data-tone-devtools-replay-step="true"
                    onClick={() => {
                      setIsReplaying(false);
                      advanceReplayStep();
                    }}
                    style={STYLES.chipButton(false)}
                  >
                    {labels.step}
                  </button>
                  <button
                    type="button"
                    data-tone-devtools-replay-end="true"
                    onClick={handleRunToEnd}
                    style={STYLES.chipButton(false)}
                  >
                    {labels.runToEnd}
                  </button>
                  <button
                    type="button"
                    data-tone-devtools-replay-reset="true"
                    onClick={handleResetReplay}
                    style={STYLES.chipButton(false)}
                  >
                    {labels.reset}
                  </button>
                  <span
                    data-tone-devtools-replay-progress="text"
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-xs)",
                      color: "var(--tone-ink-muted)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {fmtLabel(labels.stepProgress, {
                      current: replayStep ?? convergence.chunkCount,
                      total: convergence.chunkCount,
                    })}
                  </span>
                </div>

                {!convergence.converged && convergence.diffs.length > 0 ? (
                  <pre style={STYLES.preBlock}>{JSON.stringify(convergence.diffs, null, 2)}</pre>
                ) : null}
              </div>

              {/* Chunk-by-chunk Evolution Timeline Table */}
              <div style={STYLES.sectionCardLast}>
                <h3 style={STYLES.sectionTitle}>
                  {fmtLabel(labels.chunkTimeline, { count: convergence.timeline.length })}
                </h3>
                <div style={{ maxHeight: "320px", overflow: "auto" }}>
                  <table style={STYLES.table} data-tone-devtools-timeline="table">
                    <thead>
                      <tr>
                        <th style={STYLES.th}>{labels.colIdx}</th>
                        <th style={STYLES.th}>{labels.colChunk}</th>
                        <th style={STYLES.th}>{labels.colBytes}</th>
                        <th style={STYLES.th}>{labels.colDuration}</th>
                        <th style={STYLES.th}>{labels.colElements}</th>
                        <th style={STYLES.th}>{labels.colPatches}</th>
                        <th style={STYLES.th}>{labels.colDiags}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {convergence.timeline.slice(0, 120).map((row) => {
                        const isActiveRow =
                          replayStep !== null && row.chunkIndex === replayStep - 1;
                        return (
                          <tr
                            key={row.chunkIndex}
                            style={{
                              backgroundColor: isActiveRow
                                ? "var(--tone-bg-selected)"
                                : "transparent",
                            }}
                          >
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {row.chunkIndex}
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {JSON.stringify(row.chunkText.slice(0, 32))}
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {row.bytes}
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {row.delayMs}ms
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {row.elementCount}
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {row.patchCount}
                            </td>
                            <td style={{ ...STYLES.td, fontFamily: "var(--tone-font-mono)" }}>
                              {row.diagnosticCount}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : null}

          {/* 3. Tree Panel */}
          {activeTab === "tree" ? (
            <div
              role="tabpanel"
              id="tone-devtools-panel-tree"
              aria-labelledby="tone-devtools-tab-tree"
              data-tone-devtools-panel="tree"
              style={STYLES.panelScroll}
            >
              <div
                style={
                  selectedNodeId && Object.hasOwn(activeSpec.elements, selectedNodeId)
                    ? STYLES.sectionCard
                    : STYLES.sectionCardLast
                }
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <h3 style={STYLES.sectionTitle}>
                    {fmtLabel(labels.elementTree, {
                      count: Object.keys(activeSpec.elements ?? {}).length,
                    })}
                  </h3>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      type="button"
                      onClick={() => setCollapsedNodes(new Set())}
                      style={STYLES.chipButton(false)}
                    >
                      {labels.expandAll}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setCollapsedNodes(new Set(Object.keys(activeSpec.elements ?? {})))
                      }
                      style={STYLES.chipButton(false)}
                    >
                      {labels.collapseAll}
                    </button>
                  </div>
                </div>

                {activeSpec.root ? (
                  <ElementTreeRow
                    spec={activeSpec}
                    elementKey={activeSpec.root}
                    state={runtimeSnapshot.state as Record<string, unknown>}
                    depth={0}
                    ancestors={new Set()}
                    collapsed={collapsedNodes}
                    selectedId={selectedNodeId}
                    onToggle={handleTreeToggle}
                    onSelect={setSelectedNodeId}
                    labels={labels}
                  />
                ) : (
                  <div style={{ color: "var(--tone-ink-muted)", fontSize: "var(--tone-text-xs)" }}>
                    {labels.noRootElement}
                  </div>
                )}
              </div>

              {selectedNodeId && Object.hasOwn(activeSpec.elements, selectedNodeId) ? (
                <div style={STYLES.sectionCardLast}>
                  <h3 style={STYLES.sectionTitle}>
                    {fmtLabel(labels.selectedElement, { id: selectedNodeId })}
                  </h3>
                  <pre style={STYLES.preBlock}>
                    {JSON.stringify(activeSpec.elements[selectedNodeId], null, 2)}
                  </pre>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* 4. Validation Panel */}
          {activeTab === "validation" ? (
            <div
              role="tabpanel"
              id="tone-devtools-panel-validation"
              aria-labelledby="tone-devtools-tab-validation"
              data-tone-devtools-panel="validation"
              style={STYLES.panelScroll}
            >
              <div style={STYLES.sectionCardLast}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    flexWrap: "wrap",
                  }}
                >
                  <h3 style={STYLES.sectionTitle}>{labels.validationTitle}</h3>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <button
                      type="button"
                      data-tone-devtools-validate-form="true"
                      onClick={() => {
                        runtime.validateForm();
                        setRuntimeSnapshot(runtime.getSnapshot());
                      }}
                      style={STYLES.chipButton(false)}
                    >
                      {labels.validateFormFields}
                    </button>
                    <span
                      style={STYLES.statusBadge(
                        validationFindings.length === 0 ? "success" : "danger"
                      )}
                    >
                      {validationFindings.length === 0
                        ? labels.zeroViolations
                        : fmtLabel(labels.violationCount, { count: validationFindings.length })}
                    </span>
                  </div>
                </div>

                {validationFindings.length === 0 ? (
                  <div
                    data-tone-devtools-validation-empty="true"
                    style={{
                      padding: "12px 0",
                      borderTop: "1px solid var(--tone-border-subtle)",
                      color: "var(--tone-ink-secondary)",
                      fontSize: "var(--tone-text-xs)",
                    }}
                  >
                    {labels.allChecksPassed}
                  </div>
                ) : (
                  <div
                    data-tone-devtools-validation-list="true"
                    style={{ display: "flex", flexDirection: "column", gap: "8px" }}
                  >
                    {validationFindings.map((item) => (
                      <div
                        key={item.id}
                        data-tone-devtools-finding-code={item.code}
                        style={{
                          padding: "10px 12px",
                          borderRadius: "var(--tone-radius-sm)",
                          border: "1px solid var(--tone-danger-border)",
                          backgroundColor: "var(--tone-bg-surface)",
                          color: "var(--tone-danger-ink)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "2px",
                          fontSize: "var(--tone-text-xs)",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <strong>[{item.code}]</strong>
                          <span style={STYLES.statusBadge("neutral")}>{item.category}</span>
                          {item.elementKey ? (
                            <span style={{ fontFamily: "var(--tone-font-mono)" }}>
                              {item.elementKey}
                            </span>
                          ) : null}
                        </div>
                        <span>{item.message}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : null}

          {/* 5. Prompt & Telemetry Panel */}
          {activeTab === "prompt" ? (
            <div
              role="tabpanel"
              id="tone-devtools-panel-prompt"
              aria-labelledby="tone-devtools-tab-prompt"
              data-tone-devtools-panel="prompt"
              style={STYLES.panelScroll}
            >
              {/* Prompt Builder Controls */}
              <div style={STYLES.sectionCard}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <h3 style={STYLES.sectionTitle}>{labels.promptCompiler}</h3>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      data-tone-devtools-prompt-format="compact"
                      onClick={() => setPromptFormat("compact")}
                      style={STYLES.chipButton(promptFormat === "compact")}
                    >
                      compact
                    </button>
                    <button
                      type="button"
                      data-tone-devtools-prompt-format="verbose"
                      onClick={() => setPromptFormat("verbose")}
                      style={STYLES.chipButton(promptFormat === "verbose")}
                    >
                      verbose
                    </button>
                    <select
                      aria-label={labels.promptModeAria}
                      className="tone-mobile-no-zoom"
                      value={promptMode}
                      onChange={(e) => setPromptMode(e.target.value as "standalone" | "chat")}
                      style={STYLES.inputControl}
                    >
                      <option value="standalone">standalone</option>
                      <option value="chat">chat</option>
                    </select>
                  </div>
                </div>

                {/* Group Checkboxes */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {ALL_COMPONENT_CATEGORIES.map((group) => {
                    const count = groupCounts[group];
                    const checked = selectedGroups.includes(group);
                    return (
                      <label
                        key={group}
                        style={{
                          ...STYLES.chipButton(checked),
                          opacity: count === 0 ? 0.55 : 1,
                        }}
                      >
                        <input
                          type="checkbox"
                          data-tone-devtools-group={group}
                          checked={checked}
                          onChange={() => toggleGroup(group)}
                          style={{ margin: 0 }}
                        />
                        <span>
                          {group} ({count})
                        </span>
                      </label>
                    );
                  })}
                </div>

                {/* Token & Savings Metrics */}
                <div
                  data-tone-devtools-prompt-metrics="true"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
                    gap: "12px",
                  }}
                >
                  <div style={STYLES.metricCell}>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}
                    >
                      {labels.characters}
                    </div>
                    <div
                      data-tone-devtools-prompt-chars="value"
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontWeight: "var(--tone-weight-semibold)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {promptAnalysis.chars}
                    </div>
                  </div>
                  <div style={STYLES.metricCell}>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}
                    >
                      {labels.estTokens}
                    </div>
                    <div
                      data-tone-devtools-prompt-tokens="value"
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontWeight: "var(--tone-weight-semibold)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {promptAnalysis.tokens}
                    </div>
                  </div>
                  <div style={STYLES.metricCell}>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}
                    >
                      {labels.savingsVsVerbose}
                    </div>
                    <div
                      data-tone-devtools-prompt-savings="value"
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontWeight: "var(--tone-weight-semibold)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {promptAnalysis.savingsPct}%
                    </div>
                  </div>
                </div>

                <pre
                  data-tone-devtools-prompt-output="true"
                  style={{ ...STYLES.preBlock, maxHeight: "200px", overflow: "auto" }}
                >
                  {promptAnalysis.generated}
                </pre>
              </div>

              {/* Local EventBus Telemetry Card */}
              <div style={STYLES.sectionCardLast} data-tone-devtools-telemetry="card">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                  }}
                >
                  <h3 style={STYLES.sectionTitle}>{labels.localTelemetry}</h3>
                  <button
                    type="button"
                    onClick={() => {
                      eventBus.clearHistory();
                      setTelemetryStats(eventBus.getStats());
                    }}
                    style={STYLES.chipButton(false)}
                  >
                    {labels.clearHistory}
                  </button>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
                    gap: "12px",
                  }}
                >
                  <div style={STYLES.metricCell}>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}
                    >
                      {labels.avgTtft}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {telemetryStats.avgTtftMs !== null
                        ? `${Math.round(telemetryStats.avgTtftMs)}ms`
                        : "—"}
                    </div>
                  </div>
                  <div style={STYLES.metricCell}>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}
                    >
                      {labels.avgDuration}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {telemetryStats.avgDurationMs !== null
                        ? `${Math.round(telemetryStats.avgDurationMs)}ms`
                        : "—"}
                    </div>
                  </div>
                  <div style={STYLES.metricCell}>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}
                    >
                      {labels.errorsStreamRender}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {telemetryStats.totalStreamErrors} / {telemetryStats.totalRenderErrors}
                    </div>
                  </div>
                  <div style={STYLES.metricCell}>
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}
                    >
                      {labels.actionsApprovals}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {totalActionCount} ({telemetryStats.approvalsApproved} ok /{" "}
                      {telemetryStats.approvalsRejected} no)
                    </div>
                  </div>
                </div>

                {/* Component Usage Distribution Bars */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <div style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-muted)" }}>
                    {fmtLabel(labels.componentUsage, {
                      source: componentUsageEntries.fromBus
                        ? labels.sourceEventBus
                        : labels.sourceActiveSpec,
                    })}
                  </div>
                  {componentUsageEntries.entries.length === 0 ? (
                    <div
                      style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-ink-faint)" }}
                    >
                      {labels.noComponentsYet}
                    </div>
                  ) : (
                    componentUsageEntries.entries.map(([compName, count]) => {
                      const pct = Math.max(
                        8,
                        Math.round((count / componentUsageEntries.maxVal) * 100)
                      );
                      return (
                        <div
                          key={compName}
                          data-tone-devtools-usage-bar={compName}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "110px 1fr 28px",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "var(--tone-text-xs)",
                          }}
                        >
                          <span style={{ fontFamily: "var(--tone-font-mono)" }}>{compName}</span>
                          <div
                            style={{
                              height: "8px",
                              ...TONE_CAPSULE_GEOMETRY,
                              backgroundColor: "var(--tone-bg-muted)",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${pct}%`,
                                height: "100%",
                                ...TONE_INHERIT_GEOMETRY,
                                backgroundColor: "var(--tone-primary)",
                                transition: "width var(--tone-dur-control) var(--tone-ease-out)",
                              }}
                            />
                          </div>
                          <span
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              textAlign: "end",
                              color: "var(--tone-ink-secondary)",
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {count}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
