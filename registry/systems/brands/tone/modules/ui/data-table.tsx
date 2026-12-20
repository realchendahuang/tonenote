"use client";

import {
  type ColumnDef,
  type ColumnVisibilityState,
  type PaginationState,
  type RowData,
  type SortingState,
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFns,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { ArrowUp, ArrowUpDown, Search, SlidersHorizontal, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneEmptyState } from "../empty-state";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { isImeComposing, useToneContainerBelow, useToneIsMobile, useToneLocale } from "../runtime";
import { ToneButton } from "./button";
import { ToneCheckbox } from "./checkbox";
import { ToneCombobox } from "./combobox";
import { ToneFloatingBar } from "./floating-bar";
import { ToneInput } from "./input";
import { TonePagination } from "./pagination";
import { TonePopover } from "./popover";
import { ToneSkeleton } from "./skeleton";

export interface ToneDataTableColumn<T> {
  id: string;
  header: string;
  align?: "left" | "right";
  sortable?: boolean;
  hideBelowMd?: boolean;
  sortValue?: (row: T) => string | number;
  cell: (row: T) => React.ReactNode;
}

export interface ToneDataTableFacet<T> {
  id: string;
  label: string;
  getValue: (row: T) => string;
  options: ReadonlyArray<{ value: string; label: string }>;
}

export interface ToneDataTableSort {
  id: string;
  dir: "asc" | "desc";
}

export interface ToneDataTableProps<T> {
  data: ReadonlyArray<T>;
  columns: ReadonlyArray<ToneDataTableColumn<T>>;
  getRowId: (row: T) => string;
  searchKeys?: ReadonlyArray<keyof T>;
  searchPlaceholder?: string;
  facets?: ReadonlyArray<ToneDataTableFacet<T>>;
  selectable?: boolean;
  pageSize?: number;
  onRowClick?: (row: T) => void;
  bulkActions?: (selectedIds: string[], clear: () => void) => React.ReactNode;
  emptyTitle?: string;
  locale?: ToneLocale;
  mobileView?: "cards" | "scroll";
  forceMobileView?: boolean;
  manual?: boolean;
  totalCount?: number;
  page?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  sort?: ToneDataTableSort | null;
  onSortChange?: (next: ToneDataTableSort | null) => void;
  searchValue?: string;
  onSearchChange?: (q: string) => void;
  facetValues?: Record<string, string[]>;
  onFacetValuesChange?: (next: Record<string, string[]>) => void;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  loading?: boolean;
  enableColumnVisibility?: boolean;
  className?: string;
}

const DATA_TABLE_FEATURES = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  columnVisibilityFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns,
  filterFns,
});

type DataTableFeatures = typeof DATA_TABLE_FEATURES;

export function ToneDataTable<T extends RowData>({
  data,
  columns,
  getRowId,
  searchKeys,
  searchPlaceholder,
  facets = [],
  selectable = false,
  pageSize: initialPageSize = 5,
  onRowClick,
  bulkActions,
  emptyTitle,
  locale: localeProp,
  mobileView = "cards",
  forceMobileView = false,
  manual = false,
  totalCount,
  page: controlledPage,
  onPageChange,
  onPageSizeChange,
  sort: controlledSort,
  onSortChange,
  searchValue: controlledSearchValue,
  onSearchChange,
  facetValues: controlledFacetValues,
  onFacetValuesChange,
  selectedIds: controlledSelectedIds,
  onSelectionChange,
  loading = false,
  enableColumnVisibility = false,
  className = "",
}: ToneDataTableProps<T>) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const isMobile = useToneIsMobile();
  const { containerRef, isCompact } = useToneContainerBelow(
    540,
    mobileView === "cards" && !forceMobileView
  );
  const renderCards = (forceMobileView || isMobile || isCompact) && mobileView === "cards";

  const [internalQuery, setInternalQuery] = React.useState("");
  const [internalFacetValues, setInternalFacetValues] = React.useState<Record<string, string[]>>(
    {}
  );
  const [internalSort, setInternalSort] = React.useState<ToneDataTableSort | null>(null);
  const [internalSelectedIds, setInternalSelectedIds] = React.useState<string[]>([]);
  const [internalPage, setInternalPage] = React.useState(1);
  const [internalPageSize, setInternalPageSize] = React.useState(initialPageSize);
  const [hiddenColIds, setHiddenColIds] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setInternalPageSize(initialPageSize);
  }, [initialPageSize]);

  const isSearchControlled = controlledSearchValue !== undefined;
  const query = isSearchControlled ? controlledSearchValue : internalQuery;
  const [searchDraft, setSearchDraft] = React.useState<string | null>(null);
  const searchComposingRef = React.useRef(false);
  const displayedQuery = searchDraft ?? query;

  const isFacetsControlled = controlledFacetValues !== undefined;
  const facetValues = isFacetsControlled ? controlledFacetValues : internalFacetValues;
  const updateFacetValues = React.useCallback(
    (next: Record<string, string[]>) => {
      if (!isFacetsControlled) setInternalFacetValues(next);
      onFacetValuesChange?.(next);
    },
    [isFacetsControlled, onFacetValuesChange]
  );

  const isSortControlled = controlledSort !== undefined;
  const sort = isSortControlled ? controlledSort : internalSort;

  const isPageControlled = controlledPage !== undefined;
  const page = isPageControlled ? controlledPage : internalPage;
  const activePageSize = onPageSizeChange ? initialPageSize : internalPageSize;

  const isSelectionControlled = controlledSelectedIds !== undefined;
  const rawSelectedIds = isSelectionControlled ? controlledSelectedIds : internalSelectedIds;

  const handlePageChange = React.useCallback(
    (nextPage: number) => {
      if (!isPageControlled) setInternalPage(nextPage);
      onPageChange?.(nextPage);
    },
    [isPageControlled, onPageChange]
  );

  const handlePageSizeChange = React.useCallback(
    (nextSize: number) => {
      if (!onPageSizeChange) setInternalPageSize(nextSize);
      onPageSizeChange?.(nextSize);
      handlePageChange(1);
    },
    [onPageSizeChange, handlePageChange]
  );

  const handleQueryChange = React.useCallback(
    (nextQuery: string) => {
      if (!isSearchControlled) setInternalQuery(nextQuery);
      onSearchChange?.(nextQuery);
      handlePageChange(1);
    },
    [isSearchControlled, onSearchChange, handlePageChange]
  );

  const activeDataIds = React.useMemo(() => new Set(data.map(getRowId)), [data, getRowId]);
  const validSelectedIds = React.useMemo(
    () => (manual ? rawSelectedIds : rawSelectedIds.filter((id) => activeDataIds.has(id))),
    [manual, rawSelectedIds, activeDataIds]
  );

  const updateSelectedIds = React.useCallback(
    (updater: (prev: string[]) => string[]) => {
      const next = updater(validSelectedIds);
      if (!isSelectionControlled) setInternalSelectedIds(next);
      onSelectionChange?.(next);
    },
    [validSelectedIds, isSelectionControlled, onSelectionChange]
  );

  const clearSelection = React.useCallback(() => {
    updateSelectedIds(() => []);
  }, [updateSelectedIds]);

  const facetCounts = React.useMemo(() => {
    const result: Record<string, Record<string, number>> = {};
    for (const facet of facets) {
      const counts: Record<string, number> = {};
      for (const row of data) {
        const val = facet.getValue(row);
        counts[val] = (counts[val] ?? 0) + 1;
      }
      result[facet.id] = counts;
    }
    return result;
  }, [data, facets]);

  const facetFilteredData = React.useMemo(() => {
    if (manual) return [...data];
    if (facets.length === 0) return [...data];
    return data.filter((row) => {
      for (const facet of facets) {
        const activeVals = facetValues[facet.id];
        if (activeVals && activeVals.length > 0) {
          if (!activeVals.includes(facet.getValue(row))) return false;
        }
      }
      return true;
    });
  }, [manual, data, facets, facetValues]);

  const tanStackColumns = React.useMemo<Array<ColumnDef<DataTableFeatures, T>>>(
    () =>
      columns.map((col) => ({
        id: col.id,
        accessorFn: (row: T) => (col.sortValue ? col.sortValue(row) : ""),
        header: () => col.header,
        enableSorting: Boolean(col.sortable && col.sortValue),
        enableHiding: col.header.trim().length > 0,
        enableGlobalFilter: false,
      })),
    [columns]
  );

  const sortingState = React.useMemo<SortingState>(
    () => (sort ? [{ id: sort.id, desc: sort.dir === "desc" }] : []),
    [sort]
  );

  const columnVisibilityState = React.useMemo<ColumnVisibilityState>(() => {
    const vis: ColumnVisibilityState = {};
    for (const col of columns) {
      if (hiddenColIds[col.id]) vis[col.id] = false;
    }
    return vis;
  }, [columns, hiddenColIds]);

  const safePageSize = Math.max(1, activePageSize);
  const paginationState = React.useMemo<PaginationState>(
    () => ({
      pageIndex: Math.max(0, page - 1),
      pageSize: safePageSize,
    }),
    [page, safePageSize]
  );

  const table = useTable<DataTableFeatures, T>({
    features: DATA_TABLE_FEATURES,
    data: facetFilteredData,
    columns: tanStackColumns,
    getRowId: (row) => getRowId(row),
    manualSorting: manual,
    manualFiltering: manual,
    manualPagination: manual,
    autoResetPageIndex: false,
    rowCount: manual ? totalCount : undefined,
    globalFilterFn: (row, _columnId, filterValue) => {
      const q = String(filterValue ?? "")
        .trim()
        .toLowerCase();
      if (!q || !searchKeys || searchKeys.length === 0) return true;
      return searchKeys.some((k) =>
        String(row.original[k] ?? "")
          .toLowerCase()
          .includes(q)
      );
    },
    state: {
      sorting: sortingState,
      globalFilter: manual ? "" : query,
      pagination: paginationState,
      columnVisibility: columnVisibilityState,
    },
  });

  const filteredRowCount = manual ? data.length : table.getFilteredRowModel().rows.length;
  const totalItems = totalCount ?? filteredRowCount;
  const pageCount = Math.max(1, Math.ceil(totalItems / safePageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);

  // If currentPage was clamped below requested page, slice from sorted model cleanly
  const pageRows = React.useMemo(() => {
    if (manual) return data;
    if (currentPage === page) {
      return table.getRowModel().rows.map((r) => r.original);
    }
    const allSorted = table.getSortedRowModel().rows;
    const start = (currentPage - 1) * safePageSize;
    return allSorted.slice(start, start + safePageSize).map((r) => r.original);
  }, [manual, data, currentPage, page, safePageSize, table]);

  const hasFilters =
    query.trim().length > 0 || Object.values(facetValues).some((arr) => arr.length > 0);
  const showSearch = Boolean(
    (searchKeys && searchKeys.length > 0) || isSearchControlled || onSearchChange
  );

  const toggleableColumns = React.useMemo(
    () => columns.filter((col) => col.header.trim().length > 0),
    [columns]
  );

  const visibleColumns = React.useMemo(() => {
    const visibleIds = new Set(table.getVisibleLeafColumns().map((c) => c.id));
    const visible = columns.filter(
      (col) =>
        visibleIds.has(col.id) &&
        (!(col.id in columnVisibilityState) || columnVisibilityState[col.id])
    );
    return visible.length > 0 ? visible : columns.slice(0, 1);
  }, [columns, table, columnVisibilityState]);

  const hiddenCount = React.useMemo(
    () => toggleableColumns.filter((col) => hiddenColIds[col.id]).length,
    [toggleableColumns, hiddenColIds]
  );

  const allOnPageSelected =
    pageRows.length > 0 && pageRows.every((r) => validSelectedIds.includes(getRowId(r)));
  const someOnPageSelected =
    !allOnPageSelected && pageRows.some((r) => validSelectedIds.includes(getRowId(r)));

  const toggleSort = (colId: string) => {
    const next: ToneDataTableSort | null =
      !sort || sort.id !== colId
        ? { id: colId, dir: "asc" }
        : sort.dir === "asc"
          ? { id: colId, dir: "desc" }
          : null;
    if (!isSortControlled) setInternalSort(next);
    onSortChange?.(next);
  };

  const titleCol = visibleColumns[0];
  const restCols = visibleColumns.slice(1);
  const actionCols = restCols.filter(
    (col) => !col.header.trim() || col.id === "actions" || col.id === "action"
  );
  const detailCols = restCols.filter(
    (col) => col.header.trim().length > 0 && col.id !== "actions" && col.id !== "action"
  );

  const skeletonRowCount = Math.max(1, Math.min(safePageSize, 5));
  const pageSizeOptions = React.useMemo(
    () => Array.from(new Set([initialPageSize, safePageSize, 5, 10, 20])).sort((a, b) => a - b),
    [initialPageSize, safePageSize]
  );
  const showPagination = manual
    ? totalItems > safePageSize || pageCount > 1 || currentPage > 1 || Boolean(onPageSizeChange)
    : totalItems > Math.min(initialPageSize, safePageSize) || pageCount > 1;

  return (
    <div
      ref={containerRef}
      className={toneCn("tone-container @container min-w-0 space-y-3", className)}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          {showSearch && (
            <ToneInput
              size="sm"
              value={displayedQuery}
              onCompositionStart={() => {
                searchComposingRef.current = true;
              }}
              onCompositionEnd={(e) => {
                searchComposingRef.current = false;
                setSearchDraft(null);
                handleQueryChange(e.currentTarget.value);
              }}
              onChange={(e) => {
                const nextVal = e.target.value;
                if (searchComposingRef.current || (e.nativeEvent as InputEvent).isComposing) {
                  setSearchDraft(nextVal);
                  return;
                }
                setSearchDraft(null);
                handleQueryChange(nextVal);
              }}
              onKeyDown={(e) => {
                if (isImeComposing(e) || searchComposingRef.current) return;
                if (e.key === "Escape" && displayedQuery) {
                  e.preventDefault();
                  setSearchDraft(null);
                  handleQueryChange("");
                }
              }}
              clearable
              onClear={() => {
                searchComposingRef.current = false;
                setSearchDraft(null);
                handleQueryChange("");
              }}
              locale={locale}
              leadingIcon={<Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
              placeholder={searchPlaceholder ?? (isZh ? "筛选..." : "Filter...")}
              wrapperClassName={renderCards ? "w-full sm:w-56" : "w-44 sm:w-56"}
            />
          )}
          {facets.map((facet) => (
            <ToneCombobox
              key={facet.id}
              multiple
              label={facet.label}
              locale={locale}
              value={facetValues[facet.id] ?? []}
              onChange={(next) => {
                updateFacetValues({
                  ...facetValues,
                  [facet.id]: Array.isArray(next) ? next : [next],
                });
                handlePageChange(1);
              }}
              options={facet.options.map((opt) => ({
                ...opt,
                count: facetCounts[facet.id]?.[opt.value] ?? 0,
              }))}
            />
          ))}
          {hasFilters && (
            <ToneButton
              variant="ghost"
              size="sm"
              onClick={() => {
                if (!isSearchControlled) setInternalQuery("");
                onSearchChange?.("");
                updateFacetValues({});
                handlePageChange(1);
              }}
            >
              <span>{isZh ? "重置" : "Reset"}</span>
              <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </ToneButton>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {enableColumnVisibility && toggleableColumns.length > 0 && (
            <TonePopover
              side="bottom"
              align="end"
              className="w-52 p-2"
              trigger={
                <ToneButton
                  variant="secondary"
                  size="sm"
                  aria-label={isZh ? "列显示设置" : "Toggle columns"}
                >
                  <SlidersHorizontal size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "列" : "Columns"}</span>
                  {hiddenCount > 0 && (
                    <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                      {toggleableColumns.length - hiddenCount}/{toggleableColumns.length}
                    </span>
                  )}
                </ToneButton>
              }
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1 pb-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                  <span>{isZh ? "显示列" : "Visible columns"}</span>
                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setHiddenColIds({})}
                      className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] hover:underline"
                    >
                      {isZh ? "重置" : "Reset"}
                    </button>
                  )}
                </div>
                <div className="space-y-1">
                  {toggleableColumns.map((col) => {
                    const isVisible = !hiddenColIds[col.id];
                    const isLastVisible =
                      isVisible &&
                      visibleColumns.filter((c) => c.header.trim().length > 0).length <= 1;
                    return (
                      <div
                        key={col.id}
                        className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                      >
                        <ToneCheckbox
                          label={col.header}
                          checked={isVisible}
                          disabled={isLastVisible}
                          onCheckedChange={(checked) => {
                            setHiddenColIds((prev) => ({
                              ...prev,
                              [col.id]: !checked,
                            }));
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </TonePopover>
          )}

          <ToneFloatingBar
            open={selectable && validSelectedIds.length > 0}
            count={validSelectedIds.length}
            label={isZh ? "项已选" : "selected"}
            locale={locale}
            onClear={clearSelection}
          >
            {bulkActions?.(validSelectedIds, clearSelection)}
          </ToneFloatingBar>
        </div>
      </div>

      {/* Cards (Mobile Adaptive) vs Table (Desktop / Scroll) */}
      {renderCards ? (
        <div className="space-y-2.5" aria-busy={loading || undefined}>
          {selectable && !loading && pageRows.length > 0 && (
            <div className="flex items-center justify-between px-1">
              <ToneCheckbox
                label={isZh ? "全选本页" : "Select page"}
                checked={allOnPageSelected ? true : someOnPageSelected ? "indeterminate" : false}
                onCheckedChange={(checked) => {
                  const ids = pageRows.map(getRowId);
                  updateSelectedIds((prev) =>
                    checked
                      ? Array.from(new Set([...prev, ...ids]))
                      : prev.filter((id) => !ids.includes(id))
                  );
                }}
              />
              <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                {totalItems} {isZh ? "项" : "items"}
              </span>
            </div>
          )}

          {loading ? (
            Array.from({ length: skeletonRowCount }).map((_, idx) => (
              <div
                key={`card-skel-${idx}`}
                data-slot="card"
                data-tone-loading="true"
                className="tone-card min-w-0 space-y-3 p-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <ToneSkeleton className="h-4 w-2/5" />
                  <ToneSkeleton className="h-4 w-16" />
                </div>
                <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <ToneSkeleton className="h-3.5 w-16" />
                    <ToneSkeleton className="h-3.5 w-24" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <ToneSkeleton className="h-3.5 w-20" />
                    <ToneSkeleton className="h-3.5 w-20" />
                  </div>
                </div>
              </div>
            ))
          ) : pageRows.length === 0 ? (
            <ToneEmptyState title={emptyTitle ?? (isZh ? "暂无匹配记录" : "No results")} />
          ) : (
            pageRows.map((row) => {
              const rowId = getRowId(row);
              const isSelected = validSelectedIds.includes(rowId);
              return (
                <div
                  key={rowId}
                  data-slot="card"
                  role={onRowClick ? "button" : undefined}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={
                    onRowClick
                      ? (e) => {
                          const target = e.target as HTMLElement;
                          if (
                            target !== e.currentTarget &&
                            target.closest("button, a, input, select, textarea")
                          ) {
                            return;
                          }
                          onRowClick(row);
                        }
                      : undefined
                  }
                  onKeyDown={
                    onRowClick
                      ? (e) => {
                          if (isImeComposing(e)) return;
                          const target = e.target as HTMLElement;
                          if (
                            target !== e.currentTarget &&
                            target.closest("button, a, input, select, textarea")
                          ) {
                            return;
                          }
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onRowClick(row);
                          }
                        }
                      : undefined
                  }
                  className={toneCn(
                    "tone-card min-w-0 p-3.5 text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
                    isSelected && "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)]",
                    onRowClick && "tone-hover-card tone-focus cursor-pointer"
                  )}
                >
                  {/* Card Title Row */}
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      {selectable && (
                        <div className="inline-flex shrink-0" onClick={(e) => e.stopPropagation()}>
                          <ToneCheckbox
                            ariaLabel={isZh ? `选择 ${rowId}` : `Select ${rowId}`}
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              updateSelectedIds((prev) =>
                                checked
                                  ? Array.from(new Set([...prev, rowId]))
                                  : prev.filter((id) => id !== rowId)
                              )
                            }
                          />
                        </div>
                      )}
                      {titleCol && (
                        <div className="min-w-0 flex-1 text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]">
                          {titleCol.cell(row)}
                        </div>
                      )}
                    </div>
                    {actionCols.length > 0 && (
                      <div
                        className="flex shrink-0 items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {actionCols.map((col) => (
                          <React.Fragment key={col.id}>{col.cell(row)}</React.Fragment>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Key-Value Details */}
                  {detailCols.length > 0 && (
                    <dl className="mt-2.5 divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1.5">
                      {detailCols.map((col) => (
                        <div
                          key={col.id}
                          className="flex items-center justify-between gap-3 py-1.5 text-[length:var(--tone-text-sm)]"
                        >
                          <dt className="shrink-0 text-[var(--tone-ink-muted)]">{col.header}</dt>
                          <dd className="min-w-0 truncate text-end font-medium text-[var(--tone-ink)]">
                            {col.cell(row)}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              );
            })
          )}
        </div>
      ) : (
        <div data-slot="card" className="tone-card tone-scrollbar overflow-x-auto">
          <table className="tone-tabular w-full border-collapse text-start text-[length:var(--tone-text-caption)]">
            <thead>
              <tr className="h-9 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
                {selectable && (
                  <th className="w-11 px-3">
                    <ToneCheckbox
                      ariaLabel={isZh ? "全选本页" : "Select all"}
                      disabled={loading}
                      checked={
                        allOnPageSelected ? true : someOnPageSelected ? "indeterminate" : false
                      }
                      onCheckedChange={(checked) => {
                        const ids = pageRows.map(getRowId);
                        updateSelectedIds((prev) =>
                          checked
                            ? Array.from(new Set([...prev, ...ids]))
                            : prev.filter((id) => !ids.includes(id))
                        );
                      }}
                    />
                  </th>
                )}
                {visibleColumns.map((col) => {
                  const isSortable = Boolean(col.sortable && (manual || col.sortValue));
                  const ariaSort: React.AriaAttributes["aria-sort"] = isSortable
                    ? sort?.id === col.id
                      ? sort.dir === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                    : undefined;

                  return (
                    <th
                      key={col.id}
                      aria-sort={ariaSort}
                      className={[
                        "px-3 font-medium whitespace-nowrap",
                        col.align === "right" ? "text-end" : "text-start",
                        col.hideBelowMd ? "hidden md:table-cell" : "",
                      ].join(" ")}
                    >
                      {isSortable ? (
                        <button
                          type="button"
                          onClick={() => toggleSort(col.id)}
                          className={`tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-1 py-0.5 hover:text-[var(--tone-ink)] ${
                            col.align === "right" ? "flex-row-reverse" : ""
                          }`}
                        >
                          <span>{col.header}</span>
                          {sort?.id === col.id ? (
                            <ArrowUp
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                              className={toneCn(
                                "transition-transform duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
                                sort.dir === "desc" && "rotate-180"
                              )}
                            />
                          ) : (
                            <ArrowUpDown
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                              className="text-[var(--tone-ink-muted)]"
                            />
                          )}
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody
              aria-busy={loading || undefined}
              className="divide-y divide-[var(--tone-border-subtle)]"
            >
              {loading ? (
                Array.from({ length: skeletonRowCount }).map((_, rowIdx) => (
                  <tr key={`row-skel-${rowIdx}`} data-tone-loading="true">
                    {selectable && (
                      <td
                        className="w-9 px-3"
                        style={{
                          paddingTop: "var(--tone-row-py)",
                          paddingBottom: "var(--tone-row-py)",
                        }}
                      >
                        <ToneSkeleton className="h-4 w-4 rounded-[var(--tone-radius-sm)]" />
                      </td>
                    )}
                    {visibleColumns.map((col, colIdx) => (
                      <td
                        key={col.id}
                        style={{
                          paddingTop: "var(--tone-row-py)",
                          paddingBottom: "var(--tone-row-py)",
                        }}
                        className={[
                          "px-3 whitespace-nowrap",
                          col.align === "right" ? "text-end" : "text-start",
                          col.hideBelowMd ? "hidden md:table-cell" : "",
                        ].join(" ")}
                      >
                        <ToneSkeleton
                          className={toneCn(
                            "h-4",
                            colIdx === 0 ? "w-32" : col.align === "right" ? "ms-auto w-16" : "w-24"
                          )}
                        />
                      </td>
                    ))}
                  </tr>
                ))
              ) : pageRows.length === 0 ? (
                <tr>
                  <td colSpan={visibleColumns.length + (selectable ? 1 : 0)} className="p-6">
                    <ToneEmptyState
                      title={emptyTitle ?? (isZh ? "暂无匹配记录" : "No results")}
                      className="bg-transparent"
                    />
                  </td>
                </tr>
              ) : (
                pageRows.map((row) => {
                  const rowId = getRowId(row);
                  const isSelected = validSelectedIds.includes(rowId);
                  return (
                    <tr
                      key={rowId}
                      tabIndex={onRowClick ? 0 : undefined}
                      onClick={
                        onRowClick
                          ? (e) => {
                              const target = e.target as HTMLElement;
                              if (
                                target !== e.currentTarget &&
                                target.closest("button, a, input, select, textarea")
                              ) {
                                return;
                              }
                              onRowClick(row);
                            }
                          : undefined
                      }
                      onKeyDown={
                        onRowClick
                          ? (e) => {
                              if (isImeComposing(e)) return;
                              const target = e.target as HTMLElement;
                              if (
                                target !== e.currentTarget &&
                                target.closest("button, a, input, select, textarea")
                              ) {
                                return;
                              }
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onRowClick(row);
                              }
                            }
                          : undefined
                      }
                      className={[
                        "transition-colors duration-[var(--tone-dur-instant)]",
                        isSelected
                          ? "bg-[var(--tone-bg-selected)]"
                          : "hover:bg-[var(--tone-bg-hover)]",
                        onRowClick ? "tone-focus cursor-pointer" : "",
                      ].join(" ")}
                    >
                      {selectable && (
                        <td
                          className="w-9 px-3"
                          style={{
                            paddingTop: "var(--tone-row-py)",
                            paddingBottom: "var(--tone-row-py)",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ToneCheckbox
                            ariaLabel={isZh ? `选择 ${rowId}` : `Select ${rowId}`}
                            checked={isSelected}
                            onCheckedChange={(checked) =>
                              updateSelectedIds((prev) =>
                                checked
                                  ? Array.from(new Set([...prev, rowId]))
                                  : prev.filter((id) => id !== rowId)
                              )
                            }
                          />
                        </td>
                      )}
                      {visibleColumns.map((col) => (
                        <td
                          key={col.id}
                          style={{
                            paddingTop: "var(--tone-row-py)",
                            paddingBottom: "var(--tone-row-py)",
                          }}
                          className={[
                            "px-3 whitespace-nowrap",
                            col.align === "right" ? "text-end" : "text-start",
                            col.hideBelowMd ? "hidden md:table-cell" : "",
                          ].join(" ")}
                        >
                          {col.cell(row)}
                        </td>
                      ))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {showPagination && (
        <TonePagination
          page={currentPage}
          pageCount={pageCount}
          onPageChange={handlePageChange}
          pageSize={safePageSize}
          pageSizeOptions={pageSizeOptions}
          onPageSizeChange={handlePageSizeChange}
          totalItems={totalItems}
          locale={locale}
        />
      )}
    </div>
  );
}
