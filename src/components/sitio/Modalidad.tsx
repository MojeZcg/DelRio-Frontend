"use client";

import { useIdioma } from "@/i18n/cliente";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Cambia lo que se muestra en las tarjetas de planes empresariales. */
export default function Modalidad() {
  const { t } = useIdioma();
  const [dedicado, setDedicado] = useState(false);

  function elegir(d: boolean) {
    setDedicado(d);
    document
      .getElementById("tiers")
      ?.setAttribute("data-mode", d ? "dedicado" : "empresa");
  }

  return (
    <div
      className={cn("selector corpo", dedicado && "der")}
      role="group"
      aria-label={t("Modalidad de servicio")}
    >
      <button
        type="button"
        aria-pressed={!dedicado}
        onClick={() => elegir(false)}
      >
        {t("Empresa")}
      </button>
      <button
        type="button"
        aria-pressed={dedicado}
        onClick={() => elegir(true)}
      >
        {t("Dedicado")}
      </button>
    </div>
  );
}
