import type { Metadata } from "next";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import Disponibilidad from "@/components/sitio/Disponibilidad";
import { contactos } from "@/lib/contacto";
import { leerEstado, type Estado, type Incidencia } from "@/lib/estado";
import "./estado.css";

export const metadata: Metadata = {
  title: "DelRio Internet | Estado de la red",
  description:
    "Estado de la red de DelRio Internet: cortes en curso, mantenimientos programados e historial de los últimos 60 días.",
  alternates: { canonical: "/estado" },
};

export const revalidate = 60;

const TITULO: Record<Estado["estado"], string> = {
  operativo: "La red funciona con normalidad",
  degradacion: "Hay un problema en parte de la red",
  mantenimiento: "Estamos haciendo un mantenimiento",
  interrupcion: "Hay un corte en parte de la red",
};

const CLASE: Record<Incidencia["clase"], string> = {
  interrupcion: "Corte",
  degradacion: "Servicio lento o inestable",
  mantenimiento: "Mantenimiento",
};

const FORMATO = new Intl.DateTimeFormat("es-AR", {
  timeZone: "America/Argentina/Mendoza",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const cuando = (iso: string) => FORMATO.format(new Date(iso));

function Ficha({ inc }: { inc: Incidencia }) {
  return (
    <li className={`inc ${inc.estado}`}>
      <p className="inc-t">
        {CLASE[inc.clase]}
        {inc.estado === "resuelta" && " · Resuelto"}
      </p>
      <h3>{inc.titulo}</h3>
      {inc.mensaje && <p className="inc-m">{inc.mensaje}</p>}
      <dl>
        {inc.zonas && (
          <div>
            <dt>Zonas</dt>
            <dd>{inc.zonas}</dd>
          </div>
        )}
        <div>
          <dt>{inc.estado === "programada" ? "Empieza" : "Empezó"}</dt>
          <dd>{cuando(inc.inicio)}</dd>
        </div>
        {(inc.fin ?? inc.fin_estimado) && (
          <div>
            <dt>{inc.fin ? "Se resolvió" : "Fin estimado"}</dt>
            <dd>{cuando((inc.fin ?? inc.fin_estimado)!)}</dd>
          </div>
        )}
      </dl>
    </li>
  );
}

function Lista({ titulo, items }: { titulo: string; items: Incidencia[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2>{titulo}</h2>
      <ul>
        {items.map((i) => (
          <Ficha key={i.id} inc={i} />
        ))}
      </ul>
    </section>
  );
}

export default async function EstadoPage() {
  const estado = await leerEstado(60);
  const de = (e: Incidencia["estado"]) =>
    estado?.incidencias.filter((i) => i.estado === e) ?? [];
  const resueltas = de("resuelta");

  return (
    <div className="v4 est">
      <main>
        <header className={estado?.estado}>
          <div className="wrap">
            <p>Estado de la red</p>
            <h1>
              {estado
                ? TITULO[estado.estado]
                : "Ahora no podemos mostrar el estado"}
            </h1>
          </div>
        </header>
        <div className="wrap cuerpo">
          <Lista titulo="En curso" items={de("en_curso")} />
          <Lista titulo="Programado" items={de("programada").reverse()} />
          {estado?.disponibilidad && (
            <Disponibilidad datos={estado.disponibilidad} />
          )}
          <Lista titulo="Resueltas" items={resueltas} />
          <div className="est-ayuda">
            <p>
              {estado
                ? "¿Tenés un problema que no figura acá? Avisanos."
                : "Si tenés un problema con tu servicio, escribinos."}
            </p>
            <BotonWhatsApp
              href={contactos.soporte.whatsapp}
              area="soporte"
              etiqueta="estado_soporte"
            >
              Escribir a soporte
            </BotonWhatsApp>
          </div>
        </div>
      </main>
    </div>
  );
}
