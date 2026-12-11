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

const SOBRAN = new Set([
  "plan",
  "ftth",
  "residencial",
  "hogar",
  "internet",
  "fibra",
]);

/** "FTTH Residencial Esencial" y "Plan Esencial" son, para el sitio, "esencial". */
const clave = (nombre: string) =>
  nombre
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace("standard", "estandar")
    .split(/[^a-z0-9]+/)
    .filter((p) => p && !SOBRAN.has(p))
    .join(" ");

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
    const base = planesDeReserva.find(
      (r) => clave(r.nombre) === clave(p.nombre),
    );
    return {
      nombre: base?.nombre ?? p.nombre.replace(/^plan\s+/i, ""),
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
