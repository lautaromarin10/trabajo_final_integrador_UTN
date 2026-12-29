import useViewSelector from "@globals/hooks/useViewSelector";
import type { AppliedSearchFilter } from "@globals/components/SearchFilter";
import {
  getFilterParsers,
  getFilterQueryParams,
  getSelectedFilters,
} from "@globals/utils/searchFilters";
import type { PaginationState } from "@tanstack/react-table";
import { useQueryStates } from "nuqs";
import { useState } from "react";

const useListingState = <T extends string>(
  filters: readonly { label: string; value: T }[],
) => {
  const [params, setParams] = useQueryStates(getFilterParsers(filters));
  const { view, setView } = useViewSelector();
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const setFilters = (next: AppliedSearchFilter[]) => {
    void setParams(
      getFilterQueryParams(filters, next) as Parameters<typeof setParams>[0],
    );
    setPagination((current) => ({ ...current, pageIndex: 0 }));
  };

  return {
    params,
    selectedFilters: getSelectedFilters(filters, params),
    setFilters,
    pagination,
    setPagination,
    view,
    setView,
    skip: pagination.pageIndex * pagination.pageSize,
    limit: pagination.pageSize,
  };
};

export default useListingState;
