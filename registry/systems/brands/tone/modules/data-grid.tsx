"use client";

import {
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnPinningPosition,
  type ColumnPinningState,
  type ColumnSizingState,
  type ColumnVisibilityState,
  type FilterFn,
  type SortingState,
  columnFilteringFeature,
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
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
import {
  ArrowUp,
  ArrowUpDown,
  ChevronRight,
  Filter,
  Pin,
  PinOff,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "./cn";
import { ToneEmptyState } from "./empty-state";
import {
  formatToneNumber,
  safeToneJsonStringify,
  triggerToneSound,
  type ToneLocale,
} from "./format";
import { TONE_ICON_STROKE } from "./icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_SPRING_SNAPPY,
} from "./motion-tokens";
import {
  isImeComposing,
  isToneEditableTarget,
  TONE_BREAKPOINTS,
  triggerToneHaptic,
  useToneContainerBelow,
  useToneIsMobile,
  useToneLocale,
  useToneMotionMode,
} from "./runtime";
import { ToneBadge } from "./ui/badge";
import { ToneButton } from "./ui/button";
import { ToneCheckbox } from "./ui/checkbox";
import { ToneFloatingBar } from "./ui/floating-bar";
import { ToneInput } from "./ui/input";
import { TonePopover } from "./ui/popover";
import { ToneCollapse } from "./ui/presence";
import { ToneSkeleton } from "./ui/skeleton";

/* ==========================================================================
 * Tone UI v1.0 — Virtualized Data Grid Ecosystem Slice (v2)
 *   ToneVirtualDataGrid (@tanstack/react-table v9 + @tanstack/react-virtual)
 *   2,000+ rows · Sort · Global & Column Filter · Visibility · Selection + FloatingBar
 *   Expandable Sub-Rows · Sticky Summary Footer · Resize · Sticky Pin · Skeleton · Mobile Cards
 * ========================================================================== */

const GRID_FEATURES = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  columnVisibilityFeature,
  columnSizingFeature,
  columnResizingFeature,
  columnPinningFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  sortFns,
  filterFns,
});

type GridFeatures = typeof GRID_FEATURES;

const SELECT_COL_ID = "__tone_select__";
const EXPAND_COL_ID = "__tone_expand__";

export interface ToneVirtualGridPinning {
  left?: string[];
  right?: string[];
  start?: string[];
  end?: string[];
}

export interface ToneVirtualGridFilterOption {
  value: string;
  label: string;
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
  /** Optional sticky footer summary renderer or static node */
  footer?: React.ReactNode | ((rows: ReadonlyArray<TData>) => React.ReactNode);
  /** Initial column width in px (default 150) */
  size?: number;
  minSize?: number;
  maxSize?: number;
  align?: "left" | "right" | "center";
  sortable?: boolean;
  resizable?: boolean;
  pinnable?: boolean;
  /** Allow toggling column visibility in the Columns popover (default `true`) */
  hideable?: boolean;
  /** Enable column-level filtering when `enableColumnFilters` is active */
  filterable?: boolean;
  /** Enumerated filter options (renders multi-select checkboxes instead of text input) */
  filterOptions?: ReadonlyArray<ToneVirtualGridFilterOption>;
  /** Mark column as tabular numeric alignment */
  numeric?: boolean;
  /** Hide in automatic `< 768px` mobile card summary */
  hideOnMobile?: boolean;
}

export type ToneVirtualGridDensity = "compact" | "comfortable" | "spacious";

const GRID_DENSITY_ROW_HEIGHT: Record<ToneVirtualGridDensity, number> = {
  compact: 34,
  comfortable: 40,
  spacious: 48,
};

export interface ToneVirtualDataGridProps<TData extends Record<string, unknown>> {
  /** Dataset rows (tested with 2,000+ rows at 60fps) */
  data: ReadonlyArray<TData>;
  /** Column schema definitions */
  columns: ReadonlyArray<ToneVirtualGridColumn<TData>>;
  /** Optional stable row id resolver */
  getRowId?: (row: TData, index: number) => string;
  /** Viewport height of the virtualized scroll container in px (default 440) */
  height?: number;
  /** Row & header rhythm preset (`compact` = 34px, `comfortable` = 40px, `spacious` = 48px). Explicit `rowHeight` overrides this. */
  density?: ToneVirtualGridDensity;
  /** Estimated row height in px on desktop (defaults to density preset) */
  rowHeight?: number;
  /** Estimated expanded sub-row height in px for virtualizer estimation (default 120) */
  subRowHeight?: number;
  /** Estimated card height in px on mobile `< 768px` (default 118) */
  mobileCardHeight?: number;
  /** Overscan rows rendered beyond viewport bounds (default 10) */
  overscan?: number;
  /** Enable global search input bar (default `true`) */
  enableFiltering?: boolean;
  /** Enable per-column filter popovers wired to TanStack `columnFilters` */
  enableColumnFilters?: boolean;
  /** Enable column sorting (default `true`) */
  enableSorting?: boolean;
  /** Enable interactive drag column resizing (default `true`) */
  enableResizing?: boolean;
  /** Enable sticky left/right column pinning controls (default `true`) */
  enablePinning?: boolean;
  /** Enable toolbar Columns visibility popover (default `false`) */
  enableColumnVisibility?: boolean;
  /** Initial column visibility map (`{ [columnId]: false }` hides a column) */
  initialColumnVisibility?: Record<string, boolean>;
  /** Initial sorting state */
  initialSorting?: SortingState;
  /** Initial sticky pinned column ids (supports `left`/`right` or logical `start`/`end`) */
  initialPinning?: ToneVirtualGridPinning;
  /** Enable multi-row checkbox selection with sticky left checkbox column and `ToneFloatingBar` */
  selectable?: boolean;
  /** Controlled selected row IDs */
  selectedRowIds?: string[];
  /** Uncontrolled initial selected row IDs */
  defaultSelectedRowIds?: string[];
  /** Called whenever row selection changes */
  onSelectionChange?: (ids: string[]) => void;
  /** Action buttons rendered inside `ToneFloatingBar` when rows are selected */
  bulkActions?: (selectedIds: string[], clear: () => void) => React.ReactNode;
  /** Render an expandable detail panel beneath a row */
  renderSubRow?: (row: TData) => React.ReactNode;
  /** Initially expanded row IDs */
  defaultExpandedRowIds?: string[];
  /** Show sticky summary footer row (also auto-enabled when any column provides `footer`) */
  showFooter?: boolean;
  /** Render column-aligned skeleton rows (or mobile skeleton cards) while loading */
  loading?: boolean;
  /** Number of skeleton placeholder rows/cards when `loading` is `true` (default `8`) */
  skeletonRows?: number;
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
  locale?: ToneLocale;
  className?: string;
}

function getColumnTextLabel<TData extends Record<string, unknown>>(
  col: ToneVirtualGridColumn<TData>
): string {
  if (typeof col.header === "string" || typeof col.header === "number") {
    return String(col.header);
  }
  return col.id;
}

function isUtilityColId(id: string): boolean {
  return id === SELECT_COL_ID || id === EXPAND_COL_ID;
}

function stringifyGridValue(value: unknown, fallback = ""): string {
  if (value === null || value === undefined) return fallback;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return safeToneJsonStringify(value) || fallback;
}

export function ToneVirtualDataGrid<TData extends Record<string, unknown>>({
  data,
  columns,
  getRowId,
  height = 440,
  density = "comfortable",
  rowHeight: rowHeightProp,
  subRowHeight = 120,
  mobileCardHeight = 118,
  overscan = 10,
  enableFiltering = true,
  enableColumnFilters,
  enableSorting = true,
  enableResizing = true,
  enablePinning = true,
  enableColumnVisibility = false,
  initialColumnVisibility,
  initialSorting,
  initialPinning,
  selectable = false,
  selectedRowIds: controlledSelectedIds,
  defaultSelectedRowIds,
  onSelectionChange,
  bulkActions,
  renderSubRow,
  defaultExpandedRowIds,
  showFooter = false,
  loading = false,
  skeletonRows = 8,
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
  const rowHeight = rowHeightProp ?? GRID_DENSITY_ROW_HEIGHT[density];
  const headerHeightClass = density === "compact" ? "h-8" : density === "spacious" ? "h-11" : "h-9";
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const detectedMobile = useToneIsMobile(TONE_BREAKPOINTS.md);
  const { containerRef, isCompact } = useToneContainerBelow(560, forceMobile === undefined);
  const isMobile = forceMobile ?? (detectedMobile || isCompact);

  const hasSubRows = Boolean(renderSubRow);
  const columnFiltersEnabled =
    enableColumnFilters ??
    columns.some((c) => c.filterable === true || Boolean(c.filterOptions?.length));
  const hasFooter = showFooter || columns.some((c) => c.footer !== undefined);

  const [sorting, setSorting] = React.useState<SortingState>(() => initialSorting ?? []);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [globalFilterDraft, setGlobalFilterDraft] = React.useState<string | null>(null);
  const globalComposingRef = React.useRef(false);
  const displayedGlobalFilter = globalFilterDraft ?? globalFilter;
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const deferredSorting = React.useDeferredValue(sorting);
  const deferredGlobalFilter = React.useDeferredValue(globalFilter);
  const deferredColumnFilters = React.useDeferredValue(columnFilters);
  const [focusedRowIdx, setFocusedRowIdx] = React.useState(0);
  const [columnVisibility, setColumnVisibility] = React.useState<ColumnVisibilityState>(
    () => initialColumnVisibility ?? {}
  );
  const [columnSizing, setColumnSizing] = React.useState<ColumnSizingState>({});
  const [columnPinning, setColumnPinning] = React.useState<ColumnPinningState>(() => ({
    start: initialPinning?.start ?? initialPinning?.left ?? [],
    end: initialPinning?.end ?? initialPinning?.right ?? [],
  }));

  const [uncontrolledSelectedIds, setUncontrolledSelectedIds] = React.useState<string[]>(
    () => defaultSelectedRowIds ?? []
  );
  const isSelectionControlled = controlledSelectedIds !== undefined;

  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(
    () => new Set(defaultExpandedRowIds ?? [])
  );

  const validRowIdSet = React.useMemo(() => {
    const set = new Set<string>();
    for (let i = 0; i < data.length; i++) {
      set.add(getRowId ? getRowId(data[i], i) : String(i));
    }
    return set;
  }, [data, getRowId]);

  const rawSelectedIds = isSelectionControlled ? controlledSelectedIds : uncontrolledSelectedIds;
  const validSelectedIds = React.useMemo(
    () => rawSelectedIds.filter((id) => validRowIdSet.has(id)),
    [rawSelectedIds, validRowIdSet]
  );
  const selectedIdSet = React.useMemo(() => new Set(validSelectedIds), [validSelectedIds]);

  const updateSelectedIds = React.useCallback(
    (updater: (prev: string[]) => string[]) => {
      const next = updater(validSelectedIds);
      if (!isSelectionControlled) setUncontrolledSelectedIds(next);
      onSelectionChange?.(next);
    },
    [validSelectedIds, isSelectionControlled, onSelectionChange]
  );

  const clearSelection = React.useCallback(() => {
    updateSelectedIds(() => []);
  }, [updateSelectedIds]);

  const toggleRowSelection = React.useCallback(
    (rowId: string, checked: boolean) => {
      triggerToneHaptic("selection");
      triggerToneSound("tick");
      updateSelectedIds((prev) =>
        checked
          ? prev.includes(rowId)
            ? prev
            : [...prev, rowId]
          : prev.filter((id) => id !== rowId)
      );
    },
    [updateSelectedIds]
  );

  const toggleRowExpanded = React.useCallback((rowId: string) => {
    triggerToneHaptic("selection");
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(rowId)) next.delete(rowId);
      else next.add(rowId);
      return next;
    });
  }, []);

  const effectiveColumnPinning = React.useMemo<ColumnPinningState>(() => {
    const leading: string[] = [];
    if (selectable) leading.push(SELECT_COL_ID);
    if (hasSubRows) leading.push(EXPAND_COL_ID);
    const userStart = columnPinning.start.filter((id) => !isUtilityColId(id));
    const userEnd = columnPinning.end.filter((id) => !isUtilityColId(id));
    return {
      start: [...leading, ...userStart],
      end: userEnd,
    };
  }, [selectable, hasSubRows, columnPinning]);

  const handleColumnPinningChange = React.useCallback(
    (updater: React.SetStateAction<ColumnPinningState>) => {
      setColumnPinning((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        return {
          start: next.start.filter((id) => !isUtilityColId(id)),
          end: next.end.filter((id) => !isUtilityColId(id)),
        };
      });
    },
    []
  );

  const columnMetaMap = React.useMemo(() => {
    const map = new Map<string, ToneVirtualGridColumn<TData>>();
    for (const col of columns) map.set(col.id, col);
    return map;
  }, [columns]);

  const tableColumns = React.useMemo<ColumnDef<GridFeatures, TData>[]>(() => {
    const defs: ColumnDef<GridFeatures, TData>[] = [];

    if (selectable) {
      defs.push({
        id: SELECT_COL_ID,
        header: () => null,
        cell: () => null,
        size: 42,
        minSize: 42,
        maxSize: 42,
        enableSorting: false,
        enableResizing: false,
        enablePinning: false,
        enableHiding: false,
        enableColumnFilter: false,
        enableGlobalFilter: false,
      });
    }

    if (hasSubRows) {
      defs.push({
        id: EXPAND_COL_ID,
        header: () => null,
        cell: () => null,
        size: 38,
        minSize: 38,
        maxSize: 38,
        enableSorting: false,
        enableResizing: false,
        enablePinning: false,
        enableHiding: false,
        enableColumnFilter: false,
        enableGlobalFilter: false,
      });
    }

    for (const col of columns) {
      const hasOptions = Boolean(col.filterOptions && col.filterOptions.length > 0);
      const colFilterFn: FilterFn<GridFeatures, TData> = hasOptions
        ? (row, columnId, filterValue) => {
            if (!Array.isArray(filterValue) || filterValue.length === 0) return true;
            const raw = row.getValue(columnId);
            return filterValue.includes(stringifyGridValue(raw));
          }
        : (row, columnId, filterValue) => {
            const q = stringifyGridValue(filterValue).trim().toLowerCase();
            if (!q) return true;
            const raw = row.getValue(columnId);
            return stringifyGridValue(raw).toLowerCase().includes(q);
          };

      const canColFilter =
        columnFiltersEnabled &&
        (col.filterable !== undefined
          ? col.filterable
          : enableColumnFilters === true || hasOptions);

      defs.push({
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
          return stringifyGridValue(val, "—");
        },
        size: col.size ?? 150,
        minSize: col.minSize ?? 84,
        maxSize: col.maxSize ?? 520,
        enableSorting: enableSorting && col.sortable !== false,
        enableResizing: enableResizing && col.resizable !== false,
        enablePinning: enablePinning && col.pinnable !== false,
        enableHiding: col.hideable !== false,
        enableColumnFilter: canColFilter,
        filterFn: colFilterFn,
        enableGlobalFilter: true,
      });
    }

    return defs;
  }, [
    columns,
    selectable,
    hasSubRows,
    enableSorting,
    enableResizing,
    enablePinning,
    columnFiltersEnabled,
    enableColumnFilters,
  ]);

  const mutableData = React.useMemo(() => [...data], [data]);

  const table = useTable<GridFeatures, TData>({
    features: GRID_FEATURES,
    data: mutableData,
    columns: tableColumns,
    getRowId: getRowId ? (row, idx) => getRowId(row, idx) : undefined,
    columnResizeMode: "onChange",
    enableColumnResizing: enableResizing,
    enableColumnPinning: enablePinning || selectable || hasSubRows,
    enableColumnFilters: columnFiltersEnabled,
    enableHiding: true,
    enableSorting,
    enableGlobalFilter: enableFiltering,
    state: {
      sorting: deferredSorting,
      globalFilter: deferredGlobalFilter,
      columnFilters: deferredColumnFilters,
      columnVisibility,
      columnSizing,
      columnPinning: effectiveColumnPinning,
    },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onColumnSizingChange: setColumnSizing,
    onColumnPinningChange: handleColumnPinningChange,
  });

  const rows = table.getRowModel().rows;
  const visibleLeafColumns = table.getVisibleLeafColumns();
  const visibleDataColumns = React.useMemo(
    () =>
      columns.filter((col) => {
        if (col.id in columnVisibility && !columnVisibility[col.id]) return false;
        const tableCol = table.getColumn(col.id);
        return tableCol ? tableCol.getIsVisible() : true;
      }),
    [columns, table, columnVisibility]
  );

  const filteredOriginals = React.useMemo(() => rows.map((r) => r.original), [rows]);

  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);

  // oxlint-disable-next-line react/incompatible-library
  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollContainerRef.current,
    estimateSize: (index) => {
      const base = isMobile ? mobileCardHeight : rowHeight;
      if (!hasSubRows) return base;
      const row = rows[index];
      return row && expandedIds.has(row.id) ? base + subRowHeight : base;
    },
    overscan,
  });

  React.useEffect(() => {
    rowVirtualizer.measure();
  }, [
    expandedIds,
    hasSubRows,
    isMobile,
    rowHeight,
    mobileCardHeight,
    subRowHeight,
    rowVirtualizer,
  ]);

  const clampedFocusedRowIdx = rows.length > 0 ? Math.min(focusedRowIdx, rows.length - 1) : 0;

  const focusGridRow = React.useCallback(
    (nextIdx: number) => {
      if (rows.length === 0) return;
      const target = Math.max(0, Math.min(rows.length - 1, nextIdx));
      setFocusedRowIdx(target);
      rowVirtualizer.scrollToIndex(target, { align: "auto" });
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          const el = scrollContainerRef.current?.querySelector<HTMLElement>(
            `[data-tone-grid-row-index="${target}"]`
          );
          el?.focus();
        });
      }
    },
    [rows.length, rowVirtualizer]
  );

  const handleGridRowKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>, rowIndex: number, row: (typeof rows)[number]) => {
      if (isImeComposing(e)) return;
      const targetEl = e.target as HTMLElement | null;
      if (
        targetEl &&
        targetEl !== e.currentTarget &&
        (isToneEditableTarget(targetEl) ||
          targetEl.tagName === "BUTTON" ||
          targetEl.tagName === "A")
      ) {
        return;
      }
      const pageStep = Math.max(1, Math.floor(height / Math.max(24, rowHeight)));
      if (e.key === "ArrowDown") {
        e.preventDefault();
        focusGridRow(rowIndex + 1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        focusGridRow(rowIndex - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        focusGridRow(0);
      } else if (e.key === "End") {
        e.preventDefault();
        focusGridRow(rows.length - 1);
      } else if (e.key === "PageDown") {
        e.preventDefault();
        focusGridRow(rowIndex + pageStep);
      } else if (e.key === "PageUp") {
        e.preventDefault();
        focusGridRow(rowIndex - pageStep);
      } else if (e.key === "ArrowRight" && hasSubRows && !expandedIds.has(row.id)) {
        e.preventDefault();
        toggleRowExpanded(row.id);
      } else if (e.key === "ArrowLeft" && hasSubRows && expandedIds.has(row.id)) {
        e.preventDefault();
        toggleRowExpanded(row.id);
      } else if (e.key === "Enter") {
        if (onRowClick) {
          e.preventDefault();
          onRowClick(row.original);
        } else if (hasSubRows) {
          e.preventDefault();
          toggleRowExpanded(row.id);
        }
      } else if (e.key === " " && e.target === e.currentTarget) {
        if (selectable) {
          e.preventDefault();
          toggleRowSelection(row.id, !selectedIdSet.has(row.id));
        } else if (onRowClick) {
          e.preventDefault();
          onRowClick(row.original);
        }
      }
    },
    [
      height,
      rowHeight,
      rows.length,
      focusGridRow,
      hasSubRows,
      expandedIds,
      toggleRowExpanded,
      onRowClick,
      selectable,
      toggleRowSelection,
      selectedIdSet,
    ]
  );

  const virtualItems = rowVirtualizer.getVirtualItems();
  const totalVirtualSize = rowVirtualizer.getTotalSize();

  const totalTableWidth = table.getTotalSize();
  const totalCount = data.length;
  const filteredCount = rows.length;

  const filteredRowIds = React.useMemo(() => rows.map((r) => r.id), [rows]);
  const selectedFilteredCount = React.useMemo(
    () => filteredRowIds.reduce((acc, id) => acc + (selectedIdSet.has(id) ? 1 : 0), 0),
    [filteredRowIds, selectedIdSet]
  );
  const allFilteredSelected =
    filteredRowIds.length > 0 && selectedFilteredCount === filteredRowIds.length;
  const someFilteredSelected =
    selectedFilteredCount > 0 && selectedFilteredCount < filteredRowIds.length;

  const handleToggleAllFiltered = (checked: boolean) => {
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    updateSelectedIds((prev) => {
      if (checked) {
        return Array.from(new Set([...prev, ...filteredRowIds]));
      }
      const filteredSet = new Set(filteredRowIds);
      return prev.filter((id) => !filteredSet.has(id));
    });
  };

  const toggleableColumns = React.useMemo(
    () => columns.filter((col) => col.hideable !== false),
    [columns]
  );
  const hiddenColumnCount = React.useMemo(
    () =>
      toggleableColumns.reduce(
        (acc, col) => acc + (((columnVisibility[col.id] as boolean | undefined) ?? true) ? 0 : 1),
        0
      ),
    [toggleableColumns, columnVisibility]
  );

  const filterableColumns = React.useMemo(
    () =>
      columnFiltersEnabled
        ? columns.filter((col) => {
            const tableCol = table.getColumn(col.id);
            return Boolean(tableCol?.getCanFilter());
          })
        : [],
    [columns, table, columnFiltersEnabled]
  );

  const hasAnyFilter = Boolean(globalFilter.trim() || columnFilters.length > 0);

  const toggleColumnPin = (colId: string, currentPin: ColumnPinningPosition) => {
    setColumnPinning((prev) => {
      const start = prev.start.filter((id) => id !== colId && !isUtilityColId(id));
      const end = prev.end.filter((id) => id !== colId && !isUtilityColId(id));
      if (currentPin === false) {
        return { start: [...start, colId], end };
      }
      if (currentPin === "start") {
        return { start, end: [colId, ...end] };
      }
      return { start, end };
    });
  };

  const formatColumnFilterSummary = (colId: string, value: unknown): string => {
    const meta = columnMetaMap.get(colId);
    if (Array.isArray(value)) {
      const labels = value.map(
        (v) => meta?.filterOptions?.find((opt) => opt.value === String(v))?.label ?? String(v)
      );
      return labels.length <= 2
        ? labels.join(", ")
        : `${labels.slice(0, 2).join(", ")} +${labels.length - 2}`;
    }
    return stringifyGridValue(value);
  };

  const showToolbar = Boolean(
    enableFiltering ||
    enableColumnVisibility ||
    (isMobile && columnFiltersEnabled && filterableColumns.length > 0) ||
    toolbarRight ||
    selectable
  );

  const skeletonCount = Math.max(1, Math.min(24, Math.round(skeletonRows)));

  return (
    <div
      ref={containerRef}
      data-tone-virtual-grid="true"
      data-density={density}
      className={toneCn(
        "tone-container @container relative flex w-full min-w-0 flex-col gap-3",
        className
      )}
    >
      {/* Externalized Top Toolbar */}
      {showToolbar && (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            {enableFiltering && (
              <ToneInput
                size="sm"
                value={displayedGlobalFilter}
                onCompositionStart={() => {
                  globalComposingRef.current = true;
                }}
                onCompositionEnd={(e) => {
                  globalComposingRef.current = false;
                  setGlobalFilterDraft(null);
                  setGlobalFilter(e.currentTarget.value);
                }}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  if (globalComposingRef.current || (e.nativeEvent as InputEvent).isComposing) {
                    setGlobalFilterDraft(nextVal);
                    return;
                  }
                  setGlobalFilterDraft(null);
                  setGlobalFilter(nextVal);
                }}
                onKeyDown={(e) => {
                  if (isImeComposing(e) || globalComposingRef.current) return;
                  if (e.key === "Escape" && displayedGlobalFilter) {
                    e.preventDefault();
                    setGlobalFilterDraft(null);
                    setGlobalFilter("");
                  }
                }}
                clearable
                onClear={() => {
                  globalComposingRef.current = false;
                  setGlobalFilterDraft(null);
                  setGlobalFilter("");
                }}
                locale={activeLocale}
                leadingIcon={
                  <Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                }
                placeholder={
                  searchPlaceholder ??
                  (isZh
                    ? `筛选 ${formatToneNumber(totalCount, { locale: "zh" })} 条记录...`
                    : `Filter ${formatToneNumber(totalCount, { locale: "en" })} rows...`)
                }
                aria-label={isZh ? "筛选数据表" : "Filter data grid"}
                wrapperClassName="min-w-[min(200px,100%)] flex-1 sm:max-w-[280px]"
              />
            )}

            {/* Mobile Column Filter Popover */}
            {isMobile && columnFiltersEnabled && filterableColumns.length > 0 && (
              <TonePopover
                side="bottom"
                align="start"
                className="w-64 p-3"
                trigger={
                  <ToneButton variant="secondary" size="sm">
                    <Filter size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "筛选" : "Filters"}</span>
                    {columnFilters.length > 0 && (
                      <span className="tone-tabular text-[var(--tone-accent-ink)]">
                        {columnFilters.length}
                      </span>
                    )}
                  </ToneButton>
                }
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                    <span>{isZh ? "列筛选" : "Column filters"}</span>
                    {columnFilters.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setColumnFilters([])}
                        className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-accent-ink)] hover:underline"
                      >
                        {isZh ? "重置" : "Reset"}
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 space-y-2.5 overflow-y-auto pe-0.5">
                    {filterableColumns.map((col) => {
                      const tableCol = table.getColumn(col.id);
                      if (!tableCol) return null;
                      const label = getColumnTextLabel(col);
                      const rawVal = tableCol.getFilterValue();
                      return (
                        <div key={col.id} className="space-y-1">
                          <div className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
                            {label}
                          </div>
                          {col.filterOptions && col.filterOptions.length > 0 ? (
                            <div className="space-y-1">
                              {col.filterOptions.map((opt) => {
                                const selectedList = Array.isArray(rawVal)
                                  ? (rawVal as string[])
                                  : [];
                                const checked = selectedList.includes(opt.value);
                                return (
                                  <ToneCheckbox
                                    key={opt.value}
                                    label={opt.label}
                                    checked={checked}
                                    onCheckedChange={(next) => {
                                      const updated = next
                                        ? [...selectedList, opt.value]
                                        : selectedList.filter((v) => v !== opt.value);
                                      tableCol.setFilterValue(
                                        updated.length > 0 ? updated : undefined
                                      );
                                    }}
                                  />
                                );
                              })}
                            </div>
                          ) : (
                            <ToneInput
                              size="sm"
                              value={typeof rawVal === "string" ? rawVal : ""}
                              onChange={(e) => tableCol.setFilterValue(e.target.value || undefined)}
                              onKeyDown={(e) => {
                                if (isImeComposing(e)) e.stopPropagation();
                              }}
                              placeholder={isZh ? `筛选 ${label}...` : `Filter ${label}...`}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </TonePopover>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular font-sans text-[var(--tone-ink-muted)]"
            >
              {loading ? (
                <span>{isZh ? "加载中..." : "Loading..."}</span>
              ) : (
                <>
                  {formatToneNumber(filteredCount, { locale: activeLocale })}
                  {filteredCount !== totalCount && (
                    <span className="text-[var(--tone-ink-muted)]">
                      {" "}
                      / {formatToneNumber(totalCount, { locale: activeLocale })}
                    </span>
                  )}{" "}
                  {isZh ? "行" : "rows"}
                </>
              )}
            </span>

            {enableColumnVisibility && toggleableColumns.length > 0 && (
              <TonePopover
                side="bottom"
                align="end"
                className="w-56 p-2"
                trigger={
                  <ToneButton
                    variant="secondary"
                    size="sm"
                    aria-label={isZh ? "列显示设置" : "Toggle columns"}
                  >
                    <SlidersHorizontal
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                    />
                    <span>{isZh ? "列" : "Columns"}</span>
                    {hiddenColumnCount > 0 && (
                      <span className="tone-tabular text-[var(--tone-ink-muted)]">
                        {toggleableColumns.length - hiddenColumnCount}/{toggleableColumns.length}
                      </span>
                    )}
                  </ToneButton>
                }
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between px-1 pb-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                    <span>{isZh ? "显示列" : "Visible columns"}</span>
                    {hiddenColumnCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setColumnVisibility({})}
                        className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-accent-ink)] hover:underline"
                      >
                        {isZh ? "重置" : "Reset"}
                      </button>
                    )}
                  </div>
                  <div className="max-h-60 space-y-0.5 overflow-y-auto">
                    {toggleableColumns.map((col) => {
                      const isVisible = (columnVisibility[col.id] as boolean | undefined) ?? true;
                      const isLastVisible = isVisible && visibleDataColumns.length <= 1;
                      return (
                        <div
                          key={col.id}
                          className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                        >
                          <ToneCheckbox
                            label={getColumnTextLabel(col)}
                            checked={isVisible}
                            disabled={isLastVisible}
                            onCheckedChange={(checked) => {
                              setColumnVisibility((prev) => ({
                                ...prev,
                                [col.id]: checked,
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

            {toolbarRight}
          </div>
        </div>
      )}

      {/* Active Column Filters Chip Bar */}
      <ToneCollapse open={columnFilters.length > 0} unmountOnExit>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "已筛选：" : "Active filters:"}
          </span>
          <AnimatePresence mode="popLayout" initial={false}>
            {columnFilters.map((f) => {
              const meta = columnMetaMap.get(f.id);
              const colLabel = meta ? getColumnTextLabel(meta) : f.id;
              const summary = formatColumnFilterSummary(f.id, f.value);
              return (
                <motion.span
                  key={f.id}
                  layout={reduced ? false : "position"}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                  transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                  className="inline-flex"
                >
                  <ToneBadge tone="neutral" className="gap-1 pe-1">
                    <span className="text-[var(--tone-ink-muted)]">{colLabel}:</span>
                    <span className="max-w-[140px] truncate text-[var(--tone-ink)]">{summary}</span>
                    <button
                      type="button"
                      data-slot="grid-filter-remove"
                      onClick={() => table.getColumn(f.id)?.setFilterValue(undefined)}
                      aria-label={isZh ? `移除 ${colLabel} 筛选` : `Remove ${colLabel} filter`}
                      className="tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <X size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </ToneBadge>
                </motion.span>
              );
            })}
          </AnimatePresence>
          <ToneButton variant="ghost" size="sm" onClick={() => setColumnFilters([])}>
            {isZh ? "清空全部" : "Clear all"}
          </ToneButton>
        </div>
      </ToneCollapse>

      {/* Loading State */}
      {loading ? (
        isMobile ? (
          <div
            style={{ height }}
            aria-busy="true"
            className="tone-scrollbar space-y-2.5 overflow-y-auto"
          >
            {Array.from({ length: skeletonCount }, (_, idx) => (
              <div
                key={`mobile-skel-${idx}`}
                data-slot="card"
                data-tone-loading="true"
                className="tone-card space-y-2.5 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2">
                  <ToneSkeleton className="h-4 w-2/5 rounded-[var(--tone-radius-sm)]" />
                  <ToneSkeleton className="h-3.5 w-10 rounded-[var(--tone-radius-sm)]" />
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                  <div className="space-y-1">
                    <ToneSkeleton className="h-2.5 w-12 rounded-[var(--tone-radius-sm)]" />
                    <ToneSkeleton className="h-3.5 w-20 rounded-[var(--tone-radius-sm)]" />
                  </div>
                  <div className="space-y-1">
                    <ToneSkeleton className="h-2.5 w-14 rounded-[var(--tone-radius-sm)]" />
                    <ToneSkeleton className="h-3.5 w-16 rounded-[var(--tone-radius-sm)]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div
            data-slot="card"
            style={{ height }}
            aria-busy="true"
            className="tone-card tone-scrollbar relative w-full overflow-auto"
          >
            <div style={{ width: Math.max(totalTableWidth, 100), minWidth: "100%" }}>
              <div className="sticky top-0 z-[var(--tone-z-sticky)] flex border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[inset_0_-1px_0_var(--tone-border)]">
                {visibleLeafColumns.map((col) => {
                  const meta = columnMetaMap.get(col.id);
                  const pinned = col.getIsPinned();
                  const isLastLeftPin =
                    pinned === "start" &&
                    effectiveColumnPinning.start[effectiveColumnPinning.start.length - 1] ===
                      col.id;
                  const isFirstRightPin =
                    pinned === "end" && effectiveColumnPinning.end[0] === col.id;
                  return (
                    <div
                      key={`skel-hdr-${col.id}`}
                      style={{
                        width: col.getSize(),
                        flex: `0 0 ${col.getSize()}px`,
                        position: pinned ? "sticky" : "relative",
                        insetInlineStart: pinned === "start" ? col.getStart("start") : undefined,
                        insetInlineEnd: pinned === "end" ? col.getAfter("end") : undefined,
                        zIndex: pinned ? 3 : 1,
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className={toneCn(
                        "flex items-center bg-[var(--tone-bg-subtle)] px-3 font-medium text-[var(--tone-ink-secondary)]",
                        headerHeightClass,
                        isUtilityColId(col.id) && "justify-center px-0",
                        meta?.align === "right" && "justify-end",
                        meta?.align === "center" && "justify-center",
                        isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]",
                        isFirstRightPin && "border-s border-s-[var(--tone-border-strong)]"
                      )}
                    >
                      <span className="truncate">
                        {isUtilityColId(col.id) ? null : meta?.header}
                      </span>
                    </div>
                  );
                })}
              </div>

              {Array.from({ length: skeletonCount }, (_, rIdx) => (
                <div
                  key={`skel-row-${rIdx}`}
                  data-tone-loading="true"
                  style={{ height: rowHeight }}
                  className="flex border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-card)]"
                >
                  {visibleLeafColumns.map((col, cIdx) => {
                    const meta = columnMetaMap.get(col.id);
                    const pinned = col.getIsPinned();
                    const isLastLeftPin =
                      pinned === "start" &&
                      effectiveColumnPinning.start[effectiveColumnPinning.start.length - 1] ===
                        col.id;
                    const isFirstRightPin =
                      pinned === "end" && effectiveColumnPinning.end[0] === col.id;
                    const widthClass =
                      (rIdx + cIdx) % 3 === 0
                        ? "w-3/5"
                        : (rIdx + cIdx) % 3 === 1
                          ? "w-4/5"
                          : "w-1/2";

                    return (
                      <div
                        key={`skel-cell-${rIdx}-${col.id}`}
                        style={{
                          width: col.getSize(),
                          flex: `0 0 ${col.getSize()}px`,
                          position: pinned ? "sticky" : "relative",
                          insetInlineStart: pinned === "start" ? col.getStart("start") : undefined,
                          insetInlineEnd: pinned === "end" ? col.getAfter("end") : undefined,
                          zIndex: pinned ? 2 : 0,
                        }}
                        className={toneCn(
                          "flex items-center px-3",
                          pinned && "bg-[var(--tone-bg-card)]",
                          isUtilityColId(col.id) && "justify-center px-0",
                          meta?.align === "right" && "justify-end",
                          meta?.align === "center" && "justify-center",
                          isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]",
                          isFirstRightPin && "border-s border-s-[var(--tone-border-strong)]"
                        )}
                      >
                        {isUtilityColId(col.id) ? (
                          <ToneSkeleton className="h-4 w-4 rounded-[var(--tone-radius-sm)]" />
                        ) : (
                          <ToneSkeleton
                            className={toneCn("h-3.5 rounded-[var(--tone-radius-sm)]", widthClass)}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        )
      ) : rows.length === 0 ? (
        /* Empty State */
        <div
          data-slot="card"
          style={{ minHeight: Math.min(height, 260) }}
          className="tone-card flex flex-col items-center justify-center gap-3 p-6"
        >
          <ToneEmptyState
            illustration={hasAnyFilter ? "search" : "empty"}
            title={
              emptyTitle ??
              (hasAnyFilter
                ? isZh
                  ? "未找到匹配记录"
                  : "No matching rows"
                : isZh
                  ? "暂无数据"
                  : "No data")
            }
            description={emptyDescription}
            className="bg-transparent"
          />
          {hasAnyFilter && (
            <ToneButton
              variant="secondary"
              size="sm"
              onClick={() => {
                globalComposingRef.current = false;
                setGlobalFilterDraft(null);
                setGlobalFilter("");
                setColumnFilters([]);
              }}
            >
              {isZh ? "重置筛选" : "Reset filters"}
            </ToneButton>
          )}
        </div>
      ) : isMobile ? (
        /* Mobile < 768px Virtualized Card List Fallback */
        <div ref={scrollContainerRef} style={{ height }} className="tone-scrollbar overflow-y-auto">
          {selectable && rows.length > 0 && (
            <div className="mb-2.5 flex items-center justify-between px-1">
              <ToneCheckbox
                label={isZh ? "全选当前结果" : "Select all results"}
                checked={
                  allFilteredSelected ? true : someFilteredSelected ? "indeterminate" : false
                }
                onCheckedChange={handleToggleAllFiltered}
              />
              {validSelectedIds.length > 0 && (
                <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                  {validSelectedIds.length} {isZh ? "已选" : "selected"}
                </span>
              )}
            </div>
          )}
          <div style={{ height: totalVirtualSize, position: "relative", width: "100%" }}>
            {virtualItems.map((vRow) => {
              const row = rows[vRow.index];
              if (!row) return null;
              const isSelected = selectedIdSet.has(row.id);
              const isExpanded = hasSubRows && expandedIds.has(row.id);
              const visibleCols = visibleDataColumns.filter((c) => !c.hideOnMobile);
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
                    insetInlineStart: 0,
                    width: "100%",
                    transform: `translate3d(0, ${vRow.start}px, 0)`,
                  }}
                  className="pb-2.5"
                >
                  {mobileCardRender ? (
                    mobileCardRender(row.original, vRow.index)
                  ) : (
                    <div
                      data-slot="card"
                      role={onRowClick ? "button" : undefined}
                      tabIndex={onRowClick ? 0 : undefined}
                      onClick={() => onRowClick?.(row.original)}
                      onKeyDown={
                        onRowClick
                          ? (e) => {
                              if (e.target !== e.currentTarget || isImeComposing(e)) return;
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                onRowClick(row.original);
                              }
                            }
                          : undefined
                      }
                      className={toneCn(
                        "tone-card tone-focus p-3.5 transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
                        isSelected && "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)]",
                        onRowClick &&
                          "tone-hover-card cursor-pointer active:bg-[var(--tone-bg-hover)]"
                      )}
                    >
                      {(primaryCol || selectable || hasSubRows) && (
                        <div className="mb-2 flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2">
                          <div className="flex min-w-0 items-center gap-2">
                            {selectable && (
                              <span onClick={(e) => e.stopPropagation()} className="inline-flex">
                                <ToneCheckbox
                                  checked={isSelected}
                                  ariaLabel={
                                    isZh
                                      ? `选择第 ${vRow.index + 1} 行`
                                      : `Select row ${vRow.index + 1}`
                                  }
                                  onCheckedChange={(checked) => toggleRowSelection(row.id, checked)}
                                />
                              </span>
                            )}
                            {primaryCol &&
                              (() => {
                                const primaryRaw = primaryCol.accessorFn
                                  ? primaryCol.accessorFn(row.original, vRow.index)
                                  : primaryCol.accessorKey
                                    ? row.original[primaryCol.accessorKey]
                                    : row.original[primaryCol.id];
                                return (
                                  <span
                                    style={{ fontSize: "var(--tone-text-caption)" }}
                                    className="truncate font-semibold text-[var(--tone-ink)]"
                                  >
                                    {primaryCol.cell
                                      ? primaryCol.cell(row.original, primaryRaw)
                                      : stringifyGridValue(primaryRaw, "—")}
                                  </span>
                                );
                              })()}
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="tone-tabular font-sans text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                              #{vRow.index + 1}
                            </span>
                            {hasSubRows && (
                              <button
                                type="button"
                                aria-expanded={isExpanded}
                                aria-label={isZh ? "展开详情" : "Toggle details"}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleRowExpanded(row.id);
                                }}
                                className="tone-focus tone-pressable tone-press-icon tone-tap-highlight-none -my-2 -me-1.5 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                              >
                                <ChevronRight
                                  size={14}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                  data-state={isExpanded ? "open" : "closed"}
                                  data-tone-chevron="quarter"
                                  className="tone-chevron tone-rtl-flip"
                                />
                              </button>
                            )}
                          </div>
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
                              <div className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                                {col.header}
                              </div>
                              <div
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className={toneCn(
                                  "truncate text-[var(--tone-ink-secondary)]",
                                  col.numeric && "tone-tabular font-sans"
                                )}
                              >
                                {col.cell
                                  ? col.cell(row.original, raw)
                                  : stringifyGridValue(raw, "—")}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      {isExpanded && renderSubRow && (
                        <motion.div
                          initial={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
                            motionMode
                          )}
                          onClick={(e) => e.stopPropagation()}
                          className="mt-2.5 border-t border-[var(--tone-border-subtle)] pt-2.5 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)]"
                        >
                          {renderSubRow(row.original)}
                        </motion.div>
                      )}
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
          data-slot="card"
          style={{ height }}
          className="tone-card tone-scrollbar relative w-full overflow-auto"
        >
          <div
            role="grid"
            aria-rowcount={rows.length + 1 + (hasFooter ? 1 : 0)}
            aria-colcount={visibleLeafColumns.length}
            aria-multiselectable={selectable ? true : undefined}
            style={{ width: Math.max(totalTableWidth, 100), minWidth: "100%" }}
          >
            {/* Sticky Header Row */}
            <div
              role="rowgroup"
              className="sticky top-0 z-[var(--tone-z-sticky)] border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] shadow-[inset_0_-1px_0_var(--tone-border)]"
            >
              {table.getHeaderGroups().map((headerGroup) => (
                <div key={headerGroup.id} role="row" aria-rowindex={1} className="flex w-full">
                  {headerGroup.headers.map((header) => {
                    const col = header.column;
                    const meta = columnMetaMap.get(col.id);
                    const pinned = col.getIsPinned();
                    const isLastLeftPin =
                      pinned === "start" &&
                      effectiveColumnPinning.start[effectiveColumnPinning.start.length - 1] ===
                        col.id;
                    const isFirstRightPin =
                      pinned === "end" && effectiveColumnPinning.end[0] === col.id;

                    if (col.id === SELECT_COL_ID) {
                      return (
                        <div
                          key={header.id}
                          role="columnheader"
                          style={{
                            width: header.getSize(),
                            flex: `0 0 ${header.getSize()}px`,
                            position: pinned ? "sticky" : "relative",
                            insetInlineStart:
                              pinned === "start" ? col.getStart("start") : undefined,
                            zIndex: pinned ? 3 : 1,
                          }}
                          className={toneCn(
                            "flex items-center justify-center bg-[var(--tone-bg-subtle)] select-none",
                            headerHeightClass,
                            isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]"
                          )}
                        >
                          <ToneCheckbox
                            checked={
                              allFilteredSelected
                                ? true
                                : someFilteredSelected
                                  ? "indeterminate"
                                  : false
                            }
                            ariaLabel={isZh ? "全选当前行" : "Select all rows"}
                            onCheckedChange={handleToggleAllFiltered}
                          />
                        </div>
                      );
                    }

                    if (col.id === EXPAND_COL_ID) {
                      return (
                        <div
                          key={header.id}
                          role="columnheader"
                          aria-label={isZh ? "展开操作" : "Expand"}
                          style={{
                            width: header.getSize(),
                            flex: `0 0 ${header.getSize()}px`,
                            position: pinned ? "sticky" : "relative",
                            insetInlineStart:
                              pinned === "start" ? col.getStart("start") : undefined,
                            zIndex: pinned ? 3 : 1,
                          }}
                          className={toneCn(
                            "flex items-center justify-center bg-[var(--tone-bg-subtle)] select-none",
                            headerHeightClass,
                            isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]"
                          )}
                        />
                      );
                    }

                    const sorted = col.getIsSorted();
                    const canSort = col.getCanSort();
                    const canResize = col.getCanResize();
                    const canPin = col.getCanPin();
                    const canFilter = col.getCanFilter();
                    const isColFiltered = col.getIsFiltered();
                    const colTextLabel = meta ? getColumnTextLabel(meta) : col.id;
                    const rawFilterVal = col.getFilterValue();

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
                          insetInlineStart: pinned === "start" ? col.getStart("start") : undefined,
                          insetInlineEnd: pinned === "end" ? col.getAfter("end") : undefined,
                          zIndex: pinned ? 3 : 1,
                        }}
                        className={toneCn(
                          "group/hdr flex items-center gap-1 bg-[var(--tone-bg-subtle)] px-3 select-none",
                          headerHeightClass,
                          isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]",
                          isFirstRightPin && "border-s border-s-[var(--tone-border-strong)]"
                        )}
                      >
                        <button
                          type="button"
                          disabled={!canSort}
                          onClick={canSort ? col.getToggleSortingHandler() : undefined}
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className={toneCn(
                            "tone-focus flex min-w-0 flex-1 items-center gap-1 rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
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
                            <span className="shrink-0 text-[var(--tone-ink-muted)]">
                              {sorted === "asc" || sorted === "desc" ? (
                                <ArrowUp
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                  data-state={sorted === "desc" ? "open" : "closed"}
                                  className="tone-chevron text-[var(--tone-ink)]"
                                />
                              ) : (
                                <ArrowUpDown
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                  className="text-[var(--tone-ink-muted)]"
                                />
                              )}
                            </span>
                          )}
                        </button>

                        {/* Per-Column Filter Popover */}
                        {canFilter && (
                          <TonePopover
                            side="bottom"
                            align={meta?.align === "right" ? "end" : "start"}
                            className="w-56 p-2.5"
                            trigger={
                              <button
                                type="button"
                                data-slot="grid-col-action"
                                aria-label={
                                  isZh ? `筛选列 ${colTextLabel}` : `Filter column ${colTextLabel}`
                                }
                                title={isZh ? `筛选 ${colTextLabel}` : `Filter ${colTextLabel}`}
                                className={toneCn(
                                  "tone-focus tone-touch-target relative inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-opacity duration-[var(--tone-dur-micro)]",
                                  isColFiltered
                                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-accent-ink)] opacity-100"
                                    : "text-[var(--tone-ink-faint)] opacity-0 hover:text-[var(--tone-ink)] group-hover/hdr:opacity-100 focus-visible:opacity-100 [@media(hover:none),(pointer:coarse)]:opacity-100"
                                )}
                              >
                                <Filter
                                  size={11}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>
                            }
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                                <span className="truncate">{colTextLabel}</span>
                                {isColFiltered && (
                                  <button
                                    type="button"
                                    onClick={() => col.setFilterValue(undefined)}
                                    className="tone-focus tone-touch-target shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-accent-ink)] hover:underline"
                                  >
                                    {isZh ? "清除" : "Clear"}
                                  </button>
                                )}
                              </div>
                              {meta?.filterOptions && meta.filterOptions.length > 0 ? (
                                <div className="max-h-48 space-y-0.5 overflow-y-auto">
                                  {meta.filterOptions.map((opt) => {
                                    const selectedList = Array.isArray(rawFilterVal)
                                      ? (rawFilterVal as string[])
                                      : [];
                                    const isChecked = selectedList.includes(opt.value);
                                    return (
                                      <div
                                        key={opt.value}
                                        className="rounded-[var(--tone-radius-sm)] px-1.5 py-1 hover:bg-[var(--tone-bg-hover)]"
                                      >
                                        <ToneCheckbox
                                          label={opt.label}
                                          checked={isChecked}
                                          onCheckedChange={(checked) => {
                                            const next = checked
                                              ? [...selectedList, opt.value]
                                              : selectedList.filter((v) => v !== opt.value);
                                            col.setFilterValue(next.length > 0 ? next : undefined);
                                          }}
                                        />
                                      </div>
                                    );
                                  })}
                                </div>
                              ) : (
                                <ToneInput
                                  size="sm"
                                  autoFocus
                                  value={typeof rawFilterVal === "string" ? rawFilterVal : ""}
                                  onChange={(e) => col.setFilterValue(e.target.value || undefined)}
                                  onKeyDown={(e) => {
                                    if (isImeComposing(e)) e.stopPropagation();
                                  }}
                                  placeholder={
                                    isZh ? `筛选 ${colTextLabel}...` : `Filter ${colTextLabel}...`
                                  }
                                />
                              )}
                            </div>
                          </TonePopover>
                        )}

                        {canPin && (
                          <button
                            type="button"
                            data-slot="grid-col-action"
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
                              "tone-focus tone-touch-target inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-opacity duration-[var(--tone-dur-micro)]",
                              pinned
                                ? "text-[var(--tone-accent-ink)] opacity-100"
                                : "text-[var(--tone-ink-faint)] opacity-0 hover:text-[var(--tone-ink)] group-hover/hdr:opacity-100 focus-visible:opacity-100 [@media(hover:none),(pointer:coarse)]:opacity-100"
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
                            tabIndex={0}
                            aria-orientation="vertical"
                            aria-valuenow={Math.round(col.getSize())}
                            aria-valuemin={col.columnDef.minSize ?? 84}
                            aria-valuemax={col.columnDef.maxSize ?? 520}
                            aria-label={
                              isZh
                                ? `调整列 ${colTextLabel} 宽度（方向键调整，双击重置）`
                                : `Resize column ${colTextLabel} (arrow keys to resize, double-click to reset)`
                            }
                            onMouseDown={header.getResizeHandler()}
                            onTouchStart={header.getResizeHandler()}
                            onDoubleClick={() => col.resetSize()}
                            onKeyDown={(e) => {
                              if (isImeComposing(e)) return;
                              const minS = col.columnDef.minSize ?? 84;
                              const maxS = col.columnDef.maxSize ?? 520;
                              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                                e.preventDefault();
                                const delta =
                                  (e.shiftKey ? 32 : 16) * (e.key === "ArrowRight" ? 1 : -1);
                                const nextSize = Math.max(
                                  minS,
                                  Math.min(maxS, col.getSize() + delta)
                                );
                                setColumnSizing((prev) => ({ ...prev, [col.id]: nextSize }));
                              } else if (e.key === "Home" || e.key === "0") {
                                e.preventDefault();
                                col.resetSize();
                              }
                            }}
                            className={toneCn(
                              "tone-focus absolute top-0 end-0 h-full w-2 cursor-col-resize touch-none select-none",
                              "after:absolute after:inset-y-1.5 after:end-0 after:w-[2px] after:rounded-[var(--tone-radius-pill)] after:transition-colors after:duration-[var(--tone-dur-micro)]",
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
                const isSelected = selectedIdSet.has(row.id);
                const isExpanded = hasSubRows && expandedIds.has(row.id);

                const rowCells = row.getVisibleCells().map((cell) => {
                  const col = cell.column;
                  const meta = columnMetaMap.get(col.id);
                  const pinned = col.getIsPinned();
                  const isLastLeftPin =
                    pinned === "start" &&
                    effectiveColumnPinning.start[effectiveColumnPinning.start.length - 1] ===
                      col.id;
                  const isFirstRightPin =
                    pinned === "end" && effectiveColumnPinning.end[0] === col.id;

                  const pinnedBgClass = pinned
                    ? isSelected
                      ? "bg-[var(--tone-bg-card)] bg-[image:linear-gradient(var(--tone-bg-selected),var(--tone-bg-selected))]"
                      : "bg-[var(--tone-bg-card)] group-hover/row:bg-[image:linear-gradient(var(--tone-bg-hover),var(--tone-bg-hover))]"
                    : undefined;

                  if (col.id === SELECT_COL_ID) {
                    return (
                      <div
                        key={cell.id}
                        role="gridcell"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          width: col.getSize(),
                          flex: `0 0 ${col.getSize()}px`,
                          position: pinned ? "sticky" : "relative",
                          insetInlineStart: pinned === "start" ? col.getStart("start") : undefined,
                          zIndex: pinned ? 2 : 0,
                        }}
                        className={toneCn(
                          "flex items-center justify-center",
                          pinnedBgClass,
                          isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]"
                        )}
                      >
                        <ToneCheckbox
                          checked={isSelected}
                          ariaLabel={
                            isZh ? `选择第 ${vRow.index + 1} 行` : `Select row ${vRow.index + 1}`
                          }
                          onCheckedChange={(checked) => toggleRowSelection(row.id, checked)}
                        />
                      </div>
                    );
                  }

                  if (col.id === EXPAND_COL_ID) {
                    return (
                      <div
                        key={cell.id}
                        role="gridcell"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          width: col.getSize(),
                          flex: `0 0 ${col.getSize()}px`,
                          position: pinned ? "sticky" : "relative",
                          insetInlineStart: pinned === "start" ? col.getStart("start") : undefined,
                          zIndex: pinned ? 2 : 0,
                        }}
                        className={toneCn(
                          "flex items-center justify-center",
                          pinnedBgClass,
                          isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]"
                        )}
                      >
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-label={isZh ? "展开或收起子行" : "Toggle sub-row"}
                          onClick={() => toggleRowExpanded(row.id)}
                          className="tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          <ChevronRight
                            size={13}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            data-state={isExpanded ? "open" : "closed"}
                            data-tone-chevron="quarter"
                            className={toneCn(
                              "tone-chevron tone-rtl-flip",
                              isExpanded && "text-[var(--tone-ink)]"
                            )}
                          />
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={cell.id}
                      role="gridcell"
                      style={{
                        width: col.getSize(),
                        flex: `0 0 ${col.getSize()}px`,
                        position: pinned ? "sticky" : "relative",
                        insetInlineStart: pinned === "start" ? col.getStart("start") : undefined,
                        insetInlineEnd: pinned === "end" ? col.getAfter("end") : undefined,
                        zIndex: pinned ? 2 : 0,
                        fontSize: "var(--tone-text-caption)",
                      }}
                      className={toneCn(
                        "flex items-center overflow-hidden px-3 text-[var(--tone-ink)]",
                        pinnedBgClass,
                        meta?.numeric && "tone-tabular font-sans",
                        meta?.align === "right" && "justify-end text-end",
                        meta?.align === "center" && "justify-center text-center",
                        isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]",
                        isFirstRightPin && "border-s border-s-[var(--tone-border-strong)]"
                      )}
                    >
                      <span className="truncate">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </span>
                    </div>
                  );
                });

                if (hasSubRows) {
                  return (
                    <div
                      key={row.id}
                      role="presentation"
                      data-index={vRow.index}
                      ref={rowVirtualizer.measureElement}
                      style={{
                        position: "absolute",
                        top: 0,
                        insetInlineStart: 0,
                        width: "100%",
                        transform: `translate3d(0, ${vRow.start}px, 0)`,
                      }}
                      className="border-b border-[var(--tone-border-subtle)]"
                    >
                      <div
                        role="row"
                        data-tone-grid-row-index={vRow.index}
                        tabIndex={vRow.index === clampedFocusedRowIdx ? 0 : -1}
                        aria-rowindex={vRow.index + 2}
                        aria-selected={selectable ? isSelected : undefined}
                        onFocus={() => setFocusedRowIdx(vRow.index)}
                        onKeyDown={(e) => handleGridRowKeyDown(e, vRow.index, row)}
                        onClick={() => {
                          setFocusedRowIdx(vRow.index);
                          onRowClick?.(row.original);
                        }}
                        style={{ height: rowHeight }}
                        className={toneCn(
                          "tone-focus group/row flex transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
                          isSelected
                            ? "bg-[var(--tone-bg-selected)]"
                            : "bg-[var(--tone-bg-card)] hover:bg-[var(--tone-bg-hover)]",
                          onRowClick && "cursor-pointer"
                        )}
                      >
                        {rowCells}
                      </div>
                      {isExpanded && renderSubRow && (
                        <motion.div
                          role="row"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
                            motionMode
                          )}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div
                            role="gridcell"
                            aria-colspan={visibleLeafColumns.length}
                            className="w-full border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)]"
                          >
                            {renderSubRow(row.original)}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                }

                return (
                  <div
                    key={row.id}
                    role="row"
                    data-tone-grid-row-index={vRow.index}
                    tabIndex={vRow.index === clampedFocusedRowIdx ? 0 : -1}
                    aria-rowindex={vRow.index + 2}
                    aria-selected={selectable ? isSelected : undefined}
                    onFocus={() => setFocusedRowIdx(vRow.index)}
                    onKeyDown={(e) => handleGridRowKeyDown(e, vRow.index, row)}
                    onClick={() => {
                      setFocusedRowIdx(vRow.index);
                      onRowClick?.(row.original);
                    }}
                    style={{
                      position: "absolute",
                      top: 0,
                      insetInlineStart: 0,
                      width: "100%",
                      height: vRow.size,
                      transform: `translate3d(0, ${vRow.start}px, 0)`,
                    }}
                    className={toneCn(
                      "tone-focus group/row flex border-b border-[var(--tone-border-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
                      isSelected
                        ? "bg-[var(--tone-bg-selected)]"
                        : "bg-[var(--tone-bg-card)] hover:bg-[var(--tone-bg-hover)]",
                      onRowClick && "cursor-pointer"
                    )}
                  >
                    {rowCells}
                  </div>
                );
              })}
            </div>

            {/* Sticky Summary Footer Row */}
            {hasFooter && (
              <div
                role="rowgroup"
                className="sticky bottom-0 z-[var(--tone-z-sticky)] border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
              >
                <div role="row" aria-rowindex={rows.length + 2} className="flex h-9 w-full">
                  {visibleLeafColumns.map((col) => {
                    const meta = columnMetaMap.get(col.id);
                    const pinned = col.getIsPinned();
                    const isLastLeftPin =
                      pinned === "start" &&
                      effectiveColumnPinning.start[effectiveColumnPinning.start.length - 1] ===
                        col.id;
                    const isFirstRightPin =
                      pinned === "end" && effectiveColumnPinning.end[0] === col.id;

                    const footerContent =
                      meta?.footer !== undefined
                        ? typeof meta.footer === "function"
                          ? meta.footer(filteredOriginals)
                          : meta.footer
                        : null;

                    return (
                      <div
                        key={`footer-${col.id}`}
                        role="gridcell"
                        style={{
                          width: col.getSize(),
                          flex: `0 0 ${col.getSize()}px`,
                          position: pinned ? "sticky" : "relative",
                          insetInlineStart: pinned === "start" ? col.getStart("start") : undefined,
                          insetInlineEnd: pinned === "end" ? col.getAfter("end") : undefined,
                          zIndex: pinned ? 3 : 1,
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className={toneCn(
                          "flex items-center overflow-hidden bg-[var(--tone-bg-subtle)] px-3 font-semibold text-[var(--tone-ink)]",
                          isUtilityColId(col.id) && "justify-center px-0",
                          meta?.numeric && "tone-tabular font-sans",
                          meta?.align === "right" && "justify-end text-end",
                          meta?.align === "center" && "justify-center text-center",
                          isLastLeftPin && "border-e border-e-[var(--tone-border-strong)]",
                          isFirstRightPin && "border-s border-s-[var(--tone-border-strong)]"
                        )}
                      >
                        <span className="truncate">{footerContent}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Multi-Select Floating Action Bar */}
      {selectable && (
        <div
          className={toneCn(
            "pointer-events-none absolute inset-x-0 z-[var(--tone-z-dock)] flex justify-center px-3",
            hasFooter && !isMobile && !loading && rows.length > 0 ? "bottom-11" : "bottom-3"
          )}
        >
          <div className="pointer-events-auto">
            <ToneFloatingBar
              open={validSelectedIds.length > 0}
              count={validSelectedIds.length}
              label={isZh ? "项已选" : "selected"}
              locale={activeLocale}
              position="inline"
              onClear={clearSelection}
            >
              {bulkActions?.(validSelectedIds, clearSelection)}
            </ToneFloatingBar>
          </div>
        </div>
      )}
    </div>
  );
}
