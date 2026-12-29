import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePerson } from "@modules/person/services/deletePerson";
import { Persona } from "@globals/types/persona";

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
