export const getErrorMessage = (error: unknown): string | null => {
  if (!error) return null;
  if (typeof error === "string") return error;
  if (error instanceof Error) {
    return error.message || "Ocurrió un error al cargar los datos.";
  }
  return "Ocurrió un error al cargar los datos.";
};
