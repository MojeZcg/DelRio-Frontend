import { t } from "@/i18n/servidor";

const API =
  process.env.CELERIS_API_URL ??
  "https://api-275789303139.southamerica-west1.run.app/api";
const EMPRESA = "delrio-internet";

export type Incidencia = {
  id: number;
  titulo: string;
  mensaje: string | null;
  zonas: string | null;
  clase: "interrupcion" | "degradacion" | "mantenimiento";
  estado: "en_curso" | "programada" | "resuelta";
  inicio: string;
  fin: string | null;
  fin_estimado: string | null;
};

export type Disponibilidad = {
  porcentaje: number | null;
  segundos_sin_servicio: number;
  dias: { fecha: string; segundos_sin_servicio: number }[];
};

export type Estado = {
  estado: "operativo" | "degradacion" | "mantenimiento" | "interrupcion";
  incidencias: Incidencia[];
  disponibilidad: Disponibilidad | null;
};

/** Lo que la empresa publica en Celeris. Sin respuesta es null: nunca se supone. */
export async function consultarCeleris<T>(
  que: "estado" | "planes",
  revalidate: number,
): Promise<T | null> {
  try {
    const r = await fetch(`${API}/public/empresas/${EMPRESA}/${que}`, {
      next: { revalidate },
      signal: AbortSignal.timeout(8000),
    });
    return r.ok ? await r.json() : null;
  } catch (e) {
    console.error(`Celeris (${que}):`, e);
    return null;
  }
}

export const leerEstado = (revalidate: number) =>
  consultarCeleris<Estado>("estado", revalidate);

export function duracion(seg: number) {
  if (seg < 60) return seg > 0 ? t("menos de 1 min") : "0 min";
  const min = Math.round(seg / 60);
  if (min < 60) return `${min} min`;
  return `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}`;
}
