import { normalizeColorOutput, parseColor, type RgbaColor } from "../color.ts";
import { extractCssVariablesByMode, resolveColorMixExpressions } from "../dtcg.ts";
import { TONE_NATIVE_FALLBACKS } from "../generated/native-fallbacks.generated.ts";
import { resolveCssVarValue } from "../token-extractor.ts";

interface MotionSpringNativeMetrics {
  readonly stiffness: number;
  readonly damping: number;
  readonly mass: number;
  readonly roundedSettleMs: number;
  readonly swiftui: { readonly response: number; readonly dampingFraction: number };
  readonly compose: { readonly dampingRatio: number; readonly stiffness: number };
}

type MotionEasingsMap = {
  readonly out: readonly [number, number, number, number];
  readonly exit: readonly [number, number, number, number];
  readonly exitSpatial: readonly [number, number, number, number];
  readonly inOut: readonly [number, number, number, number];
  readonly drawer: readonly [number, number, number, number];
  readonly dialogSpring: readonly [number, number, number, number];
};

type MotionSpringsMap = {
  readonly default: MotionSpringNativeMetrics;
  readonly snappy: MotionSpringNativeMetrics;
  readonly tactile: MotionSpringNativeMetrics;
  readonly fluid: MotionSpringNativeMetrics;
  readonly gentle: MotionSpringNativeMetrics;
  readonly pressRelease: MotionSpringNativeMetrics;
};

/**
 * Analytical press-release spring fallback matching `packages/tokens/src/schema/motion.ts`
 * (`stiffness: 720, damping: 36, mass: 0.7`) until regenerated into `native-fallbacks.generated.ts`.
 */
const PRESS_RELEASE_SPRING_FALLBACK: MotionSpringNativeMetrics = {
  stiffness: 720,
  damping: 36,
  mass: 0.7,
  roundedSettleMs: 230,
  swiftui: { response: 0.196, dampingFraction: 0.802 },
  compose: { dampingRatio: 0.802, stiffness: 1028.6 },
};

const STATUS_FALLBACKS = TONE_NATIVE_FALLBACKS.status;
const GLASS_FALLBACKS = TONE_NATIVE_FALLBACKS.glass;
const MOTION_FALLBACKS = TONE_NATIVE_FALLBACKS.motion;
const MOTION_SPRINGS_FALLBACK: MotionSpringsMap = {
  ...MOTION_FALLBACKS.springs,
  pressRelease:
    (MOTION_FALLBACKS.springs as Record<string, MotionSpringNativeMetrics | undefined>)
      .pressRelease ?? PRESS_RELEASE_SPRING_FALLBACK,
};

export interface NativeTokenExportMeta {
  name?: string;
}

export interface NativeColorPair {
  light: RgbaColor;
  dark: RgbaColor;
  lightRaw: string;
  darkRaw: string;
}

export interface NativeTokenModel {
  displayName: string;
  colors: Record<string, NativeColorPair>;
  radii: Record<
    "sm" | "md" | "lg" | "xl" | "pill" | "parentDefault" | "parentPad" | "concentric",
    number
  >;
  blurEdge: Record<"sm" | "md" | "lg", number>;
  glassTiers: Record<
    "bar" | "floating" | "pill",
    { blur: number; saturate: number; darkSaturate: number }
  >;
  keyboardInset: number;
  spacing: Record<
    | "space0_5"
    | "space1"
    | "space1_5"
    | "space2"
    | "space3"
    | "space4"
    | "space5"
    | "space6"
    | "space8"
    | "space10"
    | "space12"
    | "space16"
    | "gapInline"
    | "gapField"
    | "gapSection"
    | "pagePx"
    | "gridGutter"
    | "rowPy"
    | "cardPadding"
    | "controlHeight"
    | "titlebarHeight"
    | "mobileHeaderHeight"
    | "mobileTabbarHeight"
    | "touchTargetMin"
    | "containerEditorial"
    | "sectionPy"
    | "sectionPyLg",
    number
  >;
  breakpoints: Record<"sm" | "md" | "lg" | "xl" | "xl2", number>;
  density: Record<
    "compact" | "default" | "spacious",
    Record<
      | "controlHeight"
      | "controlHeightSm"
      | "controlHeightLg"
      | "rowPy"
      | "cardPadding"
      | "gapField"
      | "gapSection",
      number
    >
  >;
  zIndex: Record<
    "base" | "sticky" | "header" | "dock" | "modal" | "popover" | "toast" | "tooltip",
    number
  >;
  fontSizes: Record<
    | "size2xs"
    | "sizeXs"
    | "sizeSm"
    | "sizeCaption"
    | "sizeBase"
    | "sizeLg"
    | "sizeXl"
    | "size2xl"
    | "size3xl"
    | "sizeDisplaySm"
    | "sizeDisplayMd"
    | "sizeDisplayLg",
    number
  >;
  leading: Record<"none" | "tight" | "snug" | "normal" | "relaxed", number>;
  tracking: Record<"tighter" | "tight" | "normal" | "wide", number>;
  weight: Record<"light" | "regular" | "medium" | "semibold" | "bold", number>;
  icons: Record<"xs" | "sm" | "md" | "lg" | "xl" | "stroke", number>;
  opacityDisabled: number;
  motionMs: Record<
    | "durInstant"
    | "durPressIn"
    | "durMicro"
    | "durControl"
    | "durPressOut"
    | "durSurface"
    | "durSheet"
    | "durSpring"
    | "durSpringSnappy"
    | "durSpringTactile"
    | "durSpringFluid"
    | "durSpringGentle"
    | "durPageExit"
    | "durPageEnter",
    number
  >;
  motion: {
    easings: MotionEasingsMap;
    springs: MotionSpringsMap;
  };
  lightVars: Map<string, string>;
  darkOnlyVars: Map<string, string>;
}

export interface NativeIconSpec {
  key: string;
  swiftCase: string;
  kotlinConst: string;
  sfSymbol: string;
  materialSymbol: string;
}

export const TONE_NATIVE_ICON_SPECS: ReadonlyArray<NativeIconSpec> = [
  {
    key: "search",
    swiftCase: "search",
    kotlinConst: "Search",
    sfSymbol: "magnifyingglass",
    materialSymbol: "search",
  },
  {
    key: "bell",
    swiftCase: "bell",
    kotlinConst: "Bell",
    sfSymbol: "bell",
    materialSymbol: "notifications",
  },
  {
    key: "trash",
    swiftCase: "trash",
    kotlinConst: "Trash",
    sfSymbol: "trash",
    materialSymbol: "delete",
  },
  {
    key: "send",
    swiftCase: "send",
    kotlinConst: "Send",
    sfSymbol: "paperplane",
    materialSymbol: "send",
  },
  {
    key: "settings",
    swiftCase: "settings",
    kotlinConst: "Settings",
    sfSymbol: "gearshape",
    materialSymbol: "settings",
  },
  {
    key: "refresh",
    swiftCase: "refresh",
    kotlinConst: "Refresh",
    sfSymbol: "arrow.clockwise",
    materialSymbol: "refresh",
  },
  {
    key: "check",
    swiftCase: "check",
    kotlinConst: "Check",
    sfSymbol: "checkmark",
    materialSymbol: "check",
  },
  {
    key: "copy",
    swiftCase: "copy",
    kotlinConst: "Copy",
    sfSymbol: "doc.on.doc",
    materialSymbol: "content_copy",
  },
  {
    key: "sparkles",
    swiftCase: "sparkles",
    kotlinConst: "Sparkles",
    sfSymbol: "sparkles",
    materialSymbol: "auto_awesome",
  },
  {
    key: "sun-moon",
    swiftCase: "sunMoon",
    kotlinConst: "SunMoon",
    sfSymbol: "circle.lefthalf.filled",
    materialSymbol: "contrast",
  },
  {
    key: "lock",
    swiftCase: "lock",
    kotlinConst: "Lock",
    sfSymbol: "lock",
    materialSymbol: "lock",
  },
  {
    key: "menu",
    swiftCase: "menu",
    kotlinConst: "Menu",
    sfSymbol: "line.3.horizontal",
    materialSymbol: "menu",
  },
  {
    key: "heart",
    swiftCase: "heart",
    kotlinConst: "Heart",
    sfSymbol: "heart",
    materialSymbol: "favorite",
  },
  {
    key: "bookmark",
    swiftCase: "bookmark",
    kotlinConst: "Bookmark",
    sfSymbol: "bookmark",
    materialSymbol: "bookmark",
  },
  {
    key: "folder",
    swiftCase: "folder",
    kotlinConst: "Folder",
    sfSymbol: "folder",
    materialSymbol: "folder",
  },
  {
    key: "terminal",
    swiftCase: "terminal",
    kotlinConst: "Terminal",
    sfSymbol: "terminal",
    materialSymbol: "terminal",
  },
  {
    key: "download",
    swiftCase: "download",
    kotlinConst: "Download",
    sfSymbol: "arrow.down.to.line",
    materialSymbol: "download",
  },
  {
    key: "upload",
    swiftCase: "upload",
    kotlinConst: "Upload",
    sfSymbol: "arrow.up.to.line",
    materialSymbol: "upload",
  },
  {
    key: "eye",
    swiftCase: "eye",
    kotlinConst: "Eye",
    sfSymbol: "eye",
    materialSymbol: "visibility",
  },
  {
    key: "zap",
    swiftCase: "zap",
    kotlinConst: "Zap",
    sfSymbol: "bolt",
    materialSymbol: "bolt",
  },
  {
    key: "shield",
    swiftCase: "shield",
    kotlinConst: "Shield",
    sfSymbol: "checkmark.shield",
    materialSymbol: "verified_user",
  },
  {
    key: "plus",
    swiftCase: "plus",
    kotlinConst: "Plus",
    sfSymbol: "plus",
    materialSymbol: "add",
  },
  {
    key: "arrow-right",
    swiftCase: "arrowRight",
    kotlinConst: "ArrowRight",
    sfSymbol: "arrow.right",
    materialSymbol: "arrow_forward",
  },
  {
    key: "layers",
    swiftCase: "layers",
    kotlinConst: "Layers",
    sfSymbol: "square.3.layers.3d",
    materialSymbol: "layers",
  },
  {
    key: "close",
    swiftCase: "close",
    kotlinConst: "Close",
    sfSymbol: "xmark",
    materialSymbol: "close",
  },
  {
    key: "chevron-down",
    swiftCase: "chevronDown",
    kotlinConst: "ChevronDown",
    sfSymbol: "chevron.down",
    materialSymbol: "expand_more",
  },
  {
    key: "chevron-right",
    swiftCase: "chevronRight",
    kotlinConst: "ChevronRight",
    sfSymbol: "chevron.right",
    materialSymbol: "chevron_right",
  },
  {
    key: "info",
    swiftCase: "info",
    kotlinConst: "Info",
    sfSymbol: "info.circle",
    materialSymbol: "info",
  },
  {
    key: "warning",
    swiftCase: "warning",
    kotlinConst: "Warning",
    sfSymbol: "exclamationmark.triangle",
    materialSymbol: "warning",
  },
  {
    key: "error",
    swiftCase: "error",
    kotlinConst: "Error",
    sfSymbol: "xmark.circle",
    materialSymbol: "error",
  },
  {
    key: "success",
    swiftCase: "success",
    kotlinConst: "Success",
    sfSymbol: "checkmark.circle",
    materialSymbol: "check_circle",
  },
  {
    key: "calendar",
    swiftCase: "calendar",
    kotlinConst: "Calendar",
    sfSymbol: "calendar",
    materialSymbol: "calendar_today",
  },
];

export const NATIVE_COLOR_SPECS: ReadonlyArray<{
  key: string;
  cssVars: readonly string[];
  fallbackLight: string;
  fallbackDark: string;
}> = [
  {
    key: "bg",
    cssVars: ["--tone-bg", "--dh-bg", "--background"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.bg,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.bg,
  },
  {
    key: "canvasBase",
    cssVars: ["--tone-canvas-base", "--tone-bg"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.bg,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.bg,
  },
  {
    key: "stage",
    cssVars: ["--tone-bg-stage", "--tone-bg-recessed"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.stage,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.stage,
  },
  {
    key: "surface",
    cssVars: ["--tone-bg-surface", "--tone-bg-card", "--dh-bg-surface", "--card"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.surface,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.surface,
  },
  {
    key: "card",
    cssVars: ["--tone-bg-card", "--dh-bg-card", "--card"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.surface,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.surface,
  },
  {
    key: "sidebar",
    cssVars: ["--tone-bg-sidebar", "--dh-bg-sidebar", "--sidebar"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.subtle,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.subtle,
  },
  {
    key: "subtle",
    cssVars: ["--tone-bg-subtle", "--tone-bg-recessed", "--dh-bg-subtle"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.subtle,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.subtle,
  },
  {
    key: "input",
    cssVars: ["--tone-bg-input", "--tone-bg-surface"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.input,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.input,
  },
  {
    key: "recessed",
    cssVars: ["--tone-bg-recessed", "--tone-bg-subtle"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.recessed,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.recessed,
  },
  {
    key: "muted",
    cssVars: ["--tone-bg-muted", "--dh-bg-muted", "--muted"],
    fallbackLight: "rgba(26, 26, 23, 0.05)",
    fallbackDark: "rgba(240, 240, 236, 0.08)",
  },
  {
    key: "elevated",
    cssVars: ["--tone-bg-elevated", "--tone-bg-popover", "--dh-bg-elevated", "--popover"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.surface,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.stage,
  },
  {
    key: "popover",
    cssVars: ["--tone-bg-popover", "--dh-bg-popover", "--popover"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.popover,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.popover,
  },
  {
    key: "bgHover",
    cssVars: ["--tone-bg-hover", "--dh-bg-hover"],
    fallbackLight: "rgba(26, 26, 23, 0.045)",
    fallbackDark: "rgba(240, 240, 236, 0.065)",
  },
  {
    key: "bgSelected",
    cssVars: ["--tone-bg-selected", "--tone-bg-hover"],
    fallbackLight: "rgba(26, 26, 23, 0.06)",
    fallbackDark: "rgba(238, 238, 236, 0.1)",
  },
  {
    key: "switchTrack",
    cssVars: ["--tone-switch-track"],
    fallbackLight: "#c9c8c2",
    fallbackDark: "#3d3c37",
  },
  {
    key: "controlAccent",
    cssVars: ["--tone-control-accent", "--tone-accent"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.accent,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.accent,
  },
  {
    key: "rail",
    cssVars: ["--tone-rail", "--tone-border"],
    fallbackLight: "rgba(26, 26, 23, 0.068)",
    fallbackDark: "rgba(240, 240, 236, 0.075)",
  },
  {
    key: "rivet",
    cssVars: ["--tone-rivet", "--tone-border-strong"],
    fallbackLight: "rgba(26, 26, 23, 0.14)",
    fallbackDark: "rgba(240, 240, 236, 0.16)",
  },
  {
    key: "opticalGridLine",
    cssVars: ["--tone-optical-grid-line", "--tone-grid-line"],
    fallbackLight: "rgba(26, 26, 23, 0.09)",
    fallbackDark: "rgba(240, 240, 236, 0.09)",
  },
  {
    key: "scrim",
    cssVars: ["--tone-scrim"],
    fallbackLight: "rgba(17, 17, 16, 0.24)",
    fallbackDark: "rgba(0, 0, 0, 0.58)",
  },
  {
    key: "ink",
    cssVars: ["--tone-ink", "--dh-ink", "--foreground"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.ink,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.ink,
  },
  {
    key: "inkSecondary",
    cssVars: ["--tone-ink-secondary", "--dh-ink-secondary"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.inkSecondary,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.inkSecondary,
  },
  {
    key: "inkMuted",
    cssVars: ["--tone-ink-muted", "--dh-ink-muted", "--muted-foreground"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.inkMuted,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.inkMuted,
  },
  {
    key: "inkFaint",
    cssVars: ["--tone-ink-faint", "--dh-ink-faint"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.inkFaint,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.inkFaint,
  },
  {
    key: "inkDisabled",
    cssVars: ["--tone-ink-disabled", "--dh-ink-disabled"],
    fallbackLight: "#a9a8a2",
    fallbackDark: "#5c5b55",
  },
  {
    key: "bgDisabled",
    cssVars: ["--tone-bg-disabled", "--dh-bg-disabled"],
    fallbackLight: "rgba(26, 26, 23, 0.045)",
    fallbackDark: "rgba(240, 240, 236, 0.045)",
  },
  {
    key: "primary",
    cssVars: ["--tone-primary", "--dh-primary", "--primary"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.primary,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.primary,
  },
  {
    key: "onPrimary",
    cssVars: ["--tone-ink-on-primary", "--dh-ink-on-primary", "--primary-foreground"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.onPrimary,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.onPrimary,
  },
  {
    key: "secondary",
    cssVars: ["--tone-secondary", "--dh-secondary", "--secondary"],
    fallbackLight: "#f3f3f2",
    fallbackDark: "#222220",
  },
  {
    key: "onSecondary",
    cssVars: ["--tone-ink-on-secondary", "--dh-ink-on-secondary", "--secondary-foreground"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.ink,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.ink,
  },
  {
    key: "accent",
    cssVars: ["--tone-accent", "--dh-accent", "--accent"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.accent,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.accent,
  },
  {
    key: "accentSolid",
    cssVars: ["--tone-accent-solid", "--tone-accent"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.solid,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.solid,
  },
  {
    key: "onAccent",
    cssVars: ["--tone-ink-on-accent", "--dh-ink-on-accent"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.onAccent,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.onAccent,
  },
  {
    key: "accentHover",
    cssVars: ["--tone-accent-hover", "--dh-accent-hover"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.hover,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.hover,
  },
  {
    key: "accentInk",
    cssVars: ["--tone-accent-ink", "--dh-accent-ink"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.ink,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.ink,
  },
  {
    key: "accentSoft",
    cssVars: ["--tone-accent-soft", "--dh-accent-soft"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.soft,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.soft,
  },
  {
    key: "accentBorder",
    cssVars: ["--tone-accent-border"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.border,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.border,
  },
  {
    key: "border",
    cssVars: ["--tone-border", "--dh-border", "--border"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.border,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.border,
  },
  {
    key: "borderSubtle",
    cssVars: ["--tone-border-subtle", "--dh-border-subtle"],
    fallbackLight: "rgba(26, 26, 23, 0.055)",
    fallbackDark: "rgba(240, 240, 236, 0.06)",
  },
  {
    key: "borderControl",
    cssVars: ["--tone-border-control", "--tone-border-strong", "--input"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.borderControl,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.borderControl,
  },
  {
    key: "borderControlSoft",
    cssVars: ["--tone-border-control-soft", "--tone-border-strong"],
    fallbackLight: "#b6b5ae",
    fallbackDark: "#4f4e48",
  },
  {
    key: "borderStrong",
    cssVars: ["--tone-border-strong", "--dh-border-strong", "--input"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.borderStrong,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.borderStrong,
  },
  {
    key: "borderHover",
    cssVars: ["--tone-border-hover", "--dh-border-hover"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.borderHover,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.borderHover,
  },
  {
    key: "ring",
    cssVars: ["--tone-ring", "--dh-ring", "--ring"],
    fallbackLight: TONE_NATIVE_FALLBACKS.accent.light.ring,
    fallbackDark: TONE_NATIVE_FALLBACKS.accent.dark.ring,
  },
  {
    key: "success",
    cssVars: ["--tone-success", "--dh-success"],
    fallbackLight: STATUS_FALLBACKS.light.success.base,
    fallbackDark: STATUS_FALLBACKS.dark.success.base,
  },
  {
    key: "successSolid",
    cssVars: ["--tone-success-solid", "--tone-success"],
    fallbackLight: STATUS_FALLBACKS.light.success.solid,
    fallbackDark: STATUS_FALLBACKS.dark.success.solid,
  },
  {
    key: "successInk",
    cssVars: ["--tone-success-ink", "--tone-success"],
    fallbackLight: STATUS_FALLBACKS.light.success.ink,
    fallbackDark: STATUS_FALLBACKS.dark.success.ink,
  },
  {
    key: "successSoft",
    cssVars: ["--tone-success-soft", "--dh-success-soft"],
    fallbackLight: STATUS_FALLBACKS.light.success.soft,
    fallbackDark: STATUS_FALLBACKS.dark.success.soft,
  },
  {
    key: "successBorder",
    cssVars: ["--tone-success-border"],
    fallbackLight: STATUS_FALLBACKS.light.success.border,
    fallbackDark: STATUS_FALLBACKS.dark.success.border,
  },
  {
    key: "onSuccess",
    cssVars: ["--tone-ink-on-success"],
    fallbackLight: STATUS_FALLBACKS.light.success.onSolid,
    fallbackDark: STATUS_FALLBACKS.dark.success.onSolid,
  },
  {
    key: "warning",
    cssVars: ["--tone-warning", "--dh-warning"],
    fallbackLight: STATUS_FALLBACKS.light.warning.base,
    fallbackDark: STATUS_FALLBACKS.dark.warning.base,
  },
  {
    key: "warningSolid",
    cssVars: ["--tone-warning-solid", "--tone-warning"],
    fallbackLight: STATUS_FALLBACKS.light.warning.solid,
    fallbackDark: STATUS_FALLBACKS.dark.warning.solid,
  },
  {
    key: "warningInk",
    cssVars: ["--tone-warning-ink", "--tone-warning"],
    fallbackLight: STATUS_FALLBACKS.light.warning.ink,
    fallbackDark: STATUS_FALLBACKS.dark.warning.ink,
  },
  {
    key: "warningSoft",
    cssVars: ["--tone-warning-soft", "--dh-warning-soft"],
    fallbackLight: STATUS_FALLBACKS.light.warning.soft,
    fallbackDark: STATUS_FALLBACKS.dark.warning.soft,
  },
  {
    key: "warningBorder",
    cssVars: ["--tone-warning-border"],
    fallbackLight: STATUS_FALLBACKS.light.warning.border,
    fallbackDark: STATUS_FALLBACKS.dark.warning.border,
  },
  {
    key: "onWarning",
    cssVars: ["--tone-ink-on-warning"],
    fallbackLight: STATUS_FALLBACKS.light.warning.onSolid,
    fallbackDark: STATUS_FALLBACKS.dark.warning.onSolid,
  },
  {
    key: "danger",
    cssVars: ["--tone-danger", "--dh-danger"],
    fallbackLight: STATUS_FALLBACKS.light.danger.base,
    fallbackDark: STATUS_FALLBACKS.dark.danger.base,
  },
  {
    key: "dangerSolid",
    cssVars: ["--tone-danger-solid", "--tone-danger", "--dh-danger-solid", "--destructive"],
    fallbackLight: STATUS_FALLBACKS.light.danger.solid,
    fallbackDark: STATUS_FALLBACKS.dark.danger.solid,
  },
  {
    key: "dangerInk",
    cssVars: ["--tone-danger-ink", "--tone-danger"],
    fallbackLight: STATUS_FALLBACKS.light.danger.ink,
    fallbackDark: STATUS_FALLBACKS.dark.danger.ink,
  },
  {
    key: "dangerSoft",
    cssVars: ["--tone-danger-soft", "--dh-danger-soft"],
    fallbackLight: STATUS_FALLBACKS.light.danger.soft,
    fallbackDark: STATUS_FALLBACKS.dark.danger.soft,
  },
  {
    key: "dangerBorder",
    cssVars: ["--tone-danger-border"],
    fallbackLight: STATUS_FALLBACKS.light.danger.border,
    fallbackDark: STATUS_FALLBACKS.dark.danger.border,
  },
  {
    key: "onDanger",
    cssVars: ["--tone-ink-on-danger", "--dh-ink-on-danger", "--destructive-foreground"],
    fallbackLight: STATUS_FALLBACKS.light.danger.onSolid,
    fallbackDark: STATUS_FALLBACKS.dark.danger.onSolid,
  },
  {
    key: "info",
    cssVars: ["--tone-info", "--dh-info"],
    fallbackLight: STATUS_FALLBACKS.light.info.base,
    fallbackDark: STATUS_FALLBACKS.dark.info.base,
  },
  {
    key: "infoSolid",
    cssVars: ["--tone-info-solid", "--tone-info"],
    fallbackLight: STATUS_FALLBACKS.light.info.solid,
    fallbackDark: STATUS_FALLBACKS.dark.info.solid,
  },
  {
    key: "infoInk",
    cssVars: ["--tone-info-ink", "--tone-info"],
    fallbackLight: STATUS_FALLBACKS.light.info.ink,
    fallbackDark: STATUS_FALLBACKS.dark.info.ink,
  },
  {
    key: "infoSoft",
    cssVars: ["--tone-info-soft", "--dh-info-soft"],
    fallbackLight: STATUS_FALLBACKS.light.info.soft,
    fallbackDark: STATUS_FALLBACKS.dark.info.soft,
  },
  {
    key: "infoBorder",
    cssVars: ["--tone-info-border"],
    fallbackLight: STATUS_FALLBACKS.light.info.border,
    fallbackDark: STATUS_FALLBACKS.dark.info.border,
  },
  {
    key: "onInfo",
    cssVars: ["--tone-ink-on-info"],
    fallbackLight: STATUS_FALLBACKS.light.info.onSolid,
    fallbackDark: STATUS_FALLBACKS.dark.info.onSolid,
  },
  {
    key: "ai",
    cssVars: ["--tone-ai", "--dh-ai"],
    fallbackLight: STATUS_FALLBACKS.light.ai.base,
    fallbackDark: STATUS_FALLBACKS.dark.ai.base,
  },
  {
    key: "aiSolid",
    cssVars: ["--tone-ai-solid", "--tone-ai"],
    fallbackLight: STATUS_FALLBACKS.light.ai.solid,
    fallbackDark: STATUS_FALLBACKS.dark.ai.solid,
  },
  {
    key: "aiInk",
    cssVars: ["--tone-ai-ink", "--tone-ai"],
    fallbackLight: STATUS_FALLBACKS.light.ai.ink,
    fallbackDark: STATUS_FALLBACKS.dark.ai.ink,
  },
  {
    key: "aiSoft",
    cssVars: ["--tone-ai-soft", "--dh-ai-soft"],
    fallbackLight: STATUS_FALLBACKS.light.ai.soft,
    fallbackDark: STATUS_FALLBACKS.dark.ai.soft,
  },
  {
    key: "aiBorder",
    cssVars: ["--tone-ai-border"],
    fallbackLight: STATUS_FALLBACKS.light.ai.border,
    fallbackDark: STATUS_FALLBACKS.dark.ai.border,
  },
  {
    key: "onAi",
    cssVars: ["--tone-ink-on-ai"],
    fallbackLight: STATUS_FALLBACKS.light.ai.onSolid,
    fallbackDark: STATUS_FALLBACKS.dark.ai.onSolid,
  },
  {
    key: "chart1",
    cssVars: ["--tone-chart-1", "--dh-chart-1"],
    fallbackLight: TONE_NATIVE_FALLBACKS.canvas.light.ink,
    fallbackDark: TONE_NATIVE_FALLBACKS.canvas.dark.ink,
  },
  {
    key: "chart2",
    cssVars: ["--tone-chart-2", "--dh-chart-2"],
    fallbackLight: "#65645f",
    fallbackDark: "#a8a69e",
  },
  {
    key: "chart3",
    cssVars: ["--tone-chart-3", "--dh-chart-3"],
    fallbackLight: "#a1a09a",
    fallbackDark: "#706f6c",
  },
  {
    key: "chart4",
    cssVars: ["--tone-chart-4", "--dh-chart-4"],
    fallbackLight: "#e54d2e",
    fallbackDark: "#e54d2e",
  },
  {
    key: "chart5",
    cssVars: ["--tone-chart-5", "--dh-chart-5"],
    fallbackLight: "#29a383",
    fallbackDark: "#29a383",
  },
  {
    key: "chart6",
    cssVars: ["--tone-chart-6", "--dh-chart-6"],
    fallbackLight: "#ffc53d",
    fallbackDark: "#ffc53d",
  },
  {
    key: "chart7",
    cssVars: ["--tone-chart-7", "--dh-chart-7"],
    fallbackLight: "#5b5bd6",
    fallbackDark: "#5b5bd6",
  },
  {
    key: "chart8",
    cssVars: ["--tone-chart-8", "--dh-chart-8"],
    fallbackLight: "#0090ff",
    fallbackDark: "#0090ff",
  },
  {
    key: "chartSeq1",
    cssVars: ["--tone-chart-seq-1"],
    fallbackLight: "#feebe7",
    fallbackDark: "#3b1813",
  },
  {
    key: "chartSeq2",
    cssVars: ["--tone-chart-seq-2"],
    fallbackLight: "#f9c6bc",
    fallbackDark: "#6e2920",
  },
  {
    key: "chartSeq3",
    cssVars: ["--tone-chart-seq-3"],
    fallbackLight: "#ec8e7b",
    fallbackDark: "#ac3928",
  },
  {
    key: "chartSeq4",
    cssVars: ["--tone-chart-seq-4"],
    fallbackLight: "#e54d2e",
    fallbackDark: "#e54d2e",
  },
  {
    key: "chartSeq5",
    cssVars: ["--tone-chart-seq-5"],
    fallbackLight: "#d13415",
    fallbackDark: "#ff977d",
  },
  {
    key: "chartDivNeg",
    cssVars: ["--tone-chart-div-neg"],
    fallbackLight: "#e5484d",
    fallbackDark: "#e5484d",
  },
  {
    key: "chartDivMid",
    cssVars: ["--tone-chart-div-mid"],
    fallbackLight: "#e3e3e0",
    fallbackDark: "#2e2d2a",
  },
  {
    key: "chartDivPos",
    cssVars: ["--tone-chart-div-pos"],
    fallbackLight: "#29a383",
    fallbackDark: "#29a383",
  },
  {
    key: "glassBg",
    cssVars: ["--tone-glass-bg", "--dh-glass-bg"],
    fallbackLight: "rgba(255, 255, 255, 0.72)",
    fallbackDark: "rgba(24, 24, 23, 0.72)",
  },
  {
    key: "glassBgClear",
    cssVars: ["--tone-glass-bg-clear", "--dh-glass-bg-clear"],
    fallbackLight: "rgba(255, 255, 255, 0.32)",
    fallbackDark: "rgba(24, 24, 23, 0.38)",
  },
  {
    key: "glassBgElevated",
    cssVars: ["--tone-glass-bg-elevated", "--dh-glass-bg-elevated"],
    fallbackLight: "rgba(255, 255, 255, 0.84)",
    fallbackDark: "rgba(34, 34, 32, 0.82)",
  },
  {
    key: "glassBorder",
    cssVars: ["--tone-glass-border", "--dh-glass-border"],
    fallbackLight: "rgba(26, 26, 23, 0.08)",
    fallbackDark: "rgba(255, 255, 255, 0.13)",
  },
  {
    key: "glassSpecular",
    cssVars: ["--tone-glass-specular", "--dh-glass-specular"],
    fallbackLight: "rgba(255, 255, 255, 0.92)",
    fallbackDark: "rgba(255, 255, 255, 0.24)",
  },
  {
    key: "glassBarBg",
    cssVars: ["--tone-glass-bar-bg", "--tone-glass-bg-elevated"],
    fallbackLight: GLASS_FALLBACKS.light.barBg,
    fallbackDark: GLASS_FALLBACKS.dark.barBg,
  },
  {
    key: "glassBarBorder",
    cssVars: ["--tone-glass-bar-border", "--tone-rail", "--tone-glass-border"],
    fallbackLight: "rgba(26, 26, 23, 0.068)",
    fallbackDark: "rgba(240, 240, 236, 0.075)",
  },
  {
    key: "glassFloatingBg",
    cssVars: ["--tone-glass-floating-bg", "--tone-glass-bg"],
    fallbackLight: GLASS_FALLBACKS.light.floatingBg,
    fallbackDark: GLASS_FALLBACKS.dark.floatingBg,
  },
  {
    key: "glassFloatingBorder",
    cssVars: ["--tone-glass-floating-border", "--tone-glass-border"],
    fallbackLight: GLASS_FALLBACKS.light.floatingBorder,
    fallbackDark: GLASS_FALLBACKS.dark.floatingBorder,
  },
  {
    key: "glassPillBg",
    cssVars: ["--tone-glass-pill-bg", "--tone-glass-bg-clear"],
    fallbackLight: GLASS_FALLBACKS.light.pillBg,
    fallbackDark: GLASS_FALLBACKS.dark.pillBg,
  },
  {
    key: "glassPillBorder",
    cssVars: ["--tone-glass-pill-border", "--tone-glass-border"],
    fallbackLight: GLASS_FALLBACKS.light.pillBorder,
    fallbackDark: GLASS_FALLBACKS.dark.pillBorder,
  },
  {
    key: "glassNestedBg",
    cssVars: ["--tone-glass-nested-bg", "--tone-glass-bg-elevated"],
    fallbackLight: "rgba(255, 255, 255, 0.78)",
    fallbackDark: "rgba(255, 255, 255, 0.08)",
  },
  {
    key: "glassNestedBorder",
    cssVars: ["--tone-glass-nested-border", "--tone-glass-border"],
    fallbackLight: "rgba(26, 26, 23, 0.085)",
    fallbackDark: "rgba(255, 255, 255, 0.14)",
  },
  {
    key: "gridLine",
    cssVars: ["--tone-grid-line", "--dh-grid-line"],
    fallbackLight: "rgba(26, 26, 23, 0.045)",
    fallbackDark: "rgba(240, 240, 236, 0.055)",
  },
  {
    key: "bevelHighlight",
    cssVars: ["--tone-bevel-highlight"],
    fallbackLight: TONE_NATIVE_FALLBACKS.bevel.lightHighlight,
    fallbackDark: TONE_NATIVE_FALLBACKS.bevel.darkHighlight,
  },
  {
    key: "bevelShadow",
    cssVars: ["--tone-bevel-shadow"],
    fallbackLight: TONE_NATIVE_FALLBACKS.bevel.lightShadow,
    fallbackDark: TONE_NATIVE_FALLBACKS.bevel.darkShadow,
  },
];

function splitTopLevelCommasSimple(input: string): string[] {
  const parts: string[] = [];
  let cur = "";
  let depth = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === "," && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

export function parsePxOrCalc(
  raw: string | undefined,
  map: Map<string, string>,
  fallback: number
): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map)
    .replace(
      /var\(\s*(?:--tone-ui-font-size|--dh-ui-font-size)\s*\)/g,
      map.get("--tone-ui-font-size") ?? map.get("--dh-ui-font-size") ?? "15px"
    )
    .trim();

  const minMaxMatch = resolved.match(/^(min|max)\(([\s\S]+)\)$/i);
  if (minMaxMatch) {
    const args = splitTopLevelCommasSimple(minMaxMatch[2]);
    if (args.length >= 2) {
      const nums = args.map((arg) => parsePxOrCalc(arg, map, Number.NaN));
      if (nums.every((n) => !Number.isNaN(n))) {
        return minMaxMatch[1].toLowerCase() === "max" ? Math.max(...nums) : Math.min(...nums);
      }
    }
  }

  const clampMatch = resolved.match(/^clamp\(([\s\S]+)\)$/i);
  if (clampMatch) {
    const args = splitTopLevelCommasSimple(clampMatch[1]);
    if (args.length === 3) {
      const minVal = parsePxOrCalc(args[0], map, Number.NaN);
      const prefVal = parsePxOrCalc(args[1], map, Number.NaN);
      const maxVal = parsePxOrCalc(args[2], map, Number.NaN);
      if (!Number.isNaN(minVal) && !Number.isNaN(maxVal)) {
        if (!Number.isNaN(prefVal)) {
          return Math.round(Math.min(maxVal, Math.max(minVal, prefVal)) * 100) / 100;
        }
        return Math.round(((minVal + maxVal) / 2) * 100) / 100;
      }
    }
  }

  const calcMatch = resolved.match(/^calc\(\s*(-?[\d.]+)px\s*([+-])\s*(-?[\d.]+)px\s*\)$/i);
  if (calcMatch) {
    const a = parseFloat(calcMatch[1]);
    const b = parseFloat(calcMatch[3]);
    if (!Number.isNaN(a) && !Number.isNaN(b)) {
      return Math.round((calcMatch[2] === "+" ? a + b : a - b) * 100) / 100;
    }
  }
  const direct = resolved.match(/^(-?[\d.]+)(px|rem|em)$/i);
  if (direct) {
    const n = parseFloat(direct[1]);
    if (!Number.isNaN(n)) {
      return direct[2].toLowerCase() === "px" ? n : Math.round(n * 16 * 100) / 100;
    }
  }
  if (resolved === "0") return 0;
  return fallback;
}

function parseDurationMs(
  raw: string | undefined,
  map: Map<string, string>,
  fallback: number
): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  const m = resolved.match(/^([\d.]+)(ms|s)$/i);
  if (!m) return fallback;
  const n = parseFloat(m[1]);
  if (Number.isNaN(n)) return fallback;
  return m[2].toLowerCase() === "s" ? Math.round(n * 1000) : Math.round(n);
}

function parseNumericVar(
  raw: string | undefined,
  map: Map<string, string>,
  fallback: number
): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  const m = resolved.match(/^(-?[\d.]+)$/);
  if (!m) return fallback;
  const n = parseFloat(m[1]);
  return Number.isNaN(n) ? fallback : n;
}

function parseEmVar(raw: string | undefined, map: Map<string, string>, fallback: number): number {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  if (resolved === "0") return 0;
  const m = resolved.match(/^(-?[\d.]+)(?:em|rem)?$/i);
  if (!m) return fallback;
  const n = parseFloat(m[1]);
  return Number.isNaN(n) ? fallback : n;
}

function parseCubicBezierVar(
  raw: string | undefined,
  map: Map<string, string>,
  fallback: readonly [number, number, number, number]
): readonly [number, number, number, number] {
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  const m = resolved.match(
    /^cubic-bezier\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)$/i
  );
  if (!m) return fallback;
  const nums = [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]), parseFloat(m[4])];
  if (nums.some((n) => Number.isNaN(n))) return fallback;
  return [nums[0], nums[1], nums[2], nums[3]] as const;
}

function pickNativeColor(
  cssVars: readonly string[],
  map: Map<string, string>,
  fallback: string
): { parsed: RgbaColor; raw: string } {
  for (const varName of cssVars) {
    const val = map.get(varName);
    if (!val) continue;
    const resolved = resolveColorMixExpressions(resolveCssVarValue(val, map)).trim();
    if (resolved.toLowerCase() === "transparent") {
      return { parsed: { r: 0, g: 0, b: 0, a: 0 }, raw: "transparent" };
    }
    const parsed = parseColor(resolved);
    if (parsed) {
      return { parsed, raw: normalizeColorOutput(resolved) };
    }
  }
  const fallbackResolved = resolveColorMixExpressions(fallback).trim();
  const fallbackParsed = parseColor(fallbackResolved) ?? { r: 0, g: 0, b: 0, a: 1 };
  return { parsed: fallbackParsed, raw: normalizeColorOutput(fallbackResolved) };
}

function parsePercentLiteral(raw: string, fallback: number): number {
  const pct = raw.trim().match(/^([\d.]+)%$/);
  if (!pct) return fallback;
  const n = parseFloat(pct[1]);
  return Number.isNaN(n) ? fallback : Math.round((n / 100) * 1000) / 1000;
}

function pickPercentFactorFrom(map: Map<string, string>, suffix: string, fallback: number): number {
  const raw = pickNativeVar(map, `--tone-${suffix}`);
  if (!raw) return fallback;
  const resolved = resolveCssVarValue(raw, map).trim();
  const pct = resolved.match(/^([\d.]+)%$/);
  if (pct) {
    const n = parseFloat(pct[1]);
    return Number.isNaN(n) ? fallback : Math.round((n / 100) * 1000) / 1000;
  }
  const num = parseFloat(resolved);
  return Number.isNaN(num) ? fallback : num;
}

export function pickNativeVar(map: Map<string, string>, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const val = map.get(key);
    if (val !== undefined) return val;
  }
  return undefined;
}

export function extractNativeTokenModel(
  css: string,
  meta?: NativeTokenExportMeta
): NativeTokenModel {
  const { light: lightMap, dark: darkOnlyMap } = extractCssVariablesByMode(css);
  const darkMap = new Map<string, string>(lightMap);
  for (const [k, v] of darkOnlyMap.entries()) {
    darkMap.set(k, v);
  }

  const colors: Record<string, NativeColorPair> = {};
  for (const spec of NATIVE_COLOR_SPECS) {
    const lightHit = pickNativeColor(spec.cssVars, lightMap, spec.fallbackLight);
    const darkHit = pickNativeColor(spec.cssVars, darkMap, spec.fallbackDark);
    colors[spec.key] = {
      light: lightHit.parsed,
      dark: darkHit.parsed,
      lightRaw: lightHit.raw,
      darkRaw: darkHit.raw,
    };
  }

  const pickPx = (suffix: string, fallback: number, ...extraKeys: string[]) =>
    parsePxOrCalc(
      pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`, ...extraKeys),
      lightMap,
      fallback
    );
  const pickMs = (suffix: string, fallback: number) =>
    parseDurationMs(
      pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`),
      lightMap,
      fallback
    );
  const pickNum = (suffix: string, fallback: number) =>
    parseNumericVar(
      pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`),
      lightMap,
      fallback
    );
  const pickEm = (suffix: string, fallback: number) =>
    parseEmVar(pickNativeVar(lightMap, `--tone-${suffix}`, `--dh-${suffix}`), lightMap, fallback);

  const parentDefault = pickPx("parent-radius", 16);
  const parentPad = pickPx("parent-pad", 6);
  const radii = {
    sm: pickPx("radius-sm", 6),
    md: pickPx("radius-md", 10),
    lg: pickPx("radius-lg", 16),
    xl: pickPx("radius-xl", 22),
    pill: pickPx("radius-pill", 9999),
    parentDefault,
    parentPad,
    concentric: pickPx("radius-concentric", Math.max(parentDefault - parentPad, 2)),
  };

  const blurEdge = {
    sm: pickPx("blur-edge-sm", 8),
    md: pickPx("blur-edge-md", 16),
    lg: pickPx("blur-edge-lg", 28),
  };

  const glassTiers = {
    bar: {
      blur: pickPx("glass-bar-blur", parseFloat(GLASS_FALLBACKS.light.barBlur)),
      saturate: pickPercentFactorFrom(
        lightMap,
        "glass-bar-saturate",
        parsePercentLiteral(GLASS_FALLBACKS.light.barSaturate, 1.4)
      ),
      darkSaturate: pickPercentFactorFrom(
        darkMap,
        "glass-bar-saturate",
        parsePercentLiteral(GLASS_FALLBACKS.dark.barSaturate, 1.4)
      ),
    },
    floating: {
      blur: pickPx("glass-floating-blur", parseFloat(GLASS_FALLBACKS.light.floatingBlur)),
      saturate: pickPercentFactorFrom(
        lightMap,
        "glass-floating-saturate",
        parsePercentLiteral(GLASS_FALLBACKS.light.floatingSaturate, 1.65)
      ),
      darkSaturate: pickPercentFactorFrom(
        darkMap,
        "glass-floating-saturate",
        parsePercentLiteral(GLASS_FALLBACKS.dark.floatingSaturate, 1.45)
      ),
    },
    pill: {
      blur: pickPx("glass-pill-blur", parseFloat(GLASS_FALLBACKS.light.pillBlur)),
      saturate: pickPercentFactorFrom(
        lightMap,
        "glass-pill-saturate",
        parsePercentLiteral(GLASS_FALLBACKS.light.pillSaturate, 1.78)
      ),
      darkSaturate: pickPercentFactorFrom(
        darkMap,
        "glass-pill-saturate",
        parsePercentLiteral(GLASS_FALLBACKS.dark.pillSaturate, 1.45)
      ),
    },
  };

  const keyboardInset = pickPx("keyboard-inset", 0);

  const spacing = {
    space0_5: pickPx("space-0-5", 2, "--tone-space-0_5"),
    space1: pickPx("space-1", 4),
    space1_5: pickPx("space-1-5", 6, "--tone-space-1_5"),
    space2: pickPx("space-2", 8),
    space3: pickPx("space-3", 12),
    space4: pickPx("space-4", 16),
    space5: pickPx("space-5", 20),
    space6: pickPx("space-6", 24),
    space8: pickPx("space-8", 32),
    space10: pickPx("space-10", 40),
    space12: pickPx("space-12", 48),
    space16: pickPx("space-16", 64),
    gapInline: pickPx("gap-inline", 6),
    gapField: pickPx("gap-field", 12),
    gapSection: pickPx("gap-section", 24),
    pagePx: pickPx("page-px", 20),
    gridGutter: pickPx("grid-gutter", 20),
    rowPy: pickPx("row-py", 10),
    cardPadding: pickPx("card-p", 20),
    controlHeight: pickPx("control-h", 36),
    titlebarHeight: pickPx("titlebar-h", 38),
    mobileHeaderHeight: pickPx("mobile-header-h", 52),
    mobileTabbarHeight: pickPx("mobile-tabbar-h", 56),
    touchTargetMin: 44,
    containerEditorial: pickPx("container-editorial", 1440),
    sectionPy: pickPx("section-py", 64),
    sectionPyLg: pickPx("section-py-lg", 88),
  };

  const breakpoints = {
    sm: pickPx("bp-sm", 640),
    md: pickPx("bp-md", 768),
    lg: pickPx("bp-lg", 1024),
    xl: pickPx("bp-xl", 1280),
    xl2: pickPx("bp-2xl", 1536),
  };

  const density = {
    compact: {
      controlHeight: 30,
      controlHeightSm: 26,
      controlHeightLg: 36,
      rowPy: 6,
      cardPadding: 14,
      gapField: 8,
      gapSection: 18,
    },
    default: {
      controlHeight: spacing.controlHeight,
      controlHeightSm: pickPx("control-h-sm", 32),
      controlHeightLg: pickPx("control-h-lg", 42),
      rowPy: spacing.rowPy,
      cardPadding: spacing.cardPadding,
      gapField: spacing.gapField,
      gapSection: spacing.gapSection,
    },
    spacious: {
      controlHeight: 44,
      controlHeightSm: 38,
      controlHeightLg: 48,
      rowPy: 14,
      cardPadding: 24,
      gapField: 16,
      gapSection: 32,
    },
  };

  const zIndex = {
    base: pickNum("z-base", 0),
    sticky: pickNum("z-sticky", 20),
    header: pickNum("z-header", 30),
    dock: pickNum("z-dock", 40),
    modal: pickNum("z-modal", 50),
    popover: pickNum("z-popover", 60),
    toast: pickNum("z-toast", 70),
    tooltip: pickNum("z-tooltip", 80),
  };

  const fontSizes = {
    size2xs: pickPx("text-2xs", 12),
    sizeXs: pickPx("text-xs", 12),
    sizeSm: pickPx("text-sm", 13),
    sizeCaption: pickPx("text-caption", 14),
    sizeBase: pickPx("text-base", 15, "--tone-ui-font-size", "--dh-ui-font-size"),
    sizeLg: pickPx("text-lg", 17),
    sizeXl: pickPx("text-xl", 19),
    size2xl: pickPx("text-2xl", 25),
    size3xl: pickPx("text-3xl", 31),
    sizeDisplaySm: pickPx("text-display-sm", 34),
    sizeDisplayMd: pickPx("text-display-md", 45),
    sizeDisplayLg: pickPx("text-display-lg", 56),
  };

  const leading = {
    none: pickNum("leading-none", 1),
    tight: pickNum("leading-tight", 1.22),
    snug: pickNum("leading-snug", 1.38),
    normal: pickNum("leading-normal", 1.65),
    relaxed: pickNum("leading-relaxed", 1.75),
  };

  const tracking = {
    tighter: pickEm("tracking-tighter", -0.028),
    tight: pickEm("tracking-tight", -0.018),
    normal: pickEm("tracking-normal", 0),
    wide: pickEm("tracking-wide", 0.02),
  };

  const weight = {
    light: pickNum("weight-light", 300),
    regular: pickNum("weight-regular", 400),
    medium: pickNum("weight-medium", 500),
    semibold: pickNum("weight-semibold", 600),
    bold: pickNum("weight-bold", 700),
  };

  const icons = {
    xs: pickPx("icon-xs", 12),
    sm: pickPx("icon-sm", 14),
    md: pickPx("icon-md", 16),
    lg: pickPx("icon-lg", 20),
    xl: pickPx("icon-xl", 24),
    stroke: pickNum("icon-stroke", 1.5),
  };

  const opacityDisabled = pickNum("opacity-disabled", 0.45);

  const motionMs = {
    durInstant: pickMs("dur-instant", MOTION_FALLBACKS.durationsMs.instant),
    durPressIn: pickMs("dur-press-in", MOTION_FALLBACKS.durationsMs.pressIn),
    durMicro: pickMs("dur-micro", MOTION_FALLBACKS.durationsMs.micro),
    durControl: pickMs("dur-control", MOTION_FALLBACKS.durationsMs.control),
    durPressOut: pickMs("dur-press-out", MOTION_FALLBACKS.durationsMs.pressOut),
    durSurface: pickMs("dur-surface", MOTION_FALLBACKS.durationsMs.surface),
    durSheet: pickMs("dur-sheet", MOTION_FALLBACKS.durationsMs.sheet),
    durSpring: pickMs("dur-spring", MOTION_FALLBACKS.durationsMs.spring),
    durSpringSnappy: pickMs("dur-spring-snappy", MOTION_FALLBACKS.durationsMs.springSnappy),
    durSpringTactile: pickMs("dur-spring-tactile", MOTION_FALLBACKS.durationsMs.springTactile),
    durSpringFluid: pickMs("dur-spring-fluid", MOTION_FALLBACKS.durationsMs.springFluid),
    durSpringGentle: pickMs("dur-spring-gentle", MOTION_FALLBACKS.durationsMs.springGentle),
    durPageExit: pickMs("dur-page-exit", MOTION_FALLBACKS.durationsMs.pageExit),
    durPageEnter: pickMs("dur-page-enter", MOTION_FALLBACKS.durationsMs.pageEnter),
  };

  const easings: MotionEasingsMap = {
    out: parseCubicBezierVar(
      pickNativeVar(lightMap, "--tone-ease-out", "--dh-ease-out"),
      lightMap,
      MOTION_FALLBACKS.easings.out
    ),
    exit: parseCubicBezierVar(
      pickNativeVar(lightMap, "--tone-ease-exit"),
      lightMap,
      MOTION_FALLBACKS.easings.exit
    ),
    exitSpatial: parseCubicBezierVar(
      pickNativeVar(lightMap, "--tone-ease-exit-spatial"),
      lightMap,
      MOTION_FALLBACKS.easings.exitSpatial
    ),
    inOut: parseCubicBezierVar(
      pickNativeVar(lightMap, "--tone-ease-in-out", "--dh-ease-in-out"),
      lightMap,
      MOTION_FALLBACKS.easings.inOut
    ),
    drawer: parseCubicBezierVar(
      pickNativeVar(lightMap, "--tone-ease-drawer"),
      lightMap,
      MOTION_FALLBACKS.easings.drawer
    ),
    dialogSpring: parseCubicBezierVar(
      pickNativeVar(lightMap, "--tone-ease-dialog-spring"),
      lightMap,
      MOTION_FALLBACKS.easings.dialogSpring
    ),
  };

  return {
    displayName: meta?.name?.trim() || "Tone UI",
    colors,
    radii,
    blurEdge,
    glassTiers,
    keyboardInset,
    spacing,
    breakpoints,
    density,
    zIndex,
    fontSizes,
    leading,
    tracking,
    weight,
    icons,
    opacityDisabled,
    motionMs,
    motion: {
      easings,
      springs: MOTION_SPRINGS_FALLBACK,
    },
    lightVars: lightMap,
    darkOnlyVars: darkOnlyMap,
  };
}
