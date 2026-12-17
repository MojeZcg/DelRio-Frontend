"use client";

import { useIdioma } from "@/i18n/cliente";
import { useState, type CSSProperties } from "react";
import { pesos, type PlanesHogar } from "@/lib/sitio";
import { cn } from "@/lib/utils";
import { BotonWhatsApp } from "./BotonWhatsApp";

export default function Planes({ planes, full: planesFull }: PlanesHogar) {
  const { t, lang } = useIdioma();
  const [full, setFull] = useState(false);
  const visibles = full ? planesFull : planes;
  const maximo = Math.max(...visibles.map((p) => p.megas));

  return (
    <section className="planes" id="planes">
      <div className="wrap">
        <div className="pl-h">
          <div>
            <h2>{t("Internet para tu hogar")}</h2>
            <p>
              {t(
                "Fibra óptica en Mendoza para navegar, estudiar, trabajar y disfrutar en casa.",
              )}
            </p>
          </div>
          <div
            className={cn("selector", full && "der")}
            hidden={!planesFull.length}
            role="group"
            aria-label={t("Tipo de plan")}
          >
            <button
              type="button"
              aria-pressed={!full}
              onClick={() => setFull(false)}
            >
              {t("Planes")}
            </button>
            <button
              type="button"
              aria-pressed={full}
              onClick={() => setFull(true)}
            >
              {t("Planes Full")}
            </button>
          </div>
        </div>
        <ul id="plans" className={cn(visibles.length !== 3 && "otros")}>
          {visibles.map((p) => (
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
                  {p.nombre}
                  {full && " Full"}
                </h3>
                {p.recomendado && <em>{t("Recomendado")}</em>}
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
                  <b>{pesos(p.precio, lang)}</b> {t("por mes")}
                </p>
                {p.sinImpuestos !== null && (
                  <small>
                    {t("Sin impuestos nacionales:")}{" "}
                    {pesos(p.sinImpuestos, lang)}
                  </small>
                )}
                <ul>
                  <li>{t("Instalación profesional")}</li>
                  <li>{t("Soporte especializado")}</li>
                  <li>{t("Series, películas, deportes y TV")}</li>
                  <li>WiFi 6*</li>
                </ul>
                {full && (
                  <div className="pk-full">
                    <h4>{t("Beneficios Full")}</h4>
                    <ul>
                      <li>{t("IP fija*")}</li>
                      <li>{t("Factura A o B")}</li>
                      <li>{t("Soporte prioritario")}</li>
                    </ul>
                  </div>
                )}
                <BotonWhatsApp
                  mensaje={`¡Hola! Quiero saber más sobre el Plan ${p.nombre}${full ? " Full" : ""}`}
                  etiqueta={`pricing_hogar_plan_${p.nombre.toLowerCase()}${full ? "_full" : ""}`}
                >
                  {t("Contratá ahora")}
                </BotonWhatsApp>
              </div>
            </li>
          ))}
        </ul>
        <p className="pl-n">
          {t(
            "* Estos servicios están sujetos a disponibilidad técnica y condiciones de red.",
          )}
        </p>
      </div>
    </section>
  );
}
