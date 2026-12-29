"use client";

import CreatePersonForm from "@modules/person/components/CreatePersonForm";
import DeletePersonButton from "@modules/person/components/DeletePersonButton";
import PersonCard from "@modules/person/components/PersonCard";
import UpdatePersonForm from "@modules/person/components/UpdatePersonForm";
import DataListing from "@globals/components/DataListing";
import { ButtonGroup } from "@globals/components/ui/button-group";
import { columns } from "@/modules/person/columns/person-columns";
import usePerson from "@modules/person/hooks/usePerson";
import useListingState from "@globals/hooks/useListingState";
import { Persona } from "@globals/types/persona";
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
