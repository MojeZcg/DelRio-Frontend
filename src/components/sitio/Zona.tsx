"use client";

import { useIdioma } from "@/i18n/cliente";
import { useEffect, useState, type FormEvent } from "react";
import { trackContactClick } from "@/components/analytics/TrackedContactLink";
import { whatsapp } from "@/lib/sitio";
import { cn } from "@/lib/utils";

/** Ejemplos con calles de la zona; ninguno es el domicilio de un cliente. */
const EJEMPLOS = [
  "Quintana 1281, Perdriel",
  "Sáenz Peña 738, Luján de Cuyo",
  "Viamonte 4867, Chacras",
  "Cobos 2394, Agrelo",
  "Guardia Vieja 1973, Vistalba",
  "San Martín 1546, Carrodilla",
];
const LEER = 2200;

/** Consulta de cobertura: abre WhatsApp con la dirección ya escrita. */
export default function Zona() {
  const { t } = useIdioma();
  const [texto, setTexto] = useState(EJEMPLOS[0]);
  const [vivo, setVivo] = useState(false);
  const [escribiendo, setEscribiendo] = useState(false);
  const [enfocado, setEnfocado] = useState(false);

  // Las direcciones se escriben y se borran solas. Al entrar al campo se
  // detiene: nada se mueve mientras la persona escribe la suya.
  useEffect(() => {
    if (enfocado || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let reloj: ReturnType<typeof setTimeout>;
    let n = 0;
    let largo = EJEMPLOS[0].length;
    let borrando = false;

    const paso = () => {
      const completo = EJEMPLOS[n];
      let espera: number;
      if (!borrando && largo === completo.length) {
        borrando = true;
        espera = LEER;
      } else if (borrando && largo === 0) {
        borrando = false;
        n = (n + 1) % EJEMPLOS.length;
        espera = 260;
      } else {
        largo += borrando ? -1 : 1;
        // Ritmo de una persona: tecleo parejo y una pausa en la coma.
        espera = borrando
          ? 20
          : completo[largo - 1] === ","
            ? 220
            : 45 + Math.random() * 55;
      }
      setVivo(true);
      setEscribiendo(espera !== LEER);
      setTexto(EJEMPLOS[n].slice(0, largo));
      reloj = setTimeout(paso, espera);
    };
    reloj = setTimeout(paso, 600);
    return () => clearTimeout(reloj);
  }, [enfocado]);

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
      <label htmlFor="direccion">{t("Tu dirección o barrio")}</label>
      <div>
        <input
          id="direccion"
          name="direccion"
          autoComplete="street-address"
          placeholder={EJEMPLOS[0]}
          className={vivo && !enfocado ? "tapado" : undefined}
          onFocus={() => setEnfocado(true)}
          onBlur={() => setEnfocado(false)}
          required
        />
        {vivo && !enfocado && (
          <span
            className={cn("tipeo", escribiendo && "activo")}
            aria-hidden="true"
          >
            {texto}
          </span>
        )}
        <button className="btn">{t("Comprobar disponibilidad")}</button>
      </div>
    </form>
  );
}
