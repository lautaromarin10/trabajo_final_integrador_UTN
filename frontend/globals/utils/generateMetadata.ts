import { Metadata } from "next";

interface generateMetadata {
  title?: string;
  description?: string;
}

const DEFAULT_TITLE = "Reservas | UTN";
const DEFAULT_DESCRIPTION =
  "Proyecto final integrador sobre reservas hoteleras";

export const generateMetadata = ({
  title,
  description,
}: generateMetadata): Metadata => {
  return {
    title: (title ?? DEFAULT_TITLE) + " | Lumatha",
    description: description ?? DEFAULT_DESCRIPTION,
  };
};
