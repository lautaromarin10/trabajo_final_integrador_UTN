import type { SignUpField } from "@modules/auth/hooks/useSignUpForm";
import { apiFetch } from "@globals/services/apiFetch";

export const registerUser = async (data: SignUpField): Promise<void> => {
  const { password_validate, ...payload } = data;
  void password_validate;
  return apiFetch<void>("/auth/register", {
    method: "POST",
    body: payload,
  });
};
