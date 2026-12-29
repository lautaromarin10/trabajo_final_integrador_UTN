import { apiFetch } from "@globals/services/apiFetch";

export const logoutUser = async (): Promise<void> => {
  return await apiFetch("/auth/logout", {
    method: "POST",
  });
};
