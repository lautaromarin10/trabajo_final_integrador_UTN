"use client";

import DeletePersonButton from "@/components/admin/person/DeletePersonButton";
import UpdatePersonForm from "@/components/admin/person/UpdatePersonForm";
import { ButtonGroup } from "@/components/ui/button-group";
import { Persona } from "@/types/persona";

const PersonCard = ({ item }: { item: Persona }) => {
  return (
    <article className="card flex flex-col gap-3">
      <div>
        <h2 className="title-sm">
          {item.nombre} {item.apellido}
        </h2>
        <p className="text-sm">
          {item.tipo_documento} {item.numero_documento}
        </p>
      </div>
      <dl className="grid gap-1 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Nacimiento</dt>
          <dd>{item.fecha_nacimiento}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Nacionalidad</dt>
          <dd>{item.nacionalidad}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-muted-foreground">Observaciones</dt>
          <dd className="text-right">{item.observaciones || "-"}</dd>
        </div>
      </dl>
      <ButtonGroup>
        <UpdatePersonForm person={item} />
        <DeletePersonButton person={item} />
      </ButtonGroup>
    </article>
  );
};

export default PersonCard;
