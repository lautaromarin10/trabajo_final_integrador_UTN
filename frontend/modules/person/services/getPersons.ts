import { apiFetch } from "@globals/services/apiFetch";
import { Persona } from "@globals/types/persona";
import ResponsePage from "@globals/types/ResponsePage";

export type PersonFilters = {
  nombre?: string | null;
  apellido?: string | null;
  tipoDocumento?: string | null;
  numeroDocumento?: string | null;
  skip?: number;
  limit?: number;
};

export const getPersons = async (filters: PersonFilters = {}) => {
  const queryParams: Record<string, string> = {};

  if (filters.nombre) queryParams.nombre = filters.nombre;
  if (filters.apellido) queryParams.apellido = filters.apellido;
  if (filters.tipoDocumento) queryParams.tipo_documento = filters.tipoDocumento;
  if (filters.numeroDocumento)
    queryParams.numero_documento = filters.numeroDocumento;
  if (filters.skip !== undefined) queryParams.skip = String(filters.skip);
  if (filters.limit !== undefined) queryParams.limit = String(filters.limit);

  return apiFetch<ResponsePage<Persona>>("/person/", { queryParams });
};
