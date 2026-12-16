export type TonePageTransitionKind = "sibling" | "forward" | "back" | "fade" | "none";

export interface ToneViewTransitionHandle {
  finished?: Promise<void>;
  ready?: Promise<void>;
  updateCallbackDone?: Promise<void>;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (
    cb: (() => void | Promise<void>) | { update: () => void | Promise<void>; types?: string[] }
  ) => ToneViewTransitionHandle;
};

let toneNavTransitionSeq = 0;

function splitToneNavSegments(p: string): string[] {
  const pathnameOnly = p.split(/[?#]/, 1)[0] ?? "";
  return pathnameOnly
    .replace(/^\/(zh-tw|zh|en|ja|ko|fr|de|es|pt|ar)(?=\/|$)/i, "")
    .split("/")
    .filter(Boolean);
}

/** Returns whether the browser supports the native View Transitions API. */
export function isToneViewTransitionSupported(): boolean {
  return (
    typeof document !== "undefined" &&
    typeof (document as ViewTransitionDocument).startViewTransition === "function"
  );
}

/**
 * Determine spatial navigation direction between two pathname strings (100% framework-agnostic).
 * - Cross top-level section -> `"sibling"`
 * - Deeper path within the same top-level section -> `"forward"`
 * - Shallower path within the same top-level section -> `"back"`
 * - Same depth -> `"sibling"`
 */
export function resolveToneNavDirection(
  fromPath: string,
  toPath: string
): Exclude<TonePageTransitionKind, "fade" | "none"> {
  const fromSegs = splitToneNavSegments(fromPath);
  const toSegs = splitToneNavSegments(toPath);
  if (fromSegs.length === 0 || toSegs.length === 0) return "sibling";
  if (fromSegs[0] !== toSegs[0]) return "sibling";
  if (toSegs.length > fromSegs.length) return "forward";
  if (toSegs.length < fromSegs.length) return "back";
  return "sibling";
}

/**
 * Trigger a browser View Transition with Tone spatial direction semantics (100% framework-agnostic).
 * Automatically falls back when unsupported, when `kind === "none"`, or under `reduced` / `instant` motion.
 */
export function startToneViewTransition(
  update: () => void | Promise<void>,
  options?: {
    kind?: TonePageTransitionKind;
    types?: string[];
  }
): ToneViewTransitionHandle | null {
  const kind = options?.kind ?? "sibling";
  if (typeof document === "undefined" || kind === "none") {
    void update();
    return null;
  }

  const root = document.documentElement;
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const instant = root.getAttribute("data-tone-motion") === "instant";
  const doc = document as ViewTransitionDocument;

  if (reduced || instant || typeof doc.startViewTransition !== "function") {
    void update();
    return null;
  }

  const transitionToken = String(++toneNavTransitionSeq);
  root.dataset.toneNavDir = kind;
  root.dataset.toneNavToken = transitionToken;
  const cleanup = () => {
    if (root.dataset.toneNavToken === transitionToken) {
      delete root.dataset.toneNavDir;
      delete root.dataset.toneNavToken;
    }
  };

  try {
    const types = options?.types ?? [kind];
    const vt = doc.startViewTransition({ update, types });
    vt?.finished?.then(cleanup, cleanup);
    return vt ?? null;
  } catch {
    try {
      const vt = doc.startViewTransition(update);
      vt?.finished?.then(cleanup, cleanup);
      return vt ?? null;
    } catch {
      cleanup();
      void update();
      return null;
    }
  }
}
