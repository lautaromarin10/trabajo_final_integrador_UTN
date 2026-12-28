import { apiFetch } from "@/services/base/apiFetch";

export const deletePerson = async (id: number) => {
  if (!id) {
    throw new Error("ID de la persona no válido");
  }

  return apiFetch(`/person/${id}`, {
    method: "DELETE",
  });
};
