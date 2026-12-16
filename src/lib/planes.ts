import { t } from "@/i18n/servidor";
import type { Clave } from "@/i18n/textos";
import { consultarCeleris } from "./estado";
import { planesDeReserva, type Plan } from "./sitio";

type PlanCeleris = {
  id: number;
  nombre: string;
  tipo_cliente: string | null;
  megas: number;
  precio: number;
  precio_sin_impuestos: number | null;
  moneda: string;
};

const COLORES = ["#1661ec", "#323dd8", "#24228f"];

/** Palabras del catálogo interno que no le dicen nada a quien visita el sitio. */
const SOBRA = /\b(plan|ftth|residencial|hogar|internet|fibra)\b/gi;
/** La velocidad va aparte: "(100Mb)", "300 megas". */
const VELOCIDAD = /\(?\s*\d+\s*(mb|mbps|megas?)\b\s*\)?/gi;

/** "FTTH Standard (300Mb)" es, para el sitio, "Estándar". */
const nombreVisible = (nombre: string) =>
  nombre
    .replace(VELOCIDAD, " ")
    .replace(SOBRA, " ")
    .replace(/\bstandard\b/i, "Estándar")
    .replace(/\belite\b/i, "Élite")
    .replace(/\s+/g, " ")
    .trim() || nombre;

/**
 * Planes hogareños publicados en Celeris: de ahí salen nombre, velocidad y
 * precio. Los textos de venta son del sitio. Si Celeris no los publica o no
 * responde, quedan los de reserva, para que la página nunca salga sin planes.
 */
async function publicados(): Promise<Plan[]> {
  const todos = await consultarCeleris<PlanCeleris[]>("planes", 300);
  const hogar = todos?.filter(
    (p) => p.tipo_cliente === "residencial" && p.moneda === "ARS",
  );
  if (!hogar?.length) return planesDeReserva;

  return hogar.map((p, i) => {
    // Por velocidad y no por nombre: los textos hablan de para qué alcanza.
    const base = planesDeReserva.find((r) => r.megas === p.megas);
    return {
      nombre: nombreVisible(p.nombre),
      megas: p.megas,
      precio: p.precio,
      sinImpuestos: p.precio_sin_impuestos,
      descripcion: base?.descripcion ?? "Internet simétrico por fibra óptica.",
      para: base?.para ?? "",
      color: base?.color ?? COLORES[i % COLORES.length],
      recomendado: base?.recomendado,
    };
  });
}

/** Los planes con sus textos en el idioma de la página. */
export async function leerPlanes(): Promise<Plan[]> {
  return (await publicados()).map((p) => ({
    ...p,
    descripcion: t(p.descripcion as Clave),
    para: p.para && t(p.para as Clave),
  }));
}
