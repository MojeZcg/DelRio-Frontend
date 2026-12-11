import { idioma, t } from "@/i18n/servidor";
import { LOCALES } from "@/i18n/idiomas";
import type { CSSProperties } from "react";
import { duracion, type Disponibilidad as Datos } from "@/lib/estado";
import Aclaracion from "./Aclaracion";

const fecha = (d: string) => d.split("-").reverse().join("/");

/** Disponibilidad medida por Celeris a partir de los cortes registrados. */
export default function Disponibilidad({ datos }: { datos: Datos }) {
  const { dias, porcentaje, segundos_sin_servicio: caido } = datos;
  if (porcentaje === null) return null;
  const conCortes = dias.filter((d) => d.segundos_sin_servicio > 0).length;

  return (
    <div className="uptime rv" style={{ "--d": ".2s" } as CSSProperties}>
      <div className="top">
        <span>
          {t("Disponibilidad ·")}{" "}
          {dias.length > 1
            ? t("últimos {n} días", { n: dias.length })
            : t("hoy")}
        </span>
        <b>{porcentaje.toLocaleString(LOCALES[idioma()])}%</b>
      </div>
      <div className="ubars">
        {dias.map((d, i) => (
          <i
            key={d.fecha}
            className={d.segundos_sin_servicio > 0 ? "warn" : undefined}
            title={`${fecha(d.fecha)}: ${d.segundos_sin_servicio > 0 ? t("{tiempo} sin servicio", { tiempo: duracion(d.segundos_sin_servicio) }) : t("sin cortes")}`}
            style={{ "--i": i } as CSSProperties}
          />
        ))}
      </div>
      <div className="leg">
        <span>{fecha(dias[0].fecha)}</span>
        <span>{t("Hoy")}</span>
      </div>
      <div className="rowk">
        <span>{t("Días con cortes")}</span>
        <b>{conCortes || t("Ninguno")}</b>
      </div>
      <div className="rowk">
        <span>{t("Tiempo sin servicio por cliente, en promedio")}</span>
        <b>{duracion(caido)}</b>
      </div>
      <p className="uptime-n">
        {t(
          "Se calcula con los cortes registrados en nuestro sistema de gestión, según cuántos clientes alcanzó cada uno.",
        )}
      </p>
    </div>
  );
}

/** Lo que se ve mientras no hay una medición: el objetivo, sin simular días. */
export function DisponibilidadObjetivo() {
  return (
    <div className="uptime rv" style={{ "--d": ".2s" } as CSSProperties}>
      <div className="top">
        <span>
          {t("Disponibilidad del servicio")}{" "}
          <Aclaracion id="aclara-sla">
            {t("Depende de lo negociado y contratado por cada empresa.")}
          </Aclaracion>
        </span>
        <b>99{t(",7%")}</b>
      </div>
      <div className="umeta">
        <i />
      </div>
      <div className="rowk">
        <span>{t("Equivale por mes a")}</span>
        <b>{t("Hasta 2 h 10 min sin servicio")}</b>
      </div>
      <div className="rowk">
        <span>{t("Monitoreo")}</span>
        <b>{t("Todos los días, las 24 horas")}</b>
      </div>
    </div>
  );
}
