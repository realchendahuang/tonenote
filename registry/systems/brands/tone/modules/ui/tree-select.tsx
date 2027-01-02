"use client";

import { AlertCircle, ArrowLeft, Check, ChevronDown, ChevronRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import {
  isToneZhLocale,
  resolveToneLocaleDirection,
  type ToneLocale,
  triggerToneSound,
} from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_DRAWER,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "../motion-tokens";
import { TonePortal, useFloatingPosition, useModalStack } from "../portal";
import {
  isImeComposing,
  mergeRefs,
  ToneGlassSurfaceProvider,
  triggerToneHaptic,
  useToneIsMobile,
  useToneLocale,
  useToneMotionMode,
} from "../runtime";
import { ToneBadge } from "./badge";
import { ToneCheckboxIndicator } from "./checkbox";
import { useToneFieldContext, useToneFormError } from "./field";
import { ToneCollapse } from "./presence";
import { ToneSheet } from "./sheet";
import { ToneTransitionPanel } from "./transition-panel";

/* ==========================================================================
 * 1. ToneTreeSelect — Searchable Hierarchical Single / Multi Select
 * ========================================================================== */

export interface ToneTreeSelectNode {
  value: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string;
  disabled?: boolean;
  /** Set `false` to make branch nodes expand-only and non-selectable. */
  selectable?: boolean;
  children?: ReadonlyArray<ToneTreeSelectNode>;
}

export interface ToneTreeSelectProps {
  nodes: ReadonlyArray<ToneTreeSelectNode>;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  multiple?: boolean;
  size?: "sm" | "md" | "lg";
  searchable?: boolean;
  clearable?: boolean;
  /** Display full ancestor path (`Parent / Child`) for single selection. */
  showPath?: boolean;
  pathSeparator?: string;
  /** Maximum visible tag chips in multi-select trigger before collapsing into `+N`. */
  maxTagCount?: number;
  defaultExpanded?: ReadonlyArray<string>;
  defaultExpandAll?: boolean;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyLabel?: string;
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  locale?: ToneLocale;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

interface TreeSelectFlatInfo {
  node: ToneTreeSelectNode;
  parentValue: string | null;
  pathLabels: string[];
  hasChildren: boolean;
}

function indexTreeSelectNodes(
  nodes: ReadonlyArray<ToneTreeSelectNode>,
  parentValue: string | null = null,
  ancestors: string[] = [],
  map: Map<string, TreeSelectFlatInfo> = new Map()
): Map<string, TreeSelectFlatInfo> {
  for (const node of nodes) {
    const pathLabels = [...ancestors, node.label];
    const hasChildren = Boolean(node.children && node.children.length > 0);
    map.set(node.value, { node, parentValue, pathLabels, hasChildren });
    if (node.children && node.children.length > 0) {
      indexTreeSelectNodes(node.children, node.value, pathLabels, map);
    }
  }
  return map;
}

function filterTreeSelectNodes(
  nodes: ReadonlyArray<ToneTreeSelectNode>,
  queryLower: string
): ToneTreeSelectNode[] {
  if (!queryLower) return [...nodes];
  const out: ToneTreeSelectNode[] = [];
  for (const node of nodes) {
    const selfMatch = node.label.toLowerCase().includes(queryLower);
    const filteredChildren = node.children ? filterTreeSelectNodes(node.children, queryLower) : [];
    if (selfMatch || filteredChildren.length > 0) {
      out.push({
        ...node,
        children: selfMatch ? node.children : filteredChildren,
      });
    }
  }
  return out;
}

function collectAllTreeSelectParents(nodes: ReadonlyArray<ToneTreeSelectNode>): string[] {
  const ids: string[] = [];
  const walk = (list: ReadonlyArray<ToneTreeSelectNode>) => {
    for (const node of list) {
      if (node.children && node.children.length > 0) {
        ids.push(node.value);
        walk(node.children);
      }
    }
  };
  walk(nodes);
  return ids;
}

/**
 * Paper-trigger hierarchical tree select with an overlay glass searchable dropdown on desktop
 * and a touch-friendly bottom `ToneSheet` fallback on mobile viewports.
 */
export const ToneTreeSelect = React.forwardRef<HTMLButtonElement, ToneTreeSelectProps>(
  function ToneTreeSelect(
    {
      nodes,
      value: controlledValue,
      defaultValue,
      onChange,
      multiple = false,
      size = "md",
      searchable = true,
      clearable = true,
      showPath = false,
      pathSeparator = " / ",
      maxTagCount = 2,
      defaultExpanded = [],
      defaultExpandAll = false,
      placeholder,
      searchPlaceholder,
      emptyLabel,
      mobileSheet = true,
      mobileTitle,
      forceMobileSheet = false,
      locale: localeProp,
      id: idProp,
      name: nameProp,
      disabled: disabledProp = false,
      required: requiredProp,
      error: errorProp,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-required": ariaRequiredProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = isToneZhLocale(locale);
    const motionMode = useToneMotionMode();
    const isMobile = useToneIsMobile();
    const useSheet = forceMobileSheet || (isMobile && mobileSheet);

    const field = useToneFieldContext();
    const name = nameProp ?? field?.name;
    const formError = useToneFormError(name);
    const id = idProp ?? field?.controlId;
    const disabled = disabledProp || Boolean(field?.disabled);
    const required = requiredProp ?? field?.required;
    const autoId = React.useId();
    const treeId = `${id ?? autoId}-tree`;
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
    if (showInlineError && errorMessage) {
      lastErrorRef.current = errorMessage;
    }
    const renderedError = showInlineError ? errorMessage : lastErrorRef.current;
    const hasError =
      Boolean(errorProp) || Boolean(formError) || Boolean(field?.invalid) || isAriaInvalid;
    const describedBy =
      [field?.describedBy, ariaDescribedbyProp, errorMessage ? inlineErrorId : undefined]
        .filter(Boolean)
        .join(" ") || undefined;

    const isControlled = controlledValue !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = React.useState<string | string[]>(() =>
      defaultValue !== undefined ? defaultValue : multiple ? [] : ""
    );
    const activeValue = isControlled ? controlledValue : uncontrolledValue;
    const selectedValues = React.useMemo(
      () => (Array.isArray(activeValue) ? activeValue : activeValue ? [activeValue] : []),
      [activeValue]
    );

    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");
    const [expanded, setExpanded] = React.useState<Record<string, boolean>>(() => {
      const initialIds = defaultExpandAll ? collectAllTreeSelectParents(nodes) : defaultExpanded;
      return Object.fromEntries(initialIds.map((k) => [k, true]));
    });

    const triggerAnchorRef = React.useRef<HTMLDivElement | null>(null);
    const triggerBtnRef = React.useRef<HTMLButtonElement | null>(null);
    const searchInputRef = React.useRef<HTMLInputElement | null>(null);
    const rowRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
    const [focusedVal, setFocusedVal] = React.useState<string | null>(null);
    const resolvedLabelledBy = ariaLabelledbyProp ?? field?.labelId;

    const nodeMap = React.useMemo(() => indexTreeSelectNodes(nodes), [nodes]);
    const trimmedQuery = query.trim().toLowerCase();
    const filteredNodes = React.useMemo(
      () => filterTreeSelectNodes(nodes, trimmedQuery),
      [nodes, trimmedQuery]
    );

    const closeMenu = React.useCallback(() => setOpen(false), []);
    const closeAndRestoreFocus = React.useCallback(() => {
      setOpen(false);
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          triggerBtnRef.current?.focus();
        });
      }
    }, []);
    const { zIndex } = useModalStack(open && !useSheet, closeAndRestoreFocus, "floating");
    const {
      floatingRef,
      style: floatingStyle,
      actualPlacement,
    } = useFloatingPosition(triggerAnchorRef, open && !useSheet, {
      placement: "bottom",
      align: "start",
      offset: 6,
      matchWidth: true,
    });

    React.useEffect(() => {
      if (!open) {
        setQuery("");
        return;
      }
      if (useSheet) return;
      const onOutside = (e: MouseEvent) => {
        const target = e.target as Node;
        if (triggerAnchorRef.current?.contains(target) || floatingRef.current?.contains(target)) {
          return;
        }
        setOpen(false);
      };
      document.addEventListener("mousedown", onOutside);
      return () => document.removeEventListener("mousedown", onOutside);
    }, [open, useSheet, floatingRef]);

    const visibleEntries = React.useMemo(() => {
      const out: Array<{ node: ToneTreeSelectNode; depth: number; parentValue: string | null }> =
        [];
      const walk = (
        list: ReadonlyArray<ToneTreeSelectNode>,
        depth: number,
        parentValue: string | null
      ) => {
        for (const node of list) {
          out.push({ node, depth, parentValue });
          const isOpen = trimmedQuery.length > 0 || (expanded[node.value] ?? false);
          if (isOpen && node.children && node.children.length > 0) {
            walk(node.children, depth + 1, node.value);
          }
        }
      };
      walk(filteredNodes, 0, null);
      return out;
    }, [filteredNodes, expanded, trimmedQuery]);

    const tabStopVal = React.useMemo(() => {
      if (
        focusedVal &&
        visibleEntries.some((e) => e.node.value === focusedVal && !e.node.disabled)
      ) {
        return focusedVal;
      }
      const firstSelected = selectedValues.find((v) =>
        visibleEntries.some((e) => e.node.value === v && !e.node.disabled)
      );
      if (firstSelected) return firstSelected;
      return visibleEntries.find((e) => !e.node.disabled)?.node.value ?? null;
    }, [focusedVal, selectedValues, visibleEntries]);

    const initialFocusTargetRef = React.useRef<string | null>(null);
    initialFocusTargetRef.current =
      tabStopVal ?? visibleEntries.find((e) => !e.node.disabled)?.node.value ?? null;

    React.useEffect(() => {
      if (!open || useSheet || typeof window === "undefined") return;
      const rafId = window.requestAnimationFrame(() => {
        if (searchable && searchInputRef.current) {
          searchInputRef.current.focus();
          return;
        }
        const firstEnabled = initialFocusTargetRef.current;
        if (firstEnabled) {
          setFocusedVal(firstEnabled);
          rowRefs.current[firstEnabled]?.focus();
        }
      });
      return () => window.cancelAnimationFrame(rafId);
    }, [open, useSheet, searchable]);

    const toggleExpand = (val: string) => {
      setExpanded((prev) => ({ ...prev, [val]: !prev[val] }));
    };

    const emitNext = (next: string | string[]) => {
      if (!isControlled) setUncontrolledValue(next);
      onChange?.(next);
    };

    const selectNode = (node: ToneTreeSelectNode) => {
      if (disabled || node.disabled) return;
      if (node.selectable === false) {
        if (node.children && node.children.length > 0) toggleExpand(node.value);
        return;
      }
      triggerToneHaptic("selection");
      triggerToneSound("tick");
      if (multiple) {
        const next = selectedValues.includes(node.value)
          ? selectedValues.filter((v) => v !== node.value)
          : [...selectedValues, node.value];
        emitNext(next);
      } else {
        emitNext(node.value);
        setOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    const clearSelection = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (disabled) return;
      triggerToneHaptic("selection");
      emitNext(multiple ? [] : "");
    };

    const findNextEnabledIndex = (startIdx: number, delta: 1 | -1): number => {
      let i = startIdx + delta;
      while (i >= 0 && i < visibleEntries.length) {
        if (!visibleEntries[i]?.node.disabled) return i;
        i += delta;
      }
      return -1;
    };

    const focusRow = (val: string) => {
      setFocusedVal(val);
      rowRefs.current[val]?.focus();
    };

    const handleTreeKeyDown = (
      e: React.KeyboardEvent<HTMLDivElement>,
      node: ToneTreeSelectNode,
      parentValue: string | null
    ) => {
      if (e.target !== e.currentTarget || isImeComposing(e)) return;
      const idx = visibleEntries.findIndex((entry) => entry.node.value === node.value);
      if (idx < 0) return;

      const hasKids = Boolean(node.children && node.children.length > 0);
      const isOpen = trimmedQuery.length > 0 || (expanded[node.value] ?? false);

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = findNextEnabledIndex(idx, 1);
        if (nextIdx >= 0) focusRow(visibleEntries[nextIdx]!.node.value);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIdx = findNextEnabledIndex(idx, -1);
        if (prevIdx >= 0) focusRow(visibleEntries[prevIdx]!.node.value);
      } else if (e.key === "Home") {
        e.preventDefault();
        const first = visibleEntries.find((entry) => !entry.node.disabled);
        if (first) focusRow(first.node.value);
      } else if (e.key === "End") {
        e.preventDefault();
        for (let i = visibleEntries.length - 1; i >= 0; i -= 1) {
          if (!visibleEntries[i]?.node.disabled) {
            focusRow(visibleEntries[i]!.node.value);
            break;
          }
        }
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const isRtl = resolveToneLocaleDirection(locale) === "rtl";
        const isExpandKey = isRtl ? e.key === "ArrowLeft" : e.key === "ArrowRight";
        if (isExpandKey) {
          if (hasKids) {
            e.preventDefault();
            if (!isOpen) {
              setExpanded((prev) => ({ ...prev, [node.value]: true }));
            } else {
              const firstEnabledChild = node.children?.find((child) => !child.disabled);
              if (firstEnabledChild) focusRow(firstEnabledChild.value);
            }
          }
        } else {
          e.preventDefault();
          if (hasKids && isOpen && trimmedQuery.length === 0) {
            setExpanded((prev) => ({ ...prev, [node.value]: false }));
          } else if (parentValue) {
            const parentEntry = visibleEntries.find((entry) => entry.node.value === parentValue);
            if (parentEntry && !parentEntry.node.disabled) focusRow(parentValue);
          }
        }
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectNode(node);
      }
    };

    const resolvedPlaceholder = placeholder ?? (isZh ? "选择…" : "Select…");
    const resolvedSearchPlaceholder = searchPlaceholder ?? (isZh ? "搜索…" : "Search…");
    const resolvedEmpty = emptyLabel ?? (isZh ? "无匹配" : "No matches");
    const sheetTitle = mobileTitle ?? resolvedPlaceholder;

    const selectedInfos = selectedValues
      .map((val) => nodeMap.get(val))
      .filter((info): info is TreeSelectFlatInfo => Boolean(info));

    const visibleTags = selectedInfos.slice(0, maxTagCount);
    const overflowCount = Math.max(0, selectedInfos.length - visibleTags.length);

    const renderBranch = (
      list: ReadonlyArray<ToneTreeSelectNode>,
      depth: number,
      parentValue: string | null,
      touch: boolean
    ) =>
      list.map((node) => {
        const hasKids = Boolean(node.children && node.children.length > 0);
        const isOpen = trimmedQuery.length > 0 || (expanded[node.value] ?? false);
        const isSelected = selectedValues.includes(node.value);
        const isBranchOnly = node.selectable === false;

        const isTabStop = !node.disabled && node.value === tabStopVal;

        return (
          <div
            key={node.value}
            ref={(el) => {
              rowRefs.current[node.value] = el;
            }}
            role="treeitem"
            tabIndex={isTabStop ? 0 : -1}
            aria-expanded={hasKids ? isOpen : undefined}
            aria-selected={isBranchOnly ? undefined : isSelected}
            aria-disabled={node.disabled || undefined}
            aria-level={depth + 1}
            onFocus={(e) => {
              if (e.target === e.currentTarget) setFocusedVal(node.value);
            }}
            onKeyDown={(e) => handleTreeKeyDown(e, node, parentValue)}
            className="tone-focus-inset rounded-[var(--tone-radius-md)] outline-none"
          >
            <div
              style={{ paddingInlineStart: `${depth * (touch ? 18 : 14) + 6}px` }}
              onClick={() => {
                if (node.disabled) return;
                setFocusedVal(node.value);
                rowRefs.current[node.value]?.focus();
                selectNode(node);
              }}
              className={toneCn(
                "tone-focus-inset flex items-center gap-1 rounded-[var(--tone-radius-md)] pe-2 transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)]",
                isSelected
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                node.disabled
                  ? "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
                  : "cursor-pointer"
              )}
            >
              {hasKids ? (
                <span
                  aria-hidden="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerToneHaptic("selection");
                    toggleExpand(node.value);
                  }}
                  className={toneCn(
                    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-active)] hover:text-[var(--tone-ink)]",
                    touch ? "h-10 w-10" : "h-5 w-5"
                  )}
                >
                  <ChevronRight
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    data-state={isOpen ? "open" : "closed"}
                    data-tone-chevron="quarter"
                    className="tone-chevron tone-rtl-flip"
                  />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className={touch ? "inline-block w-10 shrink-0" : "inline-block w-5 shrink-0"}
                />
              )}

              <div
                className={toneCn(
                  "flex min-w-0 flex-1 items-center justify-between gap-2 text-start",
                  touch
                    ? "min-h-[44px] py-2 text-[length:var(--tone-text-base)]"
                    : "py-1.5 text-[length:var(--tone-text-caption)]",
                  isSelected && "font-medium text-[var(--tone-ink)]"
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  {multiple && !isBranchOnly && <ToneCheckboxIndicator checked={isSelected} />}
                  {node.icon && <span className="shrink-0 opacity-75">{node.icon}</span>}
                  <span className="truncate">{node.label}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5">
                  {node.badge && (
                    <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                      {node.badge}
                    </span>
                  )}
                  {!multiple && isSelected && (
                    <Check
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="text-[var(--tone-ink)]"
                    />
                  )}
                </span>
              </div>
            </div>

            {hasKids && node.children && (
              <ToneCollapse open={isOpen} unmountOnExit>
                <div role="group" className="space-y-0.5">
                  {renderBranch(node.children, depth + 1, node.value, touch)}
                </div>
              </ToneCollapse>
            )}
          </div>
        );
      });

    const treeContent = (touch: boolean) => (
      <div className="space-y-1">
        {searchable && (
          <div
            className={toneCn(
              "flex items-center gap-2",
              touch
                ? "tone-field-surface rounded-[var(--tone-radius-md)] px-3 py-2"
                : "border-b border-[var(--tone-glass-border)] px-2.5 py-2 focus-within:border-[var(--tone-control-accent)]"
            )}
          >
            <Search
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-faint)]"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              aria-label={resolvedSearchPlaceholder}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (isImeComposing(e)) {
                  if (e.key === "Enter") e.preventDefault();
                  return;
                }
                if (e.key === "ArrowDown") {
                  const firstEnabled = visibleEntries.find((entry) => !entry.node.disabled);
                  if (firstEnabled) {
                    e.preventDefault();
                    setFocusedVal(firstEnabled.node.value);
                    rowRefs.current[firstEnabled.node.value]?.focus();
                  }
                }
              }}
              placeholder={resolvedSearchPlaceholder}
              className="tone-input-focus w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
            />
            {query && (
              <button
                type="button"
                aria-label={isZh ? "清空搜索" : "Clear search"}
                onClick={() => setQuery("")}
                className="tone-focus tone-touch-target inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            )}
          </div>
        )}

        <div
          id={treeId}
          role="tree"
          aria-multiselectable={multiple || undefined}
          className={toneCn(
            "tone-scrollbar overflow-y-auto space-y-0.5 p-1",
            touch ? "max-h-[48vh]" : "max-h-60"
          )}
        >
          {filteredNodes.length === 0 ? (
            <div className="py-6 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
              {resolvedEmpty}
            </div>
          ) : (
            renderBranch(filteredNodes, 0, null, touch)
          )}
        </div>

        {multiple && selectedValues.length > 0 && (
          <div className="flex items-center justify-between border-t border-[var(--tone-border)] px-2.5 py-1.5">
            <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
              {isZh ? `已选 ${selectedValues.length} 项` : `${selectedValues.length} selected`}
            </span>
            <button
              type="button"
              onClick={() => clearSelection()}
              className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              {isZh ? "清除" : "Clear"}
            </button>
          </div>
        )}
      </div>
    );

    return (
      <div
        ref={triggerAnchorRef}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn("relative min-w-0", className)}
      >
        {name &&
          (multiple ? (
            selectedValues.length > 0 ? (
              selectedValues.map((v) => (
                <input key={v} type="hidden" name={name} value={v} disabled={disabled} />
              ))
            ) : (
              <input type="hidden" name={name} value="" disabled={disabled} required={required} />
            )
          ) : (
            <input
              type="hidden"
              name={name}
              value={selectedValues[0] ?? ""}
              disabled={disabled}
              required={required}
            />
          ))}

        <div
          data-invalid={hasError ? "true" : undefined}
          data-disabled={disabled ? "true" : undefined}
          data-state={open ? "open" : undefined}
          style={{
            minHeight:
              size === "sm"
                ? "var(--tone-control-h-sm)"
                : size === "lg"
                  ? "var(--tone-control-h-lg)"
                  : "var(--tone-control-h-md)",
          }}
          className={toneCn(
            "tone-field-surface flex w-full items-center justify-between gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-start",
            multiple ? "py-1" : "py-0",
            size === "sm"
              ? "text-[length:var(--tone-text-sm)]"
              : size === "lg"
                ? "text-[length:var(--tone-text-base)]"
                : "text-[length:var(--tone-text-caption)]"
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            {multiple && (
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleTags.map((info) => (
                  <motion.span
                    key={info.node.value}
                    layout={motionMode === "normal"}
                    initial={
                      motionMode === "normal"
                        ? { opacity: 0, scale: 0.84 }
                        : motionMode === "reduced"
                          ? { opacity: 0 }
                          : false
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={
                      motionMode === "normal"
                        ? { opacity: 0, scale: 0.84, transition: TONE_EXIT_TRANSITION }
                        : motionMode === "reduced"
                          ? {
                              opacity: 0,
                              transition: resolveToneTransition(TONE_EXIT_TRANSITION, motionMode),
                            }
                          : { opacity: 0, transition: { duration: 0 } }
                    }
                    transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                    className="inline-flex max-w-full items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
                  >
                    <span className="truncate">{info.node.label}</span>
                    <button
                      type="button"
                      disabled={disabled}
                      aria-label={isZh ? `移除 ${info.node.label}` : `Remove ${info.node.label}`}
                      onClick={() => selectNode(info.node)}
                      className="tone-focus inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:-my-1 [@media(hover:none),(pointer:coarse)]:-me-1 [@media(hover:none),(pointer:coarse)]:h-6 [@media(hover:none),(pointer:coarse)]:w-6"
                    >
                      <X size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
            )}
            {multiple && overflowCount > 0 && (
              <ToneBadge tone="neutral">+{overflowCount}</ToneBadge>
            )}

            <button
              ref={mergeRefs(triggerBtnRef, forwardedRef)}
              id={id}
              type="button"
              role="combobox"
              disabled={disabled}
              aria-expanded={open}
              aria-haspopup="tree"
              aria-controls={open ? treeId : undefined}
              aria-invalid={hasError ? true : ariaInvalidProp}
              aria-describedby={describedBy}
              aria-labelledby={resolvedLabelledBy}
              aria-required={required || ariaRequiredProp || undefined}
              onKeyDown={(e) => {
                if (isImeComposing(e)) return;
                if (!disabled && !open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
                  e.preventDefault();
                  setOpen(true);
                }
              }}
              onClick={() => {
                if (!disabled) setOpen((v) => !v);
              }}
              className={toneCn(
                "tone-input-focus flex min-w-[48px] flex-1 items-center justify-between gap-1.5 rounded-[var(--tone-radius-sm)] py-0.5 text-start outline-none",
                disabled ? "cursor-not-allowed" : "cursor-pointer"
              )}
            >
              {selectedInfos.length === 0 ? (
                <span className="truncate px-0.5 text-[var(--tone-ink-faint)]">
                  {resolvedPlaceholder}
                </span>
              ) : multiple ? (
                <span className="sr-only">{resolvedPlaceholder}</span>
              ) : (
                <span className="truncate px-0.5 text-[var(--tone-ink)]">
                  {showPath
                    ? selectedInfos[0]!.pathLabels.join(pathSeparator)
                    : selectedInfos[0]!.node.label}
                </span>
              )}
            </button>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1">
            <AnimatePresence initial={false}>
              {clearable && selectedValues.length > 0 && !disabled && (
                <motion.button
                  key="clear-tree"
                  type="button"
                  aria-label={isZh ? "清除选择" : "Clear selection"}
                  onClick={clearSelection}
                  initial={
                    motionMode === "normal"
                      ? { opacity: 0, scale: 0.85 }
                      : motionMode === "reduced"
                        ? { opacity: 0 }
                        : false
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={motionMode === "normal" ? { opacity: 0, scale: 0.85 } : { opacity: 0 }}
                  transition={resolveToneTransition(TONE_EXIT_TRANSITION, motionMode)}
                  className="tone-focus inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-6 [@media(hover:none),(pointer:coarse)]:w-6"
                >
                  <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </motion.button>
              )}
            </AnimatePresence>
            <ChevronDown
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              data-state={open ? "open" : "closed"}
              className="tone-chevron pointer-events-none text-[var(--tone-ink-muted)]"
            />
          </span>
        </div>

        {useSheet ? (
          <ToneSheet
            open={disabled ? false : open}
            onClose={closeMenu}
            side="bottom"
            title={sheetTitle}
            locale={locale}
          >
            {treeContent(true)}
          </ToneSheet>
        ) : (
          <TonePortal anchorRef={triggerAnchorRef}>
            <AnimatePresence>
              {open && !disabled && (
                <div
                  ref={floatingRef}
                  style={{ ...floatingStyle, zIndex }}
                  onBlur={(e) => {
                    const nextTarget = e.relatedTarget as Node | null;
                    if (!nextTarget) return;
                    if (
                      floatingRef.current?.contains(nextTarget) ||
                      triggerAnchorRef.current?.contains(nextTarget)
                    ) {
                      return;
                    }
                    setOpen(false);
                  }}
                >
                  <motion.div
                    data-side={actualPlacement}
                    data-tone-glass-host=""
                    data-tone-glass-surface="true"
                    initial={
                      motionMode === "normal"
                        ? { opacity: 0, scale: 0.96, y: actualPlacement === "top" ? 6 : -6 }
                        : motionMode === "reduced"
                          ? { opacity: 0 }
                          : false
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      motionMode === "normal"
                        ? {
                            opacity: 0,
                            scale: 0.97,
                            y: actualPlacement === "top" ? 4 : -4,
                            transition: TONE_EXIT_TRANSITION,
                          }
                        : motionMode === "reduced"
                          ? {
                              opacity: 0,
                              transition: resolveToneTransition(TONE_EXIT_TRANSITION, motionMode),
                            }
                          : { opacity: 0, transition: { duration: 0 } }
                    }
                    transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                    style={{
                      fontFamily: "var(--tone-font-sans)",
                      transformOrigin: actualPlacement === "top" ? "bottom center" : "top center",
                    }}
                    data-tone-floating-popup="true"
                    data-open=""
                    className="tone-glass-floating relative max-w-[calc(100vw-16px)] min-w-[248px] overflow-visible rounded-[var(--tone-radius-lg)] border"
                  >
                    <div className="relative z-10 overflow-hidden rounded-[inherit]">
                      <ToneGlassSurfaceProvider tier="floating">
                        {treeContent(false)}
                      </ToneGlassSurfaceProvider>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </TonePortal>
        )}

        <ToneCollapse open={showInlineError} unmountOnExit>
          {renderedError && (
            <p
              id={inlineErrorId}
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
            >
              <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
              <span>{renderedError}</span>
            </p>
          )}
        </ToneCollapse>
      </div>
    );
  }
);

ToneTreeSelect.displayName = "ToneTreeSelect";

/* ==========================================================================
 * 2. ToneCascader — Finder Multi-Column Hairline Cascading Selector
 * ========================================================================== */

export interface ToneCascaderOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  children?: ReadonlyArray<ToneCascaderOption>;
}

export interface ToneCascaderProps {
  options: ReadonlyArray<ToneCascaderOption>;
  /** Controlled selected path values (`["region", "city", "district"]`). */
  value?: ReadonlyArray<string>;
  defaultValue?: ReadonlyArray<string>;
  onChange?: (path: string[], selectedOptions: ToneCascaderOption[]) => void;
  /** Expand child column on click or hover (default `"click"`). */
  expandTrigger?: "click" | "hover";
  /** Allow committing intermediate non-leaf levels on click (default `false`). */
  changeOnSelect?: boolean;
  separator?: string;
  size?: "sm" | "md" | "lg";
  showFullPath?: boolean;
  clearable?: boolean;
  placeholder?: string;
  emptyLabel?: string;
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  locale?: ToneLocale;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
}

function resolveCascaderPathOptions(
  options: ReadonlyArray<ToneCascaderOption>,
  path: ReadonlyArray<string>
): ToneCascaderOption[] {
  const result: ToneCascaderOption[] = [];
  let level: ReadonlyArray<ToneCascaderOption> | undefined = options;
  for (const seg of path) {
    if (!level) break;
    const found: ToneCascaderOption | undefined = level.find((o) => o.value === seg);
    if (!found) break;
    result.push(found);
    level = found.children;
  }
  return result;
}

function buildCascaderColumns(
  options: ReadonlyArray<ToneCascaderOption>,
  activePath: ReadonlyArray<string>
): Array<ReadonlyArray<ToneCascaderOption>> {
  const columns: Array<ReadonlyArray<ToneCascaderOption>> = [options];
  let current = options;
  for (const val of activePath) {
    const found = current.find((o) => o.value === val);
    if (!found || !found.children || found.children.length === 0) break;
    columns.push(found.children);
    current = found.children;
  }
  return columns;
}

/**
 * Finder-style multi-column hairline cascader with an overlay glass sliding column panel on desktop
 * and progressive drill-down navigation inside a bottom `ToneSheet` on mobile viewports.
 */
export const ToneCascader = React.forwardRef<HTMLButtonElement, ToneCascaderProps>(
  function ToneCascader(
    {
      options,
      value: controlledValue,
      defaultValue = [],
      onChange,
      expandTrigger = "click",
      changeOnSelect = false,
      separator = " / ",
      size = "md",
      showFullPath = true,
      clearable = true,
      placeholder,
      emptyLabel,
      mobileSheet = true,
      mobileTitle,
      forceMobileSheet = false,
      locale: localeProp,
      id: idProp,
      name: nameProp,
      disabled: disabledProp = false,
      required: requiredProp,
      error: errorProp,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-required": ariaRequiredProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = isToneZhLocale(locale);
    const motionMode = useToneMotionMode();
    const isMobile = useToneIsMobile();
    const useSheet = forceMobileSheet || (isMobile && mobileSheet);

    const field = useToneFieldContext();
    const name = nameProp ?? field?.name;
    const formError = useToneFormError(name);
    const id = idProp ?? field?.controlId;
    const disabled = disabledProp || Boolean(field?.disabled);
    const required = requiredProp ?? field?.required;
    const autoId = React.useId();
    const panelId = `${id ?? autoId}-cascader`;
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
    if (showInlineError && errorMessage) {
      lastErrorRef.current = errorMessage;
    }
    const renderedError = showInlineError ? errorMessage : lastErrorRef.current;
    const hasError =
      Boolean(errorProp) || Boolean(formError) || Boolean(field?.invalid) || isAriaInvalid;
    const describedBy =
      [field?.describedBy, ariaDescribedbyProp, errorMessage ? inlineErrorId : undefined]
        .filter(Boolean)
        .join(" ") || undefined;

    const isControlled = controlledValue !== undefined;
    const [uncontrolledPath, setUncontrolledPath] = React.useState<string[]>(() => [
      ...defaultValue,
    ]);
    const committedPath = React.useMemo(
      () => (isControlled ? [...controlledValue] : uncontrolledPath),
      [isControlled, controlledValue, uncontrolledPath]
    );
    const committedPathRef = React.useRef(committedPath);
    committedPathRef.current = committedPath;
    const optionsRef = React.useRef(options);
    optionsRef.current = options;

    const [open, setOpen] = React.useState(false);
    const [activePath, setActivePath] = React.useState<string[]>(committedPath);
    const [drillDir, setDrillDir] = React.useState<1 | -1>(1);
    const [focusedCell, setFocusedCell] = React.useState<{ col: number; value: string } | null>(
      null
    );

    const triggerAnchorRef = React.useRef<HTMLDivElement | null>(null);
    const triggerBtnRef = React.useRef<HTMLButtonElement | null>(null);
    const cascaderOptionRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
    const resolvedLabelledBy = ariaLabelledbyProp ?? field?.labelId;

    React.useEffect(() => {
      if (open) {
        setDrillDir(1);
        setActivePath(committedPathRef.current);
      }
    }, [open]);

    const closeMenu = React.useCallback(() => setOpen(false), []);
    const closeAndRestoreFocus = React.useCallback(() => {
      setOpen(false);
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          triggerBtnRef.current?.focus();
        });
      }
    }, []);
    const { zIndex } = useModalStack(open && !useSheet, closeAndRestoreFocus, "floating");
    const {
      floatingRef,
      style: floatingStyle,
      actualPlacement,
    } = useFloatingPosition(triggerAnchorRef, open && !useSheet, {
      placement: "bottom",
      align: "start",
      offset: 6,
    });

    React.useEffect(() => {
      if (!open || useSheet) return;
      const onOutside = (e: MouseEvent) => {
        const target = e.target as Node;
        if (triggerAnchorRef.current?.contains(target) || floatingRef.current?.contains(target)) {
          return;
        }
        setOpen(false);
      };
      document.addEventListener("mousedown", onOutside);
      return () => document.removeEventListener("mousedown", onOutside);
    }, [open, useSheet, floatingRef]);

    const committedOptions = React.useMemo(
      () => resolveCascaderPathOptions(options, committedPath),
      [options, committedPath]
    );

    const columns = React.useMemo(
      () => buildCascaderColumns(options, activePath),
      [options, activePath]
    );

    const focusCascaderOption = React.useCallback((colIdx: number, val: string) => {
      setFocusedCell({ col: colIdx, value: val });
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          cascaderOptionRefs.current[`${colIdx}:${val}`]?.focus();
        });
      }
    }, []);

    React.useEffect(() => {
      if (!open || useSheet || typeof window === "undefined") return;
      const col0 = optionsRef.current;
      const currentCommitted = committedPathRef.current;
      const targetVal =
        (currentCommitted[0] && col0.some((o) => o.value === currentCommitted[0] && !o.disabled)
          ? currentCommitted[0]
          : col0.find((o) => !o.disabled)?.value) ?? null;
      if (targetVal) {
        focusCascaderOption(0, targetVal);
      }
    }, [open, useSheet, focusCascaderOption]);

    const handleCascaderOptionKeyDown = (
      e: React.KeyboardEvent<HTMLButtonElement>,
      colIdx: number,
      colOptions: ReadonlyArray<ToneCascaderOption>,
      opt: ToneCascaderOption
    ) => {
      if (isImeComposing(e)) return;
      const enabledOpts = colOptions.filter((o) => !o.disabled);
      const pos = enabledOpts.findIndex((o) => o.value === opt.value);

      if (e.key === "ArrowDown") {
        if (enabledOpts.length === 0) return;
        e.preventDefault();
        const next = enabledOpts[(pos + 1) % enabledOpts.length];
        if (next) focusCascaderOption(colIdx, next.value);
      } else if (e.key === "ArrowUp") {
        if (enabledOpts.length === 0) return;
        e.preventDefault();
        const prev = enabledOpts[(pos - 1 + enabledOpts.length) % enabledOpts.length];
        if (prev) focusCascaderOption(colIdx, prev.value);
      } else if (e.key === "Home") {
        if (enabledOpts[0]) {
          e.preventDefault();
          focusCascaderOption(colIdx, enabledOpts[0].value);
        }
      } else if (e.key === "End") {
        const last = enabledOpts[enabledOpts.length - 1];
        if (last) {
          e.preventDefault();
          focusCascaderOption(colIdx, last.value);
        }
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const isRtl =
          typeof window !== "undefined" &&
          triggerAnchorRef.current !== null &&
          window.getComputedStyle(triggerAnchorRef.current).direction === "rtl";
        const isForward = isRtl ? e.key === "ArrowLeft" : e.key === "ArrowRight";
        if (isForward) {
          const kids = opt.children?.filter((child) => !child.disabled);
          if (kids && kids.length > 0 && !opt.disabled) {
            e.preventDefault();
            const nextPath = [...activePath.slice(0, colIdx), opt.value];
            setActivePath(nextPath);
            focusCascaderOption(colIdx + 1, kids[0]!.value);
          }
        } else if (colIdx > 0) {
          e.preventDefault();
          const parentVal = activePath[colIdx - 1];
          const prevCol = columns[colIdx - 1] ?? [];
          const fallback = prevCol.find((o) => !o.disabled)?.value;
          const target = parentVal ?? fallback;
          if (target) focusCascaderOption(colIdx - 1, target);
        }
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleOptionSelect(colIdx, opt, false);
        const kids = opt.children?.filter((child) => !child.disabled);
        if (kids && kids.length > 0) {
          focusCascaderOption(colIdx + 1, kids[0]!.value);
        }
      }
    };

    const commitPath = (nextPath: string[], closeAfter: boolean) => {
      const resolvedOpts = resolveCascaderPathOptions(options, nextPath);
      if (!isControlled) setUncontrolledPath(nextPath);
      onChange?.(nextPath, resolvedOpts);
      if (closeAfter) {
        setOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    const handleOptionSelect = (colIndex: number, option: ToneCascaderOption, viaHover = false) => {
      if (disabled || option.disabled) return;
      const nextPath = [...activePath.slice(0, colIndex), option.value];
      const hasChildren = Boolean(option.children && option.children.length > 0);
      if (hasChildren) {
        setDrillDir(1);
      }
      setActivePath(nextPath);

      if (viaHover) return;

      triggerToneHaptic("selection");
      triggerToneSound("tick");

      if (!hasChildren) {
        commitPath(nextPath, true);
      } else if (changeOnSelect) {
        commitPath(nextPath, false);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (disabled) return;
      triggerToneHaptic("selection");
      setActivePath([]);
      commitPath([], false);
    };

    const resolvedPlaceholder = placeholder ?? (isZh ? "选择…" : "Select…");
    const resolvedEmpty = emptyLabel ?? (isZh ? "暂无选项" : "No options");
    const sheetTitle = mobileTitle ?? resolvedPlaceholder;

    const displayLabel =
      committedOptions.length > 0
        ? showFullPath
          ? committedOptions.map((o) => o.label).join(separator)
          : committedOptions[committedOptions.length - 1]!.label
        : "";

    // Mobile drill-down level: the deepest column whose parent path is active
    const mobileTrail = React.useMemo(
      () => resolveCascaderPathOptions(options, activePath),
      [options, activePath]
    );
    const mobileCurrentOptions = React.useMemo(() => {
      const last = mobileTrail[mobileTrail.length - 1];
      if (!last) return options;
      if (last.children && last.children.length > 0) return last.children;
      // Leaf selected: show parent level so user can still pick siblings
      const parent = mobileTrail[mobileTrail.length - 2];
      return parent?.children ?? options;
    }, [options, mobileTrail]);
    const mobileDepth = React.useMemo(() => {
      const last = mobileTrail[mobileTrail.length - 1];
      if (!last) return 0;
      return last.children && last.children.length > 0
        ? mobileTrail.length
        : Math.max(0, mobileTrail.length - 1);
    }, [mobileTrail]);

    const mobileLevelKey =
      mobileTrail
        .slice(0, mobileDepth)
        .map((c) => c.value)
        .join("/") || "__root";

    const mobileListboxId = React.useId();
    const [mobileActiveIdx, setMobileActiveIdx] = React.useState(0);
    const mobileOptRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

    React.useEffect(() => {
      if (!open || !useSheet) return;
      const selectedIdx = mobileCurrentOptions.findIndex(
        (o) => committedPath[mobileDepth] === o.value && !o.disabled
      );
      const firstEnabledIdx = mobileCurrentOptions.findIndex((o) => !o.disabled);
      setMobileActiveIdx(selectedIdx >= 0 ? selectedIdx : Math.max(0, firstEnabledIdx));
    }, [open, useSheet, mobileLevelKey, mobileCurrentOptions, committedPath, mobileDepth]);

    const handleMobileListboxKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (isImeComposing(e)) return;
      const enabledIndices = mobileCurrentOptions
        .map((o, idx) => (o.disabled ? -1 : idx))
        .filter((idx) => idx >= 0);
      if (enabledIndices.length === 0) return;

      const pos = enabledIndices.indexOf(mobileActiveIdx);
      let nextIdx: number | null = null;
      if (e.key === "ArrowDown") {
        nextIdx = enabledIndices[(pos + 1) % enabledIndices.length]!;
      } else if (e.key === "ArrowUp") {
        nextIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length]!;
      } else if (e.key === "Home") {
        nextIdx = enabledIndices[0]!;
      } else if (e.key === "End") {
        nextIdx = enabledIndices[enabledIndices.length - 1]!;
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        const opt = mobileCurrentOptions[mobileActiveIdx];
        if (opt && !opt.disabled) {
          handleOptionSelect(mobileDepth, opt);
        }
        return;
      }
      if (nextIdx !== null) {
        e.preventDefault();
        setMobileActiveIdx(nextIdx);
        mobileOptRefs.current[nextIdx]?.scrollIntoView?.({ block: "nearest" });
      }
    };

    const mobileActiveOptId =
      mobileCurrentOptions[mobileActiveIdx] && !mobileCurrentOptions[mobileActiveIdx]?.disabled
        ? `${mobileListboxId}-opt-${mobileActiveIdx}`
        : undefined;

    return (
      <div
        ref={triggerAnchorRef}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn("relative min-w-0", className)}
      >
        {name && (
          <input
            type="hidden"
            name={name}
            value={committedPath.join("/")}
            disabled={disabled}
            required={required}
          />
        )}

        <div
          data-invalid={hasError ? "true" : undefined}
          data-disabled={disabled ? "true" : undefined}
          data-state={open ? "open" : undefined}
          className={toneCn(
            "tone-field-surface flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] text-start",
            size === "sm"
              ? "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)]"
              : size === "lg"
                ? "h-[var(--tone-control-h-lg)] px-3.5 text-[length:var(--tone-text-base)]"
                : "h-[var(--tone-control-h-md)] px-3.5 text-[length:var(--tone-text-caption)]"
          )}
        >
          <button
            ref={mergeRefs(triggerBtnRef, forwardedRef)}
            id={id}
            type="button"
            role="combobox"
            disabled={disabled}
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-controls={open ? panelId : undefined}
            aria-invalid={hasError ? true : ariaInvalidProp}
            aria-describedby={describedBy}
            aria-labelledby={resolvedLabelledBy}
            aria-required={required || ariaRequiredProp || undefined}
            onKeyDown={(e) => {
              if (isImeComposing(e)) return;
              if (!disabled && !open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
                e.preventDefault();
                setOpen(true);
              }
            }}
            onClick={() => {
              if (!disabled) setOpen((v) => !v);
            }}
            className={toneCn(
              "tone-input-focus flex min-w-0 flex-1 items-center gap-1.5 truncate py-1 text-start outline-none",
              disabled ? "cursor-not-allowed" : "cursor-pointer"
            )}
          >
            <span
              className={toneCn(
                "truncate",
                displayLabel ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
              )}
            >
              {displayLabel || resolvedPlaceholder}
            </span>
          </button>

          <span className="inline-flex shrink-0 items-center gap-1">
            <AnimatePresence initial={false}>
              {clearable && committedPath.length > 0 && !disabled && (
                <motion.button
                  key="clear-cascader"
                  type="button"
                  aria-label={isZh ? "清除选择" : "Clear selection"}
                  onClick={handleClear}
                  initial={
                    motionMode === "normal"
                      ? { opacity: 0, scale: 0.85 }
                      : motionMode === "reduced"
                        ? { opacity: 0 }
                        : false
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={motionMode === "normal" ? { opacity: 0, scale: 0.85 } : { opacity: 0 }}
                  transition={resolveToneTransition(TONE_EXIT_TRANSITION, motionMode)}
                  className="tone-focus inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-6 [@media(hover:none),(pointer:coarse)]:w-6"
                >
                  <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </motion.button>
              )}
            </AnimatePresence>
            <ChevronDown
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              data-state={open ? "open" : "closed"}
              className="tone-chevron pointer-events-none text-[var(--tone-ink-muted)]"
            />
          </span>
        </div>

        {useSheet ? (
          <ToneSheet
            open={disabled ? false : open}
            onClose={closeMenu}
            side="bottom"
            title={sheetTitle}
            locale={locale}
          >
            <div id={panelId} className="space-y-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[var(--tone-border-subtle)] pb-2 text-[length:var(--tone-text-sm)]">
                {mobileDepth > 0 && (
                  <button
                    type="button"
                    aria-label={isZh ? "返回上一级" : "Back"}
                    onClick={() => {
                      triggerToneHaptic("selection");
                      setDrillDir(-1);
                      setActivePath((prev) => prev.slice(0, Math.max(0, mobileDepth - 1)));
                    }}
                    className="tone-pressable tone-press-icon tone-focus inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <ArrowLeft
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="tone-rtl-flip"
                    />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    triggerToneHaptic("selection");
                    setDrillDir(-1);
                    setActivePath([]);
                  }}
                  className={toneCn(
                    "tone-focus inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2 py-0.5 font-medium transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)]",
                    mobileDepth === 0
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {isZh ? "全部" : "All"}
                </button>
                {mobileTrail.slice(0, mobileDepth).map((crumb, idx) => (
                  <React.Fragment key={crumb.value}>
                    <ChevronRight
                      size={11}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="tone-rtl-flip shrink-0 text-[var(--tone-ink-faint)]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        triggerToneHaptic("selection");
                        if (idx + 1 < mobileDepth) setDrillDir(-1);
                        setActivePath(activePath.slice(0, idx + 1));
                      }}
                      className="tone-focus inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2 py-0.5 font-medium text-[var(--tone-ink)]"
                    >
                      {crumb.label}
                    </button>
                  </React.Fragment>
                ))}
              </div>

              <ToneTransitionPanel activeKey={mobileLevelKey} direction={drillDir}>
                <div
                  id={mobileListboxId}
                  role="listbox"
                  tabIndex={0}
                  aria-label={sheetTitle}
                  aria-activedescendant={mobileActiveOptId}
                  onKeyDown={handleMobileListboxKeyDown}
                  className="tone-scrollbar tone-focus max-h-[46vh] space-y-0.5 overflow-y-auto rounded-[var(--tone-radius-md)] outline-none"
                >
                  {mobileCurrentOptions.length === 0 ? (
                    <div className="py-6 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                      {resolvedEmpty}
                    </div>
                  ) : (
                    mobileCurrentOptions.map((opt, optIdx) => {
                      const hasKids = Boolean(opt.children && opt.children.length > 0);
                      const isSelected = committedPath[mobileDepth] === opt.value;
                      const isHighlighted = optIdx === mobileActiveIdx && !opt.disabled;
                      return (
                        <button
                          key={opt.value}
                          id={`${mobileListboxId}-opt-${optIdx}`}
                          ref={(el) => {
                            mobileOptRefs.current[optIdx] = el;
                          }}
                          type="button"
                          role="option"
                          tabIndex={-1}
                          aria-selected={isSelected}
                          disabled={opt.disabled}
                          onMouseEnter={() => {
                            if (!opt.disabled) setMobileActiveIdx(optIdx);
                          }}
                          onClick={() => handleOptionSelect(mobileDepth, opt)}
                          className={toneCn(
                            "tone-focus flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-3 py-2 text-start text-[length:var(--tone-text-base)] transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)]",
                            isSelected
                              ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)]"
                              : isHighlighted
                                ? "bg-[var(--tone-bg-hover)] text-[var(--tone-ink)]"
                                : "text-[var(--tone-ink)] active:bg-[var(--tone-bg-hover)]",
                            opt.disabled
                              ? "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
                              : "cursor-pointer"
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {opt.icon && <span className="shrink-0 opacity-75">{opt.icon}</span>}
                            <span className="truncate">{opt.label}</span>
                          </span>
                          {hasKids ? (
                            <ChevronRight
                              size={15}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                              className="tone-rtl-flip shrink-0 text-[var(--tone-ink-faint)]"
                            />
                          ) : isSelected ? (
                            <Check
                              size={15}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                              className="shrink-0 text-[var(--tone-ink)]"
                            />
                          ) : null}
                        </button>
                      );
                    })
                  )}
                </div>
              </ToneTransitionPanel>
            </div>
          </ToneSheet>
        ) : (
          <TonePortal anchorRef={triggerAnchorRef}>
            <AnimatePresence>
              {open && !disabled && (
                <div
                  ref={floatingRef}
                  style={{ ...floatingStyle, zIndex }}
                  onBlur={(e) => {
                    const nextTarget = e.relatedTarget as Node | null;
                    if (!nextTarget) return;
                    if (
                      floatingRef.current?.contains(nextTarget) ||
                      triggerAnchorRef.current?.contains(nextTarget)
                    ) {
                      return;
                    }
                    setOpen(false);
                  }}
                >
                  <motion.div
                    id={panelId}
                    data-side={actualPlacement}
                    data-tone-glass-host=""
                    data-tone-glass-surface="true"
                    initial={
                      motionMode === "normal"
                        ? { opacity: 0, scale: 0.96, y: actualPlacement === "top" ? 6 : -6 }
                        : motionMode === "reduced"
                          ? { opacity: 0 }
                          : false
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      motionMode === "normal"
                        ? {
                            opacity: 0,
                            scale: 0.97,
                            y: actualPlacement === "top" ? 4 : -4,
                            transition: TONE_EXIT_TRANSITION,
                          }
                        : motionMode === "reduced"
                          ? {
                              opacity: 0,
                              transition: resolveToneTransition(TONE_EXIT_TRANSITION, motionMode),
                            }
                          : { opacity: 0, transition: { duration: 0 } }
                    }
                    transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                    style={{
                      fontFamily: "var(--tone-font-sans)",
                      transformOrigin: actualPlacement === "top" ? "bottom center" : "top center",
                    }}
                    data-tone-floating-popup="true"
                    data-open=""
                    className="tone-glass-floating relative max-w-[calc(100vw-16px)] overflow-visible rounded-[var(--tone-radius-lg)] border"
                  >
                    <div className="relative z-10 overflow-x-auto rounded-[inherit]">
                      <ToneGlassSurfaceProvider tier="floating">
                        <div className="flex divide-x divide-[var(--tone-border-subtle)] rtl:divide-x-reverse">
                          {columns.map((colOptions, colIdx) => {
                            const colTabStop =
                              focusedCell?.col === colIdx &&
                              colOptions.some((o) => o.value === focusedCell.value && !o.disabled)
                                ? focusedCell.value
                                : activePath[colIdx] &&
                                    colOptions.some(
                                      (o) => o.value === activePath[colIdx] && !o.disabled
                                    )
                                  ? activePath[colIdx]
                                  : colOptions.find((o) => !o.disabled)?.value;
                            return (
                              <motion.div
                                key={`col-${colIdx}-${activePath[colIdx - 1] ?? "root"}`}
                                role="listbox"
                                aria-label={
                                  isZh ? `第 ${colIdx + 1} 级选项` : `Level ${colIdx + 1} options`
                                }
                                initial={
                                  motionMode === "normal"
                                    ? { opacity: 0, x: 6 }
                                    : motionMode === "reduced"
                                      ? { opacity: 0 }
                                      : false
                                }
                                animate={{ opacity: 1, x: 0 }}
                                transition={resolveToneTransition(
                                  { duration: TONE_DURATIONS.control, ease: TONE_EASE_DRAWER },
                                  motionMode
                                )}
                                className="tone-scrollbar max-h-60 min-w-[164px] shrink-0 space-y-0.5 overflow-y-auto p-1"
                              >
                                {colOptions.length === 0 ? (
                                  <div className="px-2 py-5 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                    {resolvedEmpty}
                                  </div>
                                ) : (
                                  colOptions.map((opt) => {
                                    const hasKids = Boolean(
                                      opt.children && opt.children.length > 0
                                    );
                                    const isActive = activePath[colIdx] === opt.value;
                                    const isLeafSelected =
                                      !hasKids &&
                                      committedPath.length === colIdx + 1 &&
                                      committedPath[colIdx] === opt.value;
                                    const isTabStop = !opt.disabled && opt.value === colTabStop;
                                    return (
                                      <button
                                        key={opt.value}
                                        ref={(el) => {
                                          cascaderOptionRefs.current[`${colIdx}:${opt.value}`] = el;
                                        }}
                                        type="button"
                                        role="option"
                                        tabIndex={isTabStop ? 0 : -1}
                                        aria-selected={isActive}
                                        aria-expanded={hasKids ? isActive : undefined}
                                        disabled={opt.disabled}
                                        onFocus={() =>
                                          setFocusedCell({ col: colIdx, value: opt.value })
                                        }
                                        onKeyDown={(e) =>
                                          handleCascaderOptionKeyDown(e, colIdx, colOptions, opt)
                                        }
                                        onMouseEnter={() => {
                                          if (
                                            expandTrigger === "hover" &&
                                            hasKids &&
                                            !opt.disabled
                                          ) {
                                            handleOptionSelect(colIdx, opt, true);
                                          }
                                        }}
                                        onClick={() => handleOptionSelect(colIdx, opt, false)}
                                        className={toneCn(
                                          "tone-focus-inset flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-start text-[length:var(--tone-text-caption)] transition-colors duration-[var(--tone-dur-instant)] ease-[var(--tone-ease-out)]",
                                          isActive
                                            ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                                          opt.disabled
                                            ? "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
                                            : "cursor-pointer"
                                        )}
                                      >
                                        <span className="flex min-w-0 items-center gap-2">
                                          {opt.icon && (
                                            <span className="shrink-0 opacity-75">{opt.icon}</span>
                                          )}
                                          <span className="truncate">{opt.label}</span>
                                        </span>
                                        {hasKids ? (
                                          <ChevronRight
                                            size={13}
                                            strokeWidth={TONE_ICON_STROKE}
                                            absoluteStrokeWidth
                                            className="tone-rtl-flip shrink-0 text-[var(--tone-ink-faint)]"
                                          />
                                        ) : isLeafSelected ? (
                                          <Check
                                            size={13}
                                            strokeWidth={TONE_ICON_STROKE}
                                            absoluteStrokeWidth
                                            className="shrink-0 text-[var(--tone-ink)]"
                                          />
                                        ) : null}
                                      </button>
                                    );
                                  })
                                )}
                              </motion.div>
                            );
                          })}
                        </div>
                      </ToneGlassSurfaceProvider>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </TonePortal>
        )}

        <ToneCollapse open={showInlineError} unmountOnExit>
          {renderedError && (
            <p
              id={inlineErrorId}
              role="alert"
              className="flex items-center gap-1.5 pt-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
            >
              <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
              <span>{renderedError}</span>
            </p>
          )}
        </ToneCollapse>
      </div>
    );
  }
);

ToneCascader.displayName = "ToneCascader";

export const TreeSelect = ToneTreeSelect;
export type TreeSelectNode = ToneTreeSelectNode;
export type TreeSelectProps = ToneTreeSelectProps;

export const Cascader = ToneCascader;
export type CascaderOption = ToneCascaderOption;
export type CascaderProps = ToneCascaderProps;
