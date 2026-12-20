"use client";

import { AlertCircle, AtSign, Hash, Slash } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { resolveToneTransition, TONE_EXIT_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { TonePortal, useModalStack } from "../portal";
import {
  isImeComposing,
  ToneGlassSurfaceProvider,
  triggerToneHaptic,
  useToneLocale,
  useToneMotionMode,
} from "../runtime";
import { useToneFieldContext, useToneFormError } from "./field";
import { ToneCollapse } from "./presence";

export type ToneMentionTrigger = "@" | "#" | "/" | (string & {});

export interface ToneMentionItem {
  id: string;
  label: string;
  /** Inserted token text (defaults to `label`). */
  value?: string;
  /** Restrict item to a specific trigger character (omit to appear for all triggers). */
  trigger?: ToneMentionTrigger;
  description?: string;
  group?: string;
  meta?: string;
  icon?: React.ReactNode;
  avatar?: React.ReactNode;
  keywords?: ReadonlyArray<string>;
  disabled?: boolean;
}

export interface ToneMentionSelection {
  item: ToneMentionItem;
  trigger: string;
  query: string;
  insertedText: string;
  start: number;
  end: number;
}

export interface ToneMentionInputProps {
  /** Controlled text value. */
  value?: string;
  /** Uncontrolled initial text value. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Static mention suggestion pool (filtered by active trigger & query). */
  items?: ReadonlyArray<ToneMentionItem>;
  /** Dynamic suggestion provider (takes precedence over `items` when supplied). */
  getItems?: (trigger: string, query: string) => ReadonlyArray<ToneMentionItem>;
  /** Active trigger characters (default `["@", "#", "/"]`). */
  triggers?: ReadonlyArray<ToneMentionTrigger>;
  /** Custom formatter for inserted text (default `` `${trigger}${item.value ?? item.label} ` ``). */
  formatInsert?: (item: ToneMentionItem, trigger: string) => string;
  /** Invoked whenever the user picks a mention item from the overlay glass popup. */
  onSelectMention?: (selection: ToneMentionSelection) => void;
  /** Invoked on Enter (single-line) or Cmd/Ctrl+Enter (multiline) when popup is closed. */
  onSubmit?: (value: string) => void;
  /** Switch between multi-line textarea (default `true`) and single-line input (`false`). */
  multiline?: boolean;
  size?: "sm" | "md" | "lg";
  rows?: number;
  maxSuggestions?: number;
  placeholder?: string;
  emptyLabel?: string;
  maxLength?: number;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  id?: string;
  name?: string;
  locale?: ToneLocale;
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
  inputClassName?: string;
}

interface MentionActiveMatch {
  trigger: string;
  query: string;
  start: number;
  end: number;
}

const DEFAULT_MENTION_TRIGGERS: ReadonlyArray<ToneMentionTrigger> = ["@", "#", "/"];

function detectMentionTriggerMatch(
  text: string,
  caret: number,
  triggers: ReadonlyArray<string>
): MentionActiveMatch | null {
  if (caret <= 0 || triggers.length === 0) return null;
  const before = text.slice(0, caret);

  for (let i = before.length - 1; i >= 0; i -= 1) {
    const ch = before[i]!;
    if (ch === " " || ch === "\n" || ch === "\r" || ch === "\t") {
      return null;
    }
    if (triggers.includes(ch)) {
      const prev = i > 0 ? before[i - 1] : undefined;
      const validBoundary =
        prev === undefined ||
        prev === " " ||
        prev === "\n" ||
        prev === "\r" ||
        prev === "\t" ||
        prev === "(" ||
        prev === "[" ||
        prev === "{" ||
        prev === "（" ||
        prev === "，" ||
        prev === "、" ||
        prev === "。" ||
        prev === "；" ||
        prev === "：" ||
        prev === "「" ||
        prev === "『";
      if (!validBoundary) return null;
      const query = before.slice(i + 1);
      return { trigger: ch, query, start: i, end: caret };
    }
  }
  return null;
}

const MENTION_MIRROR_PROPS = [
  "direction",
  "boxSizing",
  "width",
  "overflowX",
  "overflowY",
  "borderTopWidth",
  "borderRightWidth",
  "borderBottomWidth",
  "borderLeftWidth",
  "paddingTop",
  "paddingRight",
  "paddingBottom",
  "paddingLeft",
  "fontStyle",
  "fontVariant",
  "fontWeight",
  "fontStretch",
  "fontSize",
  "fontFeatureSettings",
  "fontOpticalSizing",
  "lineHeight",
  "fontFamily",
  "textAlign",
  "textTransform",
  "textIndent",
  "letterSpacing",
  "wordSpacing",
  "tabSize",
] as const;

function measureMentionCaretCoords(
  el: HTMLInputElement | HTMLTextAreaElement,
  position: number
): { left: number; top: number; lineHeight: number } {
  const rect = el.getBoundingClientRect();
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { left: rect.left, top: rect.bottom, lineHeight: 20 };
  }

  const computed = window.getComputedStyle(el);
  const mirror = document.createElement("div");
  mirror.style.position = "fixed";
  mirror.style.visibility = "hidden";
  mirror.style.pointerEvents = "none";
  mirror.style.top = "-9999px";
  mirror.style.left = "-9999px";
  mirror.style.whiteSpace = el.tagName === "TEXTAREA" ? "pre-wrap" : "pre";
  mirror.style.wordWrap = "break-word";

  for (const prop of MENTION_MIRROR_PROPS) {
    mirror.style[prop] = computed[prop];
  }
  const textAutospace = computed.getPropertyValue("text-autospace");
  if (textAutospace) mirror.style.setProperty("text-autospace", textAutospace);

  mirror.textContent = el.value.slice(0, position);
  const marker = document.createElement("span");
  marker.textContent = el.value.slice(position, position + 1) || "\u200b";
  mirror.appendChild(marker);
  document.body.appendChild(mirror);

  const lineHeight =
    Number.parseFloat(computed.lineHeight) || Number.parseFloat(computed.fontSize) * 1.45 || 20;
  const rawLeft = rect.left + marker.offsetLeft - el.scrollLeft;
  const rawTop = rect.top + marker.offsetTop - el.scrollTop;
  mirror.remove();

  return {
    left: Math.max(rect.left, Math.min(rect.right - 24, rawLeft)),
    top: Math.max(rect.top, Math.min(rect.bottom, rawTop)),
    lineHeight,
  };
}

function renderMentionTriggerGlyph(trigger: string): React.ReactNode {
  if (trigger === "@") {
    return <AtSign size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />;
  }
  if (trigger === "#") {
    return <Hash size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />;
  }
  if (trigger === "/") {
    return <Slash size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />;
  }
  return <span className="text-[length:var(--tone-text-sm)] font-semibold">{trigger}</span>;
}

/**
 * Caret-anchored autocomplete mention input supporting `@` / `#` / `/` (or custom triggers),
 * Overlay glass floating menu, full CJK IME composition guards, keyboard navigation, and
 * seamless single-line / multi-line switching.
 */
export const ToneMentionInput = React.forwardRef<
  HTMLTextAreaElement | HTMLInputElement,
  ToneMentionInputProps
>(function ToneMentionInput(
  {
    value: controlledValue,
    defaultValue = "",
    onChange,
    items = [],
    getItems,
    triggers = DEFAULT_MENTION_TRIGGERS,
    formatInsert,
    onSelectMention,
    onSubmit,
    multiline = true,
    size = "md",
    rows = 3,
    maxSuggestions = 8,
    placeholder,
    emptyLabel,
    maxLength,
    disabled: disabledProp = false,
    readOnly = false,
    required: requiredProp,
    error: errorProp,
    id: idProp,
    name: nameProp,
    locale: localeProp,
    "aria-label": ariaLabelProp,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    "aria-required": ariaRequiredProp,
    className = "",
    inputClassName = "",
  },
  forwardedRef
) {
  const locale = useToneLocale(localeProp);
  const isZh = isToneZhLocale(locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const popupEnterTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const popupExitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);

  const field = useToneFieldContext();
  const name = nameProp ?? field?.name;
  const formError = useToneFormError(name);
  const id = idProp ?? field?.controlId;
  const disabled = disabledProp || Boolean(field?.disabled);
  const required = requiredProp ?? field?.required;
  const autoId = React.useId();
  const listboxId = `${id ?? autoId}-mention-list`;
  const inlineErrorId = `${id ?? autoId}-err`;

  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const inheritedError = field ? undefined : (formError ?? undefined);
  const errorMessage =
    typeof errorProp === "string" && errorProp.length > 0
      ? errorProp
      : errorProp === false
        ? undefined
        : inheritedError;
  const showInlineError = Boolean(errorMessage && !field?.errorMessage);
  const lastErrorRef = React.useRef<string | undefined>(errorMessage);
  if (errorMessage) lastErrorRef.current = errorMessage;
  const hasError =
    Boolean(errorProp) || Boolean(formError) || Boolean(field?.invalid) || isAriaInvalid;
  const describedBy =
    [field?.describedBy, ariaDescribedbyProp, errorMessage ? inlineErrorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const isControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
  const activeValue = isControlled ? controlledValue : uncontrolledValue;

  const wrapperRef = React.useRef<HTMLDivElement | null>(null);
  const inputElRef = React.useRef<HTMLTextAreaElement | HTMLInputElement | null>(null);
  const popupRef = React.useRef<HTMLDivElement | null>(null);
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const composingRef = React.useRef(false);

  const [match, setMatch] = React.useState<MentionActiveMatch | null>(null);
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [popupPos, setPopupPos] = React.useState<{
    left: number;
    top: number;
    flipped: boolean;
    maxHeight: number;
  }>({ left: 0, top: 0, flipped: false, maxHeight: 224 });

  const setInputRef = React.useCallback(
    (node: HTMLTextAreaElement | HTMLInputElement | null) => {
      inputElRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    },
    [forwardedRef]
  );

  const suggestions = React.useMemo(() => {
    if (!match) return [] as ToneMentionItem[];
    if (getItems) {
      return [...getItems(match.trigger, match.query)].slice(0, maxSuggestions);
    }
    const q = match.query.trim().toLowerCase();
    return items
      .filter((item) => {
        if (item.trigger && item.trigger !== match.trigger) return false;
        if (!q) return true;
        if (item.label.toLowerCase().includes(q)) return true;
        if (item.value?.toLowerCase().includes(q)) return true;
        if (item.description?.toLowerCase().includes(q)) return true;
        if (item.keywords?.some((kw) => kw.toLowerCase().includes(q))) return true;
        return false;
      })
      .slice(0, maxSuggestions);
  }, [match, getItems, items, maxSuggestions]);

  const popupOpen = Boolean(match && !disabled && !readOnly);
  const closePopup = React.useCallback(() => setMatch(null), []);
  const { zIndex } = useModalStack(popupOpen, closePopup, "floating");

  const updatePopupCoords = React.useCallback(
    (el: HTMLInputElement | HTMLTextAreaElement, caretPos: number) => {
      if (typeof window === "undefined") return;
      const coords = measureMentionCaretCoords(el, caretPos);
      const menuW = 272;
      const headerChromeH = 34;
      const idealListH = 224;
      const padding = 8;
      const left = Math.max(padding, Math.min(window.innerWidth - menuW - padding, coords.left));
      const spaceBelow = window.innerHeight - (coords.top + coords.lineHeight + 6) - padding;
      const spaceAbove = coords.top - 6 - padding;
      const flipped = spaceBelow < idealListH + headerChromeH && spaceAbove > spaceBelow;
      const availableSpace = Math.max(96, flipped ? spaceAbove : spaceBelow);
      const maxHeight = Math.min(idealListH, Math.max(88, availableSpace - headerChromeH));
      const top = flipped
        ? Math.max(padding + headerChromeH + maxHeight, coords.top - 6)
        : Math.min(
            window.innerHeight - padding - headerChromeH - 88,
            coords.top + coords.lineHeight + 6
          );
      setPopupPos({
        left: Math.round(left),
        top: Math.round(top),
        flipped,
        maxHeight: Math.round(maxHeight),
      });
    },
    []
  );

  const evaluateCaret = React.useCallback(
    (text: string, el: HTMLInputElement | HTMLTextAreaElement | null) => {
      if (!el || composingRef.current || disabled || readOnly) {
        setMatch(null);
        return;
      }
      const caret = el.selectionStart ?? text.length;
      const found = detectMentionTriggerMatch(text, caret, triggers);
      setMatch(found);
      if (found) {
        updatePopupCoords(el, found.start);
      }
    },
    [disabled, readOnly, triggers, updatePopupCoords]
  );

  React.useEffect(() => {
    setActiveIdx(0);
  }, [match?.trigger, match?.query]);

  React.useEffect(() => {
    if (!popupOpen) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (wrapperRef.current?.contains(target) || popupRef.current?.contains(target)) {
        return;
      }
      setMatch(null);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, [popupOpen]);

  React.useEffect(() => {
    if (!popupOpen || !match || typeof window === "undefined") return;
    let rafId: number | null = null;
    const scheduleReposition = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const el = inputElRef.current;
        if (el) updatePopupCoords(el, match.start);
      });
    };
    window.addEventListener("scroll", scheduleReposition, { capture: true, passive: true });
    window.addEventListener("resize", scheduleReposition, { passive: true });
    return () => {
      window.removeEventListener("scroll", scheduleReposition, true);
      window.removeEventListener("resize", scheduleReposition);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [popupOpen, match, updatePopupCoords]);

  const safeActiveIdx = suggestions.length > 0 ? Math.min(activeIdx, suggestions.length - 1) : -1;

  React.useEffect(() => {
    if (!popupOpen || safeActiveIdx < 0) return;
    optionRefs.current[safeActiveIdx]?.scrollIntoView?.({ block: "nearest" });
  }, [popupOpen, safeActiveIdx]);

  const commitValue = (next: string) => {
    if (!isControlled) setUncontrolledValue(next);
    onChange?.(next);
  };

  const applyMention = (item: ToneMentionItem) => {
    if (!match || item.disabled) return;
    const insertedText = formatInsert
      ? formatInsert(item, match.trigger)
      : `${match.trigger}${item.value ?? item.label} `;
    const nextValue =
      activeValue.slice(0, match.start) + insertedText + activeValue.slice(match.end);
    const nextCaret = match.start + insertedText.length;

    commitValue(nextValue);
    setMatch(null);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onSelectMention?.({
      item,
      trigger: match.trigger,
      query: match.query,
      insertedText,
      start: match.start,
      end: nextCaret,
    });

    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        const el = inputElRef.current;
        if (!el) return;
        el.focus();
        el.setSelectionRange(nextCaret, nextCaret);
      });
    }
  };

  const moveActive = (delta: number) => {
    if (suggestions.length === 0) return;
    let next = safeActiveIdx < 0 ? 0 : safeActiveIdx;
    for (let step = 0; step < suggestions.length; step += 1) {
      next = (next + delta + suggestions.length) % suggestions.length;
      if (!suggestions[next]?.disabled) {
        setActiveIdx(next);
        return;
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    if (isImeComposing(e) || composingRef.current) {
      if (e.key === "Enter" && !multiline) e.preventDefault();
      return;
    }

    if (popupOpen && suggestions.length > 0) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        moveActive(1);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        moveActive(-1);
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        const target = safeActiveIdx >= 0 ? suggestions[safeActiveIdx] : undefined;
        if (target && !target.disabled) {
          e.preventDefault();
          applyMention(target);
          return;
        }
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setMatch(null);
        return;
      }
    } else if (popupOpen && e.key === "Escape") {
      e.preventDefault();
      setMatch(null);
      return;
    }

    if (e.key === "Enter" && onSubmit && !popupOpen) {
      if (!multiline || e.metaKey || e.ctrlKey) {
        e.preventDefault();
        onSubmit(activeValue);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    const next = e.target.value;
    commitValue(next);
    evaluateCaret(next, e.currentTarget);
  };

  const resolvedPlaceholder =
    placeholder ??
    (isZh
      ? "输入内容，键入 @ 提及成员、# 关联话题或 / 执行命令..."
      : "Type @ to mention, # for tags, or / for commands...");
  const resolvedEmpty = emptyLabel ?? (isZh ? "无匹配建议" : "No matches");

  const sharedInputProps = {
    id,
    name,
    value: activeValue,
    disabled,
    readOnly,
    required,
    maxLength,
    placeholder: resolvedPlaceholder,
    role: "combobox" as const,
    "aria-label": ariaLabelProp,
    "aria-haspopup": "listbox" as const,
    "aria-expanded": popupOpen,
    "aria-autocomplete": "list" as const,
    "aria-controls": popupOpen ? listboxId : undefined,
    "aria-activedescendant":
      popupOpen && safeActiveIdx >= 0 ? `${listboxId}-opt-${safeActiveIdx}` : undefined,
    "aria-invalid": hasError ? true : ariaInvalidProp,
    "data-invalid": hasError ? "true" : undefined,
    "data-disabled": disabled ? "true" : undefined,
    "aria-describedby": describedBy,
    "aria-labelledby": ariaLabelledbyProp ?? (ariaLabelProp ? undefined : field?.labelId),
    "aria-required": required || ariaRequiredProp || undefined,
    onChange: handleChange,
    onKeyDown: handleKeyDown,
    onScroll: (e: React.UIEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      if (popupOpen && match) {
        updatePopupCoords(e.currentTarget, match.start);
      }
    },
    onClick: (e: React.MouseEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      evaluateCaret(activeValue, e.currentTarget);
    },
    onKeyUp: (e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      if (isImeComposing(e) || composingRef.current) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home" || e.key === "End") {
        evaluateCaret(activeValue, e.currentTarget);
      }
    },
    onCompositionStart: () => {
      composingRef.current = true;
    },
    onCompositionEnd: (e: React.CompositionEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      composingRef.current = false;
      evaluateCaret(e.currentTarget.value, e.currentTarget);
    },
  };

  const baseFieldClass = toneCn(
    "tone-input-focus tone-field-surface w-full min-w-0 rounded-[var(--tone-radius-md)] text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]",
    size === "sm"
      ? "sm:text-[length:var(--tone-text-sm)]"
      : size === "lg"
        ? "sm:text-[length:var(--tone-text-base)]"
        : "sm:text-[length:var(--tone-text-caption)]",
    multiline
      ? "tone-scrollbar tone-field-autosize resize-none px-3 py-2 leading-relaxed"
      : size === "sm"
        ? "h-[var(--tone-control-h-sm)] px-3"
        : size === "lg"
          ? "h-[var(--tone-control-h-lg)] px-3.5"
          : "h-[var(--tone-control-h-md)] px-3.5",
    inputClassName
  );

  return (
    <div
      ref={wrapperRef}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn("relative min-w-0", className)}
    >
      {multiline ? (
        <textarea
          ref={setInputRef as React.RefCallback<HTMLTextAreaElement>}
          rows={rows}
          className={baseFieldClass}
          {...sharedInputProps}
        />
      ) : (
        <input
          ref={setInputRef as React.RefCallback<HTMLInputElement>}
          type="text"
          className={baseFieldClass}
          {...sharedInputProps}
        />
      )}

      <TonePortal anchorRef={wrapperRef}>
        <AnimatePresence>
          {popupOpen && match && (
            <div
              ref={popupRef}
              style={{
                position: "fixed",
                left: popupPos.left,
                top: popupPos.top,
                zIndex,
                transform: popupPos.flipped ? "translateY(-100%)" : undefined,
              }}
            >
              <motion.div
                data-tone-glass-surface="true"
                initial={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: popupPos.flipped ? 5 : -5 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: popupExitTx }
                    : {
                        opacity: 0,
                        scale: 0.97,
                        y: popupPos.flipped ? 3 : -3,
                        transition: popupExitTx,
                      }
                }
                transition={popupEnterTx}
                style={{
                  fontFamily: "var(--tone-font-sans)",
                  transformOrigin:
                    typeof window !== "undefined" &&
                    wrapperRef.current &&
                    window.getComputedStyle(wrapperRef.current).direction === "rtl"
                      ? popupPos.flipped
                        ? "bottom right"
                        : "top right"
                      : popupPos.flipped
                        ? "bottom left"
                        : "top left",
                }}
                data-tone-glass-host=""
                className="tone-glass-floating relative w-[min(272px,calc(100vw-16px))] overflow-visible rounded-[var(--tone-radius-lg)] border"
              >
                <div className="relative z-10 overflow-hidden rounded-[inherit]">
                  <ToneGlassSurfaceProvider tier="floating">
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-2.5 py-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[var(--tone-ink-muted)]">
                        {renderMentionTriggerGlyph(match.trigger)}
                        <span>
                          {match.query ? match.query : isZh ? "选择联想项" : "Suggestions"}
                        </span>
                      </span>
                      <span className="tone-tabular text-[length:var(--tone-text-xs)]">↑↓ · ↵</span>
                    </div>

                    <div
                      id={listboxId}
                      role="listbox"
                      aria-label={isZh ? "提及建议列表" : "Mention suggestions"}
                      style={{ maxHeight: popupPos.maxHeight }}
                      className="tone-scrollbar space-y-0.5 overflow-y-auto p-1"
                    >
                      {suggestions.length === 0 ? (
                        <div className="py-5 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                          {resolvedEmpty}
                        </div>
                      ) : (
                        suggestions.map((item, idx) => {
                          const highlighted = idx === safeActiveIdx;
                          const prevGroup = idx > 0 ? suggestions[idx - 1]?.group : undefined;
                          const showGroupHeader = Boolean(item.group && item.group !== prevGroup);

                          return (
                            <React.Fragment key={`${item.id}-${idx}`}>
                              {showGroupHeader && (
                                <div className="px-2 pt-1.5 pb-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                                  {item.group}
                                </div>
                              )}
                              <button
                                ref={(el) => {
                                  optionRefs.current[idx] = el;
                                }}
                                id={`${listboxId}-opt-${idx}`}
                                type="button"
                                role="option"
                                tabIndex={-1}
                                aria-selected={highlighted}
                                disabled={item.disabled}
                                onMouseDown={(e) => e.preventDefault()}
                                onMouseEnter={() => {
                                  if (!item.disabled) setActiveIdx(idx);
                                }}
                                onClick={() => applyMention(item)}
                                className={toneCn(
                                  "tone-focus flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2 py-1.5 text-start text-[length:var(--tone-text-caption)] transition-colors duration-[var(--tone-dur-instant)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                                  highlighted
                                    ? "bg-[var(--tone-bg-hover)] text-[var(--tone-ink)]"
                                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                                  item.disabled
                                    ? "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
                                    : "cursor-pointer"
                                )}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  {item.avatar ? (
                                    <span className="shrink-0">{item.avatar}</span>
                                  ) : item.icon ? (
                                    <span className="shrink-0 text-[var(--tone-ink-muted)]">
                                      {item.icon}
                                    </span>
                                  ) : null}
                                  <span className="min-w-0">
                                    <span className="block truncate font-medium text-[var(--tone-ink)]">
                                      {item.label}
                                    </span>
                                    {item.description && (
                                      <span className="block truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                        {item.description}
                                      </span>
                                    )}
                                  </span>
                                </span>
                                {item.meta && (
                                  <span className="shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                    {item.meta}
                                  </span>
                                )}
                              </button>
                            </React.Fragment>
                          );
                        })
                      )}
                    </div>
                  </ToneGlassSurfaceProvider>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </TonePortal>

      <ToneCollapse open={showInlineError} unmountOnExit>
        <p
          id={inlineErrorId}
          role="alert"
          className="flex items-center gap-1.5 pt-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage ?? lastErrorRef.current}</span>
        </p>
      </ToneCollapse>
    </div>
  );
});

ToneMentionInput.displayName = "ToneMentionInput";

export const MentionInput = ToneMentionInput;
export type MentionTrigger = ToneMentionTrigger;
export type MentionItem = ToneMentionItem;
export type MentionSelection = ToneMentionSelection;
export type MentionInputProps = ToneMentionInputProps;
