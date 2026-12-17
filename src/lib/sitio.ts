import { LOCALES, type Idioma } from "@/i18n/idiomas";
import { contactos } from "@/lib/contacto";

/** Enlace de WhatsApp al área comercial con el mensaje ya escrito. */
export const whatsapp = (mensaje: string) =>
  `${contactos.comercial.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const portalHref =
  "https://www.celeris.ar/portal/login?empresa=delrio-internet";

/** En español "$25.000"; en los otros idiomas se aclara que son pesos argentinos. */
export const pesos = (n: number, lang: Idioma = "es") => {
  const valor = Math.round(n).toLocaleString(LOCALES[lang]);
  return { es: `$${valor}`, en: `ARS ${valor}`, de: `${valor} ARS` }[lang];
};

export type Plan = {
  nombre: string;
  megas: number;
  precio: number;
  /** Sin IVA, para la leyenda obligatoria. */
  sinImpuestos: number | null;
  descripcion: string;
  para: string;
  color: string;
  recomendado?: boolean;
};

/** Los Full llevan el mismo nombre que su plan común: "Full" lo agrega la página. */
export type PlanesHogar = { planes: Plan[]; full: Plan[] };

/** Copia de lo publicado en Celeris (12/2026), por si no responde. */
export const planesDeReserva: Plan[] = [
  {
    nombre: "Esencial",
    megas: 100,
    precio: 25000,
    sinImpuestos: 20661,
    descripcion: "Velocidad para navegación, redes sociales y uso básico.",
    para: "Una o dos personas: redes, videos y clases.",
    color: "#1661ec",
  },
  {
    nombre: "Standard",
    megas: 300,
    precio: 33100,
    sinImpuestos: 27355,
    descripcion: "Equilibrio perfecto para hogares con múltiples dispositivos.",
    para: "La familia entera conectada a la vez, con streaming.",
    color: "#323dd8",
    recomendado: true,
  },
  {
    nombre: "Élite",
    megas: 500,
    precio: 39400,
    sinImpuestos: 32562,
    descripcion: "Velocidad máxima para streaming, gaming y trabajo remoto.",
    para: "Casas grandes, juegos en línea y trabajo remoto.",
    color: "#24228f",
  },
];

const [esencial, standard, elite] = planesDeReserva;
export const fullDeReserva: Plan[] = [
  { ...esencial, precio: 29900, sinImpuestos: 24711 },
  { ...standard, precio: 39700, sinImpuestos: 32810 },
  { ...elite, precio: 47000, sinImpuestos: 38843 },
];

export const COLORES = ["#13c08f", "#ffd200", "#1e9bff", "#ff3dbb", "#ff9a3c"];

/** Ficha de Del Río Internet en Google Maps. */
export const placeId = "ChIJYQ25iH11fpYRN30cmfVutoM";

/** Lo que devuelve /api/opiniones, traído de Google Maps en el momento. */
export type DatosGoogle = {
  nota: number;
  total: number;
  url: string;
  opiniones: {
    id: string;
    nombre: string;
    perfil: string;
    foto: string;
    nota: number;
    texto: string;
    cuando: string;
    url: string;
  }[];
};

/** Logos de clientes ya recortados: nombre → ancho y alto del archivo, y su sitio. */
export const logos: Record<string, [string, number, number, string]> = {
  ypf: ["YPF", 336, 84, "https://www.ypf.com/"],
  holcim: ["Holcim", 336, 78, "https://www.holcim.com.ar/"],
  chandon: ["Chandon", 336, 68, "https://www.chandon.com.ar/"],
  casarena: ["Casarena", 336, 110, "https://www.casarena.com/"],
  tuboscope: [
    "Tuboscope",
    287,
    124,
    "https://www.nov.com/about/our-business-units/tuboscope",
  ],
  himan: ["Himan", 336, 86, "https://himan.com.ar/"],
  tahan: ["Tahan", 327, 124, "https://empresastahan.com/"],
  suri: ["Suri", 336, 88, "https://www.suri-sa.com.ar/"],
  petroleum: ["Clear Petroleum", 336, 103, "https://clear.com.ar/"],
  agricola: ["Punto Luján Agrícola", 246, 124, "https://lujanagricola.com.ar/"],
  crexell: ["Crexell", 191, 124, "https://www.crexellsa.com/"],
  hormiserv: ["Hormiserv", 336, 51, "https://www.hormiserv.com/"],
  tapaus: [
    "Casa Tapaus",
    179,
    124,
    "https://www.instagram.com/casatapaus/?hl=en",
  ],
  matervini: ["Matervini", 207, 124, "https://www.matervini.com/"],
  maxiconsumo: ["Maxiconsumo", 126, 124, "https://www.maxiconsumo.com/"],
};
