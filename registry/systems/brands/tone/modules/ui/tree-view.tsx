"use client";

import { ChevronRight, FileCode2 } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE, ToneIconFolder } from "../icons";
import { TONE_EASE_DRAWER, TONE_EASE_OUT, TONE_SPRING_SNAPPY } from "../motion-tokens";

/**
 * 6. ToneTreeView — ZCode / IDE file tree with animated folder morph, WAI-ARIA treeitem semantics & keyboard navigation.
 */
export interface ToneTreeNode {
  id: string;
  label: string;
  kind: "folder" | "file";
  badge?: string;
  children?: ReadonlyArray<ToneTreeNode>;
}

export function ToneTreeView({
  nodes,
  selectedId,
  onSelect,
  defaultExpanded = [],
  className = "",
}: {
  nodes: ReadonlyArray<ToneTreeNode>;
  selectedId?: string;
  onSelect?: (id: string) => void;
  defaultExpanded?: ReadonlyArray<string>;
  className?: string;
}) {
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(defaultExpanded.map((id) => [id, true]))
  );
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const itemRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const treeId = React.useId();

  const visibleEntries = React.useMemo(() => {
    const out: Array<{ node: ToneTreeNode; parentId: string | null }> = [];
    const walk = (list: ReadonlyArray<ToneTreeNode>, parentId: string | null) => {
      for (const node of list) {
        out.push({ node, parentId });
        if (node.kind === "folder" && expanded[node.id] && node.children?.length) {
          walk(node.children, node.id);
        }
      }
    };
    walk(nodes, null);
    return out;
  }, [nodes, expanded]);

  const handleTreeKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    node: ToneTreeNode,
    parentId: string | null
  ) => {
    const idx = visibleEntries.findIndex((entry) => entry.node.id === node.id);
    if (idx < 0) return;

    const focusNode = (id: string) => {
      itemRefs.current[id]?.focus();
    };

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = visibleEntries[Math.min(visibleEntries.length - 1, idx + 1)];
      if (next) focusNode(next.node.id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = visibleEntries[Math.max(0, idx - 1)];
      if (prev) focusNode(prev.node.id);
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = visibleEntries[0];
      if (first) focusNode(first.node.id);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = visibleEntries[visibleEntries.length - 1];
      if (last) focusNode(last.node.id);
    } else if (e.key === "ArrowRight") {
      if (node.kind === "folder") {
        e.preventDefault();
        if (!expanded[node.id]) {
          setExpanded((prev) => ({ ...prev, [node.id]: true }));
        } else if (node.children && node.children.length > 0) {
          focusNode(node.children[0]!.id);
        }
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (node.kind === "folder" && expanded[node.id]) {
        setExpanded((prev) => ({ ...prev, [node.id]: false }));
      } else if (parentId) {
        focusNode(parentId);
      }
    }
  };

  const renderNodes = (
    list: ReadonlyArray<ToneTreeNode>,
    depth: number,
    parentId: string | null
  ) =>
    list.map((node) => {
      const isFolder = node.kind === "folder";
      const isOpen = Boolean(expanded[node.id]);
      const isSelected = selectedId === node.id;
      const isHovered = hoveredId === node.id;

      return (
        <div
          key={node.id}
          role="treeitem"
          aria-expanded={isFolder ? isOpen : undefined}
          aria-selected={isSelected}
          aria-level={depth + 1}
        >
          <button
            ref={(el) => {
              itemRefs.current[node.id] = el;
            }}
            type="button"
            onMouseEnter={() => setHoveredId(node.id)}
            onKeyDown={(e) => handleTreeKeyDown(e, node, parentId)}
            onClick={() => {
              if (isFolder) {
                setExpanded((prev) => ({ ...prev, [node.id]: !prev[node.id] }));
              }
              onSelect?.(node.id);
            }}
            style={{ paddingLeft: `${depth * 14 + 8}px` }}
            className={toneCn(
              "tone-pressable tone-focus relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] py-1.5 pr-2.5 text-left text-[length:var(--tone-text-sm)] transition-colors",
              isSelected
                ? "font-medium text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
            )}
          >
            {isSelected && (
              <motion.span
                layoutId={`${treeId}-sel`}
                transition={TONE_SPRING_SNAPPY}
                className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-selected)]"
              />
            )}
            {isHovered && !isSelected && (
              <motion.span
                layoutId={`${treeId}-hover`}
                transition={TONE_SPRING_SNAPPY}
                className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-hover)]"
              />
            )}
            <span className="relative z-10 flex min-w-0 items-center gap-1.5">
              {isFolder ? (
                <>
                  <motion.span
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={TONE_SPRING_SNAPPY}
                    className="inline-flex text-[var(--tone-ink-faint)]"
                  >
                    <ChevronRight size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </motion.span>
                  <ToneIconFolder size={14} active={isOpen} className="text-[var(--tone-ink-muted)]" />
                </>
              ) : (
                <>
                  <span className="inline-block w-3" />
                  <FileCode2 size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="shrink-0 text-[var(--tone-ink-faint)]" />
                </>
              )}
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="truncate text-[length:var(--tone-text-sm)]"
              >
                {node.label}
              </span>
            </span>
            {node.badge && (
              <span className="relative z-10 rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-muted)]">
                {node.badge}
              </span>
            )}
          </button>

          <AnimatePresence initial={false}>
            {isFolder && isOpen && node.children && node.children.length > 0 && (
              <motion.div
                key={`${node.id}-branch`}
                role="group"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{
                  height: 0,
                  opacity: 0,
                  transition: { duration: 0.14, ease: TONE_EASE_OUT },
                }}
                transition={{ duration: 0.22, ease: TONE_EASE_DRAWER }}
                className="overflow-hidden"
              >
                {renderNodes(node.children, depth + 1, node.id)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    });

  return (
    <LayoutGroup id={treeId}>
      <div
        role="tree"
        onMouseLeave={() => setHoveredId(null)}
        className={toneCn(
          "space-y-0.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5",
          className
        )}
      >
        {renderNodes(nodes, 0, null)}
      </div>
    </LayoutGroup>
  );
}

export const TreeView = ToneTreeView;
export type TreeNode = ToneTreeNode;
