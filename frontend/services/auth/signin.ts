import { apiFetch } from "../base/apiFetch";

export const signInUser = async (email: string, password: string) => {
  return await apiFetch("/auth/login", {
    method: "POST",
    body: { email, password },
  });
};
