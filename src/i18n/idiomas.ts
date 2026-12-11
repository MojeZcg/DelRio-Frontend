export const IDIOMAS = ["es", "en", "de"] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const NOMBRES: Record<Idioma, string> = {
  es: "Español",
  en: "English",
  de: "Deutsch",
};

/** Para fechas, números y el atributo lang de la página. */
export const LOCALES: Record<Idioma, string> = {
  es: "es-AR",
  en: "en",
  de: "de",
};

export const SITIO = "https://delriointernet.com.ar";

export const esIdioma = (x: string): x is Idioma =>
  (IDIOMAS as readonly string[]).includes(x);

/** "/ayuda" en inglés es "/en/ayuda"; en español queda igual. */
export const ruta = (lang: Idioma, camino: string) =>
  lang === "es" ? camino : `/${lang}${camino.replace(/^\/(?=#|$)/, "")}`;

/** La dirección sin el idioma: "/en/ayuda" y "/es/ayuda" son "/ayuda". */
export const sinIdioma = (camino: string) =>
  camino.replace(/^\/(es|en|de)(?=\/|$)/, "") || "/";
