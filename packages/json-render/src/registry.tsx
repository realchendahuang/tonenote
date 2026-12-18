import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Clock,
  Cpu,
  Info,
  Link2,
  Pause,
  ShieldCheck,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import * as React from "react";
import { ToneStreamMarkdown } from "../../../registry/systems/brands/tone/modules/ai-stream.tsx";
import {
  ToneAgentPlanCard,
  ToneContextTray,
  ToneDiffViewer,
  ToneReasoningPanel,
  ToneSourcesBar,
  ToneTokenMeter,
  ToneToolCallCard,
} from "../../../registry/systems/brands/tone/modules/ai.tsx";
import { ToneAvatar } from "../../../registry/systems/brands/tone/modules/avatar.tsx";
import {
  ToneBarChart,
  ToneBreakdownBar,
  ToneChartCard,
  ToneComboChart,
  ToneDonutChart,
  ToneFunnelChart,
  ToneHeatmapGrid,
  ToneLineAreaChart,
  ToneMatrixHeatmap,
  ToneRadialGauge,
  ToneSparkline,
} from "../../../registry/systems/brands/tone/modules/charts.tsx";
import { toneCn } from "../../../registry/systems/brands/tone/modules/cn.ts";
import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "../../../registry/systems/brands/tone/modules/data-grid.tsx";
import { ToneAccordion } from "../../../registry/systems/brands/tone/modules/ui/accordion.tsx";
import { ToneAlert } from "../../../registry/systems/brands/tone/modules/ui/alert.tsx";
import { ToneApprovalCard } from "../../../registry/systems/brands/tone/modules/ui/approval-card.tsx";
import { ToneBadge } from "../../../registry/systems/brands/tone/modules/ui/badge.tsx";
import { ToneBanner } from "../../../registry/systems/brands/tone/modules/ui/banner.tsx";
import { ToneBreadcrumb } from "../../../registry/systems/brands/tone/modules/ui/breadcrumb.tsx";
import { ToneButton } from "../../../registry/systems/brands/tone/modules/ui/button.tsx";
import { ToneCallout } from "../../../registry/systems/brands/tone/modules/ui/callout.tsx";
import {
  ToneCard,
  ToneCardContent,
  ToneCardDescription,
  ToneCardHeader,
  ToneCardTitle,
} from "../../../registry/systems/brands/tone/modules/ui/card.tsx";
import { ToneCheckbox } from "../../../registry/systems/brands/tone/modules/ui/checkbox.tsx";
import { ToneCodeBlock } from "../../../registry/systems/brands/tone/modules/ui/code-block.tsx";
import { ToneCollapsible } from "../../../registry/systems/brands/tone/modules/ui/collapsible.tsx";
import { ToneColorPicker } from "../../../registry/systems/brands/tone/modules/ui/color-picker.tsx";
import { ToneConfirmDialog } from "../../../registry/systems/brands/tone/modules/ui/confirm-dialog.tsx";
import {
  ToneDataTable,
  type ToneDataTableColumn,
} from "../../../registry/systems/brands/tone/modules/ui/data-table.tsx";
import { ToneDialog } from "../../../registry/systems/brands/tone/modules/ui/dialog.tsx";
import { ToneDrawer } from "../../../registry/systems/brands/tone/modules/ui/drawer.tsx";
import { ToneInput } from "../../../registry/systems/brands/tone/modules/ui/input.tsx";
import { ToneKbd } from "../../../registry/systems/brands/tone/modules/ui/kbd.tsx";
import { ToneKpiCard } from "../../../registry/systems/brands/tone/modules/ui/kpi-card.tsx";
import { ToneLabel } from "../../../registry/systems/brands/tone/modules/ui/label.tsx";
import { ToneMeter } from "../../../registry/systems/brands/tone/modules/ui/meter.tsx";
import { ToneProgress } from "../../../registry/systems/brands/tone/modules/ui/progress.tsx";
import { ToneSegmentedControl } from "../../../registry/systems/brands/tone/modules/ui/segmented-control.tsx";
import { ToneSelect } from "../../../registry/systems/brands/tone/modules/ui/select.tsx";
import { ToneSeparator } from "../../../registry/systems/brands/tone/modules/ui/separator.tsx";
import { ToneSheet } from "../../../registry/systems/brands/tone/modules/ui/sheet.tsx";
import { ToneSkeleton } from "../../../registry/systems/brands/tone/modules/ui/skeleton.tsx";
import {
  ToneSlider,
  type ToneSliderValue,
} from "../../../registry/systems/brands/tone/modules/ui/slider.tsx";
import { ToneStatusView } from "../../../registry/systems/brands/tone/modules/ui/status-view.tsx";
import { ToneSwitch } from "../../../registry/systems/brands/tone/modules/ui/switch.tsx";
import { ToneTabPanel, ToneTabs } from "../../../registry/systems/brands/tone/modules/ui/tabs.tsx";
import { ToneTextarea } from "../../../registry/systems/brands/tone/modules/ui/textarea.tsx";
import { ToneTimeline } from "../../../registry/systems/brands/tone/modules/ui/timeline.tsx";
import { ToneToolTrace } from "../../../registry/systems/brands/tone/modules/ui/tool-trace.tsx";
import {
  toneCatalog,
  toneCoreCatalog,
  type DefaultToneCatalog,
  type InferToneComponentProps,
  type ToneCatalog,
} from "./catalog.ts";
import {
  isForbiddenObjectKey,
  normalizeSafeCatalogUrl,
  type ToneFormValidationResult,
} from "./core/index.ts";

export interface ToneComponentRenderContext<TProps = Record<string, unknown>> {
  readonly props: TProps;
  readonly children?: React.ReactNode;
  /** Children grouped by child `element.slot` (e.g. Tabs declarative panel routing). */
  readonly slottedChildren?: Readonly<Record<string, readonly React.ReactNode[]>>;
  /** Children that did not specify an explicit `slot`. */
  readonly unslottedChildren?: readonly React.ReactNode[];
  readonly bindings: Readonly<Record<string, (nextValue: unknown) => void>>;
  readonly emit: (eventName: string, eventPayload?: Record<string, unknown>) => void;
  readonly elementKey: string;
  /** Unique rendered instance key (distinguishes items inside `$repeat`). */
  readonly instanceKey?: string;
  /** Optional named slot declared on this element. */
  readonly slot?: string;
  /** Active field-level validation error message from runtime `validateForm()`. */
  readonly fieldError?: string;
  /** Triggers runtime form validation scoped to `scopeElementKey` (or whole tree). */
  readonly validateForm?: (scopeElementKey?: string) => ToneFormValidationResult;
  /** Clears validation errors for a specific field or all fields. */
  readonly clearFieldErrors?: (fieldKey?: string) => void;
  /** Read-only snapshot of live state (used by Form submit events). */
  readonly state?: Readonly<Record<string, unknown>>;
}

export type ToneComponentImplementation<TProps = Record<string, unknown>> = React.ComponentType<
  ToneComponentRenderContext<TProps>
>;

export type ToneRegistryImplementations<TCatalog extends ToneCatalog> = {
  readonly [K in keyof TCatalog["components"]]: ToneComponentImplementation<
    InferToneComponentProps<TCatalog, K>
  >;
};

export interface ToneRegistry<TCatalog extends ToneCatalog = ToneCatalog> {
  readonly catalog: TCatalog;
  readonly components: Readonly<Record<string, ToneComponentImplementation>>;
  get(componentType: string): ToneComponentImplementation | undefined;
}

/**
 * Binds a `ToneCatalog` to concrete React component implementations, ensuring
 * every catalog entry has a real renderer and rejecting out-of-catalog keys.
 */
export function createToneRegistry<TCatalog extends ToneCatalog>(
  catalog: TCatalog,
  implementations: ToneRegistryImplementations<TCatalog>
): ToneRegistry<TCatalog> {
  const implRecord = implementations as Record<string, ToneComponentImplementation>;

  for (const key of Object.keys(implRecord)) {
    if (!catalog.hasComponent(key)) {
      throw new Error(`Registry component "${key}" is not declared in catalog "${catalog.name}".`);
    }
  }

  for (const key of Object.keys(catalog.components)) {
    if (typeof implRecord[key] !== "function") {
      throw new Error(
        `Catalog component "${key}" is missing a React implementation in registry for "${catalog.name}".`
      );
    }
  }

  const frozenComponents = Object.freeze({ ...implRecord });

  return Object.freeze({
    catalog,
    components: frozenComponents,
    get(componentType: string): ToneComponentImplementation | undefined {
      if (!Object.prototype.hasOwnProperty.call(frozenComponents, componentType)) {
        return undefined;
      }
      return frozenComponents[componentType];
    },
  });
}

// ── Shared Adapter Helpers ───────────────────────────────────────────────────

const SAFE_TONE_COLOR_VAR_RE = /^var\(--tone-[a-z0-9-]+\)$/i;

function sanitizeToneColorVar(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return SAFE_TONE_COLOR_VAR_RE.test(trimmed) ? trimmed : undefined;
}

function sanitizeAdapterUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  return normalizeSafeCatalogUrl(raw);
}

function readSafeRowCell(
  row: Readonly<Record<string, string | number | boolean | null>>,
  key: string
): string | number | boolean | null | undefined {
  if (isForbiddenObjectKey(key)) return undefined;
  return Object.hasOwn(row, key) ? row[key] : undefined;
}

function formatCellDisplay(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  if (typeof value === "boolean") return value ? "true" : "false";
  return JSON.stringify(value) ?? "—";
}

function FieldErrorMessage({ error }: { readonly error?: string }) {
  if (!error) return null;
  return (
    <p
      role="alert"
      data-slot="tone-field-error"
      className="mt-1 text-[length:var(--tone-text-xs)] text-[var(--tone-danger-ink)]"
    >
      {error}
    </p>
  );
}

// ── Layout & Surfaces Adapters (6) ───────────────────────────────────────────

type CardProps = InferToneComponentProps<DefaultToneCatalog, "Card">;
type StackProps = InferToneComponentProps<DefaultToneCatalog, "Stack">;
type TextProps = InferToneComponentProps<DefaultToneCatalog, "Text">;
type LabelProps = InferToneComponentProps<DefaultToneCatalog, "Label">;
type SeparatorProps = InferToneComponentProps<DefaultToneCatalog, "Separator">;
type CollapsibleProps = InferToneComponentProps<DefaultToneCatalog, "Collapsible">;

function ToneCardAdapter({ props, children, elementKey }: ToneComponentRenderContext<CardProps>) {
  const hasHeader = Boolean(props.title || props.description);
  return (
    <ToneCard
      data-spec-key={elementKey}
      variant={props.variant ?? "default"}
      radius={props.radius}
      interactive={props.interactive}
    >
      {hasHeader && (
        <ToneCardHeader>
          <div className="min-w-0 space-y-1">
            {props.title && <ToneCardTitle>{props.title}</ToneCardTitle>}
            {props.description && <ToneCardDescription>{props.description}</ToneCardDescription>}
          </div>
        </ToneCardHeader>
      )}
      <ToneCardContent className={hasHeader ? undefined : "pt-[calc(var(--tone-card-p)*0.8)]"}>
        {children}
      </ToneCardContent>
    </ToneCard>
  );
}

const STACK_GAP_CLASS: Record<NonNullable<StackProps["gap"]>, string> = {
  xs: "gap-1.5",
  sm: "gap-2.5",
  md: "gap-4",
  lg: "gap-6",
};

const STACK_ALIGN_CLASS: Record<NonNullable<StackProps["align"]>, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

const STACK_JUSTIFY_CLASS: Record<NonNullable<StackProps["justify"]>, string> = {
  start: "justify-start",
  between: "justify-between",
  end: "justify-end",
};

function ToneStackAdapter({ props, children, elementKey }: ToneComponentRenderContext<StackProps>) {
  const direction = props.direction ?? "vertical";
  const gap = props.gap ?? "md";
  const align = props.align ?? (direction === "horizontal" ? "center" : "stretch");
  const justify = props.justify ?? "start";

  return (
    <div
      data-slot="tone-stack"
      data-spec-key={elementKey}
      className={toneCn(
        "flex min-w-0",
        direction === "horizontal" ? "flex-row" : "flex-col",
        STACK_GAP_CLASS[gap],
        STACK_ALIGN_CLASS[align],
        STACK_JUSTIFY_CLASS[justify],
        props.wrap && "flex-wrap"
      )}
    >
      {children}
    </div>
  );
}

const TEXT_VARIANT_CLASS: Record<NonNullable<TextProps["variant"]>, string> = {
  body: "text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink)]",
  caption: "text-[length:var(--tone-text-caption)] leading-snug text-[var(--tone-ink-secondary)]",
  heading:
    "text-[length:var(--tone-text-lg)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]",
  muted: "text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-muted)]",
  mono: "font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]",
};

function ToneTextAdapter({ props, elementKey }: ToneComponentRenderContext<TextProps>) {
  const variant = props.variant ?? "body";
  const Tag = props.as ?? "p";
  return (
    <Tag
      data-slot="tone-text"
      data-spec-key={elementKey}
      style={{ fontFamily: variant === "mono" ? "var(--tone-font-mono)" : "var(--tone-font-sans)" }}
      className={TEXT_VARIANT_CLASS[variant]}
    >
      {props.content}
    </Tag>
  );
}

function ToneLabelAdapter({ props, elementKey }: ToneComponentRenderContext<LabelProps>) {
  return (
    <ToneLabel
      data-spec-key={elementKey}
      htmlFor={props.htmlFor}
      required={props.required}
      optionalLabel={props.optionalLabel}
      disabled={props.disabled}
    >
      {props.text}
    </ToneLabel>
  );
}

function ToneSeparatorAdapter({ props, elementKey }: ToneComponentRenderContext<SeparatorProps>) {
  return (
    <ToneSeparator
      data-spec-key={elementKey}
      orientation={props.orientation ?? "horizontal"}
      label={props.label}
      decorative={props.decorative}
    />
  );
}

function ToneCollapsibleAdapter({
  props,
  children,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<CollapsibleProps>) {
  const isBound = typeof bindings.open === "function";
  const controlledOpen = isBound ? Boolean(props.open) : props.open;

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneCollapsible
        trigger={props.trigger}
        open={controlledOpen}
        defaultOpen={props.defaultOpen}
        onOpenChange={(nextOpen) => {
          bindings.open?.(nextOpen);
          emit("change", { open: nextOpen });
        }}
      >
        {children}
      </ToneCollapsible>
    </div>
  );
}

// ── Status & Feedback Adapters (10) ──────────────────────────────────────────

type AlertProps = InferToneComponentProps<DefaultToneCatalog, "Alert">;
type CalloutProps = InferToneComponentProps<DefaultToneCatalog, "Callout">;
type BannerProps = InferToneComponentProps<DefaultToneCatalog, "Banner">;
type BadgeProps = InferToneComponentProps<DefaultToneCatalog, "Badge">;
type ProgressProps = InferToneComponentProps<DefaultToneCatalog, "Progress">;
type MeterProps = InferToneComponentProps<DefaultToneCatalog, "Meter">;
type SkeletonProps = InferToneComponentProps<DefaultToneCatalog, "Skeleton">;
type KbdProps = InferToneComponentProps<DefaultToneCatalog, "Kbd">;
type AvatarProps = InferToneComponentProps<DefaultToneCatalog, "Avatar">;
type StatusViewProps = InferToneComponentProps<DefaultToneCatalog, "StatusView">;

function ToneAlertAdapter({
  props,
  children,
  emit,
  elementKey,
}: ToneComponentRenderContext<AlertProps>) {
  return (
    <ToneAlert
      data-spec-key={elementKey}
      tone={props.tone ?? "neutral"}
      title={props.title}
      dismissible={props.dismissible}
      onDismiss={() => emit("dismiss")}
    >
      {props.message}
      {children}
    </ToneAlert>
  );
}

function ToneCalloutAdapter({
  props,
  children,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<CalloutProps>) {
  const isBound = typeof bindings.open === "function";
  const controlledOpen = isBound ? Boolean(props.open) : props.open;

  return (
    <ToneCallout
      data-spec-key={elementKey}
      tone={props.tone ?? "neutral"}
      title={props.title}
      cite={props.cite}
      collapsible={props.collapsible}
      open={controlledOpen}
      defaultOpen={props.defaultOpen}
      onOpenChange={(nextOpen) => {
        bindings.open?.(nextOpen);
        emit("change", { open: nextOpen });
      }}
    >
      {props.message}
      {children}
    </ToneCallout>
  );
}

function ToneBannerAdapter({
  props,
  children,
  emit,
  elementKey,
}: ToneComponentRenderContext<BannerProps>) {
  return (
    <ToneBanner
      data-spec-key={elementKey}
      tone={props.tone ?? "neutral"}
      title={props.title}
      dismissible={props.dismissible}
      sticky={props.sticky}
      onDismiss={() => emit("dismiss")}
    >
      {props.message}
      {children}
    </ToneBanner>
  );
}

const BADGE_ICON_MAP = {
  check: Check,
  link: Link2,
  pause: Pause,
  clock: Clock,
  info: Info,
  cpu: Cpu,
  shield: ShieldCheck,
  sliders: SlidersHorizontal,
  warning: AlertTriangle,
  error: XCircle,
  up: ArrowUpRight,
  down: ArrowDownRight,
} as const;

function ToneBadgeAdapter({ props, elementKey }: ToneComponentRenderContext<BadgeProps>) {
  const IconComp = props.icon && props.icon !== "none" ? BADGE_ICON_MAP[props.icon] : undefined;
  const resolvedIcon =
    props.icon === "none" ? null : IconComp ? (
      <IconComp size={13} strokeWidth={1.5} absoluteStrokeWidth />
    ) : undefined;
  return (
    <ToneBadge data-spec-key={elementKey} tone={props.tone ?? "neutral"} icon={resolvedIcon}>
      {props.label}
    </ToneBadge>
  );
}

function ToneProgressAdapter({ props, elementKey }: ToneComponentRenderContext<ProgressProps>) {
  return (
    <ToneProgress
      data-spec-key={elementKey}
      value={props.value}
      max={props.max}
      indeterminate={props.indeterminate}
      tone={props.tone ?? "neutral"}
      size={props.size ?? "sm"}
      label={props.label}
      showValue={props.showValue}
      ariaLabel={props.ariaLabel}
    />
  );
}

function ToneMeterAdapter({ props, elementKey }: ToneComponentRenderContext<MeterProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneMeter
        value={props.value}
        min={props.min}
        max={props.max}
        label={props.label}
        showValue={props.showValue}
        tone={props.tone ?? "neutral"}
        size={props.size ?? "md"}
        segments={props.segments}
        thresholds={props.thresholds}
        ariaLabel={props.ariaLabel}
      />
    </div>
  );
}

function ToneSkeletonAdapter({ props, elementKey }: ToneComponentRenderContext<SkeletonProps>) {
  return (
    <ToneSkeleton
      data-spec-key={elementKey}
      variant={props.variant ?? "default"}
      rounded={props.rounded ?? "md"}
      lines={props.lines}
    />
  );
}

function ToneKbdAdapter({ props, elementKey }: ToneComponentRenderContext<KbdProps>) {
  return (
    <ToneKbd data-spec-key={elementKey} inverted={props.inverted}>
      {props.keys}
    </ToneKbd>
  );
}

function ToneAvatarAdapter({ props, elementKey }: ToneComponentRenderContext<AvatarProps>) {
  return (
    <span data-spec-key={elementKey} className="inline-flex">
      <ToneAvatar
        name={props.name}
        src={sanitizeAdapterUrl(props.src)}
        seed={props.seed}
        size={props.size ?? "md"}
        shape={props.shape ?? "circle"}
        status={props.status}
        statusLabel={props.statusLabel}
        showInitials={props.showInitials}
      />
    </span>
  );
}

function ToneStatusViewAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<StatusViewProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneStatusView
        status={props.status}
        title={props.title}
        description={props.description}
        code={props.code}
        traceId={props.traceId}
        illustration={props.illustration}
        compact={props.compact}
        primaryAction={
          props.primaryActionLabel
            ? {
                label: props.primaryActionLabel,
                onClick: () => emit("primaryAction", { status: props.status }),
              }
            : undefined
        }
        secondaryAction={
          props.secondaryActionLabel
            ? {
                label: props.secondaryActionLabel,
                onClick: () => emit("secondaryAction", { status: props.status }),
              }
            : undefined
        }
      />
    </div>
  );
}

// ── Inputs & Controls Adapters (9) ───────────────────────────────────────────

type FormProps = InferToneComponentProps<DefaultToneCatalog, "Form">;
type ColorPickerProps = InferToneComponentProps<DefaultToneCatalog, "ColorPicker">;
type ButtonProps = InferToneComponentProps<DefaultToneCatalog, "Button">;
type InputProps = InferToneComponentProps<DefaultToneCatalog, "Input">;
type TextareaProps = InferToneComponentProps<DefaultToneCatalog, "Textarea">;
type SwitchProps = InferToneComponentProps<DefaultToneCatalog, "Switch">;
type CheckboxProps = InferToneComponentProps<DefaultToneCatalog, "Checkbox">;
type SliderProps = InferToneComponentProps<DefaultToneCatalog, "Slider">;
type SelectProps = InferToneComponentProps<DefaultToneCatalog, "Select">;
type SegmentedControlProps = InferToneComponentProps<DefaultToneCatalog, "SegmentedControl">;

function ToneFormAdapter({
  props,
  children,
  emit,
  elementKey,
  validateForm,
  clearFieldErrors,
  state,
}: ToneComponentRenderContext<FormProps>) {
  const [failedCount, setFailedCount] = React.useState(0);
  const gapClass = STACK_GAP_CLASS[props.gap ?? "md"];
  const shouldRenderFooter = Boolean(props.showActions || props.submitLabel || props.resetLabel);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (props.disabled) return;
    if (validateForm) {
      const validation = validateForm(elementKey);
      if (!validation.valid) {
        setFailedCount(validation.fields.length);
        return;
      }
    }
    setFailedCount(0);
    emit("submit", {
      formId: props.formId ?? elementKey,
      values: state ?? {},
    });
  };

  const handleReset = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFailedCount(0);
    clearFieldErrors?.();
    emit("reset", { formId: props.formId ?? elementKey });
  };

  return (
    <form
      noValidate
      data-slot="tone-form"
      data-spec-key={elementKey}
      data-form-id={props.formId ?? elementKey}
      onSubmit={handleSubmit}
      onReset={handleReset}
      className={toneCn("flex w-full min-w-0 flex-col", gapClass)}
    >
      {(props.title || props.description) && (
        <div className="space-y-1">
          {props.title && (
            <h3 className="text-[length:var(--tone-text-base)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {props.title}
            </h3>
          )}
          {props.description && (
            <p className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
              {props.description}
            </p>
          )}
        </div>
      )}

      <div className={toneCn("flex min-w-0 flex-col", gapClass)}>{children}</div>

      {failedCount > 0 && (
        <div
          role="alert"
          data-slot="tone-form-validation-summary"
          className="rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] px-3 py-2 text-[length:var(--tone-text-xs)] text-[var(--tone-danger-ink)]"
        >
          Please resolve {failedCount} highlighted validation{" "}
          {failedCount === 1 ? "error" : "errors"} before submitting.
        </div>
      )}

      {shouldRenderFooter && (
        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          {props.resetLabel && (
            <ToneButton
              type="reset"
              variant="ghost"
              size="sm"
              disabled={props.disabled}
              sound={false}
            >
              {props.resetLabel}
            </ToneButton>
          )}
          <ToneButton
            type="submit"
            variant="primary"
            size="sm"
            disabled={props.disabled}
            sound={false}
          >
            {props.submitLabel ?? "Submit"}
          </ToneButton>
        </div>
      )}
    </form>
  );
}

function ToneButtonAdapter({ props, emit, elementKey }: ToneComponentRenderContext<ButtonProps>) {
  return (
    <ToneButton
      data-spec-key={elementKey}
      variant={props.variant ?? "primary"}
      size={props.size ?? "md"}
      disabled={props.disabled}
      loading={props.loading}
      type={props.type ?? "button"}
      sound={false}
      onClick={() => emit("press")}
    >
      {props.label}
    </ToneButton>
  );
}

function ToneInputAdapter({
  props,
  bindings,
  emit,
  elementKey,
  fieldError,
}: ToneComponentRenderContext<InputProps>) {
  const autoId = React.useId();
  const inputId = `tone-jr-input-${autoId}`;
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? "") : props.value;
  const resolvedError = props.error ?? fieldError;

  const inputNode = (
    <ToneInput
      id={inputId}
      name={props.name}
      type={props.type ?? "text"}
      size={props.size ?? "md"}
      surface={props.surface ?? "default"}
      placeholder={props.placeholder}
      disabled={props.disabled}
      clearable={props.clearable}
      error={resolvedError}
      aria-label={props.ariaLabel}
      value={controlledValue}
      onChange={(event) => {
        const nextValue = event.target.value;
        bindings.value?.(nextValue);
        emit("change", { value: nextValue });
      }}
      onClear={
        props.clearable
          ? () => {
              bindings.value?.("");
              emit("clear", { value: "" });
              emit("change", { value: "" });
            }
          : undefined
      }
    />
  );

  if (!props.label) {
    return (
      <div data-spec-key={elementKey} className="w-full min-w-0">
        {inputNode}
      </div>
    );
  }

  return (
    <div data-spec-key={elementKey} className="flex w-full min-w-0 flex-col gap-1.5">
      <ToneLabel htmlFor={inputId} disabled={props.disabled}>
        {props.label}
      </ToneLabel>
      {inputNode}
    </div>
  );
}

function ToneTextareaAdapter({
  props,
  bindings,
  emit,
  elementKey,
  fieldError,
}: ToneComponentRenderContext<TextareaProps>) {
  const autoId = React.useId();
  const textareaId = `tone-jr-textarea-${autoId}`;
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? "") : props.value;
  const resolvedError = props.error ?? fieldError;

  const textareaNode = (
    <ToneTextarea
      id={textareaId}
      name={props.name}
      rows={props.rows}
      maxLength={props.maxLength}
      showCount={props.showCount}
      size={props.size ?? "md"}
      surface={props.surface ?? "default"}
      placeholder={props.placeholder}
      disabled={props.disabled}
      error={resolvedError}
      aria-label={props.ariaLabel}
      value={controlledValue}
      onChange={(event) => {
        const nextValue = event.target.value;
        bindings.value?.(nextValue);
        emit("change", { value: nextValue });
      }}
    />
  );

  if (!props.label) {
    return (
      <div data-spec-key={elementKey} className="w-full min-w-0">
        {textareaNode}
      </div>
    );
  }

  return (
    <div data-spec-key={elementKey} className="flex w-full min-w-0 flex-col gap-1.5">
      <ToneLabel htmlFor={textareaId} disabled={props.disabled}>
        {props.label}
      </ToneLabel>
      {textareaNode}
    </div>
  );
}

function ToneSwitchAdapter({
  props,
  bindings,
  emit,
  elementKey,
  fieldError,
}: ToneComponentRenderContext<SwitchProps>) {
  const isBound = typeof bindings.checked === "function";
  const controlledChecked = isBound ? Boolean(props.checked) : props.checked;

  return (
    <div data-spec-key={elementKey} data-invalid={fieldError ? "true" : undefined}>
      <ToneSwitch
        checked={controlledChecked}
        label={props.label}
        description={props.description}
        tone={props.tone ?? "accent"}
        disabled={props.disabled}
        ariaLabel={props.ariaLabel}
        aria-invalid={fieldError ? true : undefined}
        name={props.name}
        sound={false}
        haptic={false}
        onCheckedChange={(nextChecked) => {
          bindings.checked?.(nextChecked);
          emit("change", { checked: nextChecked });
        }}
      />
      <FieldErrorMessage error={fieldError} />
    </div>
  );
}

function ToneCheckboxAdapter({
  props,
  bindings,
  emit,
  elementKey,
  fieldError,
}: ToneComponentRenderContext<CheckboxProps>) {
  const isBound = typeof bindings.checked === "function";
  const controlledChecked = isBound
    ? props.checked === "indeterminate"
      ? "indeterminate"
      : Boolean(props.checked)
    : props.checked;

  return (
    <div data-spec-key={elementKey} data-invalid={fieldError ? "true" : undefined}>
      <ToneCheckbox
        checked={controlledChecked}
        label={props.label}
        description={props.description}
        size={props.size ?? "md"}
        disabled={props.disabled}
        required={props.required}
        ariaLabel={props.ariaLabel}
        aria-invalid={fieldError ? true : undefined}
        name={props.name}
        value={props.value}
        sound={false}
        haptic={false}
        onCheckedChange={(nextChecked) => {
          bindings.checked?.(nextChecked);
          emit("change", { checked: nextChecked });
        }}
      />
      <FieldErrorMessage error={fieldError} />
    </div>
  );
}

function ToneColorPickerAdapter({
  props,
  bindings,
  emit,
  elementKey,
  fieldError,
}: ToneComponentRenderContext<ColorPickerProps>) {
  const isValueBound = typeof bindings.value === "function";
  const isFormatBound = typeof bindings.format === "function";
  const controlledValue = isValueBound
    ? (props.value ?? props.defaultValue ?? "#0B7FFF")
    : props.value;

  return (
    <div
      data-spec-key={elementKey}
      data-invalid={fieldError ? "true" : undefined}
      className="w-full min-w-0 space-y-1.5"
    >
      {props.label ? <ToneLabel>{props.label}</ToneLabel> : null}
      <ToneColorPicker
        value={controlledValue}
        defaultValue={props.defaultValue}
        format={isFormatBound ? props.format : undefined}
        defaultFormat={props.defaultFormat ?? props.format}
        formats={props.formats}
        showAlpha={props.showAlpha}
        showCopy={props.showCopy}
        swatches={props.swatches}
        size={props.size}
        disabled={props.disabled}
        name={props.name}
        error={fieldError}
        aria-label={props.ariaLabel ?? props.label}
        onChange={(nextColor) => {
          bindings.value?.(nextColor);
          emit("change", { value: nextColor });
        }}
        onFormatChange={(nextFormat) => {
          bindings.format?.(nextFormat);
          emit("formatChange", { format: nextFormat });
        }}
      />
    </div>
  );
}

function ToneSliderAdapter({
  props,
  bindings,
  emit,
  elementKey,
  fieldError,
}: ToneComponentRenderContext<SliderProps>) {
  const isBound = typeof bindings.value === "function";
  const controlledValue: ToneSliderValue | undefined = isBound
    ? (props.value ?? props.min ?? 0)
    : props.value;

  return (
    <div
      data-spec-key={elementKey}
      data-invalid={fieldError ? "true" : undefined}
      className="w-full min-w-0"
    >
      <ToneSlider<ToneSliderValue>
        value={controlledValue}
        min={props.min}
        max={props.max}
        step={props.step}
        label={props.label}
        tone={props.tone ?? "accent"}
        showValue={props.showValue}
        marks={props.marks}
        disabled={props.disabled}
        name={props.name}
        aria-label={props.ariaLabel}
        onValueChange={(nextValue) => {
          bindings.value?.(nextValue);
          emit("change", { value: nextValue });
        }}
      />
      <FieldErrorMessage error={fieldError} />
    </div>
  );
}

function ToneSelectAdapter({
  props,
  bindings,
  emit,
  elementKey,
  fieldError,
}: ToneComponentRenderContext<SelectProps>) {
  const autoId = React.useId();
  const selectId = `tone-jr-select-${autoId}`;
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? "") : props.value;
  const resolvedError = props.error ?? fieldError;

  const selectNode = (
    <ToneSelect
      id={selectId}
      value={controlledValue}
      options={props.options}
      placeholder={props.placeholder}
      size={props.size ?? "md"}
      disabled={props.disabled}
      error={resolvedError}
      ariaLabel={props.ariaLabel ?? props.label}
      name={props.name}
      mobileSheet={false}
      onValueChange={(nextValue) => {
        bindings.value?.(nextValue);
        emit("change", { value: nextValue });
      }}
    />
  );

  if (!props.label) {
    return (
      <div data-spec-key={elementKey} className="w-full min-w-0">
        {selectNode}
      </div>
    );
  }

  return (
    <div data-spec-key={elementKey} className="flex w-full min-w-0 flex-col gap-1.5">
      <ToneLabel htmlFor={selectId} disabled={props.disabled}>
        {props.label}
      </ToneLabel>
      {selectNode}
    </div>
  );
}

function ToneSegmentedControlAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<SegmentedControlProps>) {
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? props.options[0]?.value) : props.value;

  return (
    <div data-spec-key={elementKey}>
      <ToneSegmentedControl
        options={props.options}
        value={controlledValue}
        defaultValue={props.defaultValue}
        size={props.size ?? "sm"}
        fullWidth={props.fullWidth}
        ariaLabel={props.ariaLabel}
        sound={false}
        haptic={false}
        onChange={(nextValue) => {
          bindings.value?.(nextValue);
          emit("change", { value: nextValue });
        }}
      />
    </div>
  );
}

// ── Navigation & Disclosure Adapters (3) ─────────────────────────────────────

type TabsProps = InferToneComponentProps<DefaultToneCatalog, "Tabs">;
type AccordionProps = InferToneComponentProps<DefaultToneCatalog, "Accordion">;
type BreadcrumbProps = InferToneComponentProps<DefaultToneCatalog, "Breadcrumb">;

function ToneTabsAdapter({
  props,
  children,
  slottedChildren,
  unslottedChildren,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<TabsProps>) {
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? props.items[0]?.value) : props.value;
  const tabItems = props.items.map(({ value, label, badge, disabled }) => ({
    value,
    label,
    badge,
    disabled,
  }));

  // Resolve slotted children either from renderer-supplied `slottedChildren` or
  // direct React child `slot` / `data-tone-slot` attributes as fallback.
  const resolvedSlots = new Map<string, React.ReactNode[]>();
  const fallbackUnslotted: React.ReactNode[] = [];

  if (slottedChildren) {
    for (const [slotName, nodes] of Object.entries(slottedChildren)) {
      if (isForbiddenObjectKey(slotName)) continue;
      resolvedSlots.set(slotName, [...nodes]);
    }
    if (unslottedChildren) {
      fallbackUnslotted.push(...unslottedChildren);
    }
  } else if (children !== undefined && children !== null) {
    for (const child of React.Children.toArray(children)) {
      if (React.isValidElement(child)) {
        const childProps = child.props as { slot?: unknown; "data-tone-slot"?: unknown };
        const slotName =
          typeof childProps.slot === "string"
            ? childProps.slot
            : typeof childProps["data-tone-slot"] === "string"
              ? childProps["data-tone-slot"]
              : undefined;
        if (slotName && !isForbiddenObjectKey(slotName)) {
          const list = resolvedSlots.get(slotName) ?? [];
          list.push(child);
          resolvedSlots.set(slotName, list);
          continue;
        }
      }
      fallbackUnslotted.push(child);
    }
  }

  const knownTabValues = new Set(props.items.map((item) => item.value));
  const panels = props.items
    .filter(
      (item) => item.content !== undefined || (resolvedSlots.get(item.value)?.length ?? 0) > 0
    )
    .map((item) => {
      const slotNodes = resolvedSlots.get(item.value);
      const hasSlots = (slotNodes?.length ?? 0) > 0;
      return (
        <ToneTabPanel key={item.value} value={item.value}>
          {item.content !== undefined && (hasSlots ? <div>{item.content}</div> : item.content)}
          {hasSlots ? slotNodes : null}
        </ToneTabPanel>
      );
    });

  // Preserve any children targeting an undeclared slot or lacking `slot` as fallback
  const orphanSlotted: React.ReactNode[] = [];
  for (const [slotName, nodes] of resolvedSlots.entries()) {
    if (!knownTabValues.has(slotName)) {
      orphanSlotted.push(...nodes);
    }
  }

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneTabs
        items={tabItems}
        value={controlledValue}
        defaultValue={props.defaultValue}
        orientation={props.orientation ?? "horizontal"}
        size={props.size ?? "sm"}
        ariaLabel={props.ariaLabel}
        sound={false}
        onChange={(nextValue) => {
          bindings.value?.(nextValue);
          emit("change", { value: nextValue });
        }}
      >
        {panels}
        {fallbackUnslotted.length > 0 ? fallbackUnslotted : null}
        {orphanSlotted.length > 0 ? orphanSlotted : null}
      </ToneTabs>
    </div>
  );
}

function ToneAccordionAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<AccordionProps>) {
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? []) : props.value;

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneAccordion
        items={props.items}
        type={props.type ?? "single"}
        value={controlledValue}
        defaultValue={props.defaultValue}
        onValueChange={(nextValue) => {
          bindings.value?.(nextValue);
          emit("change", { value: nextValue });
        }}
      />
    </div>
  );
}

function ToneBreadcrumbAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<BreadcrumbProps>) {
  const breadcrumbItems = props.items.map((item, index) => ({
    label: item.label,
    href: sanitizeAdapterUrl(item.href),
    onClick: () => emit("navigate", { label: item.label, href: item.href, index }),
  }));

  return (
    <ToneBreadcrumb
      data-spec-key={elementKey}
      items={breadcrumbItems}
      maxItems={props.maxItems}
      aria-label={props.ariaLabel}
    />
  );
}

// ── Data & Content Adapters (6) ──────────────────────────────────────────────

type KpiCardProps = InferToneComponentProps<DefaultToneCatalog, "KpiCard">;
type DataTableProps = InferToneComponentProps<DefaultToneCatalog, "DataTable">;
type VirtualDataGridProps = InferToneComponentProps<DefaultToneCatalog, "VirtualDataGrid">;
type CodeBlockProps = InferToneComponentProps<DefaultToneCatalog, "CodeBlock">;
type MarkdownProps = InferToneComponentProps<DefaultToneCatalog, "Markdown">;
type TimelineProps = InferToneComponentProps<DefaultToneCatalog, "Timeline">;

function ToneKpiCardAdapter({ props, emit, elementKey }: ToneComponentRenderContext<KpiCardProps>) {
  const safeHref = sanitizeAdapterUrl(props.href);
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneKpiCard
        label={props.label}
        value={props.value}
        prefix={props.prefix}
        suffix={props.suffix}
        decimals={props.decimals}
        delta={props.delta}
        deltaTone={props.deltaTone}
        comparison={props.comparison}
        sparkline={props.sparkline}
        target={props.target}
        secondaryMetric={props.secondaryMetric}
        footer={props.footer}
        href={safeHref}
        appearance={props.appearance}
        variant={props.variant}
        loading={props.loading}
        animateNumber={false}
        onClick={
          safeHref ? undefined : () => emit("press", { label: props.label, value: props.value })
        }
      />
    </div>
  );
}

type TableRowRecord = Readonly<Record<string, string | number | boolean | null>>;

function ToneDataTableAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<DataTableProps>) {
  const rowIdKey = props.rowIdKey ?? "id";

  const rowIndexMap = React.useMemo(() => {
    const map = new WeakMap<TableRowRecord, number>();
    props.rows.forEach((row, idx) => map.set(row, idx));
    return map;
  }, [props.rows]);

  const getRowId = React.useCallback(
    (row: TableRowRecord): string => {
      const raw = readSafeRowCell(row, rowIdKey);
      if (typeof raw === "string" && raw.length > 0) return raw;
      if (typeof raw === "number") return String(raw);
      return `row-${rowIndexMap.get(row) ?? 0}`;
    },
    [rowIdKey, rowIndexMap]
  );

  const columns = React.useMemo<ToneDataTableColumn<TableRowRecord>[]>(
    () =>
      props.columns.map((col) => {
        const fieldKey = col.accessorKey ?? col.id;
        return {
          id: col.id,
          header: col.header,
          align: col.align,
          sortable: col.sortable,
          hideBelowMd: col.hideBelowMd,
          sortValue: (row) => {
            const val = readSafeRowCell(row, fieldKey);
            if (typeof val === "number") return val;
            return formatCellDisplay(val);
          },
          cell: (row) => formatCellDisplay(readSafeRowCell(row, fieldKey)),
        };
      }),
    [props.columns]
  );

  const searchKeys = React.useMemo(
    () => props.columns.map((c) => c.accessorKey ?? c.id),
    [props.columns]
  );

  const isSearchBound = typeof bindings.searchValue === "function";
  const isSelectionBound = typeof bindings.selectedIds === "function";

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneDataTable<TableRowRecord>
        data={props.rows}
        columns={columns}
        getRowId={getRowId}
        searchKeys={searchKeys}
        searchPlaceholder={props.searchPlaceholder}
        searchValue={isSearchBound ? (props.searchValue ?? "") : props.searchValue}
        onSearchChange={(q) => {
          bindings.searchValue?.(q);
          emit("searchChange", { value: q });
        }}
        selectable={props.selectable}
        selectedIds={isSelectionBound ? (props.selectedIds ?? []) : props.selectedIds}
        onSelectionChange={(ids) => {
          bindings.selectedIds?.(ids);
          emit("selectionChange", { selectedIds: ids });
        }}
        pageSize={props.pageSize}
        emptyTitle={props.emptyTitle}
        mobileView={props.mobileView ?? "scroll"}
        loading={props.loading}
        enableColumnVisibility={props.enableColumnVisibility}
        onRowClick={(row) => emit("rowClick", { rowId: getRowId(row), row })}
      />
    </div>
  );
}

function ToneVirtualDataGridAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<VirtualDataGridProps>) {
  const rowIdKey = props.rowIdKey ?? "id";

  const columns = React.useMemo<ToneVirtualGridColumn<TableRowRecord>[]>(
    () =>
      props.columns.map((col) => {
        const fieldKey = col.accessorKey ?? col.id;
        return {
          id: col.id,
          header: col.header,
          accessorFn: (row) => readSafeRowCell(row, fieldKey),
          cell: (_row, value) => formatCellDisplay(value),
          size: col.size,
          align: col.align,
          sortable: col.sortable,
          resizable: col.resizable,
          pinnable: col.pinnable,
          numeric: col.numeric,
          hideOnMobile: col.hideOnMobile,
        };
      }),
    [props.columns]
  );

  const getRowId = React.useCallback(
    (row: TableRowRecord, index: number): string => {
      const raw = readSafeRowCell(row, rowIdKey);
      if (typeof raw === "string" && raw.length > 0) return raw;
      if (typeof raw === "number") return String(raw);
      return `row-${index}`;
    },
    [rowIdKey]
  );

  const isSelectionBound = typeof bindings.selectedRowIds === "function";

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneVirtualDataGrid<TableRowRecord>
        data={props.rows}
        columns={columns}
        getRowId={getRowId}
        height={props.height}
        rowHeight={props.rowHeight}
        enableFiltering={props.enableFiltering}
        enableSorting={props.enableSorting}
        enableResizing={props.enableResizing}
        enablePinning={props.enablePinning}
        enableColumnVisibility={props.enableColumnVisibility}
        selectable={props.selectable}
        selectedRowIds={isSelectionBound ? (props.selectedRowIds ?? []) : props.selectedRowIds}
        onSelectionChange={(ids) => {
          bindings.selectedRowIds?.(ids);
          emit("selectionChange", { selectedRowIds: ids });
        }}
        searchPlaceholder={props.searchPlaceholder}
        loading={props.loading}
        emptyTitle={props.emptyTitle}
        emptyDescription={props.emptyDescription}
        onRowClick={(row) => emit("rowClick", { row })}
      />
    </div>
  );
}

function ToneCodeBlockAdapter({ props, elementKey }: ToneComponentRenderContext<CodeBlockProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneCodeBlock
        code={props.code}
        title={props.title}
        language={props.language}
        tabs={props.tabs}
        highlightLines={props.highlightLines}
        addedLines={props.addedLines}
        removedLines={props.removedLines}
        showLineNumbers={props.showLineNumbers}
        defaultWrap={props.defaultWrap}
        showWrapToggle={props.showWrapToggle}
        collapsible={props.collapsible}
        maxVisibleLines={props.maxVisibleLines}
        highlight={props.highlight}
      />
    </div>
  );
}

function ToneMarkdownAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<MarkdownProps>) {
  const safeCitations = React.useMemo(
    () =>
      props.citations?.map((c) => ({
        ...c,
        url: sanitizeAdapterUrl(c.url),
      })),
    [props.citations]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneStreamMarkdown
        content={props.content}
        size={props.size ?? "sm"}
        mode={props.mode ?? "static"}
        isAnimating={props.isAnimating ?? false}
        controls={props.controls ?? true}
        lineNumbers={props.lineNumbers ?? false}
        citations={safeCitations}
        onSelectCitation={(source) =>
          emit("selectCitation", {
            id: source.id,
            index: source.index,
            title: source.title,
            url: source.url,
          })
        }
      />
    </div>
  );
}

function ToneTimelineAdapter({ props, elementKey }: ToneComponentRenderContext<TimelineProps>) {
  const items = React.useMemo(
    () =>
      props.items.map((item) => ({
        id: item.id,
        title: item.title,
        time: item.time,
        detail: item.detail,
        tone: item.tone,
        badge: item.badge ? <ToneBadge tone="neutral">{item.badge}</ToneBadge> : undefined,
        meta: item.meta,
      })),
    [props.items]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneTimeline items={items} animateOnMount={props.animateOnMount} />
    </div>
  );
}

// ── Charts & Analytics Adapters (11, backed by charts.tsx) ───────────────────

type ChartCardProps = InferToneComponentProps<DefaultToneCatalog, "ChartCard">;
type BarChartProps = InferToneComponentProps<DefaultToneCatalog, "BarChart">;
type LineAreaChartProps = InferToneComponentProps<DefaultToneCatalog, "LineAreaChart">;
type DonutChartProps = InferToneComponentProps<DefaultToneCatalog, "DonutChart">;
type SparklineProps = InferToneComponentProps<DefaultToneCatalog, "Sparkline">;
type BreakdownBarProps = InferToneComponentProps<DefaultToneCatalog, "BreakdownBar">;
type ComboChartProps = InferToneComponentProps<DefaultToneCatalog, "ComboChart">;
type HeatmapGridProps = InferToneComponentProps<DefaultToneCatalog, "HeatmapGrid">;
type MatrixHeatmapProps = InferToneComponentProps<DefaultToneCatalog, "MatrixHeatmap">;
type FunnelChartProps = InferToneComponentProps<DefaultToneCatalog, "FunnelChart">;
type RadialGaugeProps = InferToneComponentProps<DefaultToneCatalog, "RadialGauge">;

function ToneChartCardAdapter({
  props,
  children,
  emit,
  elementKey,
}: ToneComponentRenderContext<ChartCardProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneChartCard
        title={props.title}
        subtitle={props.subtitle}
        metric={props.metric}
        delta={props.delta}
        deltaTone={props.deltaTone}
        loading={props.loading}
        empty={props.empty}
        emptyTitle={props.emptyTitle}
        emptyDescription={props.emptyDescription}
        tableData={props.tableData}
        defaultView={props.defaultView}
        onExportCsv={
          props.showExportCsv ? () => emit("exportCsv", { title: props.title }) : undefined
        }
        footer={props.footer}
      >
        {children}
      </ToneChartCard>
    </div>
  );
}

function ToneBarChartAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<BarChartProps>) {
  const sanitizedSeries = React.useMemo(
    () =>
      props.series.map((s) => ({
        ...s,
        colorVar: sanitizeToneColorVar(s.colorVar),
      })),
    [props.series]
  );
  const sanitizedRefs = React.useMemo(
    () =>
      props.referenceLines?.map((r) => ({
        ...r,
        colorVar: sanitizeToneColorVar(r.colorVar),
      })),
    [props.referenceLines]
  );
  const sanitizedBands = React.useMemo(
    () =>
      props.thresholdBands?.map((b) => ({
        ...b,
        colorVar: sanitizeToneColorVar(b.colorVar),
      })),
    [props.thresholdBands]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneBarChart
        labels={props.labels}
        series={sanitizedSeries}
        height={props.height}
        orientation={props.orientation}
        showGrid={props.showGrid}
        showLegend={props.showLegend}
        barRadius={props.barRadius}
        stacked={props.stacked}
        normalized={props.normalized}
        showValues={props.showValues}
        referenceLines={sanitizedRefs}
        thresholdBands={sanitizedBands}
        ariaLabel={props.ariaLabel}
        emptyLabel={props.emptyLabel}
        onPointClick={(payload) =>
          emit("pointClick", {
            index: payload.index,
            label: payload.label,
            values: payload.values,
          })
        }
      />
    </div>
  );
}

function ToneLineAreaChartAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<LineAreaChartProps>) {
  const sanitizedSeries = React.useMemo(
    () =>
      props.series.map((s) => ({
        ...s,
        colorVar: sanitizeToneColorVar(s.colorVar),
      })),
    [props.series]
  );
  const sanitizedRefs = React.useMemo(
    () =>
      props.referenceLines?.map((r) => ({
        ...r,
        colorVar: sanitizeToneColorVar(r.colorVar),
      })),
    [props.referenceLines]
  );
  const sanitizedBands = React.useMemo(
    () =>
      props.thresholdBands?.map((b) => ({
        ...b,
        colorVar: sanitizeToneColorVar(b.colorVar),
      })),
    [props.thresholdBands]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneLineAreaChart
        labels={props.labels}
        series={sanitizedSeries}
        height={props.height}
        showGrid={props.showGrid}
        showLegend={props.showLegend}
        smooth={props.smooth}
        curve={props.curve}
        stacked={props.stacked}
        referenceLines={sanitizedRefs}
        thresholdBands={sanitizedBands}
        ariaLabel={props.ariaLabel}
        emptyLabel={props.emptyLabel}
        onPointClick={(payload) =>
          emit("pointClick", {
            index: payload.index,
            label: payload.label,
            values: payload.values,
          })
        }
      />
    </div>
  );
}

function ToneDonutChartAdapter({ props, elementKey }: ToneComponentRenderContext<DonutChartProps>) {
  const sanitizedSegments = React.useMemo(
    () =>
      props.segments.map((s) => ({
        ...s,
        colorVar: sanitizeToneColorVar(s.colorVar),
      })),
    [props.segments]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneDonutChart
        segments={sanitizedSegments}
        size={props.size}
        thickness={props.thickness}
        centerLabel={props.centerLabel}
        centerValue={props.centerValue}
        showLegend={props.showLegend}
        emptyLabel={props.emptyLabel}
      />
    </div>
  );
}

function ToneSparklineAdapter({ props, elementKey }: ToneComponentRenderContext<SparklineProps>) {
  return (
    <span
      data-spec-key={elementKey}
      className={props.responsive ? "flex w-full min-w-0 items-center" : "inline-flex items-center"}
    >
      <ToneSparkline
        data={props.data}
        width={props.width}
        height={props.height}
        colorVar={sanitizeToneColorVar(props.colorVar)}
        variant={props.variant}
        showEndDot={props.showEndDot}
        interactive={props.interactive}
        labels={props.labels}
        referenceValue={props.referenceValue}
        animate={props.animate ?? false}
        responsive={props.responsive}
        ariaLabel={props.ariaLabel}
      />
    </span>
  );
}

function ToneBreakdownBarAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<BreakdownBarProps>) {
  const isBound = typeof bindings.activeId === "function";
  const sanitizedSegments = React.useMemo(
    () =>
      props.segments.map((s) => ({
        ...s,
        colorVar: sanitizeToneColorVar(s.colorVar),
      })),
    [props.segments]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneBreakdownBar
        segments={sanitizedSegments}
        total={props.total}
        title={props.title}
        showTotal={props.showTotal}
        height={props.height}
        showLegend={props.showLegend}
        showPercent={props.showPercent}
        activeId={isBound ? (props.activeId ?? null) : props.activeId}
        onActiveChange={(nextId) => {
          bindings.activeId?.(nextId);
          emit("change", { activeId: nextId });
        }}
        onSelect={(seg) => emit("select", { id: seg.id, label: seg.label, value: seg.value })}
        ariaLabel={props.ariaLabel}
        emptyLabel={props.emptyLabel}
      />
    </div>
  );
}

function ToneComboChartAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<ComboChartProps>) {
  const barSeries = React.useMemo(
    () => props.barSeries.map((s) => ({ ...s, colorVar: sanitizeToneColorVar(s.colorVar) })),
    [props.barSeries]
  );
  const lineSeries = React.useMemo(
    () => props.lineSeries.map((s) => ({ ...s, colorVar: sanitizeToneColorVar(s.colorVar) })),
    [props.lineSeries]
  );
  const referenceLines = React.useMemo(
    () => props.referenceLines?.map((r) => ({ ...r, colorVar: sanitizeToneColorVar(r.colorVar) })),
    [props.referenceLines]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneComboChart
        labels={props.labels}
        barSeries={barSeries}
        lineSeries={lineSeries}
        height={props.height}
        leftAxisLabel={props.leftAxisLabel}
        rightAxisLabel={props.rightAxisLabel}
        stackedBars={props.stackedBars}
        curve={props.curve}
        barRadius={props.barRadius}
        showGrid={props.showGrid}
        showLegend={props.showLegend}
        referenceLines={referenceLines}
        ariaLabel={props.ariaLabel}
        emptyLabel={props.emptyLabel}
        onPointClick={(payload) =>
          emit("pointClick", {
            index: payload.index,
            label: payload.label,
            values: payload.values,
          })
        }
      />
    </div>
  );
}

function ToneHeatmapGridAdapter({
  props,
  elementKey,
}: ToneComponentRenderContext<HeatmapGridProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneHeatmapGrid
        data={props.data}
        unitLabel={props.unitLabel}
        emptyLabel={props.emptyLabel}
      />
    </div>
  );
}

function ToneMatrixHeatmapAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<MatrixHeatmapProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneMatrixHeatmap
        xLabels={props.xLabels}
        yLabels={props.yLabels}
        cells={props.cells}
        colorVar={sanitizeToneColorVar(props.colorVar)}
        showValues={props.showValues}
        unitLabel={props.unitLabel}
        minValue={props.minValue}
        maxValue={props.maxValue}
        ariaLabel={props.ariaLabel}
        emptyLabel={props.emptyLabel}
        onCellClick={(cell) =>
          emit("cellClick", {
            x: cell.x,
            y: cell.y,
            value: cell.value,
            xLabel: cell.xLabel,
            yLabel: cell.yLabel,
          })
        }
      />
    </div>
  );
}

function ToneFunnelChartAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<FunnelChartProps>) {
  const sanitizedStages = React.useMemo(
    () =>
      props.stages.map((s) => ({
        ...s,
        colorVar: sanitizeToneColorVar(s.colorVar),
      })),
    [props.stages]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneFunnelChart
        stages={sanitizedStages}
        primaryLabel={props.primaryLabel}
        compareLabel={props.compareLabel}
        showStepRates={props.showStepRates}
        showOverallRates={props.showOverallRates}
        ariaLabel={props.ariaLabel}
        emptyLabel={props.emptyLabel}
        onStageClick={(stage, index) =>
          emit("stageClick", { id: stage.id, label: stage.label, value: stage.value, index })
        }
      />
    </div>
  );
}

function ToneRadialGaugeAdapter({
  props,
  elementKey,
}: ToneComponentRenderContext<RadialGaugeProps>) {
  const thresholds = React.useMemo(
    () =>
      props.thresholds
        ?.map((t) => {
          const safeVar = sanitizeToneColorVar(t.colorVar);
          return safeVar ? { value: t.value, colorVar: safeVar } : null;
        })
        .filter((t): t is { value: number; colorVar: string } => t !== null),
    [props.thresholds]
  );

  return (
    <div data-spec-key={elementKey} className="inline-flex">
      <ToneRadialGauge
        value={props.value}
        min={props.min}
        max={props.max}
        variant={props.variant}
        size={props.size}
        thickness={props.thickness}
        label={props.label}
        sublabel={props.sublabel}
        colorVar={sanitizeToneColorVar(props.colorVar)}
        thresholds={thresholds && thresholds.length > 0 ? thresholds : undefined}
        showBounds={props.showBounds}
        ariaLabel={props.ariaLabel}
      />
    </div>
  );
}

// ── Overlay & Modal Adapters (4) ─────────────────────────────────────────────

type DialogProps = InferToneComponentProps<DefaultToneCatalog, "Dialog">;
type SheetProps = InferToneComponentProps<DefaultToneCatalog, "Sheet">;
type DrawerProps = InferToneComponentProps<DefaultToneCatalog, "Drawer">;
type ConfirmDialogProps = InferToneComponentProps<DefaultToneCatalog, "ConfirmDialog">;

function ToneDialogAdapter({
  props,
  children,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<DialogProps>) {
  const handleOpenChange = (nextOpen: boolean) => {
    bindings.open?.(nextOpen);
    emit("change", { open: nextOpen });
    if (!nextOpen) emit("close", { open: false });
  };

  return (
    <div data-spec-key={elementKey} data-overlay-open={props.open ? "true" : "false"}>
      <ToneDialog
        open={props.open}
        onOpenChange={handleOpenChange}
        onClose={() => handleOpenChange(false)}
        title={props.title}
        description={props.description}
        maxWidth={props.maxWidth}
        role={props.role}
        closeOnBackdropClick={props.closeOnBackdropClick}
        closeOnEscape={props.closeOnEscape}
        closeDisabled={props.closeDisabled}
      >
        {children}
      </ToneDialog>
    </div>
  );
}

function ToneSheetAdapter({
  props,
  children,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<SheetProps>) {
  const handleOpenChange = (nextOpen: boolean) => {
    bindings.open?.(nextOpen);
    emit("change", { open: nextOpen });
    if (!nextOpen) emit("close", { open: false });
  };

  return (
    <div data-spec-key={elementKey} data-overlay-open={props.open ? "true" : "false"}>
      <ToneSheet
        open={props.open}
        onOpenChange={handleOpenChange}
        onClose={() => handleOpenChange(false)}
        title={props.title}
        subtitle={props.subtitle}
        description={props.description}
        side={props.side ?? "right"}
        closeOnBackdropClick={props.closeOnBackdropClick}
        closeOnEscape={props.closeOnEscape}
        contained={props.contained}
      >
        {children}
      </ToneSheet>
    </div>
  );
}

function ToneDrawerAdapter({
  props,
  children,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<DrawerProps>) {
  const handleOpenChange = (nextOpen: boolean) => {
    bindings.open?.(nextOpen);
    emit("change", { open: nextOpen });
    if (!nextOpen) emit("close", { open: false });
  };

  return (
    <div data-spec-key={elementKey} data-overlay-open={props.open ? "true" : "false"}>
      <ToneDrawer
        open={props.open}
        onOpenChange={handleOpenChange}
        onClose={() => handleOpenChange(false)}
        title={props.title}
        description={props.description}
        snapPoints={props.snapPoints}
        closeOnBackdropClick={props.closeOnBackdropClick}
        closeOnEscape={props.closeOnEscape}
        contained={props.contained}
      >
        {children}
      </ToneDrawer>
    </div>
  );
}

function ToneConfirmDialogAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<ConfirmDialogProps>) {
  const handleOpenChange = (nextOpen: boolean) => {
    bindings.open?.(nextOpen);
    emit("change", { open: nextOpen });
    if (!nextOpen) emit("cancel", { open: false });
  };

  return (
    <div data-spec-key={elementKey} data-overlay-open={props.open ? "true" : "false"}>
      <ToneConfirmDialog
        open={props.open}
        onOpenChange={handleOpenChange}
        onConfirm={() => emit("confirm", { title: props.title })}
        title={props.title}
        message={props.message}
        confirmLabel={props.confirmLabel}
        cancelLabel={props.cancelLabel}
        destructive={props.destructive}
        loading={props.loading}
      />
    </div>
  );
}

// ── AI-Native Adapters (9) ───────────────────────────────────────────────────

type ReasoningPanelProps = InferToneComponentProps<DefaultToneCatalog, "ReasoningPanel">;
type SourcesBarProps = InferToneComponentProps<DefaultToneCatalog, "SourcesBar">;
type DiffViewerProps = InferToneComponentProps<DefaultToneCatalog, "DiffViewer">;
type ToolTraceProps = InferToneComponentProps<DefaultToneCatalog, "ToolTrace">;
type ToolCallCardProps = InferToneComponentProps<DefaultToneCatalog, "ToolCallCard">;
type AgentPlanCardProps = InferToneComponentProps<DefaultToneCatalog, "AgentPlanCard">;
type TokenMeterProps = InferToneComponentProps<DefaultToneCatalog, "TokenMeter">;
type ApprovalCardProps = InferToneComponentProps<DefaultToneCatalog, "ApprovalCard">;
type ContextTrayProps = InferToneComponentProps<DefaultToneCatalog, "ContextTray">;

function ToneReasoningPanelAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<ReasoningPanelProps>) {
  const isBound = typeof bindings.open === "function";
  const controlledOpen = isBound ? Boolean(props.open) : props.open;

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneReasoningPanel
        status={props.status}
        title={props.title}
        durationSec={props.durationSec}
        steps={props.steps}
        content={props.content}
        open={controlledOpen}
        defaultOpen={props.defaultOpen}
        onOpenChange={(nextOpen) => {
          bindings.open?.(nextOpen);
          emit("change", { open: nextOpen });
        }}
      />
    </div>
  );
}

function ToneSourcesBarAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<SourcesBarProps>) {
  const safeSources = React.useMemo(
    () =>
      props.sources.map((s) => ({
        ...s,
        url: sanitizeAdapterUrl(s.url),
      })),
    [props.sources]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneSourcesBar
        sources={safeSources}
        defaultExpanded={props.defaultExpanded}
        onSelectSource={(source) =>
          emit("selectSource", {
            id: source.id,
            index: source.index,
            title: source.title,
            url: source.url,
          })
        }
      />
    </div>
  );
}

function ToneDiffViewerAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<DiffViewerProps>) {
  const isViewBound = typeof bindings.viewMode === "function";
  const isFileBound = typeof bindings.activeFileId === "function";

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneDiffViewer
        filename={props.filename}
        language={props.language}
        oldCode={props.oldCode}
        newCode={props.newCode}
        hunks={props.hunks}
        files={props.files}
        activeFileId={
          isFileBound ? (props.activeFileId ?? props.files?.[0]?.id) : props.activeFileId
        }
        onActiveFileChange={(id) => {
          bindings.activeFileId?.(id);
          emit("activeFileChange", { activeFileId: id });
        }}
        viewMode={isViewBound ? (props.viewMode ?? "unified") : props.viewMode}
        defaultViewMode={props.defaultViewMode}
        onViewModeChange={(mode) => {
          bindings.viewMode?.(mode);
          emit("viewModeChange", { viewMode: mode });
        }}
        collapseThreshold={props.collapseThreshold}
        onDecision={(hunkId, decision) => emit("decision", { hunkId, decision })}
        onApplyAll={() => emit("applyAll", { filename: props.filename })}
      />
    </div>
  );
}

function ToneToolTraceAdapter({ props, elementKey }: ToneComponentRenderContext<ToolTraceProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneToolTrace steps={props.steps} title={props.title} defaultOpen={props.defaultOpen} />
    </div>
  );
}

function ToneToolCallCardAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<ToolCallCardProps>) {
  const isBound = typeof bindings.expanded === "function";
  const safeResults = React.useMemo(
    () =>
      props.searchResults?.map((r) => ({
        ...r,
        url: sanitizeAdapterUrl(r.url),
      })),
    [props.searchResults]
  );

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneToolCallCard
        kind={props.kind}
        toolName={props.toolName}
        title={props.title}
        status={props.status}
        durationMs={props.durationMs}
        command={props.command}
        logs={props.logs}
        exitCode={props.exitCode}
        query={props.query}
        sqlResult={props.sqlResult}
        searchQuery={props.searchQuery}
        searchResults={safeResults}
        url={sanitizeAdapterUrl(props.url)}
        imageSrc={sanitizeAdapterUrl(props.src)}
        imageAlt={props.imageAlt}
        viewportLabel={props.viewportLabel}
        input={props.input}
        output={props.output}
        error={props.error}
        approvalReason={props.approvalReason}
        defaultExpanded={props.defaultExpanded}
        expanded={isBound ? Boolean(props.expanded) : props.expanded}
        onExpandedChange={(expanded) => {
          bindings.expanded?.(expanded);
          emit("change", { expanded });
        }}
        onApprove={() => emit("approve", { toolName: props.toolName })}
        onReject={() => emit("reject", { toolName: props.toolName })}
        onCancel={() => emit("cancel", { toolName: props.toolName })}
        onRetry={() => emit("retry", { toolName: props.toolName })}
      />
    </div>
  );
}

function ToneAgentPlanCardAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<AgentPlanCardProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneAgentPlanCard
        title={props.title}
        steps={props.steps}
        editable={props.editable}
        onToggleStep={(id) => emit("toggleStep", { id })}
        onAddStep={(title) => emit("addStep", { title })}
        onRemoveStep={(id) => emit("removeStep", { id })}
      />
    </div>
  );
}

function ToneTokenMeterAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<TokenMeterProps>) {
  return (
    <div data-spec-key={elementKey} className="inline-flex">
      <ToneTokenMeter
        usedTokens={props.usedTokens}
        maxTokens={props.maxTokens}
        breakdown={props.breakdown}
        cacheHitRate={props.cacheHitRate}
        estimatedCostUsd={props.estimatedCostUsd}
        tokensPerSec={props.tokensPerSec}
        model={props.model}
        align={props.align}
        onOpenTray={() =>
          emit("openTray", { usedTokens: props.usedTokens, maxTokens: props.maxTokens })
        }
      />
    </div>
  );
}

function ToneApprovalCardAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<ApprovalCardProps>) {
  const isStatusBound = typeof bindings.status === "function";
  const status = isStatusBound ? (props.status ?? "pending") : props.status;

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneApprovalCard
        title={props.title}
        scope={props.scope}
        riskLevel={props.riskLevel}
        parameters={props.parameters}
        status={status}
        allowSessionToggle={props.allowSessionToggle}
        alwaysApproveLabel={props.alwaysApproveLabel}
        requireRejectReason={props.requireRejectReason}
        rejectReasonPlaceholder={props.rejectReasonPlaceholder}
        approveLabel={props.approveLabel}
        rejectLabel={props.rejectLabel}
        onApprove={() => {
          bindings.status?.("approved");
          emit("approve", { title: props.title });
        }}
        onApproveAlways={() => {
          bindings.status?.("approved");
          emit("approveAlways", { title: props.title, always: true });
        }}
        onReject={(reason) => {
          bindings.status?.("rejected");
          emit("reject", { title: props.title, reason });
        }}
        onParameterChange={(key, value) => emit("parameterChange", { key, value })}
      />
    </div>
  );
}

function ToneContextTrayAdapter({
  props,
  emit,
  elementKey,
}: ToneComponentRenderContext<ContextTrayProps>) {
  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
      <ToneContextTray
        title={props.title}
        maxTokens={props.maxTokens}
        compacting={props.compacting}
        items={props.items}
        onToggleItem={(id, enabled) => emit("toggleItem", { id, enabled })}
        onRemoveItem={(id) => emit("removeItem", { id })}
        onCompact={() => emit("compact")}
        onPrune={() => emit("prune")}
      />
    </div>
  );
}

// ── Registries ───────────────────────────────────────────────────────────────

const coreRegistryImplementations = {
  Card: ToneCardAdapter,
  Stack: ToneStackAdapter,
  Text: ToneTextAdapter,
  Label: ToneLabelAdapter,
  Separator: ToneSeparatorAdapter,
  Collapsible: ToneCollapsibleAdapter,
  Alert: ToneAlertAdapter,
  Callout: ToneCalloutAdapter,
  Banner: ToneBannerAdapter,
  Badge: ToneBadgeAdapter,
  Progress: ToneProgressAdapter,
  Meter: ToneMeterAdapter,
  Skeleton: ToneSkeletonAdapter,
  Kbd: ToneKbdAdapter,
  Avatar: ToneAvatarAdapter,
  Button: ToneButtonAdapter,
  Input: ToneInputAdapter,
  Textarea: ToneTextareaAdapter,
  Switch: ToneSwitchAdapter,
  Checkbox: ToneCheckboxAdapter,
  Slider: ToneSliderAdapter,
  Select: ToneSelectAdapter,
  SegmentedControl: ToneSegmentedControlAdapter,
  Tabs: ToneTabsAdapter,
  Accordion: ToneAccordionAdapter,
  Breadcrumb: ToneBreadcrumbAdapter,
} as const;

/**
 * Compact 26-component Tone UI registry matching `toneCoreCatalog`.
 */
export const toneCoreRegistry = createToneRegistry(toneCoreCatalog, coreRegistryImplementations);

/**
 * Default production Tone UI registry binding all 59 `toneCatalog` entries
 * directly to real Tone UI React component modules (zero placeholders).
 */
export const toneRegistry = createToneRegistry(toneCatalog, {
  ...coreRegistryImplementations,
  // Feedback (+1)
  StatusView: ToneStatusViewAdapter,
  // Input (+2)
  Form: ToneFormAdapter,
  ColorPicker: ToneColorPickerAdapter,
  // Data (6)
  KpiCard: ToneKpiCardAdapter,
  DataTable: ToneDataTableAdapter,
  VirtualDataGrid: ToneVirtualDataGridAdapter,
  CodeBlock: ToneCodeBlockAdapter,
  Markdown: ToneMarkdownAdapter,
  Timeline: ToneTimelineAdapter,
  // Charts (11)
  ChartCard: ToneChartCardAdapter,
  BarChart: ToneBarChartAdapter,
  LineAreaChart: ToneLineAreaChartAdapter,
  DonutChart: ToneDonutChartAdapter,
  Sparkline: ToneSparklineAdapter,
  BreakdownBar: ToneBreakdownBarAdapter,
  ComboChart: ToneComboChartAdapter,
  HeatmapGrid: ToneHeatmapGridAdapter,
  MatrixHeatmap: ToneMatrixHeatmapAdapter,
  FunnelChart: ToneFunnelChartAdapter,
  RadialGauge: ToneRadialGaugeAdapter,
  // Overlay (4)
  Dialog: ToneDialogAdapter,
  Sheet: ToneSheetAdapter,
  Drawer: ToneDrawerAdapter,
  ConfirmDialog: ToneConfirmDialogAdapter,
  // AI (9)
  ReasoningPanel: ToneReasoningPanelAdapter,
  SourcesBar: ToneSourcesBarAdapter,
  DiffViewer: ToneDiffViewerAdapter,
  ToolTrace: ToneToolTraceAdapter,
  ToolCallCard: ToneToolCallCardAdapter,
  AgentPlanCard: ToneAgentPlanCardAdapter,
  TokenMeter: ToneTokenMeterAdapter,
  ApprovalCard: ToneApprovalCardAdapter,
  ContextTray: ToneContextTrayAdapter,
});
