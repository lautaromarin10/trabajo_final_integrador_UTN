import { CreatePersonPayload } from "@/services/admin/person/createPerson";
import { reactivatePerson } from "@/services/admin/person/reactivatePerson";
import { updatePerson } from "@/services/admin/person/updatePerson";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useReactivatePerson = () => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number;
      data: CreatePersonPayload;
    }) => {
      await reactivatePerson(id);
      return updatePerson(id, data);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["person"] });
    },
  });

  return {
    mutate,
    isPending,
    error,
    reset,
  };
};
