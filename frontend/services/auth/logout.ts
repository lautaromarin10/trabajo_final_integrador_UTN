import { apiFetch } from "../base/apiFetch";

export const logoutUser = async (): Promise<void> => {
  return await apiFetch("/auth/logout", {
    method: "POST",
  });
};
