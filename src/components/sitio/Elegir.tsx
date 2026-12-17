"use client";

import { useIdioma } from "@/i18n/cliente";
import { useState } from "react";
import type { ClaveCliente } from "@/i18n/textos";
import { pesos, type PlanesHogar } from "@/lib/sitio";
import { BotonWhatsApp } from "./BotonWhatsApp";

const PREGUNTAS: { q: ClaveCliente; r: ClaveCliente[] }[] = [
  {
    q: "¿Cuántas personas viven en tu casa?",
    r: ["1 o 2", "3 o 4", "5 o más"],
  },
  {
    q: "¿Cómo es la casa?",
    r: ["Departamento o casa chica", "Dos plantas", "Grande o con patio"],
  },
  { q: "¿Juegan en línea o trabajan desde casa?", r: ["No", "Sí"] },
  { q: "¿Necesitás factura A?", r: ["No", "Sí"] },
];
const CASA: ClaveCliente[] = [
  "Con el router incluido alcanza para toda la casa.",
  "Conviene sumar un punto WiFi a la segunda planta. Lo cotizamos aparte.",
  "Para cubrir todo conviene un trazado de red interna. Lo cotizamos aparte.",
];

export default function Elegir({ planes, full: planesFull }: PlanesHogar) {
  const { t, lang } = useIdioma();
  const [r, setR] = useState([1, 0, 0, 0]);
  const plan = planes[Math.min(planes.length - 1, r[0] + r[2])];
  const full = r[3] === 1;
  const elegido = full ? planesFull.find((p) => p.megas === plan.megas) : plan;
  const nombre = `${plan.nombre}${full ? " Full" : ""}`;

  return (
    <section className="elegir" id="elegir">
      <div className="w">
        <div className="el-q">
          <h2>{t("¿Qué plan te recomendamos?")}</h2>
          {PREGUNTAS.map(({ q, r: ops }, i) => (
            <fieldset key={q}>
              <legend>{t(q)}</legend>
              <div>
                {ops.map((o, j) => (
                  <label key={o}>
                    <input
                      type="radio"
                      name={`p${i}`}
                      checked={r[i] === j}
                      onChange={() =>
                        setR((v) => v.map((x, k) => (k === i ? j : x)))
                      }
                    />
                    <span>{t(o)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <div className="el-r" aria-live="polite">
          <p className="el-mb">
            <b key={plan.megas}>{plan.megas}</b> {t("megas")}
          </p>
          <p className="el-p">
            {elegido
              ? `${pesos(elegido.precio, lang)} ${t("por mes")}`
              : t("Precio a cotizar")}
          </p>
          <p>
            {t("Plan {nombre}", { nombre })}.{" "}
            {full && `${t("Incluye factura A.")} `}
            {t(CASA[r[1]])}
          </p>
          <BotonWhatsApp
            mensaje={`¡Hola! Quiero comprobar si el plan ${nombre} de ${plan.megas} megas está disponible en mi zona.${full ? " Necesito factura A." : ""}`}
            etiqueta="hogar_que_plan_te_conviene"
          >
            {t("Comprobar disponibilidad")}
          </BotonWhatsApp>
        </div>
      </div>
    </section>
  );
}
