import { Usuario_portal } from "@globals/types/usuario_portal";
import { apiFetch } from "@globals/services/apiFetch";

export const getCurrentUser = async (): Promise<Usuario_portal> => {
  return await apiFetch("/auth/me", {
    method: "GET",
  });
};
