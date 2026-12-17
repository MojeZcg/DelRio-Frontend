"use client";

import { useIdioma } from "@/i18n/cliente";
import { useState } from "react";
import type { ClaveCliente } from "@/i18n/textos";
import { pesos, type PlanesHogar } from "@/lib/sitio";
import { cn } from "@/lib/utils";
import { BotonWhatsApp } from "./BotonWhatsApp";

const QUIENES: ClaveCliente[] = [
  "1 a 2 personas: redes, YouTube, clases",
  "3 a 4 personas: streaming en varias pantallas",
  "5 o más personas: gaming, home office, cámaras",
];
type Opcional = {
  t: ClaveCliente;
  d: ClaveCliente;
  resumen: ClaveCliente | "";
};
const WIFI: Opcional[] = [
  { t: "Con el router alcanza", d: "Casa chica o departamento", resumen: "" },
  {
    t: "2 puntos de WiFi",
    d: "Casa de dos plantas o con patio",
    resumen: "Red interna, 2 puntos WiFi",
  },
  {
    t: "Trazado de red interna",
    d: "Cableado a cada ambiente, oficina o local",
    resumen: "Red interna, trazado completo",
  },
];
const PASOS: ClaveCliente[] = ["Velocidad", "WiFi en casa", "Extras"];
const PREGUNTAS: ClaveCliente[] = [
  "¿Cuántos se conectan a la vez?",
  "¿Llega bien el WiFi a toda la casa?",
  "¿Querés sumar algo más?",
];

function Opcion({
  activa,
  titulo,
  detalle,
  valor,
  onClick,
}: {
  activa: boolean;
  titulo: string;
  detalle: string;
  valor: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={cn("choice", activa && "on")}
      aria-pressed={activa}
      onClick={onClick}
    >
      <span className="l">
        <span className="chk" />
        <span>
          <b>{titulo}</b>
          <small>{detalle}</small>
        </span>
      </span>
      <span className="r">{valor}</span>
    </button>
  );
}

export default function ArmaTuPlan({ planes, full: planesFull }: PlanesHogar) {
  const { t, lang } = useIdioma();
  const [paso, setPaso] = useState(0);
  const [vel, setVel] = useState(Math.min(1, planes.length - 1));
  const [wifi, setWifi] = useState(0);
  const [ipFija, setIpFija] = useState(false);

  const plan = planes[vel];
  // La IP fija viene con el plan Full: suma la diferencia entre los dos precios.
  const full = planesFull.find((p) => p.megas === plan.megas);
  const diferencia = full && full.precio - plan.precio;
  const total = plan.precio + (ipFija ? (diferencia ?? 0) : 0);
  const resumenes: Opcional["resumen"][] = [
    WIFI[wifi].resumen,
    ipFija && !full ? "Beneficios Full, IP fija" : "",
  ];
  const aCotizar = resumenes.filter((x) => x !== "");
  const mensaje = `¡Hola! Armé mi plan en la web: Plan ${plan.nombre}${ipFija && full ? " Full, con IP fija," : ""} de ${plan.megas} megas (${pesos(total)} por mes)${aCotizar.length ? `. A cotizar: ${aCotizar.join("; ")}` : ""}.`;

  return (
    <section className="builder" id="armar">
      <div className="in">
        <div>
          <h2>
            {t("Armá tu plan")}
            <br />
            {t("en 3 pasos")}
          </h2>
          <p className="d">
            {t(
              "Elegí la velocidad, sumá WiFi en toda la casa y los extras que necesites. Te mostramos el precio antes de escribirnos.",
            )}
          </p>
          <div className="summary" aria-live="polite">
            <div className="row">
              <span>
                {t("Plan {nombre}", { nombre: plan.nombre })}, {plan.megas} Mb
              </span>
              <span>{pesos(plan.precio, lang)}</span>
            </div>
            {ipFija && diferencia !== undefined && (
              <div className="row">
                <span>{t("Beneficios Full, IP fija")}</span>
                <span>+ {pesos(diferencia, lang)}</span>
              </div>
            )}
            {aCotizar.map((a) => (
              <div className="row" key={a}>
                <span>{t(a)}</span>
                <span>{t("a cotizar")}</span>
              </div>
            ))}
            <div className="tot">
              <span>{t("Total mensual*")}</span>
              <b>{pesos(total, lang)}</b>
            </div>
            <BotonWhatsApp mensaje={mensaje} etiqueta="home_arma_tu_plan">
              {t("Enviar por WhatsApp")}
            </BotonWhatsApp>
            <p className="nota">
              {t(
                "* Los ítems “a cotizar” se suman al confirmar con un asesor.",
              )}
            </p>
          </div>
        </div>
        <div className="steps">
          <div className="tabs">
            <span
              className="knob"
              style={{ transform: `translateX(calc(${paso} * (100% + 6px)))` }}
            />
            {PASOS.map((p, i) => (
              <button
                key={p}
                type="button"
                className={i === paso ? "on" : i < paso ? "done" : ""}
                aria-current={i === paso ? "step" : undefined}
                onClick={() => setPaso(i)}
              >
                <i>{i + 1}</i>
                {t(p)}
              </button>
            ))}
          </div>
          <div className="pane on" key={paso}>
            <p className="q-lbl">{t(PREGUNTAS[paso])}</p>
            {paso === 0 &&
              planes.map((p, i) => (
                <Opcion
                  key={p.nombre}
                  activa={vel === i}
                  titulo={`${p.megas} Mb`}
                  detalle={
                    planes.length === 3
                      ? t(QUIENES[i])
                      : t("Plan {nombre}", { nombre: p.nombre })
                  }
                  valor={pesos(p.precio, lang)}
                  onClick={() => setVel(i)}
                />
              ))}
            {paso === 1 &&
              WIFI.map((w, i) => (
                <Opcion
                  key={w.t}
                  activa={wifi === i}
                  titulo={t(w.t)}
                  detalle={t(w.d)}
                  valor={i ? t("A cotizar") : t("Incluido")}
                  onClick={() => setWifi(i)}
                />
              ))}
            {paso === 2 && (
              <Opcion
                activa={ipFija}
                titulo={t("IP fija")}
                detalle={t("Para cámaras, servidores o acceso remoto")}
                valor={
                  diferencia === undefined
                    ? t("A cotizar")
                    : `+ ${pesos(diferencia, lang)}`
                }
                onClick={() => setIpFija(!ipFija)}
              />
            )}
          </div>
          {paso < 2 ? (
            <button
              type="button"
              className="btn next"
              onClick={() => setPaso(paso + 1)}
            >
              {t("Siguiente:")} {t(PASOS[paso + 1])}
            </button>
          ) : (
            <BotonWhatsApp
              mensaje={mensaje}
              etiqueta="home_arma_tu_plan_final"
              className="btn next"
            >
              {t("Listo, enviar por WhatsApp")}
            </BotonWhatsApp>
          )}
        </div>
      </div>
    </section>
  );
}
