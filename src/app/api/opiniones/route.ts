import { NextResponse, type NextRequest } from "next/server";
import { placeId, type DatosGoogle } from "@/lib/sitio";

export const dynamic = "force-dynamic";

const CAMPOS = "rating,userRatingCount,googleMapsUri,reviews";
/** Opiniones que la empresa pidió no mostrar. */
const OCULTAS = ["giuliana luz"];

type Resena = {
  name: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  googleMapsUri?: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
};

const nada = (status: number) =>
  NextResponse.json(
    { error: "sin opiniones" },
    { status, headers: { "Cache-Control": "no-store" } },
  );

/**
 * Trae nota y opiniones de Google Maps sin exponer la clave. No se guarda
 * nada: las condiciones de Google no permiten almacenar las reseñas.
 */
export async function GET(req: NextRequest) {
  // Cada consulta cuenta para el cupo de Google: solo se atiende al sitio.
  if (req.headers.get("sec-fetch-site") !== "same-origin") return nada(403);

  // Solo cambia el idioma de las fechas: cada opinión va como se escribió.
  const pedido = req.nextUrl.searchParams.get("lang") ?? "";
  const codigo = ["en", "de"].includes(pedido) ? pedido : "es-419";

  const clave = process.env.GOOGLE_PLACES_API_KEY;
  if (!clave) return nada(503);

  try {
    const r = await fetch(
      `https://places.googleapis.com/v1/places/${placeId}?languageCode=${codigo}`,
      {
        headers: { "X-Goog-Api-Key": clave, "X-Goog-FieldMask": CAMPOS },
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!r.ok) {
      console.error("Opiniones de Google:", r.status, await r.text());
      return nada(502);
    }
    const g = await r.json();
    const datos: DatosGoogle = {
      nota: g.rating ?? 0,
      total: g.userRatingCount ?? 0,
      url: g.googleMapsUri ?? "",
      opiniones: ((g.reviews ?? []) as Resena[])
        .map((o) => ({
          id: o.name,
          nombre: o.authorAttribution?.displayName ?? "",
          perfil: o.authorAttribution?.uri ?? "",
          foto: o.authorAttribution?.photoUri ?? "",
          nota: o.rating ?? 0,
          // El original, tal como lo escribió la persona.
          texto: o.originalText?.text ?? o.text?.text ?? "",
          cuando: o.relativePublishTimeDescription ?? "",
          url: o.googleMapsUri ?? "",
        }))
        .filter(
          (o) =>
            o.nombre && o.texto && !OCULTAS.includes(o.nombre.toLowerCase()),
        ),
    };
    return NextResponse.json(datos, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (e) {
    console.error("Opiniones de Google:", e);
    return nada(502);
  }
}
