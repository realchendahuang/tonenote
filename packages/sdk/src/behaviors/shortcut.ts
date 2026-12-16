import { isEditableElement, isImeComposingEvent } from "../store.ts";

export type ShortcutPlatform = "auto" | "mac" | "other";

export interface ShortcutBinding {
  /** Key combination string, e.g. `"Mod+K"`, `"Shift+Mod+P"`, `"/"`, `"Escape"`. */
  combo: string;
  /** Handler invoked when the shortcut matches. */
  handler: (event: KeyboardEvent) => void;
  /** Prevent default browser action when matched (default: true). */
  preventDefault?: boolean;
  /** Stop event propagation when matched (default: false). */
  stopPropagation?: boolean;
  /** Allow firing while focus is inside `<input>`, `<textarea>`, or `contenteditable` (default: false). */
  allowInEditable?: boolean;
  /** Optional guard returning false to skip firing. */
  when?: () => boolean;
}

export interface ShortcutOptions {
  /** Initial shortcut bindings. */
  bindings?: readonly ShortcutBinding[];
  /** DOM target to attach the `keydown` listener to (defaults to global `document`). */
  target?: EventTarget | null;
  /** Platform mode controlling how `"Mod"` resolves (`Meta` on mac, `Ctrl` elsewhere). */
  platform?: ShortcutPlatform;
  /** Whether listening starts enabled (default: true). */
  enabled?: boolean;
  /** Attach listener in capture phase (default: false). */
  capture?: boolean;
}

export interface ShortcutBehavior {
  register: (binding: ShortcutBinding) => () => void;
  enable: () => void;
  disable: () => void;
  isEnabled: () => boolean;
  handleKeyDown: (event: KeyboardEvent) => boolean;
  getBindings: () => readonly ShortcutBinding[];
  destroy: () => void;
}

interface ParsedCombo {
  key: string;
  mod: boolean;
  ctrl: boolean;
  meta: boolean;
  alt: boolean;
  shift: boolean;
  isShiftedSymbol: boolean;
}

const SHIFTED_SYMBOLS = new Set([
  "?",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "+",
  "{",
  "}",
  "|",
  ":",
  '"',
  "<",
  ">",
  "~",
]);

function detectIsMac(platform: ShortcutPlatform): boolean {
  if (platform === "mac") return true;
  if (platform === "other") return false;
  if (typeof navigator === "undefined") return false;
  const info = `${navigator.platform ?? ""} ${navigator.userAgent ?? ""}`;
  return /mac|iphone|ipad|ipod/i.test(info);
}

function normalizeKeyToken(raw: string): string {
  const lower = raw.trim().toLowerCase();
  switch (lower) {
    case "esc":
    case "escape":
      return "escape";
    case "space":
    case "spacebar":
      return " ";
    case "enter":
    case "return":
      return "enter";
    case "up":
    case "arrowup":
      return "arrowup";
    case "down":
    case "arrowdown":
      return "arrowdown";
    case "left":
    case "arrowleft":
      return "arrowleft";
    case "right":
    case "arrowright":
      return "arrowright";
    default:
      return lower;
  }
}

function tokenizeCombo(combo: string): string[] {
  const trimmed = combo.trim();
  if (trimmed === "+") return ["+"];

  const tokens: string[] = [];
  let i = 0;
  while (i < trimmed.length) {
    while (i < trimmed.length && trimmed[i] === " ") i += 1;
    if (i >= trimmed.length) break;

    if (trimmed[i] === "+") {
      // Leading or consecutive `+` represents the literal "+" key (e.g. `Mod++`, `Shift++`)
      tokens.push("+");
      i += 1;
      continue;
    }

    const start = i;
    while (i < trimmed.length && trimmed[i] !== "+") {
      i += 1;
    }
    const part = trimmed.slice(start, i).trim();
    if (part.length > 0) {
      tokens.push(part);
    }
    if (i < trimmed.length && trimmed[i] === "+") {
      i += 1; // consume separator `+`
      // Trailing `+` after separator (e.g. `Mod++`) -> next iteration handles the literal `+`
    }
  }
  return tokens;
}

function parseCombo(combo: string): ParsedCombo {
  const parts = tokenizeCombo(combo);

  let mod = false;
  let ctrl = false;
  let meta = false;
  let alt = false;
  let shift = false;
  let rawKey = "";

  for (const part of parts) {
    const lower = part.toLowerCase();
    if (lower === "mod" || lower === "$mod") {
      mod = true;
    } else if (lower === "ctrl" || lower === "control") {
      ctrl = true;
    } else if (lower === "meta" || lower === "cmd" || lower === "command") {
      meta = true;
    } else if (lower === "alt" || lower === "option") {
      alt = true;
    } else if (lower === "shift") {
      shift = true;
    } else if (lower === "plus") {
      rawKey = "+";
    } else {
      rawKey = part;
    }
  }

  return {
    key: normalizeKeyToken(rawKey),
    mod,
    ctrl,
    meta,
    alt,
    shift,
    isShiftedSymbol: SHIFTED_SYMBOLS.has(rawKey),
  };
}

function matchesCombo(event: KeyboardEvent, parsed: ParsedCombo, isMac: boolean): boolean {
  const eventKey = normalizeKeyToken(event.key);
  if (eventKey !== parsed.key) return false;

  const expectCtrl = parsed.ctrl || (parsed.mod && !isMac);
  const expectMeta = parsed.meta || (parsed.mod && isMac);

  if (event.ctrlKey !== expectCtrl) return false;
  if (event.metaKey !== expectMeta) return false;
  if (event.altKey !== parsed.alt) return false;

  if (!parsed.isShiftedSymbol && event.shiftKey !== parsed.shift) {
    return false;
  }
  return true;
}

/** Formats a combo string into a platform-appropriate label (e.g. `⌘K` vs `Ctrl+K`). */
export function formatShortcut(combo: string, platform: ShortcutPlatform = "auto"): string {
  const isMac = detectIsMac(platform);
  const parsed = parseCombo(combo);
  const tokens: string[] = [];

  if (parsed.mod) {
    tokens.push(isMac ? "⌘" : "Ctrl");
  }
  if (parsed.ctrl) {
    tokens.push(isMac ? "⌃" : "Ctrl");
  }
  if (parsed.meta) {
    tokens.push(isMac ? "⌘" : "Meta");
  }
  if (parsed.alt) {
    tokens.push(isMac ? "⌥" : "Alt");
  }
  if (parsed.shift) {
    tokens.push(isMac ? "⇧" : "Shift");
  }
  const keyLabel = parsed.key === " " ? "Space" : parsed.key.toUpperCase();
  tokens.push(keyLabel);

  return isMac ? tokens.join("") : tokens.join("+");
}

/**
 * Atomic scoped/global keyboard shortcut manager:
 * Supports `Mod+K`, `/`, `Escape`, and modifier chords while strictly ignoring
 * CJK IME composition sessions and editable text inputs by default.
 */
export function createShortcut(options: ShortcutOptions = {}): ShortcutBehavior {
  const target: EventTarget | null =
    options.target !== undefined
      ? options.target
      : typeof document !== "undefined"
        ? document
        : null;
  const platform: ShortcutPlatform = options.platform ?? "auto";
  const capture = options.capture ?? false;

  const entries: Array<{ binding: ShortcutBinding; parsed: ParsedCombo }> = [];
  let enabled = options.enabled ?? true;
  let attached = false;
  let destroyed = false;

  function handleKeyDown(event: KeyboardEvent): boolean {
    if (!enabled || destroyed) return false;
    if (event.defaultPrevented || isImeComposingEvent(event)) {
      return false;
    }

    const isMac = detectIsMac(platform);
    const editableTarget = isEditableElement(event.target);

    for (const entry of Array.from(entries)) {
      const { binding, parsed } = entry;
      if (editableTarget && !binding.allowInEditable) {
        continue;
      }
      if (binding.when && !binding.when()) {
        continue;
      }
      if (!matchesCombo(event, parsed, isMac)) {
        continue;
      }
      if (binding.preventDefault !== false) {
        event.preventDefault();
      }
      if (binding.stopPropagation) {
        event.stopPropagation();
      }
      binding.handler(event);
      return true;
    }

    return false;
  }

  const listener: EventListener = (event) => {
    handleKeyDown(event as KeyboardEvent);
  };

  function attach(): void {
    if (!target || attached || destroyed) return;
    attached = true;
    target.addEventListener("keydown", listener, capture);
  }

  function detach(): void {
    if (!target || !attached) return;
    attached = false;
    target.removeEventListener("keydown", listener, capture);
  }

  function register(binding: ShortcutBinding): () => void {
    const entry = { binding, parsed: parseCombo(binding.combo) };
    entries.push(entry);
    if (enabled && !destroyed) {
      attach();
    }
    return () => {
      const idx = entries.indexOf(entry);
      if (idx !== -1) {
        entries.splice(idx, 1);
      }
      if (entries.length === 0) {
        detach();
      }
    };
  }

  for (const binding of options.bindings ?? []) {
    register(binding);
  }

  return {
    register,
    enable() {
      if (destroyed) return;
      enabled = true;
      if (entries.length > 0) {
        attach();
      }
    },
    disable() {
      enabled = false;
      detach();
    },
    isEnabled: () => enabled,
    handleKeyDown,
    getBindings: () => entries.map((e) => e.binding),
    destroy() {
      destroyed = true;
      enabled = false;
      detach();
      entries.length = 0;
    },
  };
}
