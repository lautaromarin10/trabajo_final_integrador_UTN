import { apiFetch } from "@/services/base/apiFetch";
import { CreatePersonPayload } from "@/services/admin/person/createPerson";
import { Persona } from "@/types/persona";

export const updatePerson = (id: number, person: CreatePersonPayload) =>
  apiFetch<Persona>(`/person/${id}`, {
    method: "PATCH",
    body: {
      ...person,
      observaciones: person.observaciones.trim() ? person.observaciones : null,
    },
  });
