import { apiFetch } from "@globals/services/apiFetch";
import { Persona } from "@globals/types/persona";

export const reactivatePerson = (id: number) =>
  apiFetch<Persona>(`/person/${id}/reactivate`, {
    method: "POST",
  });
