import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePerson } from "@/services/admin/person/deletePerson";
import { Persona } from "@/types/persona";

const useDeletePerson = (person: Persona) => {
  const queryClient = useQueryClient();

  const { mutate, isPending, error, reset } = useMutation({
    mutationFn: () => deletePerson(person.id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["person"] });
    },
  });

  return {
    mutate,
    isPending,
    error,
    reset,
  };
};

export default useDeletePerson;
