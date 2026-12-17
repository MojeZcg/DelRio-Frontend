import { t } from "@/i18n/servidor";
import type { Clave } from "@/i18n/textos";
import { consultarCeleris } from "./estado";
import {
  fullDeReserva,
  planesDeReserva,
  type Plan,
  type PlanesHogar,
} from "./sitio";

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
const SOBRA = /\b(plan|full|ftth|residencial|hogar|internet|fibra)\b/gi;
/** La velocidad va aparte: "(100Mb)", "300 megas". */
const VELOCIDAD = /\(?\s*\d+\s*(mb|mbps|megas?)\b\s*\)?/gi;

const esFull = (p: PlanCeleris) => /\bfull\b/i.test(p.nombre);

/** "FTTH Standard (300Mb)" es, para el sitio, "Standard". */
const nombreVisible = (nombre: string) =>
  nombre
    .replace(VELOCIDAD, " ")
    .replace(SOBRA, " ")
    .replace(/\belite\b/i, "Élite")
    .replace(/\s+/g, " ")
    .trim() || nombre;

/**
 * Planes hogareños publicados en Celeris: de ahí salen nombre, velocidad y
 * precio. Los textos de venta son del sitio. Si Celeris no los publica o no
 * responde, quedan los de reserva, para que la página nunca salga sin planes.
 */
async function publicados(): Promise<PlanesHogar> {
  const todos = await consultarCeleris<PlanCeleris[]>("planes", 300);
  const hogar = (todos ?? [])
    .filter((p) => p.tipo_cliente === "residencial" && p.moneda === "ARS")
    .sort((a, b) => a.megas - b.megas);
  const comunes = hogar.filter((p) => !esFull(p));
  if (!comunes.length) return { planes: planesDeReserva, full: fullDeReserva };

  const armar = (p: PlanCeleris, i: number): Plan => {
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
  };
  return { planes: comunes.map(armar), full: hogar.filter(esFull).map(armar) };
}

/** Los planes con sus textos en el idioma de la página. */
export async function leerPlanes(): Promise<PlanesHogar> {
  const traducir = (p: Plan): Plan => ({
    ...p,
    descripcion: t(p.descripcion as Clave),
    para: p.para && t(p.para as Clave),
  });
  const { planes, full } = await publicados();
  return { planes: planes.map(traducir), full: full.map(traducir) };
}
