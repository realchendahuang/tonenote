"use client";

import {
  type ColumnDef,
  type ColumnPinningPosition,
  type ColumnPinningState,
  type ColumnSizingState,
  type SortingState,
  columnFilteringFeature,
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  createFilteredRowModel,
  createSortedRowModel,
  filterFns,
  flexRender,
  globalFilteringFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { ArrowDown, ArrowUp, ArrowUpDown, Pin, PinOff, Search, X } from "lucide-react";
import * as React from "react";
import {
  TONE_ICON_STROKE,
  ToneEmptyState,
  ToneInput,
  formatToneNumber,
  toneCn,
  useToneIsMobile,
  useToneLocale,
} from "../primitives";

/* ==========================================================================
 * Tone UI v12.0 — Virtualized Data Grid Ecosystem Slice
 *   ToneVirtualDataGrid (@tanstack/react-table v9 + @tanstack/react-virtual)
 *   2,000+ rows · Sort · Global Filter · Column Resize · Sticky Pin · Mobile Cards
 * ========================================================================== */

const GRID_FEATURES = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  columnSizingFeature,
  columnResizingFeature,
  columnPinningFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  sortFns,
  filterFns,
});

type GridFeatures = typeof GRID_FEATURES;

export interface ToneVirtualGridPinning {
  left?: string[];
  right?: string[];
  start?: string[];
  end?: string[];
}

export interface ToneVirtualGridColumn<TData extends Record<string, unknown>> {
  /** Stable unique column identifier */
  id: string;
  /** Property key on `TData` or accessor function */
  accessorKey?: keyof TData & string;
  accessorFn?: (row: TData, index: number) => unknown;
  /** Column header label */
  header: React.ReactNode;
  /** Custom cell renderer */
  cell?: (row: TData, value: unknown) => React.ReactNode;
  /** Initial column width in px (default 150) */
  size?: number;
  minSize?: number;
  maxSize?: number;
  align?: "left" | "right" | "center";
  sortable?: boolean;
  resizable?: boolean;
  pinnable?: boolean;
  /** Mark column as tabular numeric alignment */
  numeric?: boolean;
  /** Hide in automatic `< 768px` mobile card summary */
  hideOnMobile?: boolean;
}

export interface ToneVirtualDataGridProps<TData extends Record<string, unknown>> {
  /** Dataset rows (tested with 2,000+ rows at 60fps) */
  data: ReadonlyArray<TData>;
  /** Column schema definitions */
  columns: ReadonlyArray<ToneVirtualGridColumn<TData>>;
  /** Optional stable row id resolver */
  getRowId?: (row: TData, index: number) => string;
  /** Viewport height of the virtualized scroll container in px (default 440) */
  height?: number;
  /** Estimated row height in px on desktop (default 40) */
  rowHeight?: number;
  /** Estimated card height in px on mobile `< 768px` (default 118) */
  mobileCardHeight?: number;
  /** Overscan rows rendered beyond viewport bounds (default 10) */
  overscan?: number;
  /** Enable global search input bar (default `true`) */
  enableFiltering?: boolean;
  /** Enable column sorting (default `true`) */
  enableSorting?: boolean;
  /** Enable interactive drag column resizing (default `true`) */
  enableResizing?: boolean;
  /** Enable sticky left/right column pinning controls (default `true`) */
  enablePinning?: boolean;
  /** Initial sorting state */
  initialSorting?: SortingState;
  /** Initial sticky pinned column ids (supports `left`/`right` or logical `start`/`end`) */
  initialPinning?: ToneVirtualGridPinning;
  /** Optional external filter placeholder */
  searchPlaceholder?: string;
  /** Optional row click handler */
  onRowClick?: (row: TData) => void;
  /** Custom mobile card renderer for `< 768px` viewports */
  mobileCardRender?: (row: TData, index: number) => React.ReactNode;
  /** Force desktop or mobile card view (useful in previews) */
  forceMobile?: boolean;
  /** Optional toolbar right slot */
  toolbarRight?: React.ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneVirtualDataGrid<TData extends Record<string, unknown>>({
  data,
  columns,
  getRowId,
  height = 440,
  rowHeight = 40,
  mobileCardHeight = 118,
  overscan = 10,
  enableFiltering = true,
  enableSorting = true,
  enableResizing = true,
  enablePinning = true,
  initialSorting,
  initialPinning,
  searchPlaceholder,
  onRowClick,
  mobileCardRender,
  forceMobile,
  toolbarRight,
  emptyTitle,
  emptyDescription,
  locale,
  className = "",
}: ToneVirtualDataGridProps<TData>) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const detectedMobile = useToneIsMobile(768);
  const isMobile = forceMobile ?? detectedMobile;

  const [sorting, setSorting] = React.useState<SortingState>(() => initialSorting ?? []);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [columnSizing, setColumnSizing] = React.useState<ColumnSizingState>({});
  const [columnPinning, setColumnPinning] = React.useState<ColumnPinningState>(() => ({
    start: initialPinning?.start ?? initialPinning?.left ?? [],
    end: initialPinning?.end ?? initialPinning?.right ?? [],
  }));

  const columnMetaMap = React.useMemo(() => {
    const map = new Map<string, ToneVirtualGridColumn<TData>>();
    for (const col of columns) map.set(col.id, col);
    return map;
  }, [columns]);

  const tableColumns = React.useMemo<ColumnDef<GridFeatures, TData, unknown>[]>(
    () =>
      columns.map((col) => {
        const def: ColumnDef<GridFeatures, TData, unknown> = {
          id: col.id,
          accessorFn: (row, index) => {
            if (col.accessorFn) return col.accessorFn(row, index);
            if (col.accessorKey) return row[col.accessorKey];
            return row[col.id];
          },
          header: () => col.header,
          cell: (ctx) => {
            const val = ctx.getValue();
            if (col.cell) return col.cell(ctx.row.original, val);
            return val === null || val === undefined ? "—" : String(val);
          },
          size: col.size ?? 150,
          minSize: col.minSize ?? 84,
          maxSize: col.maxSize ?? 520,
          enableSorting: enableSorting && col.sortable !== false,
          enableResizing: enableResizing && col.resizable !== false,
          enablePinning: enablePinning && col.pinnable !== false,
          enableGlobalFilter: true,
        };
        return def;
      }),
    [columns, enableSorting, enableResizing, enablePinning]
  );

  const mutableData = React.useMemo(() => [...data], [data]);

  const table = useTable<GridFeatures, TData>({
    features: GRID_FEATURES,
    data: mutableData,
    columns: tableColumns,
    getRowId: getRowId ? (row, idx) => getRowId(row, idx) : undefined,
    columnResizeMode: "onChange",
    enableColumnResizing: enableResizing,
    enableColumnPinning: enablePinning,
    enableSorting,
    enableGlobalFilter: enableFiltering,
    state: {
      sorting,
      globalFilter,
      columnSizing,
      columnPinning,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnSizingChange: setColumnSizing,
    onColumnPinningChange: setColumnPinning,
  });

  const rows = table.getRowModel().rows;
  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollContainerRef.current,
    estimateSize: () => (isMobile ? mobileCardHeight : rowHeight),
    overscan,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();
  const totalVirtualSize = rowVirtualizer.getTotalSize();

  const totalTableWidth = table.getTotalSize();
  const totalCount = data.length;
  const filteredCount = rows.length;

  const toggleColumnPin = (colId: string, currentPin: ColumnPinningPosition) => {
    setColumnPinning((prev) => {
      const start = prev.start.filter((id) => id !== colId);
      const end = prev.end.filter((id) => id !== colId);
      if (currentPin === false) {
        return { start: [...start, colId], end };
      }
      if (currentPin === "start") {
        return { start, end: [colId, ...end] };
      }
      return { start, end };
    });
  };

  return (
    <div
      data-tone-virtual-grid="true"
      className={toneCn(
        "tone-card flex w-full min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)]",
        className
      )}
    >
      {/* Top Precision Toolbar */}
      {(enableFiltering || toolbarRight) && (
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
          {enableFiltering ? (
            <div className="relative flex min-w-[200px] flex-1 items-center sm:max-w-[300px]">
              <Search
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="pointer-events-none absolute left-2.5 text-[var(--tone-ink-faint)]"
              />
              <ToneInput
                value={globalFilter}
                onChange={(e) => setGlobalFilter(e.target.value)}
                placeholder={
                  searchPlaceholder ??
                  (isZh
                    ? `筛选 ${formatToneNumber(totalCount, { locale: "zh" })} 条记录...`
                    : `Filter ${formatToneNumber(totalCount, { locale: "en" })} rows...`)
                }
                aria-label={isZh ? "筛选数据表" : "Filter data grid"}
                className="h-8 pr-7 pl-8"
              />
              {globalFilter && (
                <button
                  type="button"
                  onClick={() => setGlobalFilter("")}
                  aria-label={isZh ? "清空筛选" : "Clear filter"}
                  className="tone-focus absolute right-2 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-faint)] hover:text-[var(--tone-ink)]"
                >
                  <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
            </div>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-2.5">
            <span
              style={{ fontSize: "var(--tone-text-xs)", fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular text-[var(--tone-ink-muted)]"
            >
              {formatToneNumber(filteredCount, { locale: activeLocale })}
              {filteredCount !== totalCount && (
                <span className="text-[var(--tone-ink-faint)]">
                  {" "}
                  / {formatToneNumber(totalCount, { locale: activeLocale })}
                </span>
              )}{" "}
              {isZh ? "行" : "rows"}
            </span>
            {toolbarRight}
          </div>
        </div>
      )}

      {/* Empty State */}
      {rows.length === 0 ? (
        <div
          style={{ minHeight: Math.min(height, 260) }}
          className="flex items-center justify-center p-6"
        >
          <ToneEmptyState
            illustration={globalFilter ? "search" : "empty"}
            title={
              emptyTitle ??
              (globalFilter
                ? isZh
                  ? "未找到匹配记录"
                  : "No matching rows"
                : isZh
                  ? "暂无数据"
                  : "No data")
            }
            description={
              emptyDescription ??
              (globalFilter
                ? isZh
                  ? "尝试缩短关键词或清除筛选条件。"
                  : "Try a different keyword or clear the filter."
                : undefined)
            }
          />
        </div>
      ) : isMobile ? (
        /* Mobile < 768px Virtualized Card List Fallback */
        <div
          ref={scrollContainerRef}
          style={{ height }}
          className="tone-scrollbar overflow-y-auto bg-[var(--tone-bg)] p-3"
        >
          <div style={{ height: totalVirtualSize, position: "relative", width: "100%" }}>
            {virtualItems.map((vRow) => {
              const row = rows[vRow.index];
              if (!row) return null;
              const visibleCols = columns.filter((c) => !c.hideOnMobile);
              const primaryCol = visibleCols[0];
              const secondaryCols = visibleCols.slice(1, 5);

              return (
                <div
                  key={row.id}
                  data-index={vRow.index}
                  ref={rowVirtualizer.measureElement}
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    transform: `translate3d(0, ${vRow.start}px, 0)`,
                  }}
                  className="pb-2.5"
                >
                  {mobileCardRender ? (
                    mobileCardRender(row.original, vRow.index)
                  ) : (
                    <div
                      onClick={() => onRowClick?.(row.original)}
                      className={toneCn(
                        "rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3",
                        onRowClick && "cursor-pointer active:bg-[var(--tone-bg-hover)]"
                      )}
                    >
                      {primaryCol && (
                        <div className="mb-2 flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2">
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="truncate font-semibold text-[var(--tone-ink)]"
                          >
                            {primaryCol.cell
                              ? primaryCol.cell(
                                  row.original,
                                  primaryCol.accessorFn
                                    ? primaryCol.accessorFn(row.original, vRow.index)
                                    : primaryCol.accessorKey
                                      ? row.original[primaryCol.accessorKey]
                                      : row.original[primaryCol.id]
                                )
                              : String(
                                  primaryCol.accessorKey
                                    ? row.original[primaryCol.accessorKey]
                                    : (row.original[primaryCol.id] ?? "—")
                                )}
                          </span>
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="tone-tabular shrink-0 text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]"
                          >
                            #{vRow.index + 1}
                          </span>
                        </div>
                      )}
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                        {secondaryCols.map((col) => {
                          const raw = col.accessorFn
                            ? col.accessorFn(row.original, vRow.index)
                            : col.accessorKey
                              ? row.original[col.accessorKey]
                              : row.original[col.id];
                          return (
                            <div key={col.id} className="min-w-0">
                              <div className="truncate text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                                {col.header}
                              </div>
                              <div
                                style={{ fontSize: "var(--tone-text-xs)" }}
                                className={toneCn(
                                  "truncate text-[var(--tone-ink-secondary)]",
                                  col.numeric && "tone-tabular font-mono"
                                )}
                              >
                                {col.cell ? col.cell(row.original, raw) : String(raw ?? "—")}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Desktop Virtualized Hairline Grid with Sticky Pinned Columns & Drag Resizers */
        <div
          ref={scrollContainerRef}
          style={{ height }}
          className="tone-scrollbar relative w-full overflow-auto bg-[var(--tone-bg-surface)]"
        >
          <div
            role="table"
            aria-rowcount={rows.length}
            style={{ width: Math.max(totalTableWidth, 100), minWidth: "100%" }}
          >
            {/* Sticky Header Row */}
            <div
              role="rowgroup"
              className="sticky top-0 z-[var(--tone-z-sticky)] border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
            >
              {table.getHeaderGroups().map((headerGroup) => (
                <div key={headerGroup.id} role="row" className="flex w-full">
                  {headerGroup.headers.map((header) => {
                    const col = header.column;
                    const meta = columnMetaMap.get(col.id);
                    const pinned = col.getIsPinned();
                    const isLastLeftPin =
                      pinned === "start" &&
                      columnPinning.start[columnPinning.start.length - 1] === col.id;
                    const isFirstRightPin = pinned === "end" && columnPinning.end[0] === col.id;
                    const sorted = col.getIsSorted();
                    const canSort = col.getCanSort();
                    const canResize = col.getCanResize();
                    const canPin = col.getCanPin();

                    return (
                      <div
                        key={header.id}
                        role="columnheader"
                        aria-sort={
                          sorted === "asc"
                            ? "ascending"
                            : sorted === "desc"
                              ? "descending"
                              : canSort
                                ? "none"
                                : undefined
                        }
                        style={{
                          width: header.getSize(),
                          flex: `0 0 ${header.getSize()}px`,
                          position: pinned ? "sticky" : "relative",
                          left: pinned === "start" ? col.getStart("start") : undefined,
                          right: pinned === "end" ? col.getAfter("end") : undefined,
                          zIndex: pinned ? 3 : 1,
                        }}
                        className={toneCn(
                          "group/hdr flex h-9 items-center gap-1 border-r border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 select-none last:border-r-0",
                          isLastLeftPin && "border-r-[var(--tone-border-strong)]",
                          isFirstRightPin && "border-l border-l-[var(--tone-border-strong)]"
                        )}
                      >
                        <button
                          type="button"
                          disabled={!canSort}
                          onClick={canSort ? col.getToggleSortingHandler() : undefined}
                          style={{ fontSize: "var(--tone-text-xs)" }}
                          className={toneCn(
                            "tone-focus flex min-w-0 flex-1 items-center gap-1 font-medium text-[var(--tone-ink-secondary)]",
                            canSort
                              ? "cursor-pointer hover:text-[var(--tone-ink)]"
                              : "cursor-default",
                            meta?.align === "right" && "justify-end",
                            meta?.align === "center" && "justify-center"
                          )}
                        >
                          <span className="truncate">
                            {header.isPlaceholder
                              ? null
                              : flexRender(header.column.columnDef.header, header.getContext())}
                          </span>
                          {canSort && (
                            <span className="shrink-0 text-[var(--tone-ink-faint)]">
                              {sorted === "asc" ? (
                                <ArrowUp
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                  className="text-[var(--tone-ink)]"
                                />
                              ) : sorted === "desc" ? (
                                <ArrowDown
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                  className="text-[var(--tone-ink)]"
                                />
                              ) : (
                                <ArrowUpDown
                                  size={11}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                  className="opacity-0 transition-opacity duration-[var(--tone-dur-micro)] group-hover/hdr:opacity-75"
                                />
                              )}
                            </span>
                          )}
                        </button>

                        {canPin && (
                          <button
                            type="button"
                            onClick={() => toggleColumnPin(col.id, pinned)}
                            title={
                              pinned === "start"
                                ? isZh
                                  ? "切换固定至右侧"
                                  : "Pin right"
                                : pinned === "end"
                                  ? isZh
                                    ? "取消固定"
                                    : "Unpin column"
                                  : isZh
                                    ? "固定至左侧"
                                    : "Pin left"
                            }
                            aria-label={
                              pinned
                                ? isZh
                                  ? `切换或取消固定 ${col.id}`
                                  : `Toggle pin ${col.id}`
                                : isZh
                                  ? `固定列 ${col.id}`
                                  : `Pin column ${col.id}`
                            }
                            className={toneCn(
                              "tone-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] transition-opacity duration-[var(--tone-dur-micro)]",
                              pinned
                                ? "text-[var(--tone-accent)] opacity-100"
                                : "text-[var(--tone-ink-faint)] opacity-0 hover:text-[var(--tone-ink)] group-hover/hdr:opacity-100 focus-visible:opacity-100"
                            )}
                          >
                            {pinned === "end" ? (
                              <PinOff
                                size={11}
                                strokeWidth={TONE_ICON_STROKE}
                                absoluteStrokeWidth
                              />
                            ) : (
                              <Pin size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            )}
                          </button>
                        )}

                        {canResize && (
                          <div
                            role="separator"
                            aria-orientation="vertical"
                            aria-label={isZh ? "拖拽调整列宽" : "Resize column"}
                            onMouseDown={header.getResizeHandler()}
                            onTouchStart={header.getResizeHandler()}
                            onDoubleClick={() => col.resetSize()}
                            className={toneCn(
                              "absolute top-0 right-0 h-full w-2 cursor-col-resize touch-none select-none",
                              "after:absolute after:inset-y-1.5 after:right-0 after:w-[2px] after:rounded-full after:transition-colors after:duration-[var(--tone-dur-micro)]",
                              col.getIsResizing()
                                ? "after:bg-[var(--tone-accent)]"
                                : "after:bg-transparent hover:after:bg-[var(--tone-border-strong)]"
                            )}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Virtualized Body Viewport */}
            <div
              role="rowgroup"
              style={{ height: totalVirtualSize, position: "relative", width: "100%" }}
            >
              {virtualItems.map((vRow) => {
                const row = rows[vRow.index];
                if (!row) return null;

                return (
                  <div
                    key={row.id}
                    role="row"
                    aria-rowindex={vRow.index + 1}
                    onClick={() => onRowClick?.(row.original)}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: vRow.size,
                      transform: `translate3d(0, ${vRow.start}px, 0)`,
                    }}
                    className={toneCn(
                      "flex border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]",
                      onRowClick && "cursor-pointer"
                    )}
                  >
                    {row.getAllCells().map((cell) => {
                      const col = cell.column;
                      const meta = columnMetaMap.get(col.id);
                      const pinned = col.getIsPinned();
                      const isLastLeftPin =
                        pinned === "start" &&
                        columnPinning.start[columnPinning.start.length - 1] === col.id;
                      const isFirstRightPin = pinned === "end" && columnPinning.end[0] === col.id;

                      return (
                        <div
                          key={cell.id}
                          role="cell"
                          style={{
                            width: col.getSize(),
                            flex: `0 0 ${col.getSize()}px`,
                            position: pinned ? "sticky" : "relative",
                            left: pinned === "start" ? col.getStart("start") : undefined,
                            right: pinned === "end" ? col.getAfter("end") : undefined,
                            zIndex: pinned ? 2 : 0,
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className={toneCn(
                            "flex items-center overflow-hidden border-r border-[var(--tone-border-subtle)] px-3 text-[var(--tone-ink)] last:border-r-0",
                            pinned && "bg-[var(--tone-bg-surface)]",
                            meta?.numeric && "tone-tabular font-mono",
                            meta?.align === "right" && "justify-end text-right",
                            meta?.align === "center" && "justify-center text-center",
                            isLastLeftPin && "border-r-[var(--tone-border-strong)]",
                            isFirstRightPin && "border-l border-l-[var(--tone-border-strong)]"
                          )}
                        >
                          <span className="truncate">
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
