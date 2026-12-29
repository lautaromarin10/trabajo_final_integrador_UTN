import { getErrorMessage } from "@globals/utils/getErrorMessage";
import type { ComponentType } from "react";
import { Skeleton } from "@globals/components/ui/skeleton";
import Alert from "./Alert";
import { AlertCircle, Inbox } from "lucide-react";

const GRID_CLASSNAME = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";
const SKELETON_CARDS = 10;

export interface DataGridProps<TData> {
  data?: TData[];
  isLoading?: boolean;
  error?: unknown;
  Card: ComponentType<{ item: TData }>;
  pageSize?: number;
}

const DataGrid = <TData extends { id: string | number }>({
  data,
  isLoading,
  error,
  Card,
  pageSize,
}: DataGridProps<TData>) => {
  const isEmpty = data && data?.length === 0;
  const errorMessage = getErrorMessage(error);

  if (errorMessage) {
    return (
      <Alert errorMessage={errorMessage} title="Error" icon={AlertCircle} />
    );
  }

  if (isEmpty) {
    return (
      <Alert
        title="No se encontraron resultados"
        icon={Inbox}
        className="h-32 text-center whitespace-normal"
      />
    );
  }

  if (isLoading) {
    return (
      <section className={GRID_CLASSNAME}>
        {Array.from({ length: pageSize ?? SKELETON_CARDS }).map((_, index) => (
          <Skeleton key={index} className="h-48 w-full" />
        ))}
      </section>
    );
  }

  return (
    <section className={GRID_CLASSNAME}>
      {data?.map((item) => (
        <Card key={item.id} item={item} />
      ))}
    </section>
  );
};

export default DataGrid;
