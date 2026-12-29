import { ApiError } from "@globals/services/apiFetch";

export const getDeletedPersonId = (error: unknown): number | null => {
  if (!(error instanceof ApiError)) return null;

  const detail = error.detail;
  if (
    typeof detail === "object" &&
    detail !== null &&
    "code" in detail &&
    detail.code === "person_deleted" &&
    "person_id" in detail &&
    typeof detail.person_id === "number"
  ) {
    return detail.person_id;
  }

  return null;
};
