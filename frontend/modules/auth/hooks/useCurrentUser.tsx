import { getCurrentUser } from "@modules/auth/services/getCurrentUser";
import { useQuery } from "@tanstack/react-query";

export function useCurrentUser() {
  return useQuery({
    queryKey: ["auth", "me"],
    queryFn: getCurrentUser,
    staleTime: Infinity, //Infinity hace que solo haga un request hasta el logout, los demás componentes lo leen de cache
    retry: false,
  });
}
