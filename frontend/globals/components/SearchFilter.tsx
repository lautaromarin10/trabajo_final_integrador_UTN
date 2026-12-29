"use client";

import { useMemo, useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@globals/components/ui/combobox";

export type SearchFilterField = {
  label: string;
  value: string;
};

export type AppliedSearchFilter = {
  field: string;
  label: string;
  query: string;
};

interface SearchFilterProps {
  filters: readonly SearchFilterField[];
  value: AppliedSearchFilter[];
  onValueChange: (value: AppliedSearchFilter[]) => void;
  multiple?: boolean;
  placeholder?: string;
  emptyMessage?: string;
}

const DEFAULT_PLACEHOLDER = "Buscar por ...";
const DEFAULT_EMPTY_MESSAGE = "Escribí un valor para filtrar";

const formatFilter = (item: AppliedSearchFilter) =>
  `${item.label}: ${item.query}`;

const uniqueByField = (items: AppliedSearchFilter[]) => {
  const byField = new Map<string, AppliedSearchFilter>();

  for (const item of items) {
    byField.set(item.field, item);
  }

  return [...byField.values()];
};

const SearchFilter = ({
  filters,
  value,
  onValueChange,
  multiple = false,
  placeholder,
  emptyMessage = DEFAULT_EMPTY_MESSAGE,
}: SearchFilterProps) => {
  const [inputValue, setInputValue] = useState("");
  const anchor = useComboboxAnchor();
  const query = inputValue.trim();

  const options = useMemo(() => {
    if (!query) return [];

    return filters.map((filter) => ({
      field: filter.value,
      label: filter.label,
      query,
    }));
  }, [filters, query]);

  const handleChange = (next: AppliedSearchFilter[]) => {
    onValueChange(multiple ? uniqueByField(next) : next.slice(-1));
    setInputValue("");
  };

  return (
    <Combobox
      items={options}
      multiple
      value={value}
      onValueChange={handleChange}
      inputValue={inputValue}
      onInputValueChange={setInputValue}
      filter={null}
      itemToStringLabel={formatFilter}
      itemToStringValue={(item) => `${item.field}:${item.query}`}
      isItemEqualToValue={(item, selected) =>
        item.field === selected.field && item.query === selected.query
      }
    >
      <ComboboxChips ref={anchor} className="flex-1 xl:max-w-sm">
        <ComboboxValue>
          {value.map((item) => (
            <ComboboxChip key={`${item.field}:${item.query}`}>
              {formatFilter(item)}
            </ComboboxChip>
          ))}
        </ComboboxValue>
        <ComboboxChipsInput placeholder={placeholder || DEFAULT_PLACEHOLDER} />
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty className={"p-4"}>{emptyMessage}</ComboboxEmpty>
        <ComboboxList>
          {options.map((option) => (
            <ComboboxItem key={option.field} value={option}>
              {formatFilter(option)}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
};

export default SearchFilter;
