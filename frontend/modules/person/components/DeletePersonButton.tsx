import { ConfirmModal } from "@globals/components/ConfirmModal";
import useDeletePerson from "@modules/person/hooks/useDeletePerson";
import { Persona } from "@globals/types/persona";
import { getErrorMessage } from "@globals/utils/getErrorMessage";

const DeletePersonButton = ({ person }: { person: Persona }) => {
  const { mutate, isPending, error } = useDeletePerson(person);

  return (
    <ConfirmModal
      triggerLabel="Eliminar"
      confirmLabel="Eliminar"
      pendingLabel="Eliminando..."
      variant="destructive"
      title={`Eliminar a ${person.nombre} ${person.apellido}`}
      description={`¿Estás seguro de querer eliminar a ${person.nombre} ${person.apellido}?`}
      onConfirm={() => mutate()}
      isPending={isPending}
      error={getErrorMessage(error)}
    />
  );
};

export default DeletePersonButton;
