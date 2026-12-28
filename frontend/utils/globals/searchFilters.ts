import type {
  AppliedSearchFilter,
  SearchFilterField,
} from "@/components/globals/SearchFilter";
import { parseAsString } from "nuqs";

export function getFilterParsers<T extends string>(
  filters: readonly { value: T }[],
): Record<T, typeof parseAsString> {
  return Object.fromEntries(
    filters.map((filter) => [filter.value, parseAsString]),
  ) as Record<T, typeof parseAsString>;
}

export function getSelectedFilters(
  filters: readonly SearchFilterField[],
  params: Record<string, string | null | undefined>,
): AppliedSearchFilter[] {
  return filters.flatMap((filter) => {
    const query = params[filter.value];
    return query ? [{ field: filter.value, label: filter.label, query }] : [];
  });
}

export function getFilterQueryParams<T extends string>(
  filters: readonly { value: T }[],
  selected: AppliedSearchFilter[],
): Record<T, string | null> {
  return Object.fromEntries(
    filters.map((filter) => [
      filter.value,
      selected.find((item) => item.field === filter.value)?.query ?? null,
    ]),
  ) as Record<T, string | null>;
}
