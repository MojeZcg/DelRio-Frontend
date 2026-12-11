import type { Clave } from "@/i18n/textos";
import { LOCALES } from "@/i18n/idiomas";
import {
  fijarIdioma,
  idioma,
  metadatos,
  t,
  type ParamsIdioma,
} from "@/i18n/servidor";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import Disponibilidad from "@/components/sitio/Disponibilidad";
import { contactos } from "@/lib/contacto";
import { leerEstado, type Estado, type Incidencia } from "@/lib/estado";
import "./estado.css";

export const generateMetadata = ({ params }: ParamsIdioma) =>
  metadatos(
    params,
    "/estado",
    "DelRio Internet | Estado de la red",
    "Estado de la red de DelRio Internet: cortes en curso, mantenimientos programados e historial de los últimos 60 días.",
    {
      robots: { index: true, follow: true },
      authors: [
        { name: "DelRio Internet", url: "https://delriointernet.com.ar" },
      ],
      publisher: "DelRio Internet",
    },
  );

export const revalidate = 60;

const TITULO: Record<Estado["estado"], Clave> = {
  operativo: "La red funciona con normalidad",
  degradacion: "Hay un problema en parte de la red",
  mantenimiento: "Estamos haciendo un mantenimiento",
  interrupcion: "Hay un corte en parte de la red",
};

const CLASE: Record<Incidencia["clase"], Clave> = {
  interrupcion: "Corte",
  degradacion: "Servicio lento o inestable",
  mantenimiento: "Mantenimiento",
};

const cuando = (iso: string) =>
  new Intl.DateTimeFormat(LOCALES[idioma()], {
    timeZone: "America/Argentina/Mendoza",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));

function Ficha({ inc }: { inc: Incidencia }) {
  return (
    <li className={`inc ${inc.estado}`}>
      <p className="inc-t">
        {t(CLASE[inc.clase])}
        {inc.estado === "resuelta" && ` · ${t("Resuelto")}`}
      </p>
      <h3>{inc.titulo}</h3>
      {inc.mensaje && <p className="inc-m">{inc.mensaje}</p>}
      <dl>
        {inc.zonas && (
          <div>
            <dt>{t("Zonas")}</dt>
            <dd>{inc.zonas}</dd>
          </div>
        )}
        <div>
          <dt>{inc.estado === "programada" ? t("Empieza") : t("Empezó")}</dt>
          <dd>{cuando(inc.inicio)}</dd>
        </div>
        {(inc.fin ?? inc.fin_estimado) && (
          <div>
            <dt>{inc.fin ? t("Se resolvió") : t("Fin estimado")}</dt>
            <dd>{cuando((inc.fin ?? inc.fin_estimado)!)}</dd>
          </div>
        )}
      </dl>
    </li>
  );
}

function Lista({ titulo, items }: { titulo: Clave; items: Incidencia[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2>{t(titulo)}</h2>
      <ul>
        {items.map((i) => (
          <Ficha key={i.id} inc={i} />
        ))}
      </ul>
    </section>
  );
}

export default async function EstadoPage({ params }: ParamsIdioma) {
  await fijarIdioma(params);
  const estado = await leerEstado(60);
  const de = (e: Incidencia["estado"]) =>
    estado?.incidencias.filter((i) => i.estado === e) ?? [];
  const resueltas = de("resuelta");

  return (
    <div className="v4 est">
      <main>
        <header className={estado?.estado}>
          <div className="wrap">
            <p>{t("Estado de la red")}</p>
            <h1>
              {estado
                ? t(TITULO[estado.estado])
                : t("Ahora no podemos mostrar el estado")}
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
                ? t("¿Tenés un problema que no figura acá? Avisanos.")
                : t("Si tenés un problema con tu servicio, escribinos.")}
            </p>
            <BotonWhatsApp
              href={contactos.soporte.whatsapp}
              area="soporte"
              etiqueta="estado_soporte"
            >
              {t("Escribir a soporte")}
            </BotonWhatsApp>
          </div>
        </div>
      </main>
    </div>
  );
}
