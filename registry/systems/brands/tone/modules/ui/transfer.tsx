"use client";

import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { isImeComposing, useToneLocale } from "../runtime";
import { ToneCheckboxIndicator } from "./checkbox";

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
  disabled?: boolean;
  locale?: ToneLocale;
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
      disabled = false,
      locale: localeProp,
      className = "",
      style,
      ...rest
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = isToneZhLocale(locale);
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

    const canMoveToTarget =
      !disabled && visibleSource.some((item) => !item.disabled && sourceChecked.has(item.id));
    const canMoveToSource =
      !disabled && visibleTarget.some((item) => !item.disabled && targetChecked.has(item.id));

    const sourceTitle = titles?.[0] ?? (isZh ? "可选" : "Available");
    const targetTitle = titles?.[1] ?? (isZh ? "已选" : "Selected");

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
      const someChecked = checkedVisibleCount > 0 && !allChecked;

      return (
        <div
          data-slot={`transfer-${opts.side}`}
          className="flex min-w-0 flex-1 flex-col bg-[var(--tone-bg-surface)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] px-3 py-2.5">
            <button
              type="button"
              aria-pressed={someChecked ? "mixed" : allChecked}
              onClick={() => toggleTransferAll(opts.visible, opts.checked, opts.setChecked)}
              disabled={disabled || selectable.length === 0}
              className="tone-focus tone-touch-target inline-flex min-w-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] text-start transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] disabled:cursor-not-allowed disabled:opacity-[var(--tone-opacity-disabled,0.45)]"
            >
              <ToneCheckboxIndicator
                checked={allChecked ? true : someChecked ? "indeterminate" : false}
              />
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
                  disabled={disabled}
                  value={opts.query}
                  onChange={(e) => opts.setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && isImeComposing(e)) e.preventDefault();
                  }}
                  placeholder={isZh ? "筛选…" : "Filter…"}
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
            onKeyDown={(e) => {
              if (isImeComposing(e) || disabled) return;
              const options = Array.from(
                e.currentTarget.querySelectorAll<HTMLButtonElement>(
                  'button[role="option"]:not(:disabled)'
                )
              );
              if (options.length === 0) return;
              const idx = options.indexOf(e.target as HTMLButtonElement);
              if (e.key === "ArrowDown") {
                e.preventDefault();
                options[(idx + 1) % options.length]?.focus();
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                options[(idx - 1 + options.length) % options.length]?.focus();
              } else if (e.key === "Home") {
                e.preventDefault();
                options[0]?.focus();
              } else if (e.key === "End") {
                e.preventDefault();
                options[options.length - 1]?.focus();
              }
            }}
            className="tone-scrollbar flex flex-col gap-0.5 overflow-y-auto p-1.5"
          >
            {opts.visible.length === 0 ? (
              <div className="flex h-full items-center justify-center px-3 text-center text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                {isZh ? "暂无项目" : "No items"}
              </div>
            ) : (
              opts.visible.map((item) => {
                const isChecked = opts.checked.has(item.id);
                const itemDisabled = Boolean(disabled || item.disabled);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isChecked}
                    disabled={itemDisabled}
                    onClick={() => toggleTransferItem(item.id, opts.setChecked)}
                    className={toneCn(
                      "tone-focus-inset flex w-full items-center gap-2.5 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-start transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                      itemDisabled
                        ? disabled
                          ? "cursor-not-allowed"
                          : "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
                        : isChecked
                          ? "cursor-pointer bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] active:bg-[var(--tone-bg-active)]"
                          : "cursor-pointer text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)]"
                    )}
                  >
                    <ToneCheckboxIndicator checked={isChecked} />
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
        data-disabled={disabled ? "true" : undefined}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-card tone-container @container flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-lg)] @[420px]:flex-row",
          disabled && "opacity-[var(--tone-opacity-disabled,0.45)]",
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

        <div className="flex shrink-0 items-center justify-center gap-3 border-y border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 @[420px]:flex-col @[420px]:gap-1.5 @[420px]:border-x @[420px]:border-y-0">
          <button
            type="button"
            disabled={!canMoveToTarget}
            onClick={moveToTarget}
            aria-label={isZh ? "移入已选列表" : "Move selected to target"}
            className={toneCn(
              "tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-[var(--tone-opacity-disabled,0.45)]",
              canMoveToTarget && "tone-nudge-host"
            )}
          >
            <ChevronRight
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="tone-nudge rotate-90 @[420px]:rotate-0 @[420px]:rtl:rotate-180"
            />
          </button>
          <button
            type="button"
            disabled={!canMoveToSource}
            onClick={moveToSource}
            aria-label={isZh ? "移回可选列表" : "Move selected back to source"}
            className={toneCn(
              "tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-[var(--tone-opacity-disabled,0.45)]",
              canMoveToSource && "group/move-back"
            )}
          >
            <ChevronLeft
              size={15}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="rotate-90 transition-[translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-safe:group-hover/move-back:-translate-x-0.5 @[420px]:rotate-0 rtl:motion-safe:group-hover/move-back:translate-x-0.5 @[420px]:rtl:rotate-180"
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
