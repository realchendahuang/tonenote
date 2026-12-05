"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneTableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  wrapperClassName?: string;
  bordered?: boolean;
}

/**
 * Lightweight semantic HTML table primitives with hairline dividers, tabular numerals, and responsive horizontal scroll.
 */
export const ToneTable = React.forwardRef<HTMLTableElement, ToneTableProps>(function ToneTable(
  { wrapperClassName = "", bordered = true, className = "", style, ...rest },
  ref
) {
  return (
    <div
      className={toneCn(
        "tone-scrollbar relative w-full min-w-0 overflow-x-auto bg-[var(--tone-bg-surface)]",
        bordered && "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]",
        wrapperClassName
      )}
    >
      <table
        ref={ref}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-tabular w-full caption-bottom border-collapse text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)]",
          className
        )}
        {...rest}
      />
    </div>
  );
});

ToneTable.displayName = "ToneTable";

export const ToneTableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(function ToneTableHeader({ className = "", ...rest }, ref) {
  return (
    <thead
      ref={ref}
      className={toneCn(
        "border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] [&_tr]:border-b-0",
        className
      )}
      {...rest}
    />
  );
});

ToneTableHeader.displayName = "ToneTableHeader";

export const ToneTableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(function ToneTableBody({ className = "", ...rest }, ref) {
  return (
    <tbody
      ref={ref}
      className={toneCn("divide-y divide-[var(--tone-border-subtle)]", className)}
      {...rest}
    />
  );
});

ToneTableBody.displayName = "ToneTableBody";

export const ToneTableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(function ToneTableFooter({ className = "", ...rest }, ref) {
  return (
    <tfoot
      ref={ref}
      className={toneCn(
        "border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-medium text-[var(--tone-ink)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableFooter.displayName = "ToneTableFooter";

export const ToneTableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(function ToneTableRow({ className = "", ...rest }, ref) {
  return (
    <tr
      ref={ref}
      className={toneCn(
        "transition-colors duration-[var(--tone-dur-instant)] hover:bg-[var(--tone-bg-hover)] data-[state=selected]:bg-[var(--tone-bg-selected)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableRow.displayName = "ToneTableRow";

export const ToneTableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(function ToneTableHead({ className = "", ...rest }, ref) {
  return (
    <th
      ref={ref}
      className={toneCn(
        "px-3.5 py-2.5 text-left align-middle text-[length:var(--tone-text-xs)] font-semibold tracking-[0.01em] whitespace-nowrap text-[var(--tone-ink-muted)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableHead.displayName = "ToneTableHead";

export const ToneTableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(function ToneTableCell({ className = "", ...rest }, ref) {
  return (
    <td
      ref={ref}
      className={toneCn(
        "px-3.5 py-[var(--tone-row-py)] align-middle text-[var(--tone-ink-secondary)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableCell.displayName = "ToneTableCell";

export const ToneTableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(function ToneTableCaption({ className = "", ...rest }, ref) {
  return (
    <caption
      ref={ref}
      className={toneCn(
        "py-2.5 text-center text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]",
        className
      )}
      {...rest}
    />
  );
});

ToneTableCaption.displayName = "ToneTableCaption";

export const Table = ToneTable;
export const TableHeader = ToneTableHeader;
export const TableBody = ToneTableBody;
export const TableFooter = ToneTableFooter;
export const TableRow = ToneTableRow;
export const TableHead = ToneTableHead;
export const TableCell = ToneTableCell;
export const TableCaption = ToneTableCaption;
export type TableProps = ToneTableProps;
