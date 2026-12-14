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
import { ToneAvatar } from "../../../registry/systems/brands/tone/modules/avatar.tsx";
import { toneCn } from "../../../registry/systems/brands/tone/modules/cn.ts";
import { ToneAccordion } from "../../../registry/systems/brands/tone/modules/ui/accordion.tsx";
import { ToneAlert } from "../../../registry/systems/brands/tone/modules/ui/alert.tsx";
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
import { ToneCollapsible } from "../../../registry/systems/brands/tone/modules/ui/collapsible.tsx";
import { ToneInput } from "../../../registry/systems/brands/tone/modules/ui/input.tsx";
import { ToneKbd } from "../../../registry/systems/brands/tone/modules/ui/kbd.tsx";
import { ToneLabel } from "../../../registry/systems/brands/tone/modules/ui/label.tsx";
import { ToneMeter } from "../../../registry/systems/brands/tone/modules/ui/meter.tsx";
import { ToneProgress } from "../../../registry/systems/brands/tone/modules/ui/progress.tsx";
import { ToneSegmentedControl } from "../../../registry/systems/brands/tone/modules/ui/segmented-control.tsx";
import { ToneSelect } from "../../../registry/systems/brands/tone/modules/ui/select.tsx";
import { ToneSeparator } from "../../../registry/systems/brands/tone/modules/ui/separator.tsx";
import { ToneSkeleton } from "../../../registry/systems/brands/tone/modules/ui/skeleton.tsx";
import {
  ToneSlider,
  type ToneSliderValue,
} from "../../../registry/systems/brands/tone/modules/ui/slider.tsx";
import { ToneSwitch } from "../../../registry/systems/brands/tone/modules/ui/switch.tsx";
import { ToneTabPanel, ToneTabs } from "../../../registry/systems/brands/tone/modules/ui/tabs.tsx";
import { ToneTextarea } from "../../../registry/systems/brands/tone/modules/ui/textarea.tsx";
import {
  toneCatalog,
  type DefaultToneCatalog,
  type InferToneComponentProps,
  type ToneCatalog,
} from "./catalog.ts";

export interface ToneComponentRenderContext<TProps = Record<string, unknown>> {
  readonly props: TProps;
  readonly children?: React.ReactNode;
  readonly bindings: Readonly<Record<string, (nextValue: unknown) => void>>;
  readonly emit: (eventName: string, eventPayload?: Record<string, unknown>) => void;
  readonly elementKey: string;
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

// ── Layout & Surfaces Adapters ──────────────────────────────────────────────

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

// ── Status & Feedback Adapters ──────────────────────────────────────────────

type AlertProps = InferToneComponentProps<DefaultToneCatalog, "Alert">;
type CalloutProps = InferToneComponentProps<DefaultToneCatalog, "Callout">;
type BannerProps = InferToneComponentProps<DefaultToneCatalog, "Banner">;
type BadgeProps = InferToneComponentProps<DefaultToneCatalog, "Badge">;
type ProgressProps = InferToneComponentProps<DefaultToneCatalog, "Progress">;
type MeterProps = InferToneComponentProps<DefaultToneCatalog, "Meter">;
type SkeletonProps = InferToneComponentProps<DefaultToneCatalog, "Skeleton">;
type KbdProps = InferToneComponentProps<DefaultToneCatalog, "Kbd">;
type AvatarProps = InferToneComponentProps<DefaultToneCatalog, "Avatar">;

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
        src={props.src}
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

// ── Inputs & Controls Adapters ──────────────────────────────────────────────

type ButtonProps = InferToneComponentProps<DefaultToneCatalog, "Button">;
type InputProps = InferToneComponentProps<DefaultToneCatalog, "Input">;
type TextareaProps = InferToneComponentProps<DefaultToneCatalog, "Textarea">;
type SwitchProps = InferToneComponentProps<DefaultToneCatalog, "Switch">;
type CheckboxProps = InferToneComponentProps<DefaultToneCatalog, "Checkbox">;
type SliderProps = InferToneComponentProps<DefaultToneCatalog, "Slider">;
type SelectProps = InferToneComponentProps<DefaultToneCatalog, "Select">;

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
}: ToneComponentRenderContext<InputProps>) {
  const autoId = React.useId();
  const inputId = `tone-jr-input-${autoId}`;
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? "") : props.value;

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
      error={props.error}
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
}: ToneComponentRenderContext<TextareaProps>) {
  const autoId = React.useId();
  const textareaId = `tone-jr-textarea-${autoId}`;
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? "") : props.value;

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
      error={props.error}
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
}: ToneComponentRenderContext<SwitchProps>) {
  const isBound = typeof bindings.checked === "function";
  const controlledChecked = isBound ? Boolean(props.checked) : props.checked;

  return (
    <div data-spec-key={elementKey}>
      <ToneSwitch
        checked={controlledChecked}
        label={props.label}
        description={props.description}
        tone={props.tone ?? "accent"}
        disabled={props.disabled}
        ariaLabel={props.ariaLabel}
        name={props.name}
        sound={false}
        haptic={false}
        onCheckedChange={(nextChecked) => {
          bindings.checked?.(nextChecked);
          emit("change", { checked: nextChecked });
        }}
      />
    </div>
  );
}

function ToneCheckboxAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<CheckboxProps>) {
  const isBound = typeof bindings.checked === "function";
  const controlledChecked = isBound
    ? props.checked === "indeterminate"
      ? "indeterminate"
      : Boolean(props.checked)
    : props.checked;

  return (
    <div data-spec-key={elementKey}>
      <ToneCheckbox
        checked={controlledChecked}
        label={props.label}
        description={props.description}
        size={props.size ?? "md"}
        disabled={props.disabled}
        required={props.required}
        ariaLabel={props.ariaLabel}
        name={props.name}
        value={props.value}
        sound={false}
        haptic={false}
        onCheckedChange={(nextChecked) => {
          bindings.checked?.(nextChecked);
          emit("change", { checked: nextChecked });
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
}: ToneComponentRenderContext<SliderProps>) {
  const isBound = typeof bindings.value === "function";
  const controlledValue: ToneSliderValue | undefined = isBound
    ? (props.value ?? props.min ?? 0)
    : props.value;

  return (
    <div data-spec-key={elementKey} className="w-full min-w-0">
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
    </div>
  );
}

function ToneSelectAdapter({
  props,
  bindings,
  emit,
  elementKey,
}: ToneComponentRenderContext<SelectProps>) {
  const autoId = React.useId();
  const selectId = `tone-jr-select-${autoId}`;
  const isBound = typeof bindings.value === "function";
  const controlledValue = isBound ? (props.value ?? "") : props.value;

  const selectNode = (
    <ToneSelect
      id={selectId}
      value={controlledValue}
      options={props.options}
      placeholder={props.placeholder}
      size={props.size ?? "md"}
      disabled={props.disabled}
      error={props.error}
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

// ── Navigation & Disclosure Adapters ────────────────────────────────────────

type SegmentedControlProps = InferToneComponentProps<DefaultToneCatalog, "SegmentedControl">;
type TabsProps = InferToneComponentProps<DefaultToneCatalog, "Tabs">;
type AccordionProps = InferToneComponentProps<DefaultToneCatalog, "Accordion">;
type BreadcrumbProps = InferToneComponentProps<DefaultToneCatalog, "Breadcrumb">;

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

function ToneTabsAdapter({
  props,
  children,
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
  const inlinePanels = props.items
    .filter((item) => item.content !== undefined)
    .map((item) => (
      <ToneTabPanel key={item.value} value={item.value}>
        {item.content}
      </ToneTabPanel>
    ));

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
        {inlinePanels}
        {children}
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
    href: item.href,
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

/**
 * Default production Tone UI registry binding all 26 `toneCatalog` entries
 * (24 real Tone UI React components + `Stack` and `Text`) directly to Tone UI's source modules.
 */
export const toneRegistry = createToneRegistry(toneCatalog, {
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
});
