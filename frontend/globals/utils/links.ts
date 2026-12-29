import { Rol } from "@globals/types/rol";
import {
  BedDouble,
  CalendarCheck,
  CalendarDays,
  CalendarPlus,
  CalendarSearch,
  ChartColumn,
  Contact,
  LucideIcon,
  UserCog,
} from "lucide-react";

interface Link {
  icon?: LucideIcon;
  label: string;
  href: string;
  visible: Rol[];
}

export const links: Link[] = [
  {
    icon: BedDouble,
    label: "Habitaciones",
    href: "/admin/habitaciones",
    visible: ["admin"],
  },
  {
    icon: CalendarCheck,
    label: "Reservas",
    href: "/admin/reservas",
    visible: ["admin"],
  },
  {
    icon: ChartColumn,
    label: "Ocupación",
    href: "/admin/ocupacion",
    visible: ["admin"],
  },
  {
    icon: UserCog,
    label: "Usuarios",
    href: "/admin/usuarios",
    visible: ["admin"],
  },
  {
    icon: Contact,
    label: "Personas",
    href: "/admin/personas",
    visible: ["admin"],
  },
  {
    icon: CalendarPlus,
    label: "Reservar",
    href: "/user/reservar",
    visible: ["user"],
  },
  {
    icon: CalendarSearch,
    label: "Disponibilidad",
    href: "/user/disponibilidad",
    visible: ["user"],
  },
  {
    icon: CalendarDays,
    label: "Mis reservas",
    href: "/user/mis-reservas",
    visible: ["user"],
  },
];

export const getLinks = (rol: Rol) => {
  return links.filter((link) => link.visible.includes(rol));
};
