"use client";

import { FileIcon } from "@react-symbols/icons/utils";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Check, ChevronRight, Minus } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIconFolder } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_DRAWER,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "../motion-tokens";
import { useToneLocale, useToneMotionMode } from "../runtime";

/**
 * 6. ToneTreeView — General-purpose & IDE file tree with custom icons, controlled expansion,
 * optional multi-select checkboxes, WAI-ARIA treeitem semantics & keyboard navigation.
 */
export interface ToneTreeNode {
  id: string;
  label: string;
  /** Optional node kind (`"folder" | "file"` for file-tree mode; inferred from `children` in default mode). */
  kind?: "folder" | "file";
  icon?: React.ReactNode;
  badge?: string;
  disabled?: boolean;
  children?: ReadonlyArray<ToneTreeNode>;
}

export interface ToneTreeViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  nodes: ReadonlyArray<ToneTreeNode>;
  selectedId?: string;
  onSelect?: (id: string) => void;
  /** Visual variant: `"files"` (monospace IDE file tree) or `"default"` (sans-serif org/taxonomy tree). */
  variant?: "default" | "files";
  /** Controlled expanded node IDs. */
  expandedIds?: ReadonlyArray<string>;
  defaultExpanded?: ReadonlyArray<string>;
  onExpandedChange?: (ids: string[]) => void;
  /** Enable multi-select checkboxes with parent/child cascade. */
  checkable?: boolean;
  checkedIds?: ReadonlyArray<string>;
  defaultCheckedIds?: ReadonlyArray<string>;
  onCheckedChange?: (ids: string[]) => void;
  /** Optional custom icon renderer for nodes (overridden by `node.icon` when provided). */
  renderIcon?: (
    node: ToneTreeNode,
    state: { isBranch: boolean; isOpen: boolean }
  ) => React.ReactNode;
  /** Enable `@tanstack/react-virtual` row virtualization (defaults to auto when > 120 visible nodes). */
  virtualize?: boolean;
  /** Scroll viewport max height when virtualized (default `360`). */
  maxHeight?: number | string;
  locale?: ToneLocale;
  className?: string;
}

function collectTreeDescendantIds(node: ToneTreeNode): string[] {
  const ids = [node.id];
  if (node.children) {
    for (const child of node.children) {
      ids.push(...collectTreeDescendantIds(child));
    }
  }
  return ids;
}

function isToneTreeBranchNode(node: ToneTreeNode): boolean {
  return node.kind === "folder" || Boolean(node.children && node.children.length > 0);
}

export const ToneTreeView = React.forwardRef<HTMLDivElement, ToneTreeViewProps>(
  function ToneTreeView(
    {
      nodes,
      selectedId,
      onSelect,
      variant,
      expandedIds: controlledExpandedIds,
      defaultExpanded = [],
      onExpandedChange,
      checkable = false,
      checkedIds: controlledCheckedIds,
      defaultCheckedIds = [],
      onCheckedChange,
      renderIcon,
      virtualize,
      maxHeight = 360,
      locale: localeProp,
      className = "",
      "aria-label": ariaLabelProp,
      ...rest
    },
    ref
  ) {
    const isZh = useToneLocale(localeProp) === "zh";
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
    const springTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
    const branchEnterTx = resolveToneTransition(
      { duration: TONE_DURATIONS.panel, ease: TONE_EASE_DRAWER },
      motionMode
    );
    const branchExitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);

    // Preserve monospace IDE file-tree styling by default when nodes specify `kind: "folder"|"file"`.
    const resolvedVariant: "default" | "files" =
      variant ??
      (nodes.some((n) => n.kind === "folder" || n.kind === "file") ? "files" : "default");

    const [uncontrolledExpanded, setUncontrolledExpanded] = React.useState<string[]>(() => [
      ...defaultExpanded,
    ]);
    const isExpandedControlled = controlledExpandedIds !== undefined;
    const activeExpandedList = isExpandedControlled ? controlledExpandedIds : uncontrolledExpanded;
    const expandedSet = React.useMemo(() => new Set(activeExpandedList), [activeExpandedList]);

    const setExpandedFor = React.useCallback(
      (id: string, open: boolean) => {
        const next = open
          ? Array.from(new Set([...activeExpandedList, id]))
          : activeExpandedList.filter((item) => item !== id);
        if (!isExpandedControlled) setUncontrolledExpanded(next);
        onExpandedChange?.(next);
      },
      [activeExpandedList, isExpandedControlled, onExpandedChange]
    );

    const [uncontrolledChecked, setUncontrolledChecked] = React.useState<string[]>(() => [
      ...defaultCheckedIds,
    ]);
    const isCheckedControlled = controlledCheckedIds !== undefined;
    const activeCheckedList = isCheckedControlled ? controlledCheckedIds : uncontrolledChecked;
    const checkedSet = React.useMemo(() => new Set(activeCheckedList), [activeCheckedList]);

    const toggleCheckNode = React.useCallback(
      (node: ToneTreeNode) => {
        if (node.disabled) return;
        const subtree = collectTreeDescendantIds(node);
        const allChecked = subtree.every((id) => checkedSet.has(id));
        const next = allChecked
          ? activeCheckedList.filter((id) => !subtree.includes(id))
          : Array.from(new Set([...activeCheckedList, ...subtree]));
        if (!isCheckedControlled) setUncontrolledChecked(next);
        onCheckedChange?.(next);
      },
      [activeCheckedList, checkedSet, isCheckedControlled, onCheckedChange]
    );

    const [hoveredId, setHoveredId] = React.useState<string | null>(null);
    const [focusedId, setFocusedId] = React.useState<string | null>(selectedId ?? null);
    const itemRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
    const treeId = React.useId();

    const scrollRef = React.useRef<HTMLDivElement | null>(null);

    const visibleEntries = React.useMemo(() => {
      const out: Array<{ node: ToneTreeNode; parentId: string | null; depth: number }> = [];
      const walk = (list: ReadonlyArray<ToneTreeNode>, parentId: string | null, depth: number) => {
        for (const node of list) {
          out.push({ node, parentId, depth });
          if (isToneTreeBranchNode(node) && expandedSet.has(node.id) && node.children?.length) {
            walk(node.children, node.id, depth + 1);
          }
        }
      };
      walk(nodes, null, 0);
      return out;
    }, [nodes, expandedSet]);

    const shouldVirtualize = virtualize ?? visibleEntries.length > 120;
    const rowVirtualizer = useVirtualizer({
      count: shouldVirtualize ? visibleEntries.length : 0,
      getScrollElement: () => scrollRef.current,
      estimateSize: () => 30,
      overscan: 10,
    });

    const tabStopId = React.useMemo(() => {
      if (focusedId && visibleEntries.some((e) => e.node.id === focusedId && !e.node.disabled)) {
        return focusedId;
      }
      if (selectedId && visibleEntries.some((e) => e.node.id === selectedId && !e.node.disabled)) {
        return selectedId;
      }
      return visibleEntries.find((e) => !e.node.disabled)?.node.id ?? null;
    }, [focusedId, selectedId, visibleEntries]);

    const focusNode = React.useCallback((id: string) => {
      setFocusedId(id);
      itemRefs.current[id]?.focus();
    }, []);

    const findNextEnabledIndex = (startIdx: number, delta: 1 | -1): number => {
      let i = startIdx + delta;
      while (i >= 0 && i < visibleEntries.length) {
        if (!visibleEntries[i]?.node.disabled) return i;
        i += delta;
      }
      return -1;
    };

    const handleTreeKeyDown = (
      e: React.KeyboardEvent<HTMLDivElement>,
      node: ToneTreeNode,
      parentId: string | null
    ) => {
      if (e.target !== e.currentTarget) return;
      const idx = visibleEntries.findIndex((entry) => entry.node.id === node.id);
      if (idx < 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIdx = findNextEnabledIndex(idx, 1);
        if (nextIdx >= 0) focusNode(visibleEntries[nextIdx]!.node.id);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prevIdx = findNextEnabledIndex(idx, -1);
        if (prevIdx >= 0) focusNode(visibleEntries[prevIdx]!.node.id);
      } else if (e.key === "Home") {
        e.preventDefault();
        const first = visibleEntries.find((entry) => !entry.node.disabled);
        if (first) focusNode(first.node.id);
      } else if (e.key === "End") {
        e.preventDefault();
        for (let i = visibleEntries.length - 1; i >= 0; i -= 1) {
          if (!visibleEntries[i]?.node.disabled) {
            focusNode(visibleEntries[i]!.node.id);
            break;
          }
        }
      } else if (e.key === "ArrowRight") {
        if (isToneTreeBranchNode(node)) {
          e.preventDefault();
          if (!expandedSet.has(node.id)) {
            setExpandedFor(node.id, true);
          } else if (node.children && node.children.length > 0) {
            const firstChild = node.children.find((child) => !child.disabled);
            if (firstChild) focusNode(firstChild.id);
          }
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (isToneTreeBranchNode(node) && expandedSet.has(node.id)) {
          setExpandedFor(node.id, false);
        } else if (parentId) {
          const parentEntry = visibleEntries.find((entry) => entry.node.id === parentId);
          if (parentEntry && !parentEntry.node.disabled) {
            focusNode(parentId);
          }
        }
      } else if (e.key === " " && checkable) {
        e.preventDefault();
        toggleCheckNode(node);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (node.disabled) return;
        if (isToneTreeBranchNode(node)) {
          setExpandedFor(node.id, !expandedSet.has(node.id));
        }
        onSelect?.(node.id);
      }
    };

    const renderNodes = (
      list: ReadonlyArray<ToneTreeNode>,
      depth: number,
      parentId: string | null
    ) =>
      list.map((node) => {
        const isBranch = isToneTreeBranchNode(node);
        const isOpen = expandedSet.has(node.id);
        const isSelected = selectedId === node.id;
        const isHovered = hoveredId === node.id;

        let checkState: "checked" | "indeterminate" | "unchecked" = "unchecked";
        if (checkable) {
          const descendants = collectTreeDescendantIds(node);
          const count = descendants.filter((id) => checkedSet.has(id)).length;
          if (count === descendants.length) checkState = "checked";
          else if (count > 0) checkState = "indeterminate";
        }

        const isTabStop = !node.disabled && node.id === tabStopId;

        return (
          <div
            key={node.id}
            ref={(el) => {
              itemRefs.current[node.id] = el;
            }}
            role="treeitem"
            tabIndex={isTabStop ? 0 : -1}
            aria-expanded={isBranch ? isOpen : undefined}
            aria-selected={isSelected}
            aria-disabled={node.disabled || undefined}
            aria-checked={
              checkable
                ? checkState === "checked"
                  ? true
                  : checkState === "indeterminate"
                    ? "mixed"
                    : false
                : undefined
            }
            aria-level={depth + 1}
            onFocus={(e) => {
              if (e.target === e.currentTarget) setFocusedId(node.id);
            }}
            onKeyDown={(e) => handleTreeKeyDown(e, node, parentId)}
            className="outline-none"
          >
            <div
              onMouseEnter={() => {
                if (!node.disabled) setHoveredId(node.id);
              }}
              onClick={() => {
                if (node.disabled) return;
                setFocusedId(node.id);
                itemRefs.current[node.id]?.focus();
                if (isBranch) {
                  setExpandedFor(node.id, !isOpen);
                }
                onSelect?.(node.id);
              }}
              style={{ paddingLeft: `${depth * 14 + 8}px` }}
              className={toneCn(
                "tone-pressable tone-focus relative flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] py-1.5 pr-2.5 text-left text-[length:var(--tone-text-caption)]",
                isSelected
                  ? "font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
                node.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
              )}
            >
              {isSelected && (
                <motion.span
                  layoutId={`${treeId}-sel`}
                  transition={springTx}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
                />
              )}
              {isHovered && !isSelected && (
                <motion.span
                  layoutId={`${treeId}-hover`}
                  transition={springTx}
                  className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
                />
              )}
              <span className="relative z-10 flex min-w-0 items-center gap-1.5">
                {isBranch ? (
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={springTx}
                    className="inline-flex shrink-0 text-[var(--tone-ink-faint)]"
                  >
                    <ChevronRight size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </motion.span>
                ) : (
                  <span className="inline-block w-3 shrink-0" />
                )}

                {checkable && (
                  <span
                    aria-hidden="true"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCheckNode(node);
                    }}
                    className={toneCn(
                      "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                      checkState !== "unchecked"
                        ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]"
                    )}
                  >
                    {checkState === "checked" && (
                      <Check size={10} strokeWidth={1.75} absoluteStrokeWidth />
                    )}
                    {checkState === "indeterminate" && (
                      <Minus size={10} strokeWidth={1.75} absoluteStrokeWidth />
                    )}
                  </span>
                )}

                {node.icon !== undefined ? (
                  <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                    {node.icon}
                  </span>
                ) : renderIcon ? (
                  <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                    {renderIcon(node, { isBranch, isOpen })}
                  </span>
                ) : resolvedVariant === "files" ? (
                  isBranch ? (
                    <ToneIconFolder
                      size={14}
                      active={isOpen}
                      className="text-[var(--tone-ink-muted)]"
                    />
                  ) : (
                    <FileIcon
                      fileName={node.label}
                      autoAssign
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                  )
                ) : null}

                <span
                  style={
                    resolvedVariant === "files"
                      ? { fontFamily: "var(--tone-font-mono)" }
                      : { fontFamily: "var(--tone-font-sans)" }
                  }
                  className="truncate text-[length:var(--tone-text-caption)]"
                >
                  {node.label}
                </span>
              </span>
              {node.badge && (
                <span className="relative z-10 inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                  {node.badge}
                </span>
              )}
            </div>

            <AnimatePresence initial={false}>
              {isBranch && isOpen && node.children && node.children.length > 0 && (
                <motion.div
                  key={`${node.id}-branch`}
                  role="group"
                  initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: branchExitTx }
                      : {
                          height: 0,
                          opacity: 0,
                          transition: branchExitTx,
                        }
                  }
                  transition={branchEnterTx}
                  className="relative overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    style={{ left: `${depth * 14 + 13}px` }}
                    className="pointer-events-none absolute top-0.5 bottom-1.5 w-px bg-[var(--tone-border-subtle)]"
                  />
                  {renderNodes(node.children, depth + 1, node.id)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      });

    const renderVirtualRows = () => (
      <div
        ref={scrollRef}
        style={{ maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight }}
        className="tone-scrollbar overflow-y-auto"
      >
        <div
          style={{
            height: `${rowVirtualizer.getTotalSize()}px`,
            position: "relative",
            width: "100%",
          }}
        >
          {rowVirtualizer.getVirtualItems().map((vRow) => {
            const entry = visibleEntries[vRow.index]!;
            const { node, parentId, depth } = entry;
            const isBranch = isToneTreeBranchNode(node);
            const isOpen = expandedSet.has(node.id);
            const isSelected = selectedId === node.id;
            const isTabStop = !node.disabled && node.id === tabStopId;

            let checkState: "checked" | "indeterminate" | "unchecked" = "unchecked";
            if (checkable) {
              const descendants = collectTreeDescendantIds(node);
              const count = descendants.filter((id) => checkedSet.has(id)).length;
              if (count === descendants.length) checkState = "checked";
              else if (count > 0) checkState = "indeterminate";
            }

            return (
              <div
                key={node.id}
                ref={(el) => {
                  itemRefs.current[node.id] = el;
                }}
                role="treeitem"
                tabIndex={isTabStop ? 0 : -1}
                aria-expanded={isBranch ? isOpen : undefined}
                aria-selected={isSelected}
                aria-disabled={node.disabled || undefined}
                aria-checked={
                  checkable
                    ? checkState === "checked"
                      ? true
                      : checkState === "indeterminate"
                        ? "mixed"
                        : false
                    : undefined
                }
                aria-level={depth + 1}
                onFocus={(e) => {
                  if (e.target === e.currentTarget) setFocusedId(node.id);
                }}
                onKeyDown={(e) => handleTreeKeyDown(e, node, parentId)}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  transform: `translateY(${vRow.start}px)`,
                }}
                className="outline-none"
              >
                <div
                  onClick={() => {
                    if (node.disabled) return;
                    setFocusedId(node.id);
                    itemRefs.current[node.id]?.focus();
                    if (isBranch) setExpandedFor(node.id, !isOpen);
                    onSelect?.(node.id);
                  }}
                  style={{ paddingLeft: `${depth * 14 + 8}px` }}
                  className={toneCn(
                    "tone-pressable tone-focus relative flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] py-1.5 pr-2.5 text-left text-[length:var(--tone-text-caption)]",
                    isSelected
                      ? "bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                    node.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                  )}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    {isBranch ? (
                      <span
                        className={toneCn(
                          "inline-flex shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)]",
                          isOpen && "rotate-90"
                        )}
                      >
                        <ChevronRight
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      </span>
                    ) : (
                      <span className="inline-block w-3 shrink-0" />
                    )}
                    {checkable && (
                      <span
                        aria-hidden="true"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCheckNode(node);
                        }}
                        className={toneCn(
                          "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                          checkState !== "unchecked"
                            ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                            : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]"
                        )}
                      >
                        {checkState === "checked" && (
                          <Check size={10} strokeWidth={1.75} absoluteStrokeWidth />
                        )}
                        {checkState === "indeterminate" && (
                          <Minus size={10} strokeWidth={1.75} absoluteStrokeWidth />
                        )}
                      </span>
                    )}
                    {node.icon !== undefined ? (
                      <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                        {node.icon}
                      </span>
                    ) : renderIcon ? (
                      <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                        {renderIcon(node, { isBranch, isOpen })}
                      </span>
                    ) : resolvedVariant === "files" ? (
                      isBranch ? (
                        <ToneIconFolder
                          size={14}
                          active={isOpen}
                          className="text-[var(--tone-ink-muted)]"
                        />
                      ) : (
                        <FileIcon
                          fileName={node.label}
                          autoAssign
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                      )
                    ) : null}
                    <span
                      style={
                        resolvedVariant === "files"
                          ? { fontFamily: "var(--tone-font-mono)" }
                          : { fontFamily: "var(--tone-font-sans)" }
                      }
                      className="truncate text-[length:var(--tone-text-caption)]"
                    >
                      {node.label}
                    </span>
                  </span>
                  {node.badge && (
                    <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                      {node.badge}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );

    return (
      <LayoutGroup id={treeId}>
        <div
          ref={ref}
          role="tree"
          aria-label={
            ariaLabelProp ??
            (resolvedVariant === "files"
              ? isZh
                ? "文件树"
                : "File tree"
              : isZh
                ? "树形列表"
                : "Tree view")
          }
          aria-multiselectable={checkable || undefined}
          onMouseLeave={() => setHoveredId(null)}
          className={toneCn(
            "space-y-0.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5",
            className
          )}
          {...rest}
        >
          {shouldVirtualize ? renderVirtualRows() : renderNodes(nodes, 0, null)}
        </div>
      </LayoutGroup>
    );
  }
);

ToneTreeView.displayName = "ToneTreeView";

export const TreeView = ToneTreeView;
export type TreeNode = ToneTreeNode;
export type TreeViewProps = ToneTreeViewProps;
