"use client";

import DataGrid from "@/components/globals/DataGrid";
import DataTable from "@/components/globals/DataTable";
import Pagination from "@/components/globals/Pagination";
import SearchFilter, {
  type AppliedSearchFilter,
  type SearchFilterField,
} from "@/components/globals/SearchFilter";
import ViewSelector, { type View } from "@/components/globals/ViewSelector";
import type {
  ColumnDef,
  OnChangeFn,
  PaginationState,
} from "@tanstack/react-table";
import type { ComponentType } from "react";

interface DataListingProps<TData extends { id: string | number }> {
  title: string;
  filters: readonly SearchFilterField[];
  selectedFilters: AppliedSearchFilter[];
  onFiltersChange: (next: AppliedSearchFilter[]) => void;
  view: View;
  onViewChange: (view: View) => void;
  columns: ColumnDef<TData>[];
  Card: ComponentType<{ item: TData }>;
  data?: TData[];
  total?: number;
  isLoading?: boolean;
  error?: unknown;
  pagination: PaginationState;
  onPaginationChange: OnChangeFn<PaginationState>;
  createButton?: React.ReactNode;
}

const DataListing = <TData extends { id: string | number }>({
  title,
  createButton,
  filters,
  selectedFilters,
  onFiltersChange,
  view,
  onViewChange,
  columns,
  Card,
  data,
  total,
  isLoading = false,
  error,
  pagination,
  onPaginationChange,
}: DataListingProps<TData>) => {
  const pageCount = Math.ceil((total ?? 0) / pagination.pageSize);

  return (
    <section className="section-padding container mx-auto">
      <h1 className="title-lg">{title}</h1>
      <div className="mt-8 flex flex-col gap-4">
        <div className="flex flex-row flex-wrap gap-2 justify-between">
          <SearchFilter
            filters={filters}
            value={selectedFilters}
            placeholder="Buscar por..."
            multiple
            onValueChange={onFiltersChange}
          />
          <div className="flex flex-row w-full flex-wrap gap-4 justify-between md:w-fit">
            {createButton && createButton}
            <ViewSelector view={view} onViewChange={onViewChange} />
          </div>
        </div>
        {view === "grid" ? (
          <DataGrid
            data={data}
            isLoading={isLoading}
            error={error}
            Card={Card}
            pageSize={pagination.pageSize}
          />
        ) : (
          <DataTable
            columns={columns}
            data={data}
            isLoading={isLoading}
            error={error}
            pageSize={pagination.pageSize}
          />
        )}
        <Pagination
          pageCount={pageCount}
          pagination={pagination}
          onPaginationChange={onPaginationChange}
          disabled={isLoading}
        />
      </div>
    </section>
  );
};

export default DataListing;
