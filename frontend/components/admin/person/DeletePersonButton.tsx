import { ConfirmModal } from "@/components/globals/ConfirmModal";
import useDeletePerson from "@/hooks/admin/person/useDeletePerson";
import { Persona } from "@/types/persona";
import { getErrorMessage } from "@/utils/globals/getErrorMessage";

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
