import "server-only";
import type { Metadata } from "next";
import { cache } from "react";
import { esIdioma, IDIOMAS, LOCALES, ruta, type Idioma } from "./idiomas";
import { textos, traducir, type Clave, type Valores } from "./textos";

export type ParamsIdioma = { params: Promise<{ lang: string }> };

/** El idioma del pedido en curso: lo fijan el layout y cada página. */
const actual = cache((): { lang: Idioma } => ({ lang: "es" }));

export async function fijarIdioma(params: ParamsIdioma["params"]) {
  const { lang } = await params;
  actual().lang = esIdioma(lang) ? lang : "es";
  return actual().lang;
}

export const idioma = () => actual().lang;
export const t = (clave: Clave, valores?: Valores) =>
  traducir(textos[idioma()], clave, valores);
export const enlace = (camino: string) => ruta(idioma(), camino);

/** Título, descripción y direcciones de cada idioma para los buscadores. */
export async function metadatos(
  params: ParamsIdioma["params"],
  camino: string,
  titulo: Clave,
  descripcion: Clave,
  extra: Metadata = {},
): Promise<Metadata> {
  const { lang: pedido } = await params;
  const lang: Idioma = esIdioma(pedido) ? pedido : "es";
  const title = traducir(textos[lang], titulo);
  const description = traducir(textos[lang], descripcion);

  return {
    ...extra,
    title,
    description,
    // Las palabras clave están pensadas para quien busca en español.
    keywords: lang === "es" ? extra.keywords : undefined,
    alternates: {
      canonical: ruta(lang, camino),
      languages: {
        ...Object.fromEntries(
          IDIOMAS.map((l) => [LOCALES[l], ruta(l, camino)]),
        ),
        "x-default": camino,
      },
    },
    openGraph: {
      type: "website",
      locale: { es: "es_AR", en: "en_US", de: "de_DE" }[lang],
      title,
      description,
      url: ruta(lang, camino),
      siteName: "DelRio Internet",
      images: [
        {
          url: lang === "es" ? "/og.jpg" : `/og-${lang}.jpg`,
          width: 1200,
          height: 630,
          alt: "DelRio Internet",
        },
      ],
    },
  };
}
