"use client";

import { useIdioma } from "@/i18n/cliente";
import { useEffect, useState, type FormEvent } from "react";
import { trackContactClick } from "@/components/analytics/TrackedContactLink";
import { whatsapp } from "@/lib/sitio";

/** Ejemplos con calles de la zona; ninguno es el domicilio de un cliente. */
const EJEMPLOS = [
  "Quintana 1281, Perdriel",
  "Sáenz Peña 738, Luján de Cuyo",
  "Viamonte 4867, Chacras",
  "Cobos 2394, Agrelo",
  "Guardia Vieja 1973, Vistalba",
  "San Martín 1546, Carrodilla",
];
const CADA = 3200;
const FUNDIDO = 300;

/** Consulta de cobertura: abre WhatsApp con la dirección ya escrita. */
export default function Zona() {
  const { t } = useIdioma();
  const [ejemplo, setEjemplo] = useState(0);
  const [cambiando, setCambiando] = useState(false);
  const [quieto, setQuieto] = useState(false);

  // Se detiene al entrar al campo: nada se mueve mientras la persona escribe.
  useEffect(() => {
    if (quieto || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let fundido: ReturnType<typeof setTimeout>;
    const reloj = setInterval(() => {
      setCambiando(true);
      fundido = setTimeout(() => {
        setEjemplo((i) => (i + 1) % EJEMPLOS.length);
        setCambiando(false);
      }, FUNDIDO);
    }, CADA);
    return () => {
      clearInterval(reloj);
      clearTimeout(fundido);
    };
  }, [quieto]);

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
          placeholder={EJEMPLOS[ejemplo]}
          className={cambiando ? "cambia" : undefined}
          onFocus={() => {
            setQuieto(true);
            setCambiando(false);
          }}
          onBlur={() => setQuieto(false)}
          required
        />
        <button className="btn">{t("Comprobar disponibilidad")}</button>
      </div>
    </form>
  );
}
