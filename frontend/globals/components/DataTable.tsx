"use client";

import { Skeleton } from "@globals/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@globals/components/ui/table";
import { getErrorMessage } from "@globals/utils/getErrorMessage";
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { AlertCircle, Inbox } from "lucide-react";
import Alert from "./Alert";

const EMPTY_DATA: never[] = [];
const DEFAULT_SKELETON_ROWS = 5;
const MAX_SKELETON_ROWS = 10;

export interface DataTableProps<TData> {
  columns: ColumnDef<TData>[];
  data?: TData[];
  isLoading?: boolean;
  error?: unknown;
  pageSize?: number;
}

export function DataTable<TData>({
  columns,
  data,
  isLoading = false,
  error,
  pageSize = DEFAULT_SKELETON_ROWS,
}: DataTableProps<TData>) {
  const table = useReactTable({
    data: data ?? EMPTY_DATA,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const errorMessage = getErrorMessage(error);
  const leafColumns = table.getAllLeafColumns();
  const columnCount = Math.max(leafColumns.length, 1);
  const rows = table.getRowModel().rows;
  const skeletonRowCount =
    pageSize > 0
      ? Math.min(pageSize, MAX_SKELETON_ROWS)
      : DEFAULT_SKELETON_ROWS;

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <TableHead key={header.id} colSpan={header.colSpan}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </TableHead>
              ))}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {isLoading ? (
            Array.from({ length: skeletonRowCount }, (_, rowIndex) => (
              <TableRow
                key={`skeleton-row-${rowIndex}`}
                className="hover:bg-transparent"
              >
                {Array.from({ length: columnCount }, (_, cellIndex) => (
                  <TableCell key={`skeleton-cell-${rowIndex}-${cellIndex}`}>
                    <Skeleton className="h-5 w-full" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : errorMessage ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columnCount}
                className="p-4 whitespace-normal"
              >
                <Alert
                  errorMessage={errorMessage}
                  title="Error"
                  icon={AlertCircle}
                />
              </TableCell>
            </TableRow>
          ) : rows.length === 0 ? (
            <TableRow className="hover:bg-transparent">
              <TableCell
                colSpan={columnCount}
                className="h-32 text-center whitespace-normal"
              >
                <Alert
                  title="No se encontraron resultados"
                  icon={Inbox}
                  className="h-32 text-center whitespace-normal"
                />
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export default DataTable;
