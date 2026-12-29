import { apiFetch } from "@globals/services/apiFetch";
import { Persona } from "@globals/types/persona";

export type CreatePersonPayload = Pick<
  Persona,
  | "nombre"
  | "apellido"
  | "tipo_documento"
  | "numero_documento"
  | "fecha_nacimiento"
  | "nacionalidad"
> & {
  observaciones: string;
};

export const createPerson = (person: CreatePersonPayload) =>
  apiFetch<Persona>("/person/", {
    method: "POST",
    body: {
      ...person,
      observaciones: person.observaciones.trim() ? person.observaciones : null,
    },
  });
