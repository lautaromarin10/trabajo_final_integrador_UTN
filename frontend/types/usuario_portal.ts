import { Persona } from "./persona";
import { Rol } from "./rol";

export interface Usuario_portal {
  id: number;
  created_at: string;
  updated_at: string;
  deleted: boolean;
  deleted_at: string | null;
  persona_id: number | null;
  role: Rol;
  email: string;
  ultimo_ingreso: string | null;
  persona: Persona;
}
