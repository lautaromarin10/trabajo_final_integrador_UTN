"use client";

import { Button } from "@globals/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@globals/components/ui/select";
import { OnChangeFn, PaginationState } from "@tanstack/react-table";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";

const PAGE_SIZE_OPTIONS = [10, 20, 30, 50];

interface PaginationProps {
  pageCount: number;
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  disabled?: boolean;
}

const Pagination = ({
  pageCount,
  pagination,
  onPaginationChange,
  disabled = false,
}: PaginationProps) => {
  const totalPages = Math.max(pageCount, 1);
  const currentPage = Math.min(pagination.pageIndex + 1, totalPages);
  const canPrevious = pagination.pageIndex > 0;
  const canNext = pagination.pageIndex < pageCount - 1;
  const pageSizeOptions = PAGE_SIZE_OPTIONS.includes(pagination.pageSize)
    ? PAGE_SIZE_OPTIONS
    : [...PAGE_SIZE_OPTIONS, pagination.pageSize].sort((a, b) => a - b);

  const setPageIndex = (pageIndex: number) => {
    onPaginationChange((current) => ({ ...current, pageIndex }));
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Filas por página</span>
        <Select
          value={String(pagination.pageSize)}
          onValueChange={(value) => {
            if (!value) return;
            const nextPageSize = Number(value);
            if (!Number.isNaN(nextPageSize)) {
              onPaginationChange((current) => ({
                ...current,
                pageSize: nextPageSize,
              }));
            }
          }}
          disabled={disabled}
        >
          <SelectTrigger size="sm" aria-label="Filas por página">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="start">
            <SelectGroup>
              {pageSizeOptions.map((pageSize) => (
                <SelectItem key={pageSize} value={String(pageSize)}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">
          Página {currentPage} de {totalPages}
        </span>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => setPageIndex(pagination.pageIndex - 1)}
            disabled={disabled || !canPrevious}
            aria-label="Página anterior"
          >
            <ChevronLeft />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={() => setPageIndex(pagination.pageIndex + 1)}
            disabled={disabled || !canNext}
            aria-label="Página siguiente"
          >
            <ChevronRight />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
