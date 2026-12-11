"use client";

import { useState, type CSSProperties } from "react";
import { pesos, type Plan } from "@/lib/sitio";
import { cn } from "@/lib/utils";
import { BotonWhatsApp } from "./BotonWhatsApp";

export default function Planes({ planes }: { planes: Plan[] }) {
  const maximo = Math.max(...planes.map((p) => p.megas));
  const [full, setFull] = useState(false);

  return (
    <section className="planes" id="planes">
      <div className="wrap">
        <div className="pl-h">
          <div>
            <h2>Internet para tu hogar</h2>
            <p>
              Fibra óptica en Mendoza para navegar, estudiar, trabajar y
              disfrutar en casa.
            </p>
          </div>
          <div
            className={cn("selector", full && "der")}
            role="group"
            aria-label="Tipo de plan"
          >
            <button
              type="button"
              aria-pressed={!full}
              onClick={() => setFull(false)}
            >
              Planes
            </button>
            <button
              type="button"
              aria-pressed={full}
              onClick={() => setFull(true)}
            >
              Planes Full
            </button>
          </div>
        </div>
        <ul id="plans" className={cn(planes.length !== 3 && "otros")}>
          {planes.map((p) => (
            <li
              key={p.nombre}
              className={cn("pk", p.recomendado && "rec")}
              style={
                {
                  "--k": p.color,
                  "--w": `${(p.megas / maximo) * 100}%`,
                } as CSSProperties
              }
            >
              <div className="pk-t">
                <h3>
                  Plan {p.nombre}
                  {full && " Full"}
                </h3>
                {p.recomendado && <em>Recomendado</em>}
                <p className="pk-mb">
                  <b>{p.megas}</b> Mbps
                </p>
                <p>{p.descripcion}</p>
              </div>
              <div className="pk-hilo">
                <i />
              </div>
              <div className="pk-b">
                <p className="pk-p">
                  {full ? (
                    <b>A cotizar</b>
                  ) : (
                    <>
                      <b>{pesos(p.precio)}</b> por mes
                    </>
                  )}
                </p>
                {!full && p.sinImpuestos !== null && (
                  <small>
                    Sin impuestos nacionales: {pesos(p.sinImpuestos)}
                  </small>
                )}
                <ul>
                  <li>Instalación profesional</li>
                  <li>Soporte especializado</li>
                  <li>Series, películas, deportes y TV</li>
                  <li>WiFi 6*</li>
                </ul>
                {full && (
                  <div className="pk-full">
                    <h4>Beneficios Full</h4>
                    <ul>
                      <li>IP fija*</li>
                      <li>Factura A o B</li>
                      <li>Soporte prioritario</li>
                    </ul>
                  </div>
                )}
                <BotonWhatsApp
                  mensaje={`¡Hola! Quiero saber más sobre el Plan ${p.nombre}${full ? " Full" : ""}`}
                  etiqueta={`pricing_hogar_plan_${p.nombre.toLowerCase()}`}
                >
                  {full ? "Pedir cotización" : "Contratá ahora"}
                </BotonWhatsApp>
              </div>
            </li>
          ))}
        </ul>
        <p className="pl-n">
          * Estos servicios están sujetos a disponibilidad técnica y condiciones
          de red.
        </p>
      </div>
    </section>
  );
}
