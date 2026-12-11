import type { SignUpField } from "@/hooks/auth/useSignUpForm";
import { apiFetch } from "../base/apiFetch";

export const registerUser = async (data: SignUpField): Promise<void> => {
  const { password_validate, ...payload } = data;
  void password_validate;
  return apiFetch<void>("/auth/register", {
    method: "POST",
    body: payload,
  });
};
