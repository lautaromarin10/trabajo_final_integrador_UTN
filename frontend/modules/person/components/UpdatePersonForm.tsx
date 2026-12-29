"use client";

import { PersonFields } from "@modules/person/components/PersonFields";
import { ModalForm } from "@globals/components/ModalForm";
import { Button } from "@globals/components/ui/button";
import { useUpdatePerson } from "@modules/person/hooks/useUpdatePerson";
import { Persona } from "@globals/types/persona";
import { useState } from "react";

const UpdatePersonForm = ({ person }: { person: Persona }) => {
  const [open, setOpen] = useState(false);
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    reset,
    mutate,
    isPending,
    error,
    resetMutation,
  } = useUpdatePerson(person);

  const close = () => {
    setOpen(false);
    reset();
    resetMutation();
  };

  return (
    <ModalForm
      open={open}
      trigger={
        <Button type="button" variant="outline" size="sm">
          Editar
        </Button>
      }
      onOpenChange={(next) => {
        if (next) {
          reset();
          setOpen(true);
        } else close();
      }}
      title="Editar persona"
      description="Actualizá los datos de la persona."
      isPending={isPending}
      submitLabel="Guardar"
      pendingLabel="Guardando..."
      error={error}
      onSubmit={handleSubmit((data) => mutate(data, { onSuccess: close }))}
      form={
        <PersonFields register={register} control={control} errors={errors} />
      }
    />
  );
};

export default UpdatePersonForm;
