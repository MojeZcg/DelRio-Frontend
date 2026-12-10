"use client";

import { useState } from "react";
import { pesos, type Plan } from "@/lib/sitio";
import { cn } from "@/lib/utils";
import { BotonWhatsApp } from "./BotonWhatsApp";

const QUIENES = [
  "1 a 2 personas: redes, YouTube, clases",
  "3 a 4 personas: streaming en varias pantallas",
  "5 o más personas: gaming, home office, cámaras",
];
const WIFI = [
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
const EXTRAS = [
  {
    t: "IP fija",
    d: "Para cámaras, servidores o acceso remoto",
    resumen: "Beneficios Full, IP fija",
  },
  {
    t: "Router WiFi 6",
    d: "Más dispositivos, menos interferencia",
    resumen: "Beneficios Full, WiFi 6",
  },
];
const PASOS = ["Velocidad", "WiFi en casa", "Extras"];
const PREGUNTAS = [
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

export default function ArmaTuPlan({ planes }: { planes: Plan[] }) {
  const [paso, setPaso] = useState(0);
  const [vel, setVel] = useState(Math.min(1, planes.length - 1));
  const [wifi, setWifi] = useState(0);
  const [extras, setExtras] = useState<number[]>([]);

  const plan = planes[vel];
  const aCotizar = [
    WIFI[wifi].resumen,
    ...EXTRAS.filter((_, i) => extras.includes(i)).map((e) => e.resumen),
  ].filter(Boolean);
  const mensaje = `¡Hola! Armé mi plan en la web: Plan ${plan.nombre} de ${plan.megas} megas (${pesos(plan.precio)} por mes)${aCotizar.length ? `. A cotizar: ${aCotizar.join("; ")}` : ""}.`;

  return (
    <section className="builder" id="armar">
      <div className="in">
        <div>
          <h2>
            Armá tu plan
            <br />
            en 3 pasos
          </h2>
          <p className="d">
            Elegí la velocidad, sumá WiFi en toda la casa y los extras que
            necesites. Te mostramos el precio antes de escribirnos.
          </p>
          <div className="summary" aria-live="polite">
            <div className="row">
              <span>
                Plan {plan.nombre}, {plan.megas} Mb
              </span>
              <span>{pesos(plan.precio)}</span>
            </div>
            {aCotizar.map((a) => (
              <div className="row" key={a}>
                <span>{a}</span>
                <span>a cotizar</span>
              </div>
            ))}
            <div className="tot">
              <span>Total mensual*</span>
              <b>{pesos(plan.precio)}</b>
            </div>
            <BotonWhatsApp mensaje={mensaje} etiqueta="home_arma_tu_plan">
              Enviar por WhatsApp
            </BotonWhatsApp>
            <p className="nota">
              * Los ítems “a cotizar” se suman al confirmar con un asesor.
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
                {p}
              </button>
            ))}
          </div>
          <div className="pane on" key={paso}>
            <p className="q-lbl">{PREGUNTAS[paso]}</p>
            {paso === 0 &&
              planes.map((p, i) => (
                <Opcion
                  key={p.nombre}
                  activa={vel === i}
                  titulo={`${p.megas} Mb`}
                  detalle={
                    planes.length === 3 ? QUIENES[i] : `Plan ${p.nombre}`
                  }
                  valor={pesos(p.precio)}
                  onClick={() => setVel(i)}
                />
              ))}
            {paso === 1 &&
              WIFI.map((w, i) => (
                <Opcion
                  key={w.t}
                  activa={wifi === i}
                  titulo={w.t}
                  detalle={w.d}
                  valor={i ? "A cotizar" : "Incluido"}
                  onClick={() => setWifi(i)}
                />
              ))}
            {paso === 2 &&
              EXTRAS.map((e, i) => (
                <Opcion
                  key={e.t}
                  activa={extras.includes(i)}
                  titulo={e.t}
                  detalle={e.d}
                  valor="A cotizar"
                  onClick={() =>
                    setExtras((x) =>
                      x.includes(i) ? x.filter((y) => y !== i) : [...x, i],
                    )
                  }
                />
              ))}
          </div>
          {paso < 2 ? (
            <button
              type="button"
              className="btn next"
              onClick={() => setPaso(paso + 1)}
            >
              Siguiente: {PASOS[paso + 1]}
            </button>
          ) : (
            <BotonWhatsApp
              mensaje={mensaje}
              etiqueta="home_arma_tu_plan_final"
              className="btn next"
            >
              Listo, enviar por WhatsApp
            </BotonWhatsApp>
          )}
        </div>
      </div>
    </section>
  );
}
