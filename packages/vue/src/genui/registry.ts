/**
 * Vue 3 Generative UI Component Registry mapping ALL 38 real Vue 3 SFCs from
 * `packages/vue/src/components/` plus semantic Tone CSS views for the full
 * 59-component Tone GenUI Catalog (zero hardcoded `#hex`, `--tone-*` tokens only).
 */

import {
  isForbiddenObjectKey,
  isPlainObject,
  isSafeCatalogUrl,
  type ToneResolvedNode,
} from "@tone-ui/json-render/core";
import { computed, defineComponent, h, ref, type Component, type PropType, type VNode } from "vue";
import ToneAccordion from "../components/ToneAccordion.vue";
import ToneAlert from "../components/ToneAlert.vue";
import ToneBadge from "../components/ToneBadge.vue";
import ToneBanner from "../components/ToneBanner.vue";
import ToneBreadcrumb from "../components/ToneBreadcrumb.vue";
import ToneButton from "../components/ToneButton.vue";
import ToneButtonGroup from "../components/ToneButtonGroup.vue";
import ToneCallout from "../components/ToneCallout.vue";
import ToneCard from "../components/ToneCard.vue";
import ToneCheckbox from "../components/ToneCheckbox.vue";
import ToneCollapse from "../components/ToneCollapse.vue";
import ToneColorPicker from "../components/ToneColorPicker.vue";
import ToneDialog from "../components/ToneDialog.vue";
import ToneDrawer from "../components/ToneDrawer.vue";
import ToneDropdownMenu from "../components/ToneDropdownMenu.vue";
import ToneField from "../components/ToneField.vue";
import ToneGlass from "../components/ToneGlass.vue";
import ToneInput from "../components/ToneInput.vue";
import ToneKbd from "../components/ToneKbd.vue";
import ToneLabel from "../components/ToneLabel.vue";
import ToneMeter from "../components/ToneMeter.vue";
import TonePagination from "../components/TonePagination.vue";
import TonePopover from "../components/TonePopover.vue";
import ToneProgress from "../components/ToneProgress.vue";
import ToneProse from "../components/ToneProse.vue";
import ToneScrollArea from "../components/ToneScrollArea.vue";
import ToneSegmentedControl from "../components/ToneSegmentedControl.vue";
import ToneSelect from "../components/ToneSelect.vue";
import ToneSeparator from "../components/ToneSeparator.vue";
import ToneSheet from "../components/ToneSheet.vue";
import ToneSkeleton from "../components/ToneSkeleton.vue";
import ToneSlider from "../components/ToneSlider.vue";
import ToneSpinner from "../components/ToneSpinner.vue";
import ToneSwitch from "../components/ToneSwitch.vue";
import ToneTabs from "../components/ToneTabs.vue";
import ToneTextarea from "../components/ToneTextarea.vue";
import ToneToaster from "../components/ToneToaster.vue";
import ToneTooltip from "../components/ToneTooltip.vue";

/** All 38 real Vue 3 SFCs mounted in `@tone-ui/vue`'s GenUI registry. */
export const TONE_VUE_SFC_MAP: Readonly<Record<string, Component>> = Object.freeze({
  ToneAccordion,
  ToneAlert,
  ToneBadge,
  ToneBanner,
  ToneBreadcrumb,
  ToneButton,
  ToneButtonGroup,
  ToneCallout,
  ToneCard,
  ToneCheckbox,
  ToneCollapse,
  ToneColorPicker,
  ToneDialog,
  ToneDrawer,
  ToneDropdownMenu,
  ToneField,
  ToneGlass,
  ToneInput,
  ToneKbd,
  ToneLabel,
  ToneMeter,
  TonePagination,
  TonePopover,
  ToneProgress,
  ToneProse,
  ToneScrollArea,
  ToneSegmentedControl,
  ToneSelect,
  ToneSeparator,
  ToneSheet,
  ToneSkeleton,
  ToneSlider,
  ToneSpinner,
  ToneSwitch,
  ToneTabs,
  ToneTextarea,
  ToneToaster,
  ToneTooltip,
});

export interface ToneVueNodeRenderContext {
  readonly node: ToneResolvedNode;
  readonly renderNode: (child: ToneResolvedNode) => VNode;
  readonly renderChildren: (children?: readonly ToneResolvedNode[]) => VNode[];
}

export type ToneVueComponentRenderer = (ctx: ToneVueNodeRenderContext) => VNode;

export interface ToneVueRegistry {
  readonly components: Readonly<Record<string, ToneVueComponentRenderer>>;
  readonly sfcs: Readonly<Record<string, Component>>;
  has(componentType: string): boolean;
  get(componentType: string): ToneVueComponentRenderer | undefined;
}

// ── Value Helpers ───────────────────────────────────────────────────────────

function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asArray<T = Record<string, unknown>>(value: unknown): readonly T[] {
  return Array.isArray(value) ? (value as readonly T[]) : [];
}

function resolveFieldError(node: ToneResolvedNode): string | undefined {
  if (node.validationError) return node.validationError;
  if (typeof node.props.error === "string" && node.props.error.length > 0) return node.props.error;
  return undefined;
}

function wrapWithFieldIfNeeded(
  node: ToneResolvedNode,
  renderControl: (slotProps: { id?: string; invalid?: boolean }) => VNode
): VNode {
  const label = typeof node.props.label === "string" ? node.props.label : undefined;
  const error = resolveFieldError(node);
  const invalid = Boolean(error) || node.props.error === true;
  if (!label && !error) {
    return renderControl({ invalid });
  }
  return h(
    ToneField,
    { label, error, "data-spec-key": node.elementKey },
    {
      default: (slotProps: { id?: string; invalid?: boolean }) =>
        renderControl({ id: slotProps?.id, invalid: invalid || Boolean(slotProps?.invalid) }),
    }
  );
}

// ── Stateful Thin Wrappers for Uncontrolled Fallback + Slot Routing ─────────

const ToneGenUITabsAdapter = defineComponent({
  name: "ToneGenUITabsAdapter",
  props: {
    node: { type: Object as PropType<ToneResolvedNode>, required: true },
    renderNode: { type: Function as PropType<(child: ToneResolvedNode) => VNode>, required: true },
  },
  setup(props) {
    const items = computed(() =>
      asArray<{ value: string; label: string; disabled?: boolean; content?: string }>(
        props.node.props.items
      )
    );
    const localTab = ref<string>(
      asString(props.node.props.value ?? props.node.props.defaultValue ?? items.value[0]?.value)
    );

    const activeTab = computed(() => {
      const controlled = props.node.props.value;
      if (typeof controlled === "string" && controlled.length > 0) return controlled;
      return localTab.value || items.value[0]?.value || "";
    });

    return () => {
      const node = props.node;
      const tabItems = items.value;
      const current = activeTab.value;

      // Group child nodes by `child.slot === item.value`
      const slotted = new Map<string, ToneResolvedNode[]>();
      const unslotted: ToneResolvedNode[] = [];
      for (const child of node.children) {
        if (child.slot) {
          const list = slotted.get(child.slot) ?? [];
          list.push(child);
          slotted.set(child.slot, list);
        } else {
          unslotted.push(child);
        }
      }

      const slots: Record<string, () => VNode[]> = {};
      for (const item of tabItems) {
        slots[item.value] = () => {
          const out: VNode[] = [];
          if (typeof item.content === "string" && item.content.length > 0) {
            out.push(h("p", { class: "tone-text" }, item.content));
          }
          const routed = slotted.get(item.value) ?? [];
          for (const child of routed) {
            out.push(props.renderNode(child));
          }
          if (item.value === current && routed.length === 0 && unslotted.length > 0) {
            for (const child of unslotted) {
              out.push(props.renderNode(child));
            }
          }
          return out;
        };
      }

      return h(
        ToneTabs,
        {
          modelValue: current,
          items: tabItems.map((it) => ({
            value: it.value,
            label: it.label,
            disabled: it.disabled,
          })),
          "data-spec-key": node.elementKey,
          "onUpdate:modelValue": (nextVal: string) => {
            localTab.value = nextVal;
            node.bindings.value?.(nextVal);
            void node.emit("change", { value: nextVal });
          },
        },
        slots
      );
    };
  },
});

const ToneGenUICollapsibleAdapter = defineComponent({
  name: "ToneGenUICollapsibleAdapter",
  props: {
    node: { type: Object as PropType<ToneResolvedNode>, required: true },
    renderChildren: {
      type: Function as PropType<(children?: readonly ToneResolvedNode[]) => VNode[]>,
      required: true,
    },
  },
  setup(props) {
    const localOpen = ref<boolean>(
      asBoolean(props.node.props.open ?? props.node.props.defaultOpen)
    );
    const isOpen = computed(() =>
      typeof props.node.props.open === "boolean" ? props.node.props.open : localOpen.value
    );

    return () => {
      const node = props.node;
      const open = isOpen.value;
      return h(
        "div",
        {
          "data-slot": "collapsible",
          "data-spec-key": node.elementKey,
          "data-state": open ? "open" : "closed",
        },
        [
          h(
            "button",
            {
              type: "button",
              class: "tone-accordion-trigger",
              "aria-expanded": open ? "true" : "false",
              "data-state": open ? "open" : "closed",
              onClick: () => {
                const next = !open;
                localOpen.value = next;
                node.bindings.open?.(next);
                void node.emit("change", { open: next });
              },
            },
            asString(node.props.trigger, "Details")
          ),
          h(ToneCollapse, { open }, () => props.renderChildren()),
        ]
      );
    };
  },
});

const ToneGenUISegmentedAdapter = defineComponent({
  name: "ToneGenUISegmentedAdapter",
  props: {
    node: { type: Object as PropType<ToneResolvedNode>, required: true },
  },
  setup(props) {
    const opts = computed(() =>
      asArray<{ value: string; label: string; disabled?: boolean }>(props.node.props.options)
    );
    const localValue = ref<string>(
      asString(props.node.props.value ?? props.node.props.defaultValue ?? opts.value[0]?.value)
    );
    const current = computed(() =>
      typeof props.node.props.value === "string" ? props.node.props.value : localValue.value
    );

    return () => {
      const node = props.node;
      return h(ToneSegmentedControl, {
        modelValue: current.value,
        options: opts.value,
        ariaLabel: typeof node.props.ariaLabel === "string" ? node.props.ariaLabel : undefined,
        "data-spec-key": node.elementKey,
        "onUpdate:modelValue": (val: string) => {
          localValue.value = val;
          node.bindings.value?.(val);
          void node.emit("change", { value: val });
        },
      });
    };
  },
});

// ── Layout Spacing Maps (Token-Only, Zero Hardcoded Hex) ────────────────────

const STACK_GAP_TOKEN: Record<string, string> = {
  xs: "var(--tone-space-1-5, 0.375rem)",
  sm: "var(--tone-space-2, 0.5rem)",
  md: "var(--tone-space-4, 1rem)",
  lg: "var(--tone-space-6, 1.5rem)",
};

const STACK_ALIGN_MAP: Record<string, string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
};

const STACK_JUSTIFY_MAP: Record<string, string> = {
  start: "flex-start",
  between: "space-between",
  end: "flex-end",
};

function extractChartNumericValues(
  type: string,
  p: Readonly<Record<string, unknown>>
): { readonly nums: number[]; readonly gauge?: { value: number; min: number; max: number } } {
  if (type === "RadialGauge" && typeof p.value === "number" && Number.isFinite(p.value)) {
    const min = asNumber(p.min, 0);
    const max = asNumber(p.max, 100);
    const span = Math.max(1e-6, max - min);
    const ratio = Math.max(0, Math.min(1, (p.value - min) / span));
    return { nums: [ratio * 100], gauge: { value: p.value, min, max } };
  }

  // Canonical series arrays (BarChart / LineAreaChart)
  const series = asArray(p.series);
  if (series.length > 0 && isPlainObject(series[0])) {
    const firstData = asArray<unknown>(series[0].data);
    if (firstData.length > 0) {
      return {
        nums: firstData.map((d) =>
          typeof d === "number"
            ? Number.isFinite(d)
              ? d
              : 0
            : isPlainObject(d)
              ? asNumber(d.value ?? d.y ?? d.count, 0)
              : 0
        ),
      };
    }
  }

  // Canonical ComboChart (barSeries + lineSeries)
  const barSeries = asArray(p.barSeries);
  const lineSeries = asArray(p.lineSeries);
  const comboFirst = barSeries[0] ?? lineSeries[0];
  if (isPlainObject(comboFirst)) {
    const comboData = asArray<unknown>(comboFirst.data);
    if (comboData.length > 0) {
      return {
        nums: comboData.map((d) => (typeof d === "number" && Number.isFinite(d) ? d : 0)),
      };
    }
  }

  // Canonical FunnelChart (`stages`), MatrixHeatmap (`cells`), DonutChart/BreakdownBar (`segments`), Sparkline/HeatmapGrid (`data`)
  const rawList = asArray<Record<string, unknown> | number>(
    p.stages ?? p.cells ?? p.segments ?? p.data ?? p.items ?? p.values
  );
  if (rawList.length > 0) {
    return {
      nums: rawList.map((d) =>
        typeof d === "number"
          ? Number.isFinite(d)
            ? d
            : 0
          : asNumber(d.value ?? d.y ?? d.count, 0)
      ),
    };
  }

  if (typeof p.value === "number" && Number.isFinite(p.value)) {
    return { nums: [p.value] };
  }

  return { nums: [] };
}

function renderChartFallback(node: ToneResolvedNode): VNode {
  const p = node.props;
  const title = asString(p.title ?? p.label ?? p.ariaLabel);
  const { nums, gauge } = extractChartNumericValues(node.type, p);
  const maxVal = gauge ? 100 : Math.max(1, ...nums.map((v) => Math.abs(v)));
  const step = nums.length > 0 ? 220 / nums.length : 220;

  return h(
    ToneCard,
    {
      variant: "subtle",
      "data-spec-key": node.elementKey,
      "data-tone-chart": node.type,
    },
    {
      ...(title ? { header: () => h("span", { class: "tone-label" }, title) } : {}),
      default: () =>
        gauge
          ? h(
              "svg",
              {
                viewBox: "0 0 240 80",
                width: "100%",
                height: "80",
                role: "img",
                "aria-label": title || `${node.type}: ${gauge.value}`,
              },
              [
                h("rect", {
                  x: 10,
                  y: 32,
                  width: 220,
                  height: 16,
                  rx: 8,
                  fill: "var(--tone-bg-stage, var(--tone-bg-muted))",
                }),
                h("rect", {
                  x: 10,
                  y: 32,
                  width: Math.max(4, ((nums[0] ?? 0) / 100) * 220),
                  height: 16,
                  rx: 8,
                  fill: "var(--tone-accent, currentColor)",
                }),
              ]
            )
          : h(
              "svg",
              {
                viewBox: "0 0 240 80",
                width: "100%",
                height: "80",
                role: "img",
                "aria-label": title || node.type,
              },
              nums.map((v, i) => {
                const barH = Math.max(2, (Math.max(0, v) / maxVal) * 64);
                return h("rect", {
                  key: i,
                  x: 10 + i * step,
                  y: 72 - barH,
                  width: Math.max(4, step - 4),
                  height: barH,
                  rx: 2,
                  fill: "var(--tone-accent, currentColor)",
                });
              })
            ),
    }
  );
}

// ── Complete Default Vue 3 GenUI Registry (All 38 SFCs + All 59 Catalog) ────

function createDefaultRenderers(): Record<string, ToneVueComponentRenderer> {
  return {
    // ── Layout (6) ────────────────────────────────────────────────────────
    Card: ({ node, renderChildren }) => {
      const p = node.props;
      const title = asString(p.title);
      const description = asString(p.description);
      const hasHeader = Boolean(title || description);
      return h(
        ToneCard,
        {
          variant: p.variant === "subtle" ? "subtle" : "default",
          radius: p.radius === "md" ? "md" : "lg",
          interactive: asBoolean(p.interactive),
          "data-spec-key": node.elementKey,
        },
        {
          ...(hasHeader
            ? {
                header: () => [
                  title ? h("div", { class: "tone-card-title" }, title) : null,
                  description ? h("div", { class: "tone-card-description" }, description) : null,
                ],
              }
            : {}),
          default: () => renderChildren(),
        }
      );
    },

    Stack: ({ node, renderChildren }) => {
      const p = node.props;
      const dir = p.direction === "horizontal" ? "horizontal" : "vertical";
      const gap = asString(p.gap, "md");
      const align = asString(p.align, dir === "horizontal" ? "center" : "stretch");
      const justify = asString(p.justify, "start");
      return h(
        "div",
        {
          class: "tone-stack",
          "data-slot": "tone-stack",
          "data-spec-key": node.elementKey,
          "data-direction": dir,
          "data-gap": gap,
          style: {
            display: "flex",
            flexDirection: dir === "horizontal" ? "row" : "column",
            gap: STACK_GAP_TOKEN[gap] ?? STACK_GAP_TOKEN.md,
            alignItems: STACK_ALIGN_MAP[align] ?? "stretch",
            justifyContent: STACK_JUSTIFY_MAP[justify] ?? "flex-start",
            flexWrap: asBoolean(p.wrap) ? "wrap" : "nowrap",
            minWidth: "0",
          },
        },
        renderChildren()
      );
    },

    Text: ({ node }) => {
      const p = node.props;
      const tag = p.as === "span" || p.as === "h2" || p.as === "h3" || p.as === "p" ? p.as : "p";
      const variant = asString(p.variant, "body");
      return h(
        tag,
        {
          class: "tone-text",
          "data-slot": "tone-text",
          "data-spec-key": node.elementKey,
          "data-variant": variant,
          style: {
            fontFamily: variant === "mono" ? "var(--tone-font-mono)" : "var(--tone-font-sans)",
            color:
              variant === "muted"
                ? "var(--tone-ink-muted)"
                : variant === "caption" || variant === "mono"
                  ? "var(--tone-ink-secondary)"
                  : "var(--tone-ink)",
          },
        },
        asString(p.content)
      );
    },

    Label: ({ node }) => {
      const p = node.props;
      return h(
        ToneLabel,
        {
          forId: typeof p.htmlFor === "string" ? p.htmlFor : undefined,
          disabled: asBoolean(p.disabled),
          "data-spec-key": node.elementKey,
        },
        () => [
          asString(p.text),
          asBoolean(p.required)
            ? h("span", { style: { color: "var(--tone-danger)" } }, " *")
            : null,
        ]
      );
    },

    Separator: ({ node }) =>
      h(ToneSeparator, {
        orientation: node.props.orientation === "vertical" ? "vertical" : "horizontal",
        "data-spec-key": node.elementKey,
      }),

    Collapsible: ({ node, renderChildren }) =>
      h(ToneGenUICollapsibleAdapter, { node, renderChildren }),

    Collapse: ({ node, renderChildren }) =>
      h(ToneCollapse, { open: asBoolean(node.props.open), "data-spec-key": node.elementKey }, () =>
        renderChildren()
      ),

    // ── Feedback (10) ─────────────────────────────────────────────────────
    Alert: ({ node, renderChildren }) => {
      const p = node.props;
      return h(
        ToneAlert,
        {
          tone: asString(p.tone, "neutral"),
          title: typeof p.title === "string" ? p.title : undefined,
          dismissible: asBoolean(p.dismissible),
          "data-spec-key": node.elementKey,
          onDismiss: () => void node.emit("dismiss"),
        },
        () => [typeof p.message === "string" ? p.message : null, ...renderChildren()]
      );
    },

    Callout: ({ node, renderChildren }) => {
      const p = node.props;
      return h(
        ToneCallout,
        {
          tone: asString(p.tone, "neutral"),
          title: typeof p.title === "string" ? p.title : undefined,
          dismissible: asBoolean(p.dismissible),
          "data-spec-key": node.elementKey,
          onDismiss: () => void node.emit("dismiss"),
        },
        () => [typeof p.message === "string" ? p.message : null, ...renderChildren()]
      );
    },

    Banner: ({ node, renderChildren }) => {
      const p = node.props;
      return h(
        ToneBanner,
        {
          tone: asString(p.tone, "neutral"),
          dismissible: asBoolean(p.dismissible),
          "data-spec-key": node.elementKey,
          onDismiss: () => void node.emit("dismiss"),
        },
        () => [
          typeof p.title === "string" ? h("strong", {}, `${p.title} `) : null,
          typeof p.message === "string" ? p.message : null,
          ...renderChildren(),
        ]
      );
    },

    Badge: ({ node }) => {
      const p = node.props;
      return h(
        ToneBadge,
        {
          tone: asString(p.tone, "neutral"),
          size: p.size === "md" ? "md" : "sm",
          showIcon: p.icon !== "none",
          "data-spec-key": node.elementKey,
        },
        () => asString(p.label)
      );
    },

    Progress: ({ node }) => {
      const p = node.props;
      return h(ToneProgress, {
        value: asNumber(p.value, 0),
        max: asNumber(p.max, 100),
        tone: asString(p.tone, "neutral"),
        size: p.size === "lg" ? "lg" : "md",
        label:
          typeof p.label === "string"
            ? p.label
            : typeof p.ariaLabel === "string"
              ? p.ariaLabel
              : undefined,
        "data-spec-key": node.elementKey,
      });
    },

    Meter: ({ node }) => {
      const p = node.props;
      const rawTone = asString(p.tone, "neutral");
      const safeTone = rawTone === "usage" || rawTone === "completion" ? "accent" : rawTone;
      return h(ToneMeter, {
        value: asNumber(p.value, 0),
        min: asNumber(p.min, 0),
        max: asNumber(p.max, 100),
        tone: safeTone,
        size: p.size === "lg" ? "lg" : "md",
        label:
          typeof p.label === "string"
            ? p.label
            : typeof p.ariaLabel === "string"
              ? p.ariaLabel
              : undefined,
        "data-spec-key": node.elementKey,
      });
    },

    Skeleton: ({ node }) =>
      h(ToneSkeleton, {
        variant:
          node.props.variant === "text" ||
          node.props.variant === "circle" ||
          node.props.variant === "pill"
            ? node.props.variant
            : "default",
        rounded:
          node.props.rounded === "sm" ||
          node.props.rounded === "md" ||
          node.props.rounded === "lg" ||
          node.props.rounded === "full"
            ? node.props.rounded
            : undefined,
        lines: typeof node.props.lines === "number" ? node.props.lines : undefined,
        width: typeof node.props.width === "string" ? node.props.width : undefined,
        height: typeof node.props.height === "string" ? node.props.height : undefined,
        "data-spec-key": node.elementKey,
      }),

    Kbd: ({ node }) =>
      h(ToneKbd, { "data-spec-key": node.elementKey }, () => asString(node.props.keys)),

    Avatar: ({ node }) => {
      const p = node.props;
      const name = asString(p.name, "?");
      const src = typeof p.src === "string" && isSafeCatalogUrl(p.src) ? p.src : "";
      const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? "")
        .join("");
      return h(
        "span",
        {
          class: "tone-avatar",
          "data-slot": "avatar",
          "data-spec-key": node.elementKey,
          "data-size": asString(p.size, "md"),
          "data-shape": asString(p.shape, "circle"),
        },
        src
          ? [
              h("img", {
                src,
                alt: name,
                style: { width: "100%", height: "100%", objectFit: "cover" },
              }),
            ]
          : initials || "?"
      );
    },

    StatusView: ({ node, renderChildren }) => {
      const p = node.props;
      const isLoading = p.status === "loading" || p.tone === "loading";
      return h(
        ToneCard,
        { variant: "subtle", "data-spec-key": node.elementKey, "data-slot": "status-view" },
        () => [
          isLoading ? h(ToneSpinner, { size: "md", label: asString(p.title, "Loading") }) : null,
          p.title ? h("div", { class: "tone-card-title" }, asString(p.title)) : null,
          p.description || p.message
            ? h("p", { class: "tone-text" }, asString(p.description ?? p.message))
            : null,
          ...renderChildren(),
        ]
      );
    },

    // ── Input (9) ─────────────────────────────────────────────────────────
    Form: ({ node, renderChildren }) =>
      h(
        "form",
        {
          class: "tone-form",
          "data-slot": "form",
          "data-spec-key": node.elementKey,
          novalidate: true,
          onSubmit: (e: Event) => {
            e.preventDefault();
            const formId = asString(node.props.id ?? node.props.formId, node.elementKey);
            void node.emit("submit", { formId });
          },
        },
        renderChildren()
      ),

    Button: ({ node }) => {
      const p = node.props;
      return h(
        ToneButton,
        {
          variant: asString(p.variant, "primary"),
          size: asString(p.size, "md"),
          type: p.type === "submit" || p.type === "reset" ? p.type : "button",
          disabled: asBoolean(p.disabled),
          loading: asBoolean(p.loading),
          "data-spec-key": node.elementKey,
          onClick: () => void node.emit("press"),
        },
        () => asString(p.label, "Button")
      );
    },

    Input: ({ node }) => {
      const p = node.props;
      return wrapWithFieldIfNeeded(node, ({ id, invalid }) =>
        h(ToneInput, {
          id,
          modelValue: p.value === undefined || p.value === null ? "" : asString(p.value),
          type: asString(p.type, "text"),
          size: p.size === "sm" || p.size === "lg" ? p.size : "md",
          placeholder: typeof p.placeholder === "string" ? p.placeholder : undefined,
          disabled: asBoolean(p.disabled),
          invalid,
          "data-spec-key": node.elementKey,
          "onUpdate:modelValue": (val: string) => {
            node.bindings.value?.(val);
            void node.emit("change", { value: val });
          },
          onSubmit: (val: string) => void node.emit("submit", { value: val }),
        })
      );
    },

    Textarea: ({ node }) => {
      const p = node.props;
      return wrapWithFieldIfNeeded(node, ({ id, invalid }) =>
        h(ToneTextarea, {
          id,
          modelValue: p.value === undefined || p.value === null ? "" : asString(p.value),
          placeholder: typeof p.placeholder === "string" ? p.placeholder : undefined,
          rows: asNumber(p.rows, 3),
          disabled: asBoolean(p.disabled),
          invalid,
          "data-spec-key": node.elementKey,
          "onUpdate:modelValue": (val: string) => {
            node.bindings.value?.(val);
            void node.emit("change", { value: val });
          },
        })
      );
    },

    Switch: ({ node }) => {
      const p = node.props;
      const error = resolveFieldError(node);
      const sw = h(ToneSwitch, {
        modelValue: asBoolean(p.checked),
        disabled: asBoolean(p.disabled),
        tone: p.tone === "primary" ? "primary" : "accent",
        label: typeof p.label === "string" ? p.label : undefined,
        "data-spec-key": node.elementKey,
        "onUpdate:modelValue": (val: boolean) => {
          node.bindings.checked?.(val);
          void node.emit("change", { checked: val });
        },
      });
      if (!error) return sw;
      return h(ToneField, { error }, () => sw);
    },

    Checkbox: ({ node }) => {
      const p = node.props;
      const error = resolveFieldError(node);
      const cb = h(ToneCheckbox, {
        modelValue: p.checked === true,
        indeterminate: p.checked === "indeterminate",
        disabled: asBoolean(p.disabled),
        label: typeof p.label === "string" ? p.label : undefined,
        "data-spec-key": node.elementKey,
        "onUpdate:modelValue": (val: boolean) => {
          node.bindings.checked?.(val);
          void node.emit("change", { checked: val });
        },
      });
      if (!error) return cb;
      return h(ToneField, { error }, () => cb);
    },

    Slider: ({ node }) => {
      const p = node.props;
      const min = asNumber(p.min, 0);
      const val = Array.isArray(p.value) ? asNumber(p.value[0], min) : asNumber(p.value, min);
      return wrapWithFieldIfNeeded(node, () =>
        h(ToneSlider, {
          modelValue: val,
          min,
          max: asNumber(p.max, 100),
          step: asNumber(p.step, 1),
          disabled: asBoolean(p.disabled),
          ariaLabel: typeof p.ariaLabel === "string" ? p.ariaLabel : asString(p.label, "Slider"),
          "data-spec-key": node.elementKey,
          "onUpdate:modelValue": (nextVal: number) => {
            node.bindings.value?.(nextVal);
            void node.emit("change", { value: nextVal });
          },
        })
      );
    },

    ColorPicker: ({ node }) => {
      const p = node.props;
      const val =
        typeof p.value === "string"
          ? p.value
          : typeof p.defaultValue === "string"
            ? p.defaultValue
            : "#0B7FFF";
      const fmt =
        p.format === "hex" || p.format === "rgb" || p.format === "oklch" ? p.format : undefined;
      const defFmt =
        p.defaultFormat === "hex" || p.defaultFormat === "rgb" || p.defaultFormat === "oklch"
          ? p.defaultFormat
          : "hex";
      const formats = Array.isArray(p.formats)
        ? p.formats.filter(
            (f): f is "hex" | "rgb" | "oklch" => f === "hex" || f === "rgb" || f === "oklch"
          )
        : undefined;
      const size = p.size === "sm" || p.size === "md" || p.size === "lg" ? p.size : "md";
      return wrapWithFieldIfNeeded(node, () =>
        h(ToneColorPicker, {
          modelValue: val,
          format: fmt,
          defaultFormat: defFmt,
          formats,
          showAlpha: p.showAlpha !== false,
          showCopy: p.showCopy !== false,
          swatches: Array.isArray(p.swatches) ? p.swatches : undefined,
          size,
          disabled: asBoolean(p.disabled),
          ariaLabel:
            typeof p.ariaLabel === "string" ? p.ariaLabel : asString(p.label, "ColorPicker"),
          "data-spec-key": node.elementKey,
          "onUpdate:modelValue": (nextColor: string) => {
            node.bindings.value?.(nextColor);
            void node.emit("change", { value: nextColor });
          },
          "onUpdate:format": (nextFormat: "hex" | "rgb" | "oklch") => {
            node.bindings.format?.(nextFormat);
            void node.emit("formatChange", { format: nextFormat });
          },
        })
      );
    },

    Select: ({ node }) => {
      const p = node.props;
      const options = asArray<{ value: string; label: string; disabled?: boolean }>(p.options);
      const size = p.size === "sm" || p.size === "lg" ? p.size : "md";
      return wrapWithFieldIfNeeded(node, ({ id, invalid }) =>
        h(ToneSelect, {
          id,
          modelValue: typeof p.value === "string" ? p.value : undefined,
          options,
          placeholder: typeof p.placeholder === "string" ? p.placeholder : undefined,
          size,
          disabled: asBoolean(p.disabled),
          invalid,
          "data-spec-key": node.elementKey,
          "onUpdate:modelValue": (nextVal: string) => {
            node.bindings.value?.(nextVal);
            void node.emit("change", { value: nextVal });
          },
        })
      );
    },

    SegmentedControl: ({ node }) => h(ToneGenUISegmentedAdapter, { node }),

    // ── Navigation (3) ────────────────────────────────────────────────────
    Tabs: ({ node, renderNode }) => h(ToneGenUITabsAdapter, { node, renderNode }),

    Accordion: ({ node, renderNode }) => {
      const p = node.props;
      const items = asArray<{ id?: string; value?: string; title: string; content?: string }>(
        p.items
      ).map((item) => ({
        value: asString(item.id ?? item.value, item.title),
        title: item.title,
        content: item.content,
      }));
      const slots: Record<string, () => VNode[]> = Object.create(null) as Record<
        string,
        () => VNode[]
      >;
      for (const child of node.children) {
        if (child.slot && !isForbiddenObjectKey(child.slot)) {
          const prev = Object.hasOwn(slots, child.slot) ? slots[child.slot] : undefined;
          slots[child.slot] = () => [...(prev ? prev() : []), renderNode(child)];
        }
      }
      return h(
        ToneAccordion,
        {
          items,
          defaultValue: asArray<string>(p.value ?? p.defaultValue) as string[],
          multiple: p.type === "multiple" || p.multiple === true,
          "data-spec-key": node.elementKey,
        },
        slots
      );
    },

    Breadcrumb: ({ node }) => {
      const p = node.props;
      const safeItems = asArray<{ label: string; href?: string }>(p.items).map((item) => ({
        label: item.label,
        href: item.href && isSafeCatalogUrl(item.href) ? item.href : undefined,
      }));
      return h(ToneBreadcrumb, {
        items: safeItems,
        ariaLabel: typeof p.ariaLabel === "string" ? p.ariaLabel : undefined,
        "data-spec-key": node.elementKey,
      });
    },

    // ── Overlay (4) ───────────────────────────────────────────────────────
    Dialog: ({ node, renderChildren }) => {
      const p = node.props;
      return h(
        ToneDialog,
        {
          open: asBoolean(p.open),
          title: typeof p.title === "string" ? p.title : undefined,
          closeOnBackdrop: p.closeOnBackdrop !== false,
          "data-spec-key": node.elementKey,
          "onUpdate:open": (nextOpen: boolean) => {
            node.bindings.open?.(nextOpen);
            void node.emit("change", { open: nextOpen });
          },
        },
        () => [
          typeof p.description === "string" ? h("p", { class: "tone-text" }, p.description) : null,
          ...renderChildren(),
        ]
      );
    },

    Sheet: ({ node, renderChildren }) => {
      const p = node.props;
      return h(
        ToneSheet,
        {
          open: asBoolean(p.open),
          side: p.side === "left" ? "left" : "right",
          title: typeof p.title === "string" ? p.title : undefined,
          "data-spec-key": node.elementKey,
          "onUpdate:open": (nextOpen: boolean) => {
            node.bindings.open?.(nextOpen);
            void node.emit("change", { open: nextOpen });
          },
        },
        () => renderChildren()
      );
    },

    Drawer: ({ node, renderChildren }) => {
      const p = node.props;
      return h(
        ToneDrawer,
        {
          open: asBoolean(p.open),
          title: typeof p.title === "string" ? p.title : undefined,
          "data-spec-key": node.elementKey,
          "onUpdate:open": (nextOpen: boolean) => {
            node.bindings.open?.(nextOpen);
            void node.emit("change", { open: nextOpen });
          },
        },
        () => renderChildren()
      );
    },

    ConfirmDialog: ({ node, renderChildren }) => {
      const p = node.props;
      return h(
        ToneDialog,
        {
          open: asBoolean(p.open),
          title: typeof p.title === "string" ? p.title : "Confirm",
          "data-spec-key": node.elementKey,
          "onUpdate:open": (nextOpen: boolean) => {
            node.bindings.open?.(nextOpen);
            if (!nextOpen) void node.emit("cancel");
          },
        },
        {
          default: () => [
            typeof p.description === "string" || typeof p.message === "string"
              ? h("p", { class: "tone-text" }, asString(p.description ?? p.message))
              : null,
            ...renderChildren(),
          ],
          footer: () => [
            h(
              ToneButton,
              {
                variant: "secondary",
                onClick: () => {
                  node.bindings.open?.(false);
                  void node.emit("cancel");
                },
              },
              () => asString(p.cancelLabel, "Cancel")
            ),
            h(
              ToneButton,
              {
                variant: p.tone === "destructive" || p.destructive ? "destructive" : "primary",
                onClick: () => void node.emit("confirm"),
              },
              () => asString(p.confirmLabel, "Confirm")
            ),
          ],
        }
      );
    },

    // ── Additional Real Vue 3 SFC Direct Mappings ─────────────────────────
    ButtonGroup: ({ node, renderChildren }) =>
      h(
        ToneButtonGroup,
        {
          attached: asBoolean(node.props.attached),
          orientation: node.props.orientation === "vertical" ? "vertical" : "horizontal",
          "data-spec-key": node.elementKey,
        },
        () => renderChildren()
      ),

    DropdownMenu: ({ node }) => {
      const p = node.props;
      const items = asArray<{
        id: string;
        label: string;
        tone?: "default" | "destructive";
        disabled?: boolean;
        shortcut?: string;
      }>(p.items);
      return h(ToneDropdownMenu, {
        items,
        triggerLabel: typeof p.triggerLabel === "string" ? p.triggerLabel : "Menu",
        "data-spec-key": node.elementKey,
        onSelect: (id: string) => void node.emit("select", { id }),
      });
    },

    Field: ({ node, renderChildren }) =>
      h(
        ToneField,
        {
          label: typeof node.props.label === "string" ? node.props.label : undefined,
          error: resolveFieldError(node),
          "data-spec-key": node.elementKey,
        },
        () => renderChildren()
      ),

    Glass: ({ node, renderChildren }) => {
      const p = node.props;
      const clarity =
        p.clarity === "clear" ||
        p.clarity === "regular" ||
        p.clarity === "frosted" ||
        p.clarity === "tinted"
          ? p.clarity
          : undefined;
      const rounded =
        p.rounded === "none" ||
        p.rounded === "md" ||
        p.rounded === "lg" ||
        p.rounded === "xl" ||
        p.rounded === "pill"
          ? p.rounded
          : undefined;
      return h(
        ToneGlass,
        {
          tier: p.tier === "bar" ? "bar" : "floating",
          ...(clarity ? { clarity } : {}),
          ...(rounded ? { rounded } : {}),
          ...(p.interactive === true ? { interactive: true } : {}),
          "data-spec-key": node.elementKey,
        },
        () => renderChildren()
      );
    },

    Pagination: ({ node }) => {
      const p = node.props;
      return h(TonePagination, {
        page: asNumber(p.page, 1),
        totalPages: asNumber(p.totalPages, 1),
        "data-spec-key": node.elementKey,
        "onUpdate:page": (nextPage: number) => {
          node.bindings.page?.(nextPage);
          void node.emit("change", { page: nextPage });
        },
      });
    },

    Popover: ({ node, renderChildren }) =>
      h(
        TonePopover,
        {
          side:
            node.props.side === "top" ||
            node.props.side === "right" ||
            node.props.side === "left" ||
            node.props.side === "bottom"
              ? node.props.side
              : "bottom",
          triggerLabel:
            typeof node.props.triggerLabel === "string" ? node.props.triggerLabel : undefined,
          "data-spec-key": node.elementKey,
        },
        () => renderChildren()
      ),

    Prose: ({ node, renderChildren }) =>
      h(ToneProse, { "data-spec-key": node.elementKey }, () => [
        typeof node.props.content === "string" ? h("p", {}, node.props.content) : null,
        ...renderChildren(),
      ]),

    ScrollArea: ({ node, renderChildren }) =>
      h(
        ToneScrollArea,
        {
          hideScrollbar: asBoolean(node.props.hideScrollbar),
          "data-spec-key": node.elementKey,
        },
        () => renderChildren()
      ),

    Spinner: ({ node }) =>
      h(ToneSpinner, {
        size: node.props.size === "sm" || node.props.size === "lg" ? node.props.size : "md",
        label: typeof node.props.label === "string" ? node.props.label : "Loading",
        "data-spec-key": node.elementKey,
      }),

    Toaster: ({ node }) =>
      h(ToneToaster, {
        toasts: asArray<{
          id: string;
          title: string;
          description?: string;
          variant?: "default" | "info" | "success" | "warning" | "destructive" | "ai";
        }>(node.props.toasts),
        "data-spec-key": node.elementKey,
        onDismiss: (id: string) => void node.emit("dismiss", { id }),
      }),

    Tooltip: ({ node, renderChildren }) =>
      h(
        ToneTooltip,
        {
          content: asString(node.props.content),
          side:
            node.props.side === "top" ||
            node.props.side === "right" ||
            node.props.side === "bottom" ||
            node.props.side === "left"
              ? node.props.side
              : "top",
          "data-spec-key": node.elementKey,
        },
        () => renderChildren()
      ),

    // ── Data (6) ──────────────────────────────────────────────────────────
    KpiCard: ({ node }) => {
      const p = node.props;
      return h(
        ToneCard,
        { "data-spec-key": node.elementKey, "data-slot": "kpi-card" },
        {
          header: () => h("span", { class: "tone-label" }, asString(p.label ?? p.title, "Metric")),
          default: () => [
            h(
              "div",
              {
                style: {
                  fontSize: "var(--tone-text-2xl, 1.5rem)",
                  fontWeight: "600",
                  fontVariantNumeric: "tabular-nums",
                  color: "var(--tone-ink)",
                },
              },
              asString(p.value)
            ),
            p.delta !== undefined
              ? h(ToneBadge, { tone: asString(p.trendTone ?? p.tone, "neutral") }, () =>
                  asString(p.delta)
                )
              : null,
          ],
        }
      );
    },

    DataTable: ({ node }) => {
      const p = node.props;
      const rawCols = asArray<
        string | { key?: string; id?: string; label?: string; header?: string }
      >(p.columns);
      const cols = rawCols.map((c, idx) =>
        typeof c === "string"
          ? { key: c, label: c }
          : {
              key: asString(c.key ?? c.id, String(idx)),
              label: asString(c.label ?? c.header ?? c.key, String(idx)),
            }
      );
      const rows = asArray(p.rows ?? p.data);
      return h(
        ToneScrollArea,
        { "data-spec-key": node.elementKey, "data-slot": "data-table" },
        () =>
          h(
            "table",
            { class: "tone-table", style: { width: "100%", borderCollapse: "collapse" } },
            [
              h(
                "thead",
                {},
                h(
                  "tr",
                  {},
                  cols.map((col) =>
                    h(
                      "th",
                      {
                        key: col.key,
                        style: {
                          textAlign: "start",
                          padding: "var(--tone-space-2, 0.5rem)",
                          borderBottom: "1px solid var(--tone-border)",
                        },
                      },
                      col.label
                    )
                  )
                )
              ),
              h(
                "tbody",
                {},
                rows.map((row, ri) =>
                  h(
                    "tr",
                    { key: ri },
                    cols.map((col) => {
                      const val =
                        !isForbiddenObjectKey(col.key) &&
                        isPlainObject(row) &&
                        Object.hasOwn(row, col.key)
                          ? row[col.key]
                          : "";
                      return h(
                        "td",
                        {
                          key: col.key,
                          style: {
                            padding: "var(--tone-space-2, 0.5rem)",
                            borderBottom: "1px solid var(--tone-border-subtle, var(--tone-border))",
                          },
                        },
                        asString(val)
                      );
                    })
                  )
                )
              ),
            ]
          )
      );
    },

    VirtualDataGrid: (ctx) => createDefaultRenderers().DataTable!(ctx),

    CodeBlock: ({ node }) =>
      h(
        ToneCard,
        { variant: "subtle", "data-spec-key": node.elementKey, "data-slot": "code-block" },
        () =>
          h(
            "pre",
            { style: { fontFamily: "var(--tone-font-mono)", margin: 0, overflowX: "auto" } },
            h("code", {}, asString(node.props.code ?? node.props.content))
          )
      ),

    Markdown: ({ node }) => {
      const blocks = asString(node.props.content ?? node.props.markdown)
        .split(/\n{2,}/)
        .filter((s) => s.trim().length > 0);
      return h(ToneProse, { "data-spec-key": node.elementKey, "data-slot": "markdown" }, () =>
        blocks.map((block, i) => h("p", { key: i }, block.trim()))
      );
    },

    Timeline: ({ node }) => {
      const items = asArray<{
        title?: string;
        label?: string;
        description?: string;
        timestamp?: string;
      }>(node.props.items);
      return h(
        "ol",
        {
          class: "tone-timeline",
          "data-slot": "timeline",
          "data-spec-key": node.elementKey,
          style: { listStyle: "none", padding: 0, margin: 0 },
        },
        items.map((item, i) =>
          h(
            "li",
            {
              key: i,
              style: {
                paddingInlineStart: "var(--tone-space-3, 0.75rem)",
                borderInlineStart: "1px solid var(--tone-border)",
                marginBottom: "var(--tone-space-2, 0.5rem)",
              },
            },
            [
              h("strong", {}, asString(item.title ?? item.label)),
              item.timestamp
                ? h(
                    "span",
                    { style: { color: "var(--tone-ink-muted)", marginInlineStart: "0.5rem" } },
                    item.timestamp
                  )
                : null,
              item.description ? h("p", { class: "tone-text" }, item.description) : null,
            ]
          )
        )
      );
    },

    // ── Charts (11, Tone CSS token-only SVG views) ────────────────────────
    ChartCard: ({ node, renderChildren }) =>
      h(
        ToneCard,
        { "data-spec-key": node.elementKey, "data-slot": "chart-card" },
        {
          ...(node.props.title
            ? { header: () => h("div", { class: "tone-card-title" }, asString(node.props.title)) }
            : {}),
          default: () => renderChildren(),
        }
      ),
    BarChart: ({ node }) => renderChartFallback(node),
    LineAreaChart: ({ node }) => renderChartFallback(node),
    DonutChart: ({ node }) => renderChartFallback(node),
    Sparkline: ({ node }) => renderChartFallback(node),
    BreakdownBar: ({ node }) => renderChartFallback(node),
    ComboChart: ({ node }) => renderChartFallback(node),
    HeatmapGrid: ({ node }) => renderChartFallback(node),
    MatrixHeatmap: ({ node }) => renderChartFallback(node),
    FunnelChart: ({ node }) => renderChartFallback(node),
    RadialGauge: ({ node }) => renderChartFallback(node),

    // ── AI (9) ────────────────────────────────────────────────────────────
    ReasoningPanel: ({ node, renderChildren }) =>
      h(ToneGenUICollapsibleAdapter, {
        node: {
          ...node,
          props: {
            ...node.props,
            trigger: asString(node.props.title ?? node.props.trigger, "Reasoning"),
          },
        },
        renderChildren: () =>
          [
            typeof node.props.content === "string"
              ? h("p", { class: "tone-text" }, node.props.content)
              : null,
            ...renderChildren(),
          ].filter((v): v is VNode => v !== null),
      }),

    SourcesBar: ({ node }) => {
      const sources = asArray<{ title?: string; label?: string; url?: string; href?: string }>(
        node.props.sources ?? node.props.items
      );
      return h(
        "div",
        {
          class: "tone-stack",
          "data-slot": "sources-bar",
          "data-spec-key": node.elementKey,
          style: { display: "flex", flexWrap: "wrap", gap: "var(--tone-space-1-5, 0.375rem)" },
        },
        sources.map((src, i) => {
          const href = asString(src.url ?? src.href);
          const label = asString(src.title ?? src.label, href || `Source ${i + 1}`);
          if (href && isSafeCatalogUrl(href)) {
            return h(
              "a",
              {
                key: i,
                href,
                target: "_blank",
                rel: "noopener noreferrer",
                class: "tone-badge tone-focus",
              },
              label
            );
          }
          return h(ToneBadge, { key: i, tone: "neutral" }, () => label);
        })
      );
    },

    DiffViewer: ({ node }) => {
      const lines = asArray<string>(node.props.lines);
      const text =
        lines.length > 0 ? lines.join("\n") : asString(node.props.diff ?? node.props.content);
      return h(ToneCard, { variant: "subtle", "data-spec-key": node.elementKey }, () =>
        h("pre", { style: { fontFamily: "var(--tone-font-mono)", margin: 0 } }, h("code", {}, text))
      );
    },

    ToolTrace: ({ node }) => {
      const steps = asArray<{ name?: string; tool?: string; status?: string }>(
        node.props.steps ?? node.props.items ?? node.props.traces
      );
      return h(ToneCard, { variant: "subtle", "data-spec-key": node.elementKey }, () =>
        h(
          "ul",
          { style: { listStyle: "none", padding: 0, margin: 0 } },
          steps.map((s, i) =>
            h("li", { key: i, style: { display: "flex", gap: "0.5rem", alignItems: "center" } }, [
              h("span", {}, asString(s.name ?? s.tool, `Step ${i + 1}`)),
              s.status ? h(ToneBadge, { tone: "info" }, () => asString(s.status)) : null,
            ])
          )
        )
      );
    },

    ToolCallCard: ({ node }) => {
      const p = node.props;
      return h(
        ToneCard,
        { "data-spec-key": node.elementKey, "data-slot": "tool-call-card" },
        {
          header: () => [
            h(
              "span",
              { class: "tone-card-title" },
              asString(p.toolName ?? p.name ?? p.title, "Tool Call")
            ),
            p.status ? h(ToneBadge, { tone: "info" }, () => asString(p.status)) : null,
          ],
          default: () =>
            p.summary || p.result
              ? h(
                  "pre",
                  { style: { fontFamily: "var(--tone-font-mono)", margin: 0 } },
                  asString(p.summary ?? p.result)
                )
              : null,
        }
      );
    },

    AgentPlanCard: ({ node }) => {
      const p = node.props;
      const steps = asArray<{ title?: string; label?: string; status?: string }>(
        p.steps ?? p.items
      );
      const doneCount = steps.filter((s) => s.status === "done" || s.status === "completed").length;
      return h(
        ToneCard,
        { "data-spec-key": node.elementKey, "data-slot": "agent-plan-card" },
        {
          header: () => h("div", { class: "tone-card-title" }, asString(p.title, "Agent Plan")),
          default: () => [
            steps.length > 0
              ? h(ToneProgress, { value: doneCount, max: steps.length, tone: "accent" })
              : null,
            h(
              "ol",
              {},
              steps.map((s, i) =>
                h("li", { key: i }, asString(s.title ?? s.label, `Step ${i + 1}`))
              )
            ),
          ],
        }
      );
    },

    TokenMeter: ({ node }) => {
      const p = node.props;
      return h(ToneMeter, {
        value: asNumber(p.used ?? p.value ?? p.tokens, 0),
        max: asNumber(p.limit ?? p.budget ?? p.max, 100),
        tone: asString(p.tone, "ai"),
        label: asString(p.label, "Token Budget"),
        "data-spec-key": node.elementKey,
      });
    },

    ApprovalCard: ({ node }) => {
      const p = node.props;
      const riskLevel = asString(p.riskLevel ?? p.risk, "medium").toLowerCase();
      const isHighRisk =
        riskLevel === "high" || riskLevel === "critical" || riskLevel === "destructive";
      const badgeTone = isHighRisk ? "destructive" : riskLevel === "low" ? "neutral" : "warning";
      const scope = asArray<string>(p.scope).filter((s) => typeof s === "string" && s.length > 0);
      const parameters = asArray<{ key?: string; value?: string; description?: string }>(
        p.parameters
      ).filter((entry) => isPlainObject(entry) && typeof entry.key === "string");
      const summaryText = asString(p.description ?? p.summary);

      return h(
        ToneCard,
        {
          "data-spec-key": node.elementKey,
          "data-slot": "approval-card",
          "data-risk-level": riskLevel,
        },
        {
          header: () => [
            h("div", { class: "tone-card-title" }, asString(p.title, "Approval Required")),
            h(ToneBadge, { tone: badgeTone }, () => riskLevel),
          ],
          default: () =>
            [
              summaryText ? h("p", { class: "tone-text" }, summaryText) : null,
              scope.length > 0
                ? h(
                    "ul",
                    { "data-slot": "approval-scope", class: "tone-list" },
                    scope.map((line, i) => h("li", { key: i }, line))
                  )
                : null,
              parameters.length > 0
                ? h(
                    "dl",
                    { "data-slot": "approval-parameters", class: "tone-kv-list" },
                    parameters.flatMap((param, i) => [
                      h("dt", { key: `k-${i}`, class: "tone-label" }, asString(param.key)),
                      h("dd", { key: `v-${i}`, class: "tone-text" }, asString(param.value)),
                    ])
                  )
                : null,
            ].filter((v): v is VNode => v !== null),
          footer: () => [
            h(ToneButton, { variant: "secondary", onClick: () => void node.emit("reject") }, () =>
              asString(p.rejectLabel, "Reject")
            ),
            h(
              ToneButton,
              {
                variant: isHighRisk ? "destructive" : "primary",
                onClick: () => void node.emit("approve"),
              },
              () => asString(p.approveLabel, "Approve")
            ),
          ],
        }
      );
    },

    ContextTray: ({ node }) => {
      const items = asArray<{ label?: string; name?: string } | string>(node.props.items);
      return h(
        "div",
        {
          class: "tone-stack",
          "data-slot": "context-tray",
          "data-spec-key": node.elementKey,
          style: { display: "flex", flexWrap: "wrap", gap: "var(--tone-space-1-5, 0.375rem)" },
        },
        items.map((item, i) =>
          h(ToneBadge, { key: i, tone: "neutral" }, () =>
            typeof item === "string" ? item : asString(item.label ?? item.name)
          )
        )
      );
    },
  };
}

/**
 * Creates a Vue 3 GenUI registry backed by all 38 real Vue 3 SFCs plus semantic
 * Tone CSS renderers for the full 59-component Catalog, with optional per-component overrides.
 */
export function createToneVueRegistry(
  overrides?: Readonly<Record<string, ToneVueComponentRenderer>>
): ToneVueRegistry {
  const base = createDefaultRenderers();
  const merged: Record<string, ToneVueComponentRenderer> = { ...base };
  if (overrides) {
    for (const [key, fn] of Object.entries(overrides)) {
      if (isForbiddenObjectKey(key) || typeof fn !== "function") continue;
      merged[key] = fn;
    }
  }
  const frozen = Object.freeze(merged);
  return Object.freeze({
    components: frozen,
    sfcs: TONE_VUE_SFC_MAP,
    has: (componentType: string) => Object.hasOwn(frozen, componentType),
    get: (componentType: string) =>
      Object.hasOwn(frozen, componentType) ? frozen[componentType] : undefined,
  });
}

export const defaultToneVueRegistry: ToneVueRegistry = createToneVueRegistry();
