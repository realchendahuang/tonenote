import type { ToneMotionMode } from "./motion.ts";

export type ToneColorMode = "light" | "dark";
export type ToneDensity = "compact" | "default" | "spacious";
export type ToneSurfaceMode = "default" | "solid";
export type ToneFontSize = "13" | "14" | "15" | "16";

function resolveRoot(root?: HTMLElement | null): HTMLElement | null {
  return root ?? (typeof document !== "undefined" ? document.documentElement : null);
}

/** Reads the current light/dark polarity from DOM attributes or `.dark` class. */
export function getToneMode(root?: HTMLElement | null): ToneColorMode {
  const el = resolveRoot(root);
  if (!el) return "light";
  if (
    el.classList.contains("dark") ||
    el.getAttribute("data-theme") === "dark" ||
    el.getAttribute("data-tone-mode") === "dark"
  ) {
    return "dark";
  }
  return "light";
}

const pendingModeSwitchCancelByEl = new WeakMap<HTMLElement, () => void>();

/** Atomically switches light/dark mode with zero transition flash via `.tone-theme-switching`. */
export function setToneMode(mode: ToneColorMode, root?: HTMLElement | null): void {
  const el = resolveRoot(root);
  if (!el) return;
  pendingModeSwitchCancelByEl.get(el)?.();
  pendingModeSwitchCancelByEl.delete(el);
  el.classList.add("tone-theme-switching");
  el.classList.toggle("dark", mode === "dark");
  el.setAttribute("data-theme", mode);
  el.setAttribute("data-tone-mode", mode);
  el.style.colorScheme = mode;
  if (typeof window !== "undefined" && typeof window.requestAnimationFrame === "function") {
    let raf1 = 0;
    let raf2 = 0;
    const cancel = () => {
      if (raf1 && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(raf1);
      }
      if (raf2 && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(raf2);
      }
      raf1 = 0;
      raf2 = 0;
    };
    pendingModeSwitchCancelByEl.set(el, cancel);
    raf1 = window.requestAnimationFrame(() => {
      raf1 = 0;
      raf2 = window.requestAnimationFrame(() => {
        raf2 = 0;
        pendingModeSwitchCancelByEl.delete(el);
        el.classList.remove("tone-theme-switching");
      });
    });
  } else {
    el.classList.remove("tone-theme-switching");
  }
}

export function getToneDensity(root?: HTMLElement | null): ToneDensity {
  const raw = resolveRoot(root)?.getAttribute("data-tone-density");
  if (raw === "compact" || raw === "spacious") return raw;
  return "default";
}

export function setToneDensity(density: ToneDensity, root?: HTMLElement | null): void {
  const el = resolveRoot(root);
  if (!el) return;
  if (density === "default") {
    el.removeAttribute("data-tone-density");
  } else {
    el.setAttribute("data-tone-density", density);
  }
}

export function setToneMotionMode(
  mode: Exclude<ToneMotionMode, "reduced">,
  root?: HTMLElement | null
): void {
  const el = resolveRoot(root);
  if (!el) return;
  if (mode === "instant") {
    el.setAttribute("data-tone-motion", "instant");
  } else {
    el.removeAttribute("data-tone-motion");
  }
}

export function setToneSurfaceMode(surface: ToneSurfaceMode, root?: HTMLElement | null): void {
  const el = resolveRoot(root);
  if (!el) return;
  if (surface === "solid") {
    el.setAttribute("data-tone-surface", "solid");
  } else {
    el.removeAttribute("data-tone-surface");
  }
}

export function setToneFontSize(size: ToneFontSize, root?: HTMLElement | null): void {
  const el = resolveRoot(root);
  if (!el) return;
  if (size === "15") {
    el.removeAttribute("data-tone-font-size");
  } else {
    el.setAttribute("data-tone-font-size", size);
  }
}
