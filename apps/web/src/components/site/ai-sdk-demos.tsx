import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionTransition } from "@registry/systems/brands/tone/modules/portal";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  toneRegistry,
  ToneSpecRenderer,
  type ToneActionHandler,
  type ToneSpec,
} from "@tone-ui/json-render";
import { createToneAgent } from "@tone-ui/sdk/agent";
import {
  PICKER_REACT_TAGS,
  TonePickerPrimitive,
  type TonePickerOption,
} from "@tone-ui/sdk/primitives";
import { createReactParts, useToneAgent } from "@tone-ui/sdk/react";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight, Bot, Check, ChevronDown } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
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
        <ToneBadge tone="neutral" variant="soft">
          {isZh ? "键盘 + Agent 桥" : "Keyboard + Agent Bridge"}
        </ToneBadge>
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
          variant="outline"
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
    value: "v12.0-rc1",
  });

  const demoSpec = React.useMemo<ToneSpec>(
    () => ({
      root: "release-stack",
      state: {
        releaseName: "v12.0-rc1",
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
            dot: true,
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
            placeholder: "v12.0-rc1",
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
          variant="soft"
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

export function AiSdkDemos({ locale, origin }: { locale: Locale; origin: string }) {
  const isZh = locale === "zh";
  const [pkgTab, setPkgTab] = React.useState<PackageTab>("sdk");
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const groupId = React.useId();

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

        <LayoutGroup id={`ai-sdk-pkg-${groupId}`}>
          <div
            role="tablist"
            aria-label={isZh ? "SDK 安装包" : "SDK package"}
            className="inline-flex items-center gap-1"
          >
            {(["sdk", "json-render"] as const).map((tabId) => {
              const active = pkgTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPkgTab(tabId)}
                  className={`tone-touch-target tone-focus tone-pressable relative inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2.5 font-mono text-[13.5px] whitespace-nowrap ${
                    active
                      ? "font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="ai-sdk-pkg-pill"
                      transition={pillTransition}
                      style={{ borderRadius: 6 }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[var(--tone-bg-stage)]"
                    />
                  ) : null}
                  <span className="relative z-10">{packageTabs[tabId].label}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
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
      </div>
    </section>
  );
}
