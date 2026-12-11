import { Usuario_portal } from "@/types/usuario_portal";
import { apiFetch } from "../base/apiFetch";

export const getCurrentUser = async (): Promise<Usuario_portal> => {
  return await apiFetch("/auth/me", {
    method: "GET",
  });
};
