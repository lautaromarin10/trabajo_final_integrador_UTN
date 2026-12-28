"use client";

import CreatePersonForm from "@/components/admin/person/CreatePersonForm";
import DeletePersonButton from "@/components/admin/person/DeletePersonButton";
import PersonCard from "@/components/admin/person/PersonCard";
import UpdatePersonForm from "@/components/admin/person/UpdatePersonForm";
import DataListing from "@/components/globals/DataListing";
import { ButtonGroup } from "@/components/ui/button-group";
import { columns } from "@/hooks/admin/person/person-columns";
import usePerson from "@/hooks/admin/person/usePerson";
import useListingState from "@/hooks/useListingState";
import { Persona } from "@/types/persona";
import { ColumnDef } from "@tanstack/react-table";

const filters = [
  { label: "Nombre", value: "nombre" },
  { label: "Apellido", value: "apellido" },
  { label: "Tipo de documento", value: "tipoDocumento" },
  { label: "Número de documento", value: "numeroDocumento" },
] as const;

const personColumns: ColumnDef<Persona>[] = [
  ...columns,
  {
    id: "acciones",
    header: "",
    cell: ({ row }) => (
      <ButtonGroup>
        <UpdatePersonForm person={row.original} />
        <DeletePersonButton person={row.original} />
      </ButtonGroup>
    ),
  },
];

const Page = () => {
  const listing = useListingState(filters);
  const { data, isLoading, error } = usePerson({
    ...listing.params,
    skip: listing.skip,
    limit: listing.limit,
  });

  return (
    <>
      <DataListing
        title="Personas"
        filters={filters}
        selectedFilters={listing.selectedFilters}
        onFiltersChange={listing.setFilters}
        view={listing.view}
        onViewChange={listing.setView}
        columns={personColumns}
        Card={PersonCard}
        data={data?.items}
        total={data?.total}
        isLoading={isLoading}
        error={error}
        pagination={listing.pagination}
        onPaginationChange={listing.setPagination}
        createButton={<CreatePersonForm />}
      />
    </>
  );
};

export default Page;
