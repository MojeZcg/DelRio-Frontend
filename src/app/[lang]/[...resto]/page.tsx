import { notFound } from "next/navigation";

// Sin prerender: si no, cada dirección inventada quedaría guardada.
export const dynamic = "force-dynamic";

/** Cualquier dirección que no existe muestra el 404 en el idioma de la visita. */
export default function Resto() {
  notFound();
}
