import { apiFetch } from "@/services/base/apiFetch";
import { Persona } from "@/types/persona";

export const reactivatePerson = (id: number) =>
  apiFetch<Persona>(`/person/${id}/reactivate`, {
    method: "POST",
  });
