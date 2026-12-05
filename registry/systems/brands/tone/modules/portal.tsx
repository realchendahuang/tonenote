"use client";

import * as React from "react";
import { createPortal } from "react-dom";

const ToneLocaleContext = React.createContext<"zh" | "en">("zh");

/**
 * Provides default UI locale (`"zh"` or `"en"`) to all Tone UI primitives.
 * Explicit component `locale` props always take precedence over this provider.
 */
export function ToneLocaleProvider({
  locale = "zh",
  children,
}: {
  locale?: "zh" | "en";
  children: React.ReactNode;
}) {
  return <ToneLocaleContext.Provider value={locale}>{children}</ToneLocaleContext.Provider>;
}

/**
 * Reads the active Tone UI locale from `ToneLocaleProvider` (defaults to `"zh"`),
 * with optional explicit prop override.
 */
export function useToneLocale(override?: "zh" | "en"): "zh" | "en" {
  const ctx = React.useContext(ToneLocaleContext);
  return override ?? ctx;
}

/**
 * SSR-safe isomorphic layout effect (eliminates Next.js useLayoutEffect warnings).
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * SSR-safe CSS media query observer. Returns `false` on the server and syncs on mount.
 */
export function useToneMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    mq.addListener(update);
    return () => mq.removeListener(update);
  }, [query]);

  return matches;
}

/**
 * Viewport mobile breakpoint hook. Defaults to `< 768px` (`(max-width: 767px)`).
 */
export function useToneIsMobile(breakpointPx = 768): boolean {
  const maxWidth = Math.max(0, Math.floor(breakpointPx) - 1);
  return useToneMediaQuery(`(max-width: ${maxWidth}px)`);
}

export type ToneHapticKind =
  | "selection"
  | "impact-light"
  | "impact-medium"
  | "success"
  | "warning"
  | "error";

const TONE_HAPTIC_PATTERNS: Record<ToneHapticKind, number | number[]> = {
  selection: 6,
  "impact-light": 10,
  "impact-medium": 18,
  success: [10, 40, 14],
  warning: [16, 45, 16],
  error: [22, 40, 22, 40, 28],
};

/**
 * Tactile haptic feedback helper for touch devices.
 * SSR-safe, respects `prefers-reduced-motion: reduce`, and silently no-ops when unsupported.
 */
export function triggerToneHaptic(kind: ToneHapticKind = "selection"): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  if (typeof navigator.vibrate !== "function") return;
  try {
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    navigator.vibrate(TONE_HAPTIC_PATTERNS[kind] ?? TONE_HAPTIC_PATTERNS.selection);
  } catch {
    // Ignore browser autoplay/permission restrictions on vibration API
  }
}

const TONE_INHERITED_DATA_ATTRS = [
  "data-tone-font-size",
  "data-density",
  "data-tone-density",
  "data-tone-accent",
  "data-tone-radius",
  "data-tone-surface",
  "data-tone-glass-clarity",
  "data-tone-motion",
] as const;

const TONE_SCOPE_ROOT_DATA_ATTRS = [
  "data-tn-brand",
  "data-tn-mode",
  "data-theme",
  "data-mode",
] as const;

const TONE_SCOPE_ROOT_CLASSES = ["dark", "tn-prose-cjk"] as const;

interface ToneInheritedThemeState {
  attrs: Record<string, string>;
  inlineVars: Record<string, string>;
  scopeAttrs: Record<string, string>;
  scopeClassName: string;
}

function isSameStringRecord(a: Record<string, string>, b: Record<string, string>): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (a[key] !== b[key]) return false;
  }
  return true;
}

function collectInheritedThemeState(
  source: HTMLElement | null,
  target?: HTMLElement | null
): ToneInheritedThemeState {
  const attrs: Record<string, string> = {};
  const inlineVars: Record<string, string> = {};
  const scopeAttrs: Record<string, string> = {};
  const scopeClasses = new Set<string>();
  if (!source) return { attrs, inlineVars, scopeAttrs, scopeClassName: "" };

  let el: HTMLElement | null = source;
  while (el && el !== document.body && el !== document.documentElement) {
    for (const attr of TONE_INHERITED_DATA_ATTRS) {
      if (!(attr in attrs)) {
        const val = el.getAttribute(attr);
        if (val !== null) attrs[attr] = val;
      }
    }
    if (!target || !el.contains(target)) {
      for (const attr of TONE_SCOPE_ROOT_DATA_ATTRS) {
        if (!(attr in scopeAttrs)) {
          const val = el.getAttribute(attr);
          if (val !== null) scopeAttrs[attr] = val;
        }
      }
      for (const cls of TONE_SCOPE_ROOT_CLASSES) {
        if (el.classList.contains(cls)) scopeClasses.add(cls);
      }
    }
    if (el.style && el.style.length > 0) {
      for (let i = 0; i < el.style.length; i += 1) {
        const prop = el.style[i];
        if (prop && prop.startsWith("--tone-") && !(prop in inlineVars)) {
          inlineVars[prop] = el.style.getPropertyValue(prop);
        }
      }
    }
    if (el.hasAttribute("data-tn-brand")) break;
    el = el.parentElement;
  }
  return {
    attrs,
    inlineVars,
    scopeAttrs,
    scopeClassName: Array.from(scopeClasses).join(" "),
  };
}

function resolvePortalContainer(
  explicit?: HTMLElement | null,
  ctx?: HTMLElement | null,
  anchor?: HTMLElement | null,
  viewport = false
): HTMLElement | null {
  if (typeof document === "undefined") return null;
  if (explicit) return explicit;
  if (ctx) return ctx;
  if (viewport) return document.body;
  if (anchor) {
    const customRoot = anchor.closest<HTMLElement>("[data-tone-portal-root]");
    if (customRoot) return customRoot;
    const brandRoot = anchor.closest<HTMLElement>("[data-tn-brand]");
    if (brandRoot) return brandRoot;
  }
  return document.body;
}

export const TonePortalContext = React.createContext<HTMLElement | null>(null);
const TonePortalInlineContext = React.createContext<boolean>(false);
export const TonePortalOriginContext =
  React.createContext<React.RefObject<HTMLSpanElement | null> | null>(null);

/**
 * Optional portal root provider for custom shadow roots, micro-frontends, SSR tests, or ToneNote previews.
 */
export function TonePortalProvider({
  container = null,
  inline = false,
  children,
}: {
  container?: HTMLElement | null;
  inline?: boolean;
  children: React.ReactNode;
}) {
  return (
    <TonePortalContext.Provider value={container}>
      <TonePortalInlineContext.Provider value={inline}>
        {children}
      </TonePortalInlineContext.Provider>
    </TonePortalContext.Provider>
  );
}

/**
 * Resolves Base UI portal container (`TonePortalProvider ?? closest('[data-tone-portal-root]') ?? closest('[data-tn-brand]') ?? document.body`)
 * and captures inherited Tone theme attributes/variables for scoped previews.
 */
export function useToneBasePortal(anchorRef?: React.RefObject<HTMLElement | null>) {
  const ctxContainer = React.useContext(TonePortalContext);
  const inlineCtx = React.useContext(TonePortalInlineContext);
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const [resolved, setResolved] = React.useState<{
    container: HTMLElement | null;
    attrs: Record<string, string>;
    inlineVars: Record<string, string>;
  }>({ container: null, attrs: {}, inlineVars: {} });

  useIsomorphicLayoutEffect(() => {
    const source = anchorRef?.current ?? probeRef.current;
    const sync = () => {
      const container = resolvePortalContainer(undefined, ctxContainer, source);
      const inherited = collectInheritedThemeState(source, container);
      setResolved((prev) =>
        prev.container === container &&
        isSameStringRecord(prev.attrs, inherited.attrs) &&
        isSameStringRecord(prev.inlineVars, inherited.inlineVars)
          ? prev
          : { container, attrs: inherited.attrs, inlineVars: inherited.inlineVars }
      );
    };
    sync();

    if (typeof MutationObserver === "undefined" || !source) return;
    const observed: HTMLElement[] = [];
    let el: HTMLElement | null = source;
    while (el && el !== document.documentElement) {
      observed.push(el);
      if (el.hasAttribute("data-tn-brand")) break;
      el = el.parentElement;
    }
    observed.push(document.documentElement);

    const observer = new MutationObserver(sync);
    const attrFilter = [...TONE_INHERITED_DATA_ATTRS, "style"];
    for (const node of observed) {
      observer.observe(node, { attributes: true, attributeFilter: attrFilter });
    }
    return () => observer.disconnect();
  }, [ctxContainer, anchorRef]);

  return {
    probeRef,
    container: resolved.container,
    attrs: resolved.attrs,
    inlineVars: resolved.inlineVars,
    isInline: typeof document === "undefined" || inlineCtx,
  };
}

export function resolveBaseUiButtonTrigger(node: React.ReactNode): {
  render: React.ReactElement;
  nativeButton: boolean;
  children?: React.ReactNode;
} {
  if (React.isValidElement(node)) {
    const isNativeBtn =
      node.type === "button" ||
      (typeof node.type === "object" &&
        node.type !== null &&
        (node.type as { displayName?: string }).displayName === "ToneButton");
    return { render: node, nativeButton: isNativeBtn };
  }
  return { render: <span className="inline-flex" />, nativeButton: false, children: node };
}

/**
 * Scope-aware portal primitive: mounts into `container ?? TonePortalProvider ?? closest('[data-tn-brand]') ?? document.body`
 * (or directly onto `document.body` when `viewport` is true so full-viewport fixed overlays escape
 * ancestor `transform` / `contain` containing blocks while mirroring `[data-tn-brand]`, `[data-tn-mode]`,
 * `.dark`, and `[data-tone-*]` scope state via nested `display: contents` wrappers).
 */
export function TonePortal({
  children,
  anchorRef,
  container,
  viewport = false,
}: {
  children: React.ReactNode;
  anchorRef?: React.RefObject<HTMLElement | null>;
  container?: HTMLElement | null;
  viewport?: boolean;
}) {
  const ctxContainer = React.useContext(TonePortalContext);
  const probeRef = React.useRef<HTMLSpanElement | null>(null);
  const originProbeRef = React.useRef<HTMLSpanElement | null>(null);
  const [resolved, setResolved] = React.useState<{
    target: HTMLElement | null;
    attrs: Record<string, string>;
    inlineVars: Record<string, string>;
    scopeAttrs: Record<string, string>;
    scopeClassName: string;
  }>({ target: null, attrs: {}, inlineVars: {}, scopeAttrs: {}, scopeClassName: "" });

  useIsomorphicLayoutEffect(() => {
    const source = anchorRef?.current ?? probeRef.current;
    const sync = () => {
      const target = resolvePortalContainer(container, ctxContainer, source, viewport);
      const inherited = collectInheritedThemeState(source, target);
      setResolved((prev) =>
        prev.target === target &&
        prev.scopeClassName === inherited.scopeClassName &&
        isSameStringRecord(prev.attrs, inherited.attrs) &&
        isSameStringRecord(prev.inlineVars, inherited.inlineVars) &&
        isSameStringRecord(prev.scopeAttrs, inherited.scopeAttrs)
          ? prev
          : {
              target,
              attrs: inherited.attrs,
              inlineVars: inherited.inlineVars,
              scopeAttrs: inherited.scopeAttrs,
              scopeClassName: inherited.scopeClassName,
            }
      );
    };
    sync();

    if (typeof MutationObserver === "undefined" || !source) return;
    const observed: HTMLElement[] = [];
    let el: HTMLElement | null = source;
    while (el && el !== document.body && el !== document.documentElement) {
      observed.push(el);
      if (el.hasAttribute("data-tn-brand")) break;
      el = el.parentElement;
    }
    observed.push(document.body, document.documentElement);

    const observer = new MutationObserver(sync);
    const attrFilter = [
      ...TONE_INHERITED_DATA_ATTRS,
      ...TONE_SCOPE_ROOT_DATA_ATTRS,
      "class",
      "style",
    ];
    for (const node of observed) {
      observer.observe(node, { attributes: true, attributeFilter: attrFilter });
    }
    return () => observer.disconnect();
  }, [container, ctxContainer, anchorRef, viewport]);

  const hasScopeMirror =
    Object.keys(resolved.scopeAttrs).length > 0 || resolved.scopeClassName.length > 0;

  const layerNode = (
    <TonePortalOriginContext.Provider value={originProbeRef}>
      <div
        data-tone-portal-layer="true"
        {...resolved.attrs}
        style={{
          display: "contents",
          ...(resolved.inlineVars as React.CSSProperties),
        }}
      >
        <span
          ref={originProbeRef}
          data-tone-origin-probe="true"
          aria-hidden="true"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            pointerEvents: "none",
          }}
        />
        {children}
      </div>
    </TonePortalOriginContext.Provider>
  );

  return (
    <>
      <span ref={probeRef} style={{ display: "none" }} aria-hidden="true" />
      {resolved.target
        ? createPortal(
            hasScopeMirror ? (
              <div
                data-tone-portal-scope="true"
                {...resolved.scopeAttrs}
                className={resolved.scopeClassName || undefined}
                style={{ display: "contents" }}
              >
                {layerNode}
              </div>
            ) : (
              layerNode
            ),
            resolved.target
          )
        : null}
    </>
  );
}

/* --- Global Overlay / Modal Stack Arbitration & Ref-Counted Scroll Lock --- */

interface ToneStackEntry {
  id: string;
  kind: "modal" | "floating";
  onEscape?: () => void;
}

const toneOverlayStack: ToneStackEntry[] = [];
const toneStackListeners = new Set<() => void>();
let toneGlobalKeyListenerBound = false;
let toneScrollLockCount = 0;
let toneSavedBodyOverflow = "";
let toneSavedBodyPaddingRight = "";

function emitStackChange() {
  toneStackListeners.forEach((fn) => fn());
}

function handleGlobalStackKeyDown(e: KeyboardEvent) {
  if (e.key !== "Escape") return;
  if (toneOverlayStack.length === 0) return;
  const top = toneOverlayStack[toneOverlayStack.length - 1];
  if (!top) return;
  if (top.onEscape) {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    top.onEscape();
  }
}

function ensureGlobalStackListener() {
  if (typeof window === "undefined" || toneGlobalKeyListenerBound) return;
  window.addEventListener("keydown", handleGlobalStackKeyDown, true);
  toneGlobalKeyListenerBound = true;
}

function pushOverlayStack(entry: ToneStackEntry) {
  ensureGlobalStackListener();
  const idx = toneOverlayStack.findIndex((item) => item.id === entry.id);
  if (idx >= 0) toneOverlayStack.splice(idx, 1);
  toneOverlayStack.push(entry);
  emitStackChange();
}

function updateOverlayStackHandler(id: string, onEscape?: () => void) {
  const found = toneOverlayStack.find((item) => item.id === id);
  if (found) found.onEscape = onEscape;
}

function removeOverlayStack(id: string) {
  const idx = toneOverlayStack.findIndex((item) => item.id === id);
  if (idx >= 0) {
    toneOverlayStack.splice(idx, 1);
    emitStackChange();
  }
}

function getStackPosition(id: string): { isTop: boolean; index: number } {
  const idx = toneOverlayStack.findIndex((item) => item.id === id);
  return {
    isTop: idx >= 0 && idx === toneOverlayStack.length - 1,
    index: idx,
  };
}

function acquireBodyScrollLock() {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  if (toneScrollLockCount === 0) {
    toneSavedBodyOverflow = document.body.style.overflow;
    toneSavedBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarW > 0) {
      const currentPad = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPad + scrollbarW}px`;
    }
  }
  toneScrollLockCount += 1;
}

function releaseBodyScrollLock() {
  if (typeof document === "undefined") return;
  toneScrollLockCount = Math.max(0, toneScrollLockCount - 1);
  if (toneScrollLockCount === 0) {
    document.body.style.overflow = toneSavedBodyOverflow;
    document.body.style.paddingRight = toneSavedBodyPaddingRight;
  }
}

/** Base z-indices aligned with `--tone-z-modal` (50) and `--tone-z-popover` (60). */
export const TONE_Z_MODAL_BASE = 50;
const TONE_Z_POPOVER_BASE = 60;

function resolveToneStackBaseZ(kind: "modal" | "floating"): number {
  const fallback = kind === "floating" ? TONE_Z_POPOVER_BASE : TONE_Z_MODAL_BASE;
  if (typeof window === "undefined" || typeof document === "undefined") return fallback;
  const token = kind === "floating" ? "--tone-z-popover" : "--tone-z-modal";
  const raw = window.getComputedStyle(document.documentElement).getPropertyValue(token).trim();
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * Top-of-stack Escape arbitration & deterministic z-index layering across nested modals & popovers.
 * Prevents cascading closes and prevents Escape from bleeding through to host preview shells.
 */
export function useModalStack(
  open: boolean,
  onEscape?: () => void,
  kind: "modal" | "floating" = "modal"
): { id: string; isTop: boolean; zIndex: number } {
  const id = React.useId();
  const onEscapeRef = React.useRef(onEscape);
  onEscapeRef.current = onEscape;

  const [, forceTick] = React.useState(0);

  useIsomorphicLayoutEffect(() => {
    const sub = () => forceTick((n) => n + 1);
    toneStackListeners.add(sub);
    return () => {
      toneStackListeners.delete(sub);
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (!open) return;
    pushOverlayStack({
      id,
      kind,
      onEscape: () => onEscapeRef.current?.(),
    });
    return () => {
      removeOverlayStack(id);
    };
  }, [open, id, kind]);

  React.useEffect(() => {
    if (open) {
      updateOverlayStackHandler(id, () => onEscapeRef.current?.());
    }
  }, [open, id]);

  const pos = getStackPosition(id);
  const baseZ = React.useMemo(
    () => (open ? resolveToneStackBaseZ(kind) : kind === "floating" ? TONE_Z_POPOVER_BASE : TONE_Z_MODAL_BASE),
    [open, kind]
  );
  const zIndex = pos.index >= 0 ? baseZ + pos.index * 2 : baseZ;

  return { id, isTop: pos.isTop, zIndex };
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const nodes = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return nodes.filter((el) => {
    if (el.getAttribute("aria-hidden") === "true") return false;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return false;
    return true;
  });
}

/**
 * Unified modal accessibility kernel:
 * - Saves & restores trigger focus on close
 * - Auto-focuses inside panel without overriding explicit `autoFocus`
 * - Enforces `Tab` / `Shift+Tab` focus trap on top-of-stack dialog
 * - Ref-counted body scroll lock with scrollbar-width compensation
 * - Top-of-stack Escape interception via `useModalStack`
 */
export function useDialogA11y(
  open: boolean,
  panelRef: React.RefObject<HTMLElement | null>,
  onClose: () => void,
  options?: { lockScroll?: boolean; restoreFocus?: boolean; closeOnEscape?: boolean }
): { id: string; isTop: boolean; zIndex: number } {
  const lockScroll = options?.lockScroll ?? true;
  const restoreFocus = options?.restoreFocus ?? true;
  const closeOnEscape = options?.closeOnEscape ?? true;
  const handleEscape = React.useCallback(() => {
    if (closeOnEscape) onClose();
  }, [closeOnEscape, onClose]);
  const stack = useModalStack(open, handleEscape, "modal");
  const prevFocusRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!open || typeof document === "undefined") return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;

    if (lockScroll) acquireBodyScrollLock();

    const rafId = window.requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const active = document.activeElement;
      if (active && panel.contains(active)) return;
      const focusables = getFocusableElements(panel);
      if (focusables.length > 0) {
        focusables[0]?.focus({ preventScroll: true });
      } else {
        if (!panel.hasAttribute("tabindex")) panel.setAttribute("tabindex", "-1");
        panel.focus({ preventScroll: true });
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (lockScroll) releaseBodyScrollLock();
      if (restoreFocus) {
        const prev = prevFocusRef.current;
        if (prev && prev.isConnected && typeof prev.focus === "function") {
          window.requestAnimationFrame(() => {
            prev.focus({ preventScroll: true });
          });
        }
      }
    };
  }, [open, panelRef, lockScroll, restoreFocus]);

  React.useEffect(() => {
    if (!open || !stack.isTop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusables = getFocusableElements(panel);
      if (focusables.length === 0) {
        e.preventDefault();
        panel.focus({ preventScroll: true });
        return;
      }
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (!active || active === first || !panel.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (!active || active === last || !panel.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      const panel = panelRef.current;
      const target = e.target as HTMLElement | null;
      if (!panel || !target) return;
      if (panel.contains(target)) return;
      // Permit focus inside nested portals (e.g. ToneSelect / TonePopover opened inside a Dialog)
      if (target.closest('[data-tone-portal-layer="true"]')) return;
      const focusables = getFocusableElements(panel);
      if (focusables.length > 0) {
        focusables[0]?.focus({ preventScroll: true });
      } else {
        panel.focus({ preventScroll: true });
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("focusin", onFocusIn, true);
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("focusin", onFocusIn, true);
    };
  }, [open, stack.isTop, panelRef]);

  return stack;
}

/**
 * SSR-safe prefers-reduced-motion observer.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function mergeRefs<T>(
  ...refs: ReadonlyArray<React.Ref<T> | undefined | null>
): React.RefCallback<T> {
  return (node: T | null) => {
    for (const ref of refs) {
      if (!ref) continue;
      if (typeof ref === "function") {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    }
  };
}
