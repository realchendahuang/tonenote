"use client";

import { Check, ChevronLeft, ChevronRight, Search } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";
import { isImeComposing, useToneLocale } from "../runtime";

export interface ToneTransferItem {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface ToneTransferProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  /** All items available to move between source and target panes. */
  items: readonly ToneTransferItem[];
  /** Controlled list of item IDs currently in the target (right) pane. */
  value?: readonly string[];
  /** Initial target item IDs for uncontrolled usage. */
  defaultValue?: readonly string[];
  /** Called whenever target IDs change. */
  onChange?: (nextTargetIds: string[]) => void;
  /** Pane titles (`[sourceTitle, targetTitle]`). */
  titles?: readonly [string, string];
  /** Enable inline search filtering inside both panes. */
  searchable?: boolean;
  /** Maximum scrollable height of each list body in pixels. */
  listHeight?: number;
  locale?: string;
}

function filterTransferList(list: readonly ToneTransferItem[], q: string) {
  const norm = q.trim().toLowerCase();
  if (!norm) return list;
  return list.filter(
    (item) =>
      item.label.toLowerCase().includes(norm) ||
      (item.description?.toLowerCase().includes(norm) ?? false)
  );
}

function toggleTransferItem(id: string, setter: React.Dispatch<React.SetStateAction<Set<string>>>) {
  setter((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });
}

function toggleTransferAll(
  visible: readonly ToneTransferItem[],
  checkedSet: Set<string>,
  setter: React.Dispatch<React.SetStateAction<Set<string>>>
) {
  const selectable = visible.filter((item) => !item.disabled);
  const allSelected = selectable.length > 0 && selectable.every((item) => checkedSet.has(item.id));
  setter((prev) => {
    const next = new Set(prev);
    for (const item of selectable) {
      if (allSelected) next.delete(item.id);
      else next.add(item.id);
    }
    return next;
  });
}

export const ToneTransfer = React.forwardRef<HTMLDivElement, ToneTransferProps>(
  function ToneTransfer(
    {
      items,
      value,
      defaultValue = [],
      onChange,
      titles,
      searchable = true,
      listHeight = 220,
      locale: localeProp,
      className = "",
      style,
      ...rest
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh" || locale === "zh-tw";
    const [uncontrolledTarget, setUncontrolledTarget] = React.useState<string[]>(() => [
      ...defaultValue,
    ]);
    const isControlled = value !== undefined;
    const targetIds = isControlled ? value : uncontrolledTarget;
    const targetSet = React.useMemo(() => new Set(targetIds), [targetIds]);

    const [sourceChecked, setSourceChecked] = React.useState<Set<string>>(() => new Set());
    const [targetChecked, setTargetChecked] = React.useState<Set<string>>(() => new Set());
    const [sourceQuery, setSourceQuery] = React.useState("");
    const [targetQuery, setTargetQuery] = React.useState("");

    const sourceItems = React.useMemo(
      () => items.filter((item) => !targetSet.has(item.id)),
      [items, targetSet]
    );
    const targetItems = React.useMemo(
      () => items.filter((item) => targetSet.has(item.id)),
      [items, targetSet]
    );

    const visibleSource = React.useMemo(
      () => filterTransferList(sourceItems, sourceQuery),
      [sourceItems, sourceQuery]
    );
    const visibleTarget = React.useMemo(
      () => filterTransferList(targetItems, targetQuery),
      [targetItems, targetQuery]
    );

    const commitTarget = (next: string[]) => {
      if (!isControlled) setUncontrolledTarget(next);
      onChange?.(next);
    };

    const moveToTarget = () => {
      const movable = visibleSource.filter((item) => !item.disabled && sourceChecked.has(item.id));
      if (movable.length === 0) return;
      const moveIds = new Set(movable.map((item) => item.id));
      const next = [...targetIds];
      for (const item of movable) {
        if (!targetSet.has(item.id)) next.push(item.id);
      }
      setSourceChecked((prev) => {
        const remaining = new Set(prev);
        for (const id of moveIds) remaining.delete(id);
        return remaining;
      });
      commitTarget(next);
    };

    const moveToSource = () => {
      const movable = visibleTarget.filter((item) => !item.disabled && targetChecked.has(item.id));
      if (movable.length === 0) return;
      const moveIds = new Set(movable.map((item) => item.id));
      const next = targetIds.filter((id) => !moveIds.has(id));
      setTargetChecked((prev) => {
        const remaining = new Set(prev);
        for (const id of moveIds) remaining.delete(id);
        return remaining;
      });
      commitTarget(next);
    };

    const canMoveToTarget = visibleSource.some(
      (item) => !item.disabled && sourceChecked.has(item.id)
    );
    const canMoveToSource = visibleTarget.some(
      (item) => !item.disabled && targetChecked.has(item.id)
    );

    const sourceTitle = titles?.[0] ?? (isZh ? "可选列表" : "Available");
    const targetTitle = titles?.[1] ?? (isZh ? "已选列表" : "Selected");

    const renderPane = (opts: {
      side: "source" | "target";
      title: string;
      totalCount: number;
      visible: readonly ToneTransferItem[];
      checked: Set<string>;
      setChecked: React.Dispatch<React.SetStateAction<Set<string>>>;
      query: string;
      setQuery: (q: string) => void;
    }) => {
      const selectable = opts.visible.filter((i) => !i.disabled);
      const checkedVisibleCount = selectable.filter((i) => opts.checked.has(i.id)).length;
      const allChecked = selectable.length > 0 && checkedVisibleCount === selectable.length;

      return (
        <div
          data-slot={`transfer-${opts.side}`}
          className="flex min-w-0 flex-1 flex-col bg-[var(--tone-bg-surface)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] px-3 py-2.5">
            <button
              type="button"
              aria-pressed={allChecked}
              onClick={() => toggleTransferAll(opts.visible, opts.checked, opts.setChecked)}
              disabled={selectable.length === 0}
              className="tone-focus tone-touch-target inline-flex min-w-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] text-start disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span
                aria-hidden="true"
                className={toneCn(
                  "inline-flex size-4 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
                  allChecked
                    ? "border-[var(--tone-control-accent,var(--tone-accent-solid))] bg-[var(--tone-control-accent,var(--tone-accent-solid))] text-[var(--tone-ink-on-accent)] shadow-[var(--tone-bevel-solid)]"
                    : "border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
                )}
              >
                {allChecked ? <Check size={11} strokeWidth={2.2} absoluteStrokeWidth /> : null}
              </span>
              <span className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                {opts.title}
              </span>
            </button>
            <span className="tone-tabular shrink-0 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
              {checkedVisibleCount > 0 ? `${checkedVisibleCount} / ` : ""}
              {opts.totalCount}
            </span>
          </div>

          {searchable ? (
            <div className="border-b border-[var(--tone-border-subtle)] px-2.5 py-2">
              <div className="tone-field-surface flex h-[var(--tone-control-h-sm)] items-center gap-1.5 px-2.5">
                <Search
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0 text-[var(--tone-ink-muted)]"
                />
                <input
                  type="search"
                  value={opts.query}
                  onChange={(e) => opts.setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && isImeComposing(e)) e.preventDefault();
                  }}
                  placeholder={isZh ? "筛选项目…" : "Filter items…"}
                  aria-label={isZh ? `筛选${opts.title}` : `Filter ${opts.title}`}
                  className="tone-input-focus w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-sm)]"
                />
              </div>
            </div>
          ) : null}

          <div
            role="listbox"
            aria-multiselectable="true"
            aria-label={opts.title}
            style={{ height: listHeight }}
            className="tone-scrollbar flex flex-col gap-0.5 overflow-y-auto p-1.5"
          >
            {opts.visible.length === 0 ? (
              <div className="flex h-full items-center justify-center px-3 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                {isZh ? "暂无项目" : "No items"}
              </div>
            ) : (
              opts.visible.map((item) => {
                const isChecked = opts.checked.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isChecked}
                    disabled={item.disabled}
                    onClick={() => toggleTransferItem(item.id, opts.setChecked)}
                    className={toneCn(
                      "tone-focus flex w-full items-start gap-2.5 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-start transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                      item.disabled
                        ? "cursor-not-allowed opacity-45"
                        : isChecked
                          ? "cursor-pointer bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "cursor-pointer text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={toneCn(
                        "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
                        isChecked
                          ? "border-[var(--tone-control-accent,var(--tone-accent-solid))] bg-[var(--tone-control-accent,var(--tone-accent-solid))] text-[var(--tone-ink-on-accent)] shadow-[var(--tone-bevel-solid)]"
                          : "border-[var(--tone-border-control)] bg-[var(--tone-bg-input)]"
                      )}
                    >
                      {isChecked ? <Check size={11} strokeWidth={2.2} absoluteStrokeWidth /> : null}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                        {item.label}
                      </span>
                      {item.description ? (
                        <span className="block truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                          {item.description}
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      );
    };

    return (
      <div
        ref={ref}
        data-slot="transfer"
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-card flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] sm:flex-row",
          className
        )}
        {...rest}
      >
        {renderPane({
          side: "source",
          title: sourceTitle,
          totalCount: sourceItems.length,
          visible: visibleSource,
          checked: sourceChecked,
          setChecked: setSourceChecked,
          query: sourceQuery,
          setQuery: setSourceQuery,
        })}

        <div className="flex shrink-0 items-center justify-center gap-3 border-y border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 sm:flex-col sm:gap-1.5 sm:border-x sm:border-y-0">
          <button
            type="button"
            disabled={!canMoveToTarget}
            onClick={moveToTarget}
            aria-label={isZh ? "移入已选列表" : "Move selected to target"}
            className="tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="rotate-90 sm:rotate-0 sm:rtl:rotate-180"
            />
          </button>
          <button
            type="button"
            disabled={!canMoveToSource}
            onClick={moveToSource}
            aria-label={isZh ? "移回可选列表" : "Move selected back to source"}
            className="tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="rotate-90 sm:rotate-0 sm:rtl:rotate-180"
            />
          </button>
        </div>

        {renderPane({
          side: "target",
          title: targetTitle,
          totalCount: targetItems.length,
          visible: visibleTarget,
          checked: targetChecked,
          setChecked: setTargetChecked,
          query: targetQuery,
          setQuery: setTargetQuery,
        })}
      </div>
    );
  }
);

ToneTransfer.displayName = "ToneTransfer";

export const Transfer = ToneTransfer;
export type TransferItem = ToneTransferItem;
export type TransferProps = ToneTransferProps;
