"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import uFuzzy from "@leeoniya/ufuzzy";
import { CornerDownLeft } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE, ToneIconSearch } from "../icons";
import { resolveToneTransition, TONE_SPRING_SNAPPY } from "../motion-tokens";
import {
  isImeComposing,
  TonePortal,
  useIsomorphicLayoutEffect,
  useModalStack,
  useToneBasePortal,
  useToneLocale,
  useToneMotionMode,
} from "../portal";
import { useToneVisualViewport } from "../visual-viewport";
import { ToneKbd } from "./kbd";

export interface ToneCommandItem {
  id: string;
  group: string;
  label: string;
  icon?: React.ReactNode;
  hint?: string;
  /** Additional search-only keywords (never rendered visibly in the row). */
  keywords?: string | ReadonlyArray<string>;
  shortcut?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

const commandFuzzy = new uFuzzy({
  intraMode: 1 as unknown as uFuzzy.IntraMode,
  unicode: true,
});

function renderCommandLabelMatch(label: string, query: string): React.ReactNode {
  const q = query.trim();
  if (!q) return label;
  const idx = label.toLowerCase().indexOf(q.toLowerCase());
  if (idx < 0) return label;
  return (
    <>
      {label.slice(0, idx)}
      <mark className="rounded-[2px] bg-[var(--tone-accent-soft)] px-0.5 text-[var(--tone-accent-ink)]">
        {label.slice(idx, idx + q.length)}
      </mark>
      {label.slice(idx + q.length)}
    </>
  );
}

export function ToneCommandDialog({
  open,
  onClose,
  items,
  locale: localeProp,
  triggerSource = "pointer",
  placeholder,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  items: ToneCommandItem[];
  locale?: ToneLocale;
  triggerSource?: "keyboard" | "pointer";
  placeholder?: string;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isInstant = triggerSource === "keyboard" || reduced;
  const activeIndicatorTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const prevFocusRef = React.useRef<HTMLElement | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const portal = useToneBasePortal();
  const { isTop, zIndex } = useModalStack(open, onClose, "modal");

  const grouped = React.useMemo(() => {
    const rawQuery = query.trim();
    let matched: ToneCommandItem[];
    if (!rawQuery) {
      matched = items;
    } else {
      const haystacks = items.map((item) => {
        const kwText =
          typeof item.keywords === "string" ? item.keywords : (item.keywords?.join(" ") ?? "");
        return `${item.label} ${item.group} ${item.hint ?? ""} ${kwText}`;
      });
      const [idxs, info, order] = commandFuzzy.search(haystacks, rawQuery, 0, 1e3);
      if (idxs && idxs.length > 0) {
        if (info && order) {
          matched = order.map((oIdx) => items[info.idx[oIdx]!]!).filter(Boolean);
        } else {
          matched = idxs.map((idx) => items[idx]!).filter(Boolean);
        }
      } else {
        // Fallback for non-space-delimited CJK or punctuation substrings
        const q = rawQuery.toLowerCase();
        matched = items.filter((_, i) => haystacks[i]!.toLowerCase().includes(q));
      }
    }
    const map = new Map<string, ToneCommandItem[]>();
    for (const item of matched) {
      const bucket = map.get(item.group) ?? [];
      bucket.push(item);
      map.set(item.group, bucket);
    }
    const entries = Array.from(map.entries()).map(([group, groupItems]) => ({
      group,
      items: groupItems,
    }));
    const flat = entries.flatMap((entry) => entry.items);
    return { entries, flat };
  }, [items, query]);

  const safeIndex =
    grouped.flat.length > 0 && grouped.flat[activeIndex] && !grouped.flat[activeIndex]!.disabled
      ? activeIndex
      : grouped.flat.findIndex((item) => !item.disabled);

  useIsomorphicLayoutEffect(() => {
    if (!open || typeof document === "undefined") return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && !panelRef.current?.contains(active)) {
      prevFocusRef.current = active;
    }
    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true });
    });
    return () => {
      window.cancelAnimationFrame(rafId);
      const prev = prevFocusRef.current;
      prevFocusRef.current = null;
      if (prev && prev.isConnected && typeof prev.focus === "function") {
        window.requestAnimationFrame(() => {
          prev.focus({ preventScroll: true });
        });
      }
    };
  }, [open]);

  React.useEffect(() => {
    if (!open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  React.useEffect(() => {
    const firstEnabled = grouped.flat.findIndex((item) => !item.disabled);
    setActiveIndex(firstEnabled >= 0 ? firstEnabled : 0);
  }, [query, grouped.flat]);

  React.useEffect(() => {
    if (!open || safeIndex < 0) return;
    const node = itemRefs.current[safeIndex];
    if (node && typeof node.scrollIntoView === "function") {
      node.scrollIntoView({ block: "nearest" });
    }
  }, [open, safeIndex]);

  React.useEffect(() => {
    if (!open || !isTop) return;
    const moveActive = (delta: 1 | -1) => {
      const len = grouped.flat.length;
      if (len === 0) return;
      let next = safeIndex < 0 ? (delta > 0 ? -1 : 0) : safeIndex;
      for (let step = 0; step < len; step += 1) {
        next = (next + delta + len) % len;
        if (!grouped.flat[next]?.disabled) {
          setActiveIndex(next);
          return;
        }
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (isImeComposing(e)) return;
      if (grouped.flat.length === 0) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        moveActive(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        moveActive(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        const first = grouped.flat.findIndex((item) => !item.disabled);
        if (first >= 0) setActiveIndex(first);
      } else if (e.key === "End") {
        e.preventDefault();
        for (let i = grouped.flat.length - 1; i >= 0; i -= 1) {
          if (!grouped.flat[i]?.disabled) {
            setActiveIndex(i);
            break;
          }
        }
      } else if (e.key === "Enter") {
        const activeEl = typeof document !== "undefined" ? document.activeElement : null;
        if (
          activeEl instanceof HTMLButtonElement &&
          panelRef.current?.contains(activeEl) &&
          !activeEl.hasAttribute("data-tone-cmd-option")
        ) {
          return;
        }
        e.preventDefault();
        const focusedOptIdx =
          activeEl instanceof HTMLElement && activeEl.hasAttribute("data-tone-cmd-option")
            ? Number(activeEl.getAttribute("data-tone-cmd-index"))
            : Number.NaN;
        const targetIdx = Number.isFinite(focusedOptIdx) ? focusedOptIdx : safeIndex;
        const chosen = grouped.flat[targetIdx];
        if (chosen && !chosen.disabled) {
          chosen.onSelect?.();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, isTop, onClose, grouped.flat, safeIndex]);

  const cmdId = React.useId();
  useToneVisualViewport({ enabled: open });
  const listboxId = `${cmdId}-listbox`;
  const activeOptionId = safeIndex >= 0 ? `${cmdId}-opt-${safeIndex}` : undefined;
  const resolvedPlaceholder = placeholder ?? (isZh ? "搜索指令..." : "Search commands...");
  const indexMap = new Map<string, number>();
  grouped.flat.forEach((item, idx) => indexMap.set(item.id, idx));

  const commandBody = (
    <div className="relative z-10 overflow-hidden rounded-[inherit]">
      <ToneGlassSurfaceContext.Provider value={true}>
        <div className="flex items-center gap-2.5 border-b border-[var(--tone-border-subtle)] px-4 py-3">
          <ToneIconSearch
            size={15}
            active={query.length > 0}
            className="text-[var(--tone-ink-muted)]"
          />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-autocomplete="list"
            aria-controls={listboxId}
            aria-activedescendant={activeOptionId}
            aria-label={resolvedPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={resolvedPlaceholder}
            className="w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
          />
          <ToneKbd>ESC</ToneKbd>
        </div>

        <LayoutGroup id={cmdId}>
          <div
            id={listboxId}
            role="listbox"
            aria-label={isZh ? "指令列表" : "Command list"}
            className="tone-scrollbar max-h-[min(18rem,calc(100dvh-9rem-var(--tone-keyboard-inset)))] overflow-y-auto p-1.5"
          >
            {grouped.entries.length === 0 ? (
              <div className="py-10 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                {isZh ? "未找到匹配的指令" : "No matching commands"}
              </div>
            ) : (
              grouped.entries.map((entry) => (
                <div
                  key={entry.group}
                  role="group"
                  aria-label={entry.group}
                  className="mb-1.5 last:mb-0"
                >
                  <div className="px-2.5 py-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-faint)]">
                    {entry.group}
                  </div>
                  {entry.items.map((item) => {
                    const flatIdx = indexMap.get(item.id) ?? -1;
                    const active = flatIdx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        id={flatIdx >= 0 ? `${cmdId}-opt-${flatIdx}` : undefined}
                        ref={(el) => {
                          if (flatIdx >= 0) itemRefs.current[flatIdx] = el;
                        }}
                        type="button"
                        role="option"
                        tabIndex={-1}
                        disabled={item.disabled}
                        aria-selected={active}
                        aria-disabled={item.disabled || undefined}
                        data-tone-cmd-option=""
                        data-tone-cmd-index={flatIdx}
                        data-tone-glass-item=""
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => {
                          if (!item.disabled && flatIdx >= 0) setActiveIndex(flatIdx);
                        }}
                        onClick={() => {
                          if (item.disabled) return;
                          item.onSelect?.();
                          onClose();
                        }}
                        className={toneCn(
                          "tone-focus relative flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-3 py-2 text-left text-[length:var(--tone-text-caption)] transition-colors",
                          active ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-secondary)]",
                          item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId={`${cmdId}-active`}
                            transition={activeIndicatorTx}
                            className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-control-track)]"
                          />
                        )}
                        <span className="relative z-10 flex min-w-0 flex-1 items-center gap-2">
                          {item.icon && (
                            <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                              {item.icon}
                            </span>
                          )}
                          <span className="truncate font-medium">
                            {renderCommandLabelMatch(item.label, query)}
                          </span>
                        </span>
                        <span className="relative z-10 flex min-w-0 shrink items-center gap-2">
                          {item.hint && (
                            <span
                              style={{ fontFamily: "var(--tone-font-mono)" }}
                              className="tone-tabular max-w-[180px] truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
                            >
                              {item.hint}
                            </span>
                          )}
                          {item.shortcut && (
                            <span className="shrink-0">
                              <ToneKbd>{item.shortcut}</ToneKbd>
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </LayoutGroup>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] px-4 py-2.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
          <span className="inline-flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1">
              <ToneKbd>↑↓</ToneKbd>
              <span>{isZh ? "选择" : "Move"}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ToneKbd>
                <CornerDownLeft size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </ToneKbd>
              <span>{isZh ? "执行" : "Run"}</span>
            </span>
          </span>
          <span className="tone-tabular text-[length:var(--tone-text-sm)]">
            {grouped.flat.length} {isZh ? "项" : "items"}
          </span>
        </div>
      </ToneGlassSurfaceContext.Provider>
    </div>
  );

  if (portal.isInline) {
    return (
      <TonePortal>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={isZh ? "指令面板" : "Command palette"}
            data-tone-glass-skip=""
            onClick={onClose}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-start justify-center p-4 pt-[max(1rem,var(--tone-safe-top))] pb-[max(1rem,var(--tone-keyboard-inset))] antialiased sm:pt-24"
          >
            <div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-skip=""
              data-tone-glass-host=""
              data-tone-glass-shadow="css"
              data-tone-glass-preset="dialog"
              data-tone-glass-surface="true"
              onClick={(e) => e.stopPropagation()}
              className={toneCn(
                "tone-glass-floating relative w-full max-w-lg overflow-visible rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] outline-none",
                className
              )}
            >
              {commandBody}
            </div>
          </div>
        )}
      </TonePortal>
    );
  }

  return (
    <>
      <span ref={portal.probeRef} style={{ display: "none" }} aria-hidden="true" />
      <BaseDialog.Root
        open={open}
        modal={isTop}
        disablePointerDismissal={!isTop}
        onOpenChange={(nextOpen, details) => {
          if (!nextOpen) {
            if (!isTop && (details.reason === "escape-key" || details.reason === "outside-press")) {
              details.cancel();
              return;
            }
            onClose();
          }
        }}
      >
        <BaseDialog.Portal container={portal.container}>
          <div
            data-tone-portal-layer="true"
            data-tone-glass-skip=""
            {...portal.attrs}
            className={portal.className || undefined}
            style={{
              display: "contents",
              ...(portal.inlineVars as React.CSSProperties),
            }}
          >
            <BaseDialog.Backdrop
              data-tone-glass-skip=""
              style={{
                backgroundColor: "var(--tone-scrim)",
                zIndex,
              }}
              className={toneCn(
                "tone-modal-scrim fixed inset-0",
                !isInstant && "tone-scrim-motion"
              )}
            />
            <BaseDialog.Viewport
              data-tone-glass-skip=""
              style={{
                fontFamily: "var(--tone-font-sans)",
                zIndex,
              }}
              className="pointer-events-none fixed inset-0 flex items-start justify-center p-4 pt-[max(1rem,var(--tone-safe-top))] pb-[max(1rem,var(--tone-keyboard-inset))] antialiased sm:pt-24"
            >
              <BaseDialog.Popup
                ref={panelRef}
                initialFocus={inputRef}
                finalFocus={prevFocusRef}
                data-tone-glass-skip=""
                data-tone-glass-host=""
                data-tone-glass-shadow="css"
                data-tone-glass-preset="dialog"
                data-tone-glass-surface="true"
                className={toneCn(
                  "tone-glass-floating pointer-events-auto relative w-full max-w-lg overflow-visible rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] outline-none",
                  !isInstant && "tone-dialog-motion",
                  className
                )}
              >
                <BaseDialog.Title className="sr-only">
                  {isZh ? "指令面板" : "Command palette"}
                </BaseDialog.Title>
                {commandBody}
              </BaseDialog.Popup>
            </BaseDialog.Viewport>
          </div>
        </BaseDialog.Portal>
      </BaseDialog.Root>
    </>
  );
}

export const CommandDialog = ToneCommandDialog;
export type CommandItem = ToneCommandItem;
