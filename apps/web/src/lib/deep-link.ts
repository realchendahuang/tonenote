import * as React from "react";

const HIGHLIGHT_ATTR = "data-tone-anchor-target";
const HIGHLIGHT_DURATION_MS = 1500;

const activeHighlightTimers = new WeakMap<HTMLElement, number>();

export function isReducedOrInstantMotion(): boolean {
  if (typeof window === "undefined") return true;
  if (document.documentElement.getAttribute("data-tone-motion") === "instant") return true;
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

/**
 * Builds a clean canonical permalink for an on-page anchor while preserving intentional
 * display query parameters (color mode, accent, canvas, font) and optionally attaching `?demo=play`.
 */
export function buildSectionPermalink(
  hashId?: string,
  options?: { demo?: boolean; extraParams?: Record<string, string | undefined> }
): string {
  if (typeof window === "undefined") {
    return hashId ? `#${hashId}` : "";
  }
  const url = new URL(window.location.href);
  const cleanParams = new URLSearchParams();
  const preservedKeys = ["mode", "accent", "canvas", "font"] as const;
  for (const key of preservedKeys) {
    const val = url.searchParams.get(key);
    if (val) cleanParams.set(key, val);
  }
  if (options?.demo) {
    cleanParams.set("demo", "play");
  }
  if (options?.extraParams) {
    for (const [k, v] of Object.entries(options.extraParams)) {
      if (v) cleanParams.set(k, v);
    }
  }
  const search = cleanParams.toString();
  const hash = hashId ? `#${hashId.replace(/^#/, "")}` : "";
  return `${url.origin}${url.pathname}${search ? `?${search}` : ""}${hash}`;
}

/**
 * Briefly highlights a deep-linked anchor element with Tone's semantic accent outline
 * so visitors arriving from X or external links immediately spot the referenced section.
 */
export function highlightAnchorTarget(el: HTMLElement): void {
  if (typeof window === "undefined") return;
  const prevTimer = activeHighlightTimers.get(el);
  if (prevTimer !== undefined) {
    window.clearTimeout(prevTimer);
  }
  el.setAttribute(HIGHLIGHT_ATTR, "true");
  const timer = window.setTimeout(() => {
    el.removeAttribute(HIGHLIGHT_ATTR);
    activeHighlightTimers.delete(el);
  }, HIGHLIGHT_DURATION_MS);
  activeHighlightTimers.set(el, timer);
}

export function scrollToAnchorTarget(
  el: HTMLElement,
  options?: { block?: ScrollLogicalPosition; instant?: boolean; highlight?: boolean }
): void {
  const behavior: ScrollBehavior =
    options?.instant || isReducedOrInstantMotion() ? "auto" : "smooth";
  el.scrollIntoView({
    behavior,
    block: options?.block ?? "start",
  });
  if (options?.highlight) {
    highlightAnchorTarget(el);
  }
}

/**
 * Keeps a lazily-mounted anchor centered/aligned briefly while neighboring lazy sections settle,
 * aborting immediately on the first user scroll/pointer/keyboard gesture so we never fight the user.
 */
export function stabilizeAnchorPosition(
  getTarget: () => HTMLElement | null,
  options?: { block?: ScrollLogicalPosition; windowMs?: number }
): () => void {
  if (typeof window === "undefined") return () => {};
  const block = options?.block ?? "center";
  const windowMs = options?.windowMs ?? 850;
  let stopped = false;

  const stop = () => {
    if (stopped) return;
    stopped = true;
    window.removeEventListener("wheel", stop);
    window.removeEventListener("touchstart", stop);
    window.removeEventListener("pointerdown", stop);
    window.removeEventListener("keydown", stop);
    observer?.disconnect();
    window.clearTimeout(endTimer);
  };

  const realign = () => {
    if (stopped) return;
    const el = getTarget();
    if (!el) return;
    el.scrollIntoView({ behavior: "auto", block });
  };

  window.addEventListener("wheel", stop, { passive: true });
  window.addEventListener("touchstart", stop, { passive: true });
  window.addEventListener("pointerdown", stop, { passive: true });
  window.addEventListener("keydown", stop);

  const observer =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => realign()) : null;
  if (observer) {
    observer.observe(document.body);
  }

  const endTimer = window.setTimeout(stop, windowMs);
  return stop;
}

/**
 * Reliably scrolls to `window.location.hash` once an async route chunk finishes mounting
 * and reacts to subsequent `hashchange` events.
 */
export function useHashScrollSync({
  ready,
  block = "start",
  highlight = true,
  enabled = true,
}: {
  ready: boolean;
  block?: ScrollLogicalPosition;
  highlight?: boolean;
  enabled?: boolean;
}): void {
  React.useEffect(() => {
    if (!enabled || !ready || typeof window === "undefined") return;

    let rafId: number | null = null;
    let stopStabilize: (() => void) | null = null;

    const tryScroll = (instant: boolean, attemptsLeft = 20) => {
      const rawHash = window.location.hash.replace(/^#/, "");
      if (!rawHash) return;
      let decoded = rawHash;
      try {
        decoded = decodeURIComponent(rawHash);
      } catch {
        // Keep raw hash if malformed percent encoding.
      }
      const target = document.getElementById(decoded);
      if (target) {
        scrollToAnchorTarget(target, { block, instant, highlight });
        stopStabilize?.();
        stopStabilize = stabilizeAnchorPosition(() => document.getElementById(decoded), {
          block,
          windowMs: 650,
        });
        return;
      }
      if (attemptsLeft > 0) {
        rafId = window.requestAnimationFrame(() => tryScroll(instant, attemptsLeft - 1));
      }
    };

    tryScroll(true);

    const onHashChange = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      tryScroll(false);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      stopStabilize?.();
    };
  }, [block, enabled, highlight, ready]);
}

export function useCopySectionLink(): {
  copiedId: string | null;
  copySectionLink: (
    hashId?: string,
    options?: { demo?: boolean; updateHash?: boolean; key?: string }
  ) => string;
} {
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);

  const copySectionLink = React.useCallback(
    (hashId?: string, options?: { demo?: boolean; updateHash?: boolean; key?: string }) => {
      const url = buildSectionPermalink(hashId, { demo: options?.demo });
      if (typeof window !== "undefined") {
        try {
          void navigator.clipboard?.writeText(url);
        } catch {
          // Ignore clipboard permission errors in restricted contexts.
        }
        if (options?.updateHash && hashId) {
          const nextHash = `#${hashId.replace(/^#/, "")}`;
          if (window.location.hash !== nextHash) {
            window.history.replaceState(
              window.history.state,
              "",
              `${window.location.pathname}${window.location.search}${nextHash}`
            );
          }
        }
      }
      const stateKey = options?.key ?? hashId ?? "__page__";
      setCopiedId(stateKey);
      if (timerRef.current !== null && typeof window !== "undefined") {
        window.clearTimeout(timerRef.current);
      }
      if (typeof window !== "undefined") {
        timerRef.current = window.setTimeout(() => setCopiedId(null), 1500);
      }
      return url;
    },
    []
  );

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null && typeof window !== "undefined") {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { copiedId, copySectionLink };
}
