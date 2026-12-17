import type { ReactNode } from "react";
import { TrackedContactLink } from "@/components/analytics/TrackedContactLink";
import { whatsapp } from "@/lib/sitio";

/** Botón que abre WhatsApp con el mensaje escrito y registra el clic. */
export function BotonWhatsApp({
  mensaje = "¡Hola!",
  etiqueta,
  children,
  href,
  area = "comercial",
  className = "btn",
}: {
  mensaje?: string;
  etiqueta: string;
  children: ReactNode;
  href?: string;
  area?: string;
  className?: string;
}) {
  return (
    <TrackedContactLink
      href={href ?? whatsapp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      contactType="whatsapp"
      contactArea={area}
      contactLabel={etiqueta}
      className={className}
    >
      {children}
    </TrackedContactLink>
  );
}
