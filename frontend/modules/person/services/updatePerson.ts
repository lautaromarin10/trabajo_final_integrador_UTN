import { apiFetch } from "@globals/services/apiFetch";
import { CreatePersonPayload } from "@modules/person/services/createPerson";
import { Persona } from "@globals/types/persona";

export const updatePerson = (id: number, person: CreatePersonPayload) =>
  apiFetch<Persona>(`/person/${id}`, {
    method: "PATCH",
    body: {
      ...person,
      observaciones: person.observaciones.trim() ? person.observaciones : null,
    },
  });
