"use client";

import { PersonFields } from "@/components/admin/person/PersonFields";
import { ModalForm } from "@/components/globals/ModalForm";
import { Button } from "@/components/ui/button";
import { useCreatePerson } from "@/hooks/admin/person/useCreatePerson";
import { useReactivatePerson } from "@/hooks/admin/person/useReactivatePerson";
import { getDeletedPersonId } from "@/utils/admin/person/getDeletedPersonId";
import { useState } from "react";

const CreatePersonForm = () => {
  const [open, setOpen] = useState(false);
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    reset,
    getValues,
    mutate,
    isPending,
    error,
    resetMutation,
  } = useCreatePerson();
  const {
    mutate: reactivate,
    isPending: isReactivating,
    error: reactivateError,
    reset: resetReactivate,
  } = useReactivatePerson();

  const deletedPersonId = getDeletedPersonId(error);

  const close = () => {
    setOpen(false);
    reset();
    resetMutation();
    resetReactivate();
  };

  return (
    <ModalForm
      open={open}
      triggerLabel="Crear persona"
      onOpenChange={(next) => {
        if (next) setOpen(true);
        else close();
      }}
      title="Crear persona"
      description="Completá los datos para registrar una persona."
      isPending={isPending || isReactivating}
      error={reactivateError ?? error}
      errorAction={
        deletedPersonId ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="mt-2 w-fit"
            disabled={isPending || isReactivating}
            onClick={() =>
              reactivate(
                { id: deletedPersonId, data: getValues() },
                { onSuccess: close },
              )
            }
          >
            {isReactivating ? "Reactivando..." : "Reactivar persona"}
          </Button>
        ) : null
      }
      onSubmit={handleSubmit((data) => mutate(data, { onSuccess: close }))}
      form={
        <PersonFields register={register} control={control} errors={errors} />
      }
    />
  );
};

export default CreatePersonForm;
