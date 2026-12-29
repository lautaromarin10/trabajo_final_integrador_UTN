import { apiFetch } from "@globals/services/apiFetch";

export const deletePerson = async (id: number) => {
  if (!id) {
    throw new Error("ID de la persona no válido");
  }

  return apiFetch(`/person/${id}`, {
    method: "DELETE",
  });
};
