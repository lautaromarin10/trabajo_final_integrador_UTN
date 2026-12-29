import {
  createPerson,
  CreatePersonPayload,
} from "@modules/person/services/createPerson";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

export const useCreatePerson = () => {
  const queryClient = useQueryClient();
  const { register, control, formState, handleSubmit, reset, getValues } =
    useForm<CreatePersonPayload>({
      defaultValues: {
        nombre: "",
        apellido: "",
        tipo_documento: "",
        numero_documento: "",
        fecha_nacimiento: "",
        nacionalidad: "",
        observaciones: "",
      },
    });

  const {
    mutate,
    isPending,
    error,
    reset: resetMutation,
  } = useMutation({
    mutationFn: createPerson,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["person"] });
    },
  });

  return {
    register,
    control,
    formState,
    handleSubmit,
    reset,
    getValues,
    mutate,
    isPending,
    error,
    resetMutation,
  };
};
