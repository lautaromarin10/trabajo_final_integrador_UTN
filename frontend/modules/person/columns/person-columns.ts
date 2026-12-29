import { Persona } from "@globals/types/persona";
import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<Persona>[] = [
  {
    header: "Nombre completo",
    accessorKey: "nombre",
    cell: ({ row }) => {
      return `${row.original.nombre} ${row.original.apellido}`;
    },
  },
  {
    header: "Tipo de documento",
    accessorKey: "tipo_documento",
  },
  {
    header: "Número de documento",
    accessorKey: "numero_documento",
  },
  {
    header: "Fecha de nacimiento",
    accessorKey: "fecha_nacimiento",
  },
  {
    header: "Nacionalidad",
    accessorKey: "nacionalidad",
  },
  {
    header: "Observaciones",
    accessorKey: "observaciones",
    cell: ({ row }) => {
      return `${row.original.observaciones || "-"}`;
    },
  },
];
