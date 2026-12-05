"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../portal";
import { ToneButton } from "./button";
import { ToneSelect } from "./select";

export function TonePagination({
  page,
  pageCount,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  totalItems,
  locale: localeProp,
  className = "",
}: {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: ReadonlyArray<number>;
  onPageSizeChange?: (size: number) => void;
  totalItems?: number;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const safeCount = Math.max(1, pageCount);
  const safePage = Math.min(Math.max(1, page), safeCount);

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--tone-ink-muted)] ${className}`}
    >
      <div className="flex items-center gap-2">
        {totalItems !== undefined && (
          <span className="tone-tabular">{isZh ? `共 ${totalItems} 条` : `${totalItems} rows`}</span>
        )}
        {pageSize !== undefined && pageSizeOptions && onPageSizeChange && (
          <div className="flex items-center gap-1.5">
            <span>{isZh ? "每页" : "Rows"}</span>
            <div className="w-[68px]">
              <ToneSelect
                size="sm"
                ariaLabel={isZh ? "每页条数" : "Rows per page"}
                value={String(pageSize)}
                onValueChange={(v) => onPageSizeChange(Number(v))}
                options={pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }))}
              />
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1.5">
        <span className="tone-tabular px-1.5 font-medium text-[var(--tone-ink)]">
          {safePage} / {safeCount}
        </span>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage <= 1}
          aria-label={isZh ? "首页" : "First page"}
          onClick={() => onPageChange(1)}
        >
          <ChevronsLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage <= 1}
          aria-label={isZh ? "上一页" : "Previous page"}
          onClick={() => onPageChange(safePage - 1)}
        >
          <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage >= safeCount}
          aria-label={isZh ? "下一页" : "Next page"}
          onClick={() => onPageChange(safePage + 1)}
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
        <ToneButton
          variant="outline"
          size="icon"
          disabled={safePage >= safeCount}
          aria-label={isZh ? "末页" : "Last page"}
          onClick={() => onPageChange(safeCount)}
        >
          <ChevronsRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </ToneButton>
      </div>
    </div>
  );
}

export const Pagination = TonePagination;
