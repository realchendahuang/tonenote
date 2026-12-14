import { createToneStore, isElementDisabled } from "../store.ts";

export interface GridCoord {
  row: number;
  col: number;
}

export type GridMoveDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "row-start"
  | "row-end"
  | "grid-start"
  | "grid-end"
  | "col-start"
  | "col-end";

export interface GridFocusOptions {
  /** Number of rows in the 2D grid. */
  rows: number;
  /** Number of columns in the 2D grid. */
  cols: number;
  /** Initial active cell coordinate (defaults to first enabled cell). */
  initialCoord?: GridCoord | null;
  /** Optional predicate identifying disabled cells to skip. */
  isCellDisabled?: (coord: GridCoord) => boolean;
  /** Wrap around vertically at top/bottom edges (default: false). */
  loopRows?: boolean;
  /** Wrap around horizontally within a row (default: false). */
  loopCols?: boolean;
  /** Wrap horizontal navigation across rows (calendar mode, default: false). */
  wrapRowOnHorizontalEdge?: boolean;
  /** Focus registered DOM cell when navigating (default: true). */
  focusOnMove?: boolean;
  /** Fired whenever the active grid cell changes. */
  onActiveChange?: (coord: GridCoord | null) => void;
}

interface GridFocusStoreState extends Record<string, unknown> {
  activeRow: number;
  activeCol: number;
  hasActive: boolean;
}

export interface GridCellProps {
  tabIndex: 0 | -1;
  "data-row": number;
  "data-col": number;
  "data-highlighted"?: "true";
  "data-disabled"?: "true";
  "aria-disabled"?: "true";
  onFocus: () => void;
  onKeyDown: (event: KeyboardEvent) => void;
}

export interface GridFocusBehavior {
  getActiveCoord: () => GridCoord | null;
  setActiveCoord: (coord: GridCoord | null, opts?: { focus?: boolean }) => GridCoord | null;
  setDimensions: (rows: number, cols: number) => GridCoord | null;
  getDimensions: () => { rows: number; cols: number };
  registerCell: (row: number, col: number, element: HTMLElement | null) => () => void;
  getCellElement: (row: number, col: number) => HTMLElement | null;
  move: (direction: GridMoveDirection, opts?: { focus?: boolean }) => GridCoord | null;
  handleKeyDown: (event: KeyboardEvent, opts?: { focus?: boolean }) => boolean;
  getCellProps: (row: number, col: number) => GridCellProps;
  subscribe: (listener: (coord: GridCoord | null) => void) => () => void;
  destroy: () => void;
}

function cellKey(row: number, col: number): string {
  return `${row}:${col}`;
}

/**
 * Atomic 2D grid focus manager for tables, data grids, color palettes, and calendars:
 * Supports ArrowUp/Down/Left/Right, Home/End (row start/end), Ctrl/Meta+Home/End
 * (grid start/end), PageUp/PageDown (column start/end), single Tab stop management,
 * and skipping disabled cells.
 */
export function createGridFocus(options: GridFocusOptions): GridFocusBehavior {
  let rows = Math.max(0, options.rows);
  let cols = Math.max(0, options.cols);
  const loopRows = options.loopRows ?? false;
  const loopCols = options.loopCols ?? false;
  const wrapRowOnHorizontalEdge = options.wrapRowOnHorizontalEdge ?? false;
  const focusOnMove = options.focusOnMove ?? true;
  const elements = new Map<string, HTMLElement>();

  function isInBounds(row: number, col: number): boolean {
    return row >= 0 && row < rows && col >= 0 && col < cols;
  }

  function isDisabled(row: number, col: number): boolean {
    if (!isInBounds(row, col)) return true;
    if (options.isCellDisabled?.({ row, col })) return true;
    const el = elements.get(cellKey(row, col));
    if (el && isElementDisabled(el)) return true;
    return false;
  }

  function findFirstEnabled(): GridCoord | null {
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        if (!isDisabled(r, c)) return { row: r, col: c };
      }
    }
    return null;
  }

  function findLastEnabled(): GridCoord | null {
    for (let r = rows - 1; r >= 0; r -= 1) {
      for (let c = cols - 1; c >= 0; c -= 1) {
        if (!isDisabled(r, c)) return { row: r, col: c };
      }
    }
    return null;
  }

  function resolveInitial(): GridCoord | null {
    if (
      options.initialCoord &&
      isInBounds(options.initialCoord.row, options.initialCoord.col) &&
      !isDisabled(options.initialCoord.row, options.initialCoord.col)
    ) {
      return { row: options.initialCoord.row, col: options.initialCoord.col };
    }
    return findFirstEnabled();
  }

  const initial = resolveInitial();
  const store = createToneStore<GridFocusStoreState>({
    activeRow: initial?.row ?? -1,
    activeCol: initial?.col ?? -1,
    hasActive: initial !== null,
  });

  function readActive(): GridCoord | null {
    const state = store.get();
    return state.hasActive ? { row: state.activeRow, col: state.activeCol } : null;
  }

  function syncDomTabIndices(active: GridCoord | null): void {
    const tabStop = active ?? findFirstEnabled();
    for (const [key, el] of elements.entries()) {
      const [rStr, cStr] = key.split(":");
      const r = Number(rStr);
      const c = Number(cStr);
      const disabled = isDisabled(r, c);
      const isTabStop = Boolean(tabStop && !disabled && tabStop.row === r && tabStop.col === c);
      el.tabIndex = isTabStop ? 0 : -1;
      el.setAttribute("tabindex", isTabStop ? "0" : "-1");
    }
  }

  function focusCell(coord: GridCoord | null): void {
    if (!coord) return;
    const el = elements.get(cellKey(coord.row, coord.col));
    if (el && el.isConnected && !isElementDisabled(el)) {
      el.focus();
    }
  }

  function commitActive(next: GridCoord | null, shouldFocus: boolean): GridCoord | null {
    const prev = readActive();
    const changed =
      (prev === null) !== (next === null) ||
      (prev !== null && next !== null && (prev.row !== next.row || prev.col !== next.col));

    if (changed) {
      store.set({
        activeRow: next?.row ?? -1,
        activeCol: next?.col ?? -1,
        hasActive: next !== null,
      });
      options.onActiveChange?.(next);
    }
    syncDomTabIndices(next);
    if (shouldFocus && next) {
      focusCell(next);
    }
    return next;
  }

  function stepHorizontal(current: GridCoord, delta: 1 | -1): GridCoord | null {
    if (rows === 0 || cols === 0) return null;

    if (wrapRowOnHorizontalEdge) {
      const total = rows * cols;
      const startLinear = current.row * cols + current.col;
      for (let step = 1; step <= total; step += 1) {
        const raw = startLinear + delta * step;
        if (!loopRows && (raw < 0 || raw >= total)) {
          return current;
        }
        const wrapped = ((raw % total) + total) % total;
        const nextRow = Math.floor(wrapped / cols);
        const nextCol = wrapped % cols;
        if (!isDisabled(nextRow, nextCol)) {
          return { row: nextRow, col: nextCol };
        }
      }
      return current;
    }

    for (let step = 1; step <= cols; step += 1) {
      const rawCol = current.col + delta * step;
      if (!loopCols && (rawCol < 0 || rawCol >= cols)) {
        return current;
      }
      const nextCol = ((rawCol % cols) + cols) % cols;
      if (!isDisabled(current.row, nextCol)) {
        return { row: current.row, col: nextCol };
      }
    }
    return current;
  }

  function stepVertical(current: GridCoord, delta: 1 | -1): GridCoord | null {
    if (rows === 0 || cols === 0) return null;

    for (let step = 1; step <= rows; step += 1) {
      const rawRow = current.row + delta * step;
      if (!loopRows && (rawRow < 0 || rawRow >= rows)) {
        return current;
      }
      const nextRow = ((rawRow % rows) + rows) % rows;
      if (!isDisabled(nextRow, current.col)) {
        return { row: nextRow, col: current.col };
      }
    }
    return current;
  }

  function findInRow(row: number, fromEnd: boolean): GridCoord | null {
    if (row < 0 || row >= rows) return null;
    if (fromEnd) {
      for (let c = cols - 1; c >= 0; c -= 1) {
        if (!isDisabled(row, c)) return { row, col: c };
      }
      return null;
    }
    for (let c = 0; c < cols; c += 1) {
      if (!isDisabled(row, c)) return { row, col: c };
    }
    return null;
  }

  function findInCol(col: number, fromEnd: boolean): GridCoord | null {
    if (col < 0 || col >= cols) return null;
    if (fromEnd) {
      for (let r = rows - 1; r >= 0; r -= 1) {
        if (!isDisabled(r, col)) return { row: r, col };
      }
      return null;
    }
    for (let r = 0; r < rows; r += 1) {
      if (!isDisabled(r, col)) return { row: r, col };
    }
    return null;
  }

  function move(direction: GridMoveDirection, opts?: { focus?: boolean }): GridCoord | null {
    const shouldFocus = opts?.focus ?? focusOnMove;
    const current = readActive() ?? findFirstEnabled();
    if (!current) return commitActive(null, false);

    let next: GridCoord | null = current;
    switch (direction) {
      case "right":
        next = stepHorizontal(current, 1);
        break;
      case "left":
        next = stepHorizontal(current, -1);
        break;
      case "down":
        next = stepVertical(current, 1);
        break;
      case "up":
        next = stepVertical(current, -1);
        break;
      case "row-start":
        next = findInRow(current.row, false) ?? current;
        break;
      case "row-end":
        next = findInRow(current.row, true) ?? current;
        break;
      case "grid-start":
        next = findFirstEnabled() ?? current;
        break;
      case "grid-end":
        next = findLastEnabled() ?? current;
        break;
      case "col-start":
        next = findInCol(current.col, false) ?? current;
        break;
      case "col-end":
        next = findInCol(current.col, true) ?? current;
        break;
    }
    return commitActive(next, shouldFocus);
  }

  function handleKeyDown(event: KeyboardEvent, opts?: { focus?: boolean }): boolean {
    const shouldFocus = opts?.focus ?? focusOnMove;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move("right", { focus: shouldFocus });
      return true;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move("left", { focus: shouldFocus });
      return true;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move("down", { focus: shouldFocus });
      return true;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      move("up", { focus: shouldFocus });
      return true;
    }
    if (event.key === "Home") {
      event.preventDefault();
      move(event.ctrlKey || event.metaKey ? "grid-start" : "row-start", { focus: shouldFocus });
      return true;
    }
    if (event.key === "End") {
      event.preventDefault();
      move(event.ctrlKey || event.metaKey ? "grid-end" : "row-end", { focus: shouldFocus });
      return true;
    }
    if (event.key === "PageUp") {
      event.preventDefault();
      move("col-start", { focus: shouldFocus });
      return true;
    }
    if (event.key === "PageDown") {
      event.preventDefault();
      move("col-end", { focus: shouldFocus });
      return true;
    }
    return false;
  }

  function setActiveCoord(coord: GridCoord | null, opts?: { focus?: boolean }): GridCoord | null {
    if (coord === null) return commitActive(null, false);
    if (!isInBounds(coord.row, coord.col) || isDisabled(coord.row, coord.col)) {
      return readActive();
    }
    return commitActive({ row: coord.row, col: coord.col }, opts?.focus ?? false);
  }

  function setDimensions(nextRows: number, nextCols: number): GridCoord | null {
    rows = Math.max(0, nextRows);
    cols = Math.max(0, nextCols);
    const current = readActive();
    if (current && isInBounds(current.row, current.col) && !isDisabled(current.row, current.col)) {
      syncDomTabIndices(current);
      return current;
    }
    return commitActive(findFirstEnabled(), false);
  }

  function registerCell(row: number, col: number, element: HTMLElement | null): () => void {
    const key = cellKey(row, col);
    if (element) {
      elements.set(key, element);
      syncDomTabIndices(readActive());
    } else {
      elements.delete(key);
    }
    return () => {
      if (elements.get(key) === element) {
        elements.delete(key);
      }
    };
  }

  function getCellProps(row: number, col: number): GridCellProps {
    const active = readActive();
    const tabStop = active ?? findFirstEnabled();
    const disabled = isDisabled(row, col);
    const isTabStop = Boolean(tabStop && !disabled && tabStop.row === row && tabStop.col === col);
    const isHighlighted = Boolean(active && !disabled && active.row === row && active.col === col);

    return {
      tabIndex: isTabStop ? 0 : -1,
      "data-row": row,
      "data-col": col,
      "data-highlighted": isHighlighted ? "true" : undefined,
      "data-disabled": disabled ? "true" : undefined,
      "aria-disabled": disabled ? "true" : undefined,
      onFocus: () => {
        if (!disabled) {
          setActiveCoord({ row, col }, { focus: false });
        }
      },
      onKeyDown: (event: KeyboardEvent) => {
        handleKeyDown(event);
      },
    };
  }

  return {
    getActiveCoord: readActive,
    setActiveCoord,
    setDimensions,
    getDimensions: () => ({ rows, cols }),
    registerCell,
    getCellElement: (row, col) => elements.get(cellKey(row, col)) ?? null,
    move,
    handleKeyDown,
    getCellProps,
    subscribe(listener) {
      return store.subscribe((next) =>
        listener(next.hasActive ? { row: next.activeRow, col: next.activeCol } : null)
      );
    },
    destroy() {
      elements.clear();
      store.destroy();
    },
  };
}
