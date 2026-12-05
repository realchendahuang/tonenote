"use client";

import { Check, ChevronDown, Plus, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_EASE_OUT, TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { isImeComposing, mergeRefs, TonePortal, useFloatingPosition, useModalStack, useReducedMotion, useToneIsMobile, useToneLocale } from "../portal";
import { ToneBadge } from "./badge";
import { ToneSheet } from "./sheet";

export interface ToneComboboxOption {
  value: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface ToneComboboxProps {
  options: ReadonlyArray<ToneComboboxOption>;
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  triggerVariant?: "input" | "dashed";
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  label?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  locale?: ToneLocale;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

export const ToneCombobox = React.forwardRef<HTMLButtonElement, ToneComboboxProps>(function ToneCombobox(
  {
    options,
    value,
    onChange,
    multiple = false,
    placeholder,
    searchPlaceholder,
    emptyLabel,
    triggerVariant = "input",
    mobileSheet = true,
    mobileTitle,
    forceMobileSheet = false,
    label,
    id,
    name,
    disabled = false,
    required,
    error,
    locale: localeProp,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    "aria-required": ariaRequiredProp,
    className = "",
  },
  forwardedRef
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const resolvedPlaceholder = placeholder ?? (isZh ? "请选择..." : "Select...");
  const resolvedSearchPlaceholder = searchPlaceholder ?? (isZh ? "筛选..." : "Filter...");
  const resolvedEmptyLabel = emptyLabel ?? (isZh ? "无匹配项" : "No matches");
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIdx, setActiveIdx] = React.useState(0);
  const triggerAnchorRef = React.useRef<HTMLDivElement | null>(null);
  const triggerBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const optionRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = React.useId();
  const reduced = useReducedMotion();
  const isMobile = useToneIsMobile();
  const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));
  const sheetTitle = mobileTitle ?? label ?? resolvedPlaceholder;

  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;

  const closeMenu = React.useCallback(() => setOpen(false), []);
  const { zIndex } = useModalStack(open && !useSheet, closeMenu, "floating");
  const { floatingRef, style: floatingStyle, actualPlacement } = useFloatingPosition(
    triggerAnchorRef,
    open && !useSheet,
    { placement: "bottom", align: "start", offset: 6 }
  );

  const selectedValues = React.useMemo(
    () => (Array.isArray(value) ? value : value ? [value] : []),
    [value]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return options.filter((o) => !q || o.label.toLowerCase().includes(q));
  }, [options, query]);

  React.useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    if (useSheet) return;
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerAnchorRef.current?.contains(target) ||
        floatingRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => {
      document.removeEventListener("mousedown", onOutside);
    };
  }, [open, useSheet, floatingRef]);

  const toggleVal = (val: string) => {
    if (disabled) return;
    if (multiple) {
      const next = selectedValues.includes(val)
        ? selectedValues.filter((v) => v !== val)
        : [...selectedValues, val];
      onChange(next);
    } else {
      onChange(val);
      setOpen(false);
      triggerBtnRef.current?.focus();
    }
  };

  const selectedOptions = options.filter((o) => selectedValues.includes(o.value));
  const safeActiveIdx = filtered.length > 0 ? Math.min(activeIdx, filtered.length - 1) : -1;

  React.useEffect(() => {
    if (!open || useSheet || safeActiveIdx < 0) return;
    const el = optionRefs.current[safeActiveIdx];
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ block: "nearest" });
    }
  }, [open, useSheet, safeActiveIdx]);

  return (
    <div ref={triggerAnchorRef} className={toneCn("relative inline-block min-w-0", className)}>
      {name &&
        (multiple ? (
          selectedValues.map((v) => (
            <input key={v} type="hidden" name={name} value={v} disabled={disabled} />
          ))
        ) : (
          <input
            type="hidden"
            name={name}
            value={selectedValues[0] ?? ""}
            disabled={disabled}
            required={required}
          />
        ))}
      {triggerVariant === "dashed" ? (
        <button
          ref={mergeRefs(triggerBtnRef, forwardedRef)}
          id={id}
          type="button"
          role="combobox"
          disabled={disabled}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={open ? listboxId : undefined}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-describedby={ariaDescribedbyProp}
          aria-labelledby={ariaLabelledbyProp}
          aria-required={required || ariaRequiredProp || undefined}
          onClick={() => {
            if (!disabled) setOpen((v) => !v);
          }}
          className={toneCn(
            "tone-pressable tone-focus inline-flex h-[var(--tone-control-h-sm)] items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-dashed bg-[var(--tone-bg-surface)] px-2.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
            hasError ? "border-[var(--tone-danger)]" : "border-[var(--tone-border-control)]",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          )}
        >
          <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-ink-muted)]" />
          <span>{label ?? resolvedPlaceholder}</span>
          {selectedOptions.length > 0 && (
            <>
              <span className="mx-0.5 h-3.5 w-px bg-[var(--tone-border-strong)]" />
              {selectedOptions.length > 2 ? (
                <ToneBadge tone="secondary">{selectedOptions.length}</ToneBadge>
              ) : (
                <span className="inline-flex items-center gap-1">
                  {selectedOptions.map((opt) => (
                    <ToneBadge key={opt.value} tone="secondary">
                      {opt.label}
                    </ToneBadge>
                  ))}
                </span>
              )}
            </>
          )}
        </button>
      ) : (
        <div
          style={{ minHeight: "var(--tone-control-h-md)" }}
          className={toneCn(
            "flex w-full flex-wrap items-center justify-between gap-1.5 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-2.5 py-1 text-left text-[length:var(--tone-text-caption)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-accent)] focus-within:shadow-[var(--tone-shadow-focus)]",
            hasError
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-control)] hover:border-[var(--tone-border-hover)]",
            disabled && "opacity-50"
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            {multiple &&
              selectedOptions.map((opt) => (
                <span
                  key={opt.value}
                  className="inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
                >
                  <span>{opt.label}</span>
                  <button
                    type="button"
                    disabled={disabled}
                    aria-label={isZh ? `移除 ${opt.label}` : `Remove ${opt.label}`}
                    onClick={() => toggleVal(opt.value)}
                    className="tone-focus tone-touch-target inline-flex cursor-pointer items-center justify-center rounded text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  >
                    <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </span>
              ))}
            <button
              ref={mergeRefs(triggerBtnRef, forwardedRef)}
              id={id}
              type="button"
              role="combobox"
              disabled={disabled}
              aria-expanded={open}
              aria-haspopup="listbox"
              aria-controls={open ? listboxId : undefined}
              aria-label={ariaLabelledbyProp && !label ? undefined : (label ?? resolvedPlaceholder)}
              aria-labelledby={ariaLabelledbyProp}
              aria-describedby={ariaDescribedbyProp}
              aria-invalid={hasError ? true : ariaInvalidProp}
              aria-required={required || ariaRequiredProp || undefined}
              onClick={() => {
                if (!disabled) setOpen((v) => !v);
              }}
              className={toneCn(
                "tone-focus flex min-w-[64px] flex-1 items-center justify-between gap-1.5 rounded-[var(--tone-radius-xs)] py-0.5 text-left",
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              {selectedOptions.length === 0 ? (
                <span className="truncate px-0.5 text-[var(--tone-ink-faint)]">
                  {resolvedPlaceholder}
                </span>
              ) : multiple ? (
                <span className="sr-only">{label ?? resolvedPlaceholder}</span>
              ) : (
                <span className="truncate px-0.5 text-[var(--tone-ink)]">
                  {selectedOptions[0]?.label}
                </span>
              )}
              <ChevronDown
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className={`ml-auto shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)] ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {useSheet ? (
        <ToneSheet open={open} onClose={closeMenu} side="bottom" title={sheetTitle} locale={locale}>
          <div className="space-y-2">
            <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-3 py-2">
              <Search size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-faint)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (isImeComposing(e)) return;
                  if (filtered.length === 0) return;
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIdx((i) => (i + 1) % filtered.length);
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
                  } else if (e.key === "Enter" && safeActiveIdx >= 0) {
                    e.preventDefault();
                    const chosen = filtered[safeActiveIdx];
                    if (chosen) toggleVal(chosen.value);
                  }
                }}
                placeholder={resolvedSearchPlaceholder}
                aria-controls={listboxId}
                aria-activedescendant={
                  safeActiveIdx >= 0 ? `${listboxId}-opt-${safeActiveIdx}` : undefined
                }
                className="w-full min-w-0 bg-transparent text-[16px] sm:text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
              />
            </div>
            <div
              id={listboxId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              className="tone-scrollbar max-h-[45vh] overflow-y-auto space-y-0.5 py-0.5"
            >
              {filtered.length === 0 ? (
                <div className="py-6 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                  {resolvedEmptyLabel}
                </div>
              ) : (
                filtered.map((opt, idx) => {
                  const active = selectedValues.includes(opt.value);
                  return (
                    <button
                      key={opt.value}
                      id={`${listboxId}-opt-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => toggleVal(opt.value)}
                      className={toneCn(
                        "tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-3 py-2 text-left text-[length:var(--tone-text-base)] text-[var(--tone-ink)] transition-colors",
                        active ? "bg-[var(--tone-bg-selected)] font-semibold" : "active:bg-[var(--tone-bg-hover)]"
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={[
                            "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                            active
                              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "border-[var(--tone-border-strong)] bg-transparent",
                          ].join(" ")}
                        >
                          {active && <Check size={11} strokeWidth={2.2} />}
                        </span>
                        {opt.icon}
                        <span className="truncate">{opt.label}</span>
                      </span>
                      {opt.count !== undefined && (
                        <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                          {opt.count}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>
            {multiple && selectedValues.length > 0 && (
              <div className="border-t border-[var(--tone-border)] pt-1.5">
                <button
                  type="button"
                  onClick={() => onChange([])}
                  className="tone-focus min-h-[44px] w-full cursor-pointer rounded-[var(--tone-radius-md)] py-2 text-center text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink-muted)] active:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {isZh ? "清除" : "Clear"}
                </button>
              </div>
            )}
          </div>
        </ToneSheet>
      ) : (
        <TonePortal anchorRef={triggerAnchorRef}>
          <AnimatePresence>
            {open && (
              <div ref={floatingRef} style={{ ...floatingStyle, zIndex }}>
                <motion.div
                  data-side={actualPlacement}
                  data-tone-surface={insideGlass ? "solid" : undefined}
                  data-tone-glass-surface={!insideGlass ? "true" : undefined}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.96,
                          y: actualPlacement === "top" ? 6 : -6,
                        }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                      : {
                          opacity: 0,
                          scale: 0.97,
                          y: actualPlacement === "top" ? 4 : -4,
                          transition: { duration: 0.12, ease: TONE_EASE_OUT },
                        }
                  }
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  style={{
                    fontFamily: "var(--tone-font-sans)",
                    transformOrigin: actualPlacement === "top" ? "bottom left" : "top left",
                  }}
                  className="tone-chrome-glass w-56 overflow-hidden rounded-[var(--tone-radius-lg)] border"
                >
                  <ToneGlassSurfaceContext.Provider value={true}>
                    <div className="flex items-center gap-2 border-b border-[var(--tone-border)] px-2.5 py-2">
                      <Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-faint)]" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (isImeComposing(e)) return;
                          if (filtered.length === 0) return;
                          if (e.key === "ArrowDown") {
                            e.preventDefault();
                            setActiveIdx((i) => (i + 1) % filtered.length);
                          } else if (e.key === "ArrowUp") {
                            e.preventDefault();
                            setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
                          } else if (e.key === "Home") {
                            e.preventDefault();
                            setActiveIdx(0);
                          } else if (e.key === "End") {
                            e.preventDefault();
                            setActiveIdx(filtered.length - 1);
                          } else if (e.key === "Enter" && safeActiveIdx >= 0) {
                            e.preventDefault();
                            const chosen = filtered[safeActiveIdx];
                            if (chosen) toggleVal(chosen.value);
                          }
                        }}
                        placeholder={resolvedSearchPlaceholder}
                        autoFocus
                        aria-controls={listboxId}
                        aria-activedescendant={
                          safeActiveIdx >= 0 ? `${listboxId}-opt-${safeActiveIdx}` : undefined
                        }
                        className="w-full min-w-0 bg-transparent text-[16px] sm:text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
                      />
                    </div>
                    <div
                      id={listboxId}
                      role="listbox"
                      aria-multiselectable={multiple || undefined}
                      className="tone-scrollbar max-h-52 overflow-y-auto p-1"
                    >
                      {filtered.length === 0 ? (
                        <div className="py-5 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                          {resolvedEmptyLabel}
                        </div>
                      ) : (
                        filtered.map((opt, idx) => {
                          const active = selectedValues.includes(opt.value);
                          const highlighted = idx === safeActiveIdx;
                          return (
                            <button
                              key={opt.value}
                              ref={(el) => {
                                optionRefs.current[idx] = el;
                              }}
                              id={`${listboxId}-opt-${idx}`}
                              type="button"
                              role="option"
                              aria-selected={active}
                              onMouseEnter={() => setActiveIdx(idx)}
                              onClick={() => toggleVal(opt.value)}
                              className={toneCn(
                                "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] transition-colors",
                                highlighted ? "bg-[var(--tone-bg-hover)]" : "hover:bg-[var(--tone-bg-hover)]"
                              )}
                            >
                              <span className="flex min-w-0 items-center gap-2">
                                <span
                                  className={[
                                    "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                                    active
                                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                                      : "border-[var(--tone-border-strong)] bg-transparent",
                                  ].join(" ")}
                                >
                                  {active && <Check size={10} strokeWidth={2.2} />}
                                </span>
                                {opt.icon}
                                <span className="truncate">{opt.label}</span>
                              </span>
                              {opt.count !== undefined && (
                                <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                                  {opt.count}
                                </span>
                              )}
                            </button>
                          );
                        })
                      )}
                    </div>
                    {multiple && selectedValues.length > 0 && (
                      <div className="border-t border-[var(--tone-border)] p-1">
                        <button
                          type="button"
                          onClick={() => onChange([])}
                          className="tone-focus w-full cursor-pointer rounded-[var(--tone-radius-sm)] py-1 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          {isZh ? "清除" : "Clear"}
                        </button>
                      </div>
                    )}
                  </ToneGlassSurfaceContext.Provider>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </TonePortal>
      )}
    </div>
  );
});

export const Combobox = ToneCombobox;
export type ComboboxOption = ToneComboboxOption;
export type ComboboxProps = ToneComboboxProps;
