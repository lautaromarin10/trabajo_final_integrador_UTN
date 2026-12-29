import { CreatePersonPayload } from "@modules/person/services/createPerson";
import { updatePerson } from "@modules/person/services/updatePerson";
import { Persona } from "@globals/types/persona";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

const toPersonFormValues = (person: Persona): CreatePersonPayload => ({
  nombre: person.nombre,
  apellido: person.apellido,
  tipo_documento: person.tipo_documento,
  numero_documento: person.numero_documento,
  fecha_nacimiento: person.fecha_nacimiento,
  nacionalidad: person.nacionalidad,
  observaciones: person.observaciones ?? "",
});

export const useUpdatePerson = (person: Persona) => {
  const queryClient = useQueryClient();
  const { register, control, formState, handleSubmit, reset } =
    useForm<CreatePersonPayload>({
      defaultValues: toPersonFormValues(person),
    });

  const {
    mutate,
    isPending,
    error,
    reset: resetMutation,
  } = useMutation({
    mutationFn: (data: CreatePersonPayload) => {
      if (person.id == null) {
        throw new Error("La persona no tiene id");
      }
      return updatePerson(person.id, data);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["person"] });
    },
  });

  return {
    register,
    control,
    formState,
    handleSubmit,
    reset: () => reset(toPersonFormValues(person)),
    mutate,
    isPending,
    error,
    resetMutation,
  };
};
