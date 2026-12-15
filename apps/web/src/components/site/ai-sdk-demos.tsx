import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import {
  createToneGenUIEventBus,
  DEFAULT_TONE_DEVTOOLS_PRESETS,
  toneCatalog,
  ToneGenUIDevtools,
  toneRegistry,
  ToneSpecRenderer,
  type ToneActionHandler,
  type ToneDevtoolsPreset,
  type ToneDevtoolsRenderPreviewProps,
  type ToneSpec,
  type ToneSpecSurfaceSnapshot,
} from "@tone-ui/json-render";
import { createToneAgent } from "@tone-ui/sdk/agent";
import {
  PICKER_REACT_TAGS,
  TonePickerPrimitive,
  type TonePickerOption,
} from "@tone-ui/sdk/primitives";
import { createReactParts, useToneAgent } from "@tone-ui/sdk/react";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight, Bot, Check, ChevronDown, ShieldCheck, Terminal } from "lucide-react";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";

function formatScalar(val: unknown): string {
  if (typeof val === "string") return val;
  if (typeof val === "number" || typeof val === "boolean") return String(val);
  if (val === null || val === undefined) return "";
  return JSON.stringify(val);
}

const SdkPicker = createReactParts(TonePickerPrimitive, PICKER_REACT_TAGS);

const PICKER_OPTIONS: readonly TonePickerOption[] = [
  { value: "obsidian", label: "Obsidian" },
  { value: "terracotta", label: "Terracotta" },
  { value: "cobalt", label: "Cobalt" },
  { value: "forest", label: "Forest" },
];

type PackageTab = "sdk" | "json-render";

function SdkPickerInner() {
  const { state } = SdkPicker.usePrimitive();

  return (
    <div className="relative">
      <SdkPicker.Trigger
        data-testid="sdk-picker-trigger"
        className="tone-focus tone-pressable flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3 text-[14px] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-control)] hover:bg-[var(--tone-bg-hover)]"
      >
        <SdkPicker.Value data-testid="sdk-picker-value" className="truncate font-medium" />
        <ChevronDown
          aria-hidden="true"
          className={`size-4 shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] ${
            state.open ? "rotate-180" : ""
          }`}
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </SdkPicker.Trigger>

      <SdkPicker.Content
        data-testid="sdk-picker-content"
        className="absolute top-[calc(100%+6px)] right-0 left-0 z-[var(--tone-z-popover)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] p-1.5 shadow-[var(--tone-shadow-popover)]"
      >
        <SdkPicker.List data-testid="sdk-picker-list" className="flex flex-col gap-0.5">
          {state.filteredOptions.map((opt) => {
            const isSelected = state.selected.includes(opt.value);
            const isHighlighted = state.highlightedValue === opt.value;
            return (
              <SdkPicker.Option
                key={opt.value}
                slotParams={{ value: opt.value }}
                data-testid={`sdk-picker-option-${opt.value}`}
                className={`flex cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-2.5 py-2 text-[14px] transition-colors duration-[var(--tone-dur-micro)] ${
                  isHighlighted
                    ? "bg-[var(--tone-bg-hover)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)]"
                } ${isSelected ? "font-medium text-[var(--tone-ink)]" : "font-normal"}`}
              >
                <span>{opt.label}</span>
                {isSelected ? (
                  <Check
                    aria-hidden="true"
                    className="size-3.5 text-[var(--tone-accent)]"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                ) : null}
              </SdkPicker.Option>
            );
          })}
        </SdkPicker.List>
      </SdkPicker.Content>
    </div>
  );
}

function LiveSdkDemoCard({ isZh }: { isZh: boolean }) {
  const [agent] = React.useState(() => createToneAgent());
  const { snapshot, act } = useToneAgent(agent);

  const pickerOptions = React.useMemo(
    () => ({
      label: isZh ? "Tone 主题色选择器" : "Tone accent picker",
      options: PICKER_OPTIONS,
      defaultSelected: ["obsidian"] as readonly string[],
      placeholder: isZh ? "选择主题色" : "Select accent",
    }),
    [isZh]
  );

  const pickerNode = snapshot.find((n) => n.ref === "accent-picker");
  const currentValue = Array.isArray(pickerNode?.value)
    ? formatScalar(pickerNode.value[0])
    : formatScalar(pickerNode?.value);
  const nextAgentTarget = currentValue === "cobalt" ? "forest" : "cobalt";

  const handleAgentAct = () => {
    act({
      source: "agent",
      steps: [
        {
          ref: "accent-picker",
          action: "select",
          args: { value: nextAgentTarget },
        },
      ],
    });
  };

  const compactSnapshot = pickerNode
    ? {
        ref: pickerNode.ref,
        primitive: pickerNode.primitive,
        status: pickerNode.status,
        value: pickerNode.value,
        displayValue: pickerNode.displayValue,
        rootState: pickerNode.dom.rootState,
      }
    : null;

  return (
    <div
      data-testid="sdk-live-demo"
      className="flex flex-col gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          @tone-ui/sdk
        </h3>
        <ToneBadge tone="neutral">{isZh ? "键盘 + Agent 桥" : "Keyboard + Agent Bridge"}</ToneBadge>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <SdkPicker.Root
            options={pickerOptions}
            agent={agent}
            agentRef="accent-picker"
            agentLabel={isZh ? "主题色选择器" : "Accent Picker"}
          >
            <SdkPickerInner />
          </SdkPicker.Root>
        </div>

        <ToneButton
          variant="secondary"
          size="sm"
          data-testid="sdk-agent-select-btn"
          onClick={handleAgentAct}
          className="shrink-0"
        >
          <Bot className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          <span>
            {isZh
              ? `Agent 选中 ${nextAgentTarget === "cobalt" ? "Cobalt" : "Forest"}`
              : `Agent select ${nextAgentTarget === "cobalt" ? "Cobalt" : "Forest"}`}
          </span>
        </ToneButton>
      </div>

      <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3.5 py-3">
        <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--tone-ink-muted)]">
          <code className="font-mono">agent.snapshot()</code>
          <span className="tone-tabular font-sans" data-testid="sdk-agent-selected-readout">
            {pickerNode?.displayValue ?? "Obsidian"}
          </span>
        </div>
        <pre
          data-testid="sdk-agent-snapshot"
          className="tone-no-scrollbar mt-2 overflow-x-auto font-mono text-[12.5px] leading-[1.6] text-[var(--tone-ink)]"
        >
          {JSON.stringify(compactSnapshot, null, 2)}
        </pre>
      </div>
    </div>
  );
}

function LiveJsonRenderDemoCard({ isZh }: { isZh: boolean }) {
  const [watchEvent, setWatchEvent] = React.useState<{
    count: number;
    field: string;
    value: string;
  }>({
    count: 0,
    field: "idle",
    value: "v1.0-rc1",
  });

  const demoSpec = React.useMemo<ToneSpec>(
    () => ({
      root: "release-stack",
      state: {
        releaseName: "v1.0-rc1",
        canaryEnabled: false,
      },
      elements: {
        "release-stack": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["status-row", "release-input", "canary-switch", "canary-alert"],
        },
        "status-row": {
          type: "Stack",
          props: {
            direction: "horizontal",
            align: "center",
            justify: "between",
            wrap: true,
            gap: "sm",
          },
          children: ["release-summary", "release-badge"],
        },
        "release-summary": {
          type: "Text",
          props: {
            variant: "body",
            content: {
              $template: isZh ? "当前版本：${/releaseName}" : "Release: ${/releaseName}",
            },
          },
        },
        "release-badge": {
          type: "Badge",
          props: {
            icon: "link",
            tone: {
              $cond: { $state: "/canaryEnabled" },
              $then: "success",
              $else: "neutral",
            },
            label: {
              $cond: { $state: "/canaryEnabled" },
              $then: isZh ? "灰度已开启" : "Canary live",
              $else: isZh ? "标准发布" : "Standard",
            },
          },
        },
        "release-input": {
          type: "Input",
          props: {
            label: isZh ? "版本标识" : "Release tag",
            name: "releaseName",
            placeholder: "v1.0-rc1",
            value: { $bindState: "/releaseName" },
          },
          watch: {
            "/releaseName": {
              action: "trackChange",
              params: {
                field: "releaseName",
                value: { $state: "/releaseName" },
              },
            },
          },
        },
        "canary-switch": {
          type: "Switch",
          props: {
            label: isZh ? "启用灰度流量" : "Enable canary rollout",
            checked: { $bindState: "/canaryEnabled" },
          },
          watch: {
            "/canaryEnabled": {
              action: "trackChange",
              params: {
                field: "canaryEnabled",
                value: { $state: "/canaryEnabled" },
              },
            },
          },
        },
        "canary-alert": {
          type: "Alert",
          props: {
            tone: "info",
            title: isZh ? "灰度策略生效" : "Canary guard active",
            message: {
              $template: isZh
                ? "版本 ${/releaseName} 将优先承接 10% 流量。"
                : "Release ${/releaseName} routes 10% traffic first.",
            },
          },
          visible: { $state: "/canaryEnabled", eq: true },
        },
      },
    }),
    [isZh]
  );

  const actionHandlers = React.useMemo<Readonly<Record<string, ToneActionHandler>>>(
    () => ({
      trackChange: (params) => {
        const field = typeof params.field === "string" ? params.field : "state";
        const val = formatScalar(params.value);
        setWatchEvent((prev) => ({
          count: prev.count + 1,
          field,
          value: val,
        }));
      },
    }),
    []
  );

  return (
    <div
      data-testid="json-render-live-demo"
      className="flex flex-col gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          @tone-ui/json-render
        </h3>
        <ToneBadge
          data-testid="json-render-watch-badge"
          tone={watchEvent.count > 0 ? "ai" : "neutral"}
        >
          <span className="tone-tabular font-sans">
            {watchEvent.count === 0
              ? isZh
                ? "watch: 等待变更"
                : "watch: idle"
              : `watch #${watchEvent.count} · ${watchEvent.field}=${watchEvent.value}`}
          </span>
        </ToneBadge>
      </div>

      <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-4">
        <ToneSpecRenderer spec={demoSpec} registry={toneRegistry} actionHandlers={actionHandlers} />
      </div>
    </div>
  );
}

const DASHBOARD_58_PRESET: ToneDevtoolsPreset = {
  id: "catalog-58-dashboard",
  label: "58-Comp Dashboard",
  format: "json",
  description: "Real Tone KpiCard, BarChart, BreakdownBar, and declarative Tabs slot routing.",
  source: JSON.stringify(
    {
      root: "dash-stack",
      state: {
        activeView: "metrics",
        owner: "ops@tonenote.dev",
      },
      elements: {
        "dash-stack": {
          type: "Stack",
          props: { direction: "vertical", gap: "md" },
          children: ["kpi-row", "dash-tabs"],
        },
        "kpi-row": {
          type: "Stack",
          props: { direction: "horizontal", gap: "sm", wrap: true },
          children: ["kpi-tokens", "kpi-components"],
        },
        "kpi-tokens": {
          type: "KpiCard",
          props: {
            label: "Compact Prompt Reduction",
            value: 68.6,
            suffix: "%",
            decimals: 1,
            delta: "+4.2%",
            deltaTone: "success",
            comparison: "vs verbose JSON schema",
          },
        },
        "kpi-components": {
          type: "KpiCard",
          props: {
            label: "Catalog Coverage",
            value: 58,
            suffix: " comps",
            delta: "8 groups",
            deltaTone: "neutral",
            comparison: "React / Vue / Native",
          },
        },
        "dash-tabs": {
          type: "Tabs",
          props: {
            ariaLabel: "Dashboard views",
            value: { $bindState: "/activeView" },
            items: [
              { value: "metrics", label: "Throughput" },
              { value: "budget", label: "Prompt Budget" },
            ],
          },
          children: ["panel-metrics", "panel-budget"],
        },
        "panel-metrics": {
          type: "BarChart",
          slot: "metrics",
          props: {
            ariaLabel: "Prompt token footprint by preset",
            height: 180,
            showGrid: true,
            labels: ["Core 26", "Charts", "AI", "Full 58"],
            series: [
              {
                id: "compact",
                label: "Compact tokens",
                data: [2176, 1557, 1719, 5207],
              },
            ],
          },
        },
        "panel-budget": {
          type: "BreakdownBar",
          slot: "budget",
          props: {
            title: "Component Category Distribution",
            showTotal: true,
            showLegend: true,
            showPercent: true,
            segments: [
              { id: "charts", label: "Charts", value: 11 },
              { id: "feedback", label: "Feedback", value: 10 },
              { id: "input", label: "Input", value: 9 },
              { id: "ai", label: "AI", value: 9 },
              { id: "other", label: "Layout / Data / Nav / Overlay", value: 19 },
            ],
          },
        },
      },
    },
    null,
    2
  ),
};

const SITE_DEVTOOLS_PRESETS: readonly ToneDevtoolsPreset[] = [
  DEFAULT_TONE_DEVTOOLS_PRESETS[0]!,
  DASHBOARD_58_PRESET,
  DEFAULT_TONE_DEVTOOLS_PRESETS[1]!,
  DEFAULT_TONE_DEVTOOLS_PRESETS[2]!,
];

function LiveGenUIDevtoolsSection({ isZh }: { isZh: boolean }) {
  const [eventBus] = React.useState(() => createToneGenUIEventBus());
  const [devtoolsAgent] = React.useState(() =>
    createToneAgent({ requireApprovalForRisks: ["destructive"] })
  );
  const { snapshot, act, pendingApprovals, approve, reject } = useToneAgent(devtoolsAgent);
  const [webMcpNotice, setWebMcpNotice] = React.useState<string>("");

  const surfaceNode = snapshot.find((entry) => entry.ref === "devtools-surface");
  const surfaceValue = (surfaceNode?.value ?? null) as ToneSpecSurfaceSnapshot | null;
  const bindableFields = surfaceValue?.bindableFields ?? [];
  const declaredActions = surfaceValue?.actions ?? [];

  const handleWebMcpMutateField = () => {
    const firstStringField = bindableFields.find(
      (field) => typeof field.value === "string" || field.value === undefined
    );
    const targetPath = firstStringField?.statePath ?? "/form/email";
    const currentStr =
      typeof firstStringField?.value === "string" ? firstStringField.value : "ops@tonenote.dev";
    const nextValue =
      targetPath === "/activeView"
        ? currentStr === "metrics"
          ? "budget"
          : "metrics"
        : currentStr === "agent@tonenote.dev"
          ? "ops@tonenote.dev"
          : "agent@tonenote.dev";

    const result = act({
      source: "agent",
      steps: [
        {
          ref: "devtools-surface",
          action: "setField",
          args: { statePath: targetPath, value: nextValue },
        },
      ],
    });
    const first = result.results[0];
    setWebMcpNotice(
      first?.status === "executed"
        ? `setField(${targetPath}) -> ${nextValue}`
        : (first?.error ?? (isZh ? "当前预设无可写绑定字段" : "No bound field in current preset"))
    );
  };

  const handleWebMcpValidate = () => {
    const result = act({
      source: "agent",
      steps: [{ ref: "devtools-surface", action: "validateForm", args: {} }],
    });
    const first = result.results[0];
    const data = first?.output as { valid?: boolean; errors?: unknown[] } | undefined;
    if (first?.status === "executed" && data) {
      setWebMcpNotice(
        data.valid
          ? isZh
            ? "validateForm: 通过（0 项错误）"
            : "validateForm: valid (0 errors)"
          : isZh
            ? `validateForm: 拦截 ${data.errors?.length ?? 1} 项错误`
            : `validateForm: blocked (${data.errors?.length ?? 1} error)`
      );
    } else {
      setWebMcpNotice(first?.error ?? "validateForm: unavailable");
    }
  };

  const renderRealPreview = React.useCallback(
    (preview: ToneDevtoolsRenderPreviewProps) => (
      <ToneSpecRenderer
        spec={preview.spec}
        registry={toneRegistry}
        isStreaming={preview.isStreaming}
        actionHandlers={preview.actionHandlers}
        onApprovalRequired={preview.onApprovalRequired}
        onStateChange={preview.onStateChange}
        eventBus={preview.eventBus}
        agent={devtoolsAgent}
        agentRef="devtools-surface"
        agentLabel={isZh ? "GenUI 离线演练画布" : "GenUI Offline Playground"}
      />
    ),
    [devtoolsAgent, isZh]
  );

  return (
    <div data-testid="genui-devtools-live-demo" className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <h3 className="text-[15px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
            {isZh ? "离线 GenUI DevTools 演练台" : "Offline GenUI DevTools"}
          </h3>
          <ToneBadge tone="neutral">
            <span className="tone-tabular font-sans">
              {Object.keys(toneCatalog.components).length} {isZh ? "真实组件" : "components"}
            </span>
          </ToneBadge>
        </div>

        <ToneBadge tone="info">
          {isZh ? "100% 离线 · 零 CDN · WebMCP 联动" : "100% Offline · WebMCP"}
        </ToneBadge>
      </div>

      {/* Live W3C WebMCP Surface Bridge Bar */}
      <div
        data-testid="genui-webmcp-bridge"
        className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2.5 text-[13px] text-[var(--tone-ink-secondary)]">
          <Terminal
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <code className="font-mono text-[12.5px] text-[var(--tone-ink)]">devtools-surface</code>
          <span className="tone-tabular font-sans text-[var(--tone-ink-muted)]">
            {isZh
              ? `${bindableFields.length} 绑定字段 · ${declaredActions.length} 动作`
              : `${bindableFields.length} bound · ${declaredActions.length} actions`}
          </span>
          {webMcpNotice ? (
            <code
              data-testid="genui-webmcp-notice"
              className="truncate font-mono text-[12.5px] text-[var(--tone-ink)]"
            >
              {webMcpNotice}
            </code>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToneButton
            variant="secondary"
            size="sm"
            data-testid="genui-webmcp-setfield-btn"
            onClick={handleWebMcpMutateField}
          >
            <Bot className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            <span>{isZh ? "WebMCP 写入字段" : "WebMCP setField"}</span>
          </ToneButton>

          <ToneButton
            variant="secondary"
            size="sm"
            data-testid="genui-webmcp-validate-btn"
            onClick={handleWebMcpValidate}
          >
            <ShieldCheck
              className="size-3.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
              aria-hidden="true"
            />
            <span>{isZh ? "校验表单" : "Validate"}</span>
          </ToneButton>
        </div>
      </div>

      {pendingApprovals.length > 0 ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-danger-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 text-[13px]">
          <span className="font-medium text-[var(--tone-danger-ink)]">
            {isZh
              ? `WebMCP 高危审批挂起：${pendingApprovals[0]!.action}`
              : `WebMCP approval pending: ${pendingApprovals[0]!.action}`}
          </span>
          <div className="flex items-center gap-2">
            <ToneButton
              size="sm"
              variant="primary"
              onClick={() => approve(pendingApprovals[0]!.approvalId)}
            >
              {isZh ? "批准执行" : "Approve"}
            </ToneButton>
            <ToneButton
              size="sm"
              variant="secondary"
              onClick={() => reject(pendingApprovals[0]!.approvalId)}
            >
              {isZh ? "拒绝" : "Reject"}
            </ToneButton>
          </div>
        </div>
      ) : null}

      <ToneGenUIDevtools
        catalog={toneCatalog}
        presets={SITE_DEVTOOLS_PRESETS}
        eventBus={eventBus}
        renderPreview={renderRealPreview}
        title={isZh ? "Tone GenUI DevTools" : "Tone GenUI DevTools"}
      />
    </div>
  );
}

export function AiSdkDemos({ locale, origin }: { locale: Locale; origin: string }) {
  const isZh = locale === "zh";
  const [pkgTab, setPkgTab] = React.useState<PackageTab>("sdk");

  const packageTabs: Record<
    PackageTab,
    { label: string; cmd: string; links: ReadonlyArray<{ label: string; url: string }> }
  > = {
    sdk: {
      label: "@tone-ui/sdk",
      cmd: `npx shadcn@latest add ${origin}/r/tone/sdk.json`,
      links: [
        { label: "tone-sdk.js", url: `${origin}/packs/tone/tone-sdk.js` },
        { label: "sdk.json", url: `${origin}/r/tone/sdk.json` },
      ],
    },
    "json-render": {
      label: "@tone-ui/json-render",
      cmd: `npx shadcn@latest add ${origin}/r/tone/json-render.json`,
      links: [
        { label: "catalog.json", url: `${origin}/r/tone/catalog.json` },
        { label: "a2ui-catalog.json", url: `${origin}/r/tone/a2ui-catalog.json` },
        { label: "openui-library.json", url: `${origin}/r/tone/openui-library.json` },
        { label: "json-render.json", url: `${origin}/r/tone/json-render.json` },
      ],
    },
  };
  const activePkg = packageTabs[pkgTab];

  return (
    <section id="sdk-runtime-section" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {isZh ? "Runtime SDK 与生成式界面" : "Runtime SDK & Generative UI"}
        </h2>

        <ToneSegmentedControl<PackageTab>
          ariaLabel={isZh ? "SDK 安装包" : "SDK package"}
          size="sm"
          value={pkgTab}
          onChange={setPkgTab}
          options={(["sdk", "json-render"] as const).map((tabId) => ({
            value: tabId,
            label: <span className="font-mono">{packageTabs[tabId].label}</span>,
          }))}
        />
      </div>

      {/* Install Command + Artifact Links */}
      <div className="mt-4 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-2">
          <div className="flex flex-wrap items-center gap-3">
            {activePkg.links.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[13px] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
              </a>
            ))}
          </div>
          <SiteCopyButton text={activePkg.cmd} locale={locale} />
        </div>

        <div className="flex min-w-0 items-baseline gap-3 px-4 py-3.5">
          <span
            aria-hidden="true"
            className="font-mono text-[13.5px] text-[var(--tone-ink-faint)] select-none"
          >
            $
          </span>
          <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13.5px] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
            {activePkg.cmd}
          </code>
        </div>
      </div>

      {/* Live Interactive Runtime Demos */}
      <div className="mt-5 grid gap-5">
        <LiveSdkDemoCard isZh={isZh} />
        <LiveJsonRenderDemoCard isZh={isZh} />
        <LiveGenUIDevtoolsSection isZh={isZh} />
      </div>
    </section>
  );
}
