import * as React from "react";
import { toneCn } from "../../registry/systems/brands/tone/modules/cn.ts";
import { ToneAlert } from "../../registry/systems/brands/tone/modules/ui/alert.tsx";
import { ToneBadge } from "../../registry/systems/brands/tone/modules/ui/badge.tsx";
import { ToneButton } from "../../registry/systems/brands/tone/modules/ui/button.tsx";
import {
  ToneCard,
  ToneCardContent,
  ToneCardDescription,
  ToneCardHeader,
  ToneCardTitle,
} from "../../registry/systems/brands/tone/modules/ui/card.tsx";
import { ToneInput } from "../../registry/systems/brands/tone/modules/ui/input.tsx";
import { ToneLabel } from "../../registry/systems/brands/tone/modules/ui/label.tsx";
import { ToneSelect } from "../../registry/systems/brands/tone/modules/ui/select.tsx";
import { ToneSeparator } from "../../registry/systems/brands/tone/modules/ui/separator.tsx";
import { ToneSwitch } from "../../registry/systems/brands/tone/modules/ui/switch.tsx";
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

type CardProps = InferToneComponentProps<DefaultToneCatalog, "Card">;
type StackProps = InferToneComponentProps<DefaultToneCatalog, "Stack">;
type TextProps = InferToneComponentProps<DefaultToneCatalog, "Text">;
type ButtonProps = InferToneComponentProps<DefaultToneCatalog, "Button">;
type InputProps = InferToneComponentProps<DefaultToneCatalog, "Input">;
type SwitchProps = InferToneComponentProps<DefaultToneCatalog, "Switch">;
type SelectProps = InferToneComponentProps<DefaultToneCatalog, "Select">;
type AlertProps = InferToneComponentProps<DefaultToneCatalog, "Alert">;
type BadgeProps = InferToneComponentProps<DefaultToneCatalog, "Badge">;
type SeparatorProps = InferToneComponentProps<DefaultToneCatalog, "Separator">;

function ToneCardAdapter({ props, children, elementKey }: ToneComponentRenderContext<CardProps>) {
  const hasHeader = Boolean(props.title || props.description);
  return (
    <ToneCard
      data-spec-key={elementKey}
      variant={props.variant ?? "default"}
      radius={props.radius}
      elevated={props.elevated}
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
      surface={props.surface ?? "default"}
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

function ToneBadgeAdapter({ props, elementKey }: ToneComponentRenderContext<BadgeProps>) {
  return (
    <ToneBadge
      data-spec-key={elementKey}
      tone={props.tone ?? "neutral"}
      variant={props.variant ?? "soft"}
      dot={props.dot}
    >
      {props.label}
    </ToneBadge>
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

/**
 * Default Tone UI registry binding `toneCatalog` directly to Tone UI's real React components.
 */
export const toneRegistry = createToneRegistry(toneCatalog, {
  Card: ToneCardAdapter,
  Stack: ToneStackAdapter,
  Text: ToneTextAdapter,
  Button: ToneButtonAdapter,
  Input: ToneInputAdapter,
  Switch: ToneSwitchAdapter,
  Select: ToneSelectAdapter,
  Alert: ToneAlertAdapter,
  Badge: ToneBadgeAdapter,
  Separator: ToneSeparatorAdapter,
});
