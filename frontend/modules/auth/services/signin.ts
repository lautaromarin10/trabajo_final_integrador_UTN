import { apiFetch } from "@globals/services/apiFetch";

export const signInUser = async (email: string, password: string) => {
  return await apiFetch("/auth/login", {
    method: "POST",
    body: { email, password },
  });
};
