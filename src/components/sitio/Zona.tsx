"use client";

import type { FormEvent } from "react";
import { trackContactClick } from "@/components/analytics/TrackedContactLink";
import { whatsapp } from "@/lib/sitio";

/** Consulta de cobertura: abre WhatsApp con la dirección ya escrita. */
export default function Zona() {
  function consultar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const direccion = new FormData(e.currentTarget).get("direccion");
    trackContactClick({
      contactType: "whatsapp",
      contactArea: "comercial",
      contactLabel: "home_hero_disponibilidad",
    });
    window.open(
      whatsapp(
        `¡Hola! Quiero consultar sobre la disponibilidad de los servicios en mi zona: ${direccion}`,
      ),
      "_blank",
      "noopener",
    );
  }

  return (
    <form className="zona" onSubmit={consultar}>
      <label htmlFor="direccion">Tu dirección o barrio</label>
      <div>
        <input
          id="direccion"
          name="direccion"
          autoComplete="street-address"
          placeholder="Quintana 1281, Perdriel"
          required
        />
        <button className="btn">Comprobar disponibilidad</button>
      </div>
    </form>
  );
}
