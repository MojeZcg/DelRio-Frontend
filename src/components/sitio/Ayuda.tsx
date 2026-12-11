"use client";

import { useIdioma } from "@/i18n/cliente";
import { useState, type ReactNode } from "react";
import { BotonWhatsApp } from "./BotonWhatsApp";
import type { Idioma } from "@/i18n/idiomas";
import type { ClaveCliente } from "@/i18n/textos";
import { contactos } from "@/lib/contacto";
import { portalHref } from "@/lib/sitio";
import { cn } from "@/lib/utils";

const CATEGORIAS = {
  wifi: "WiFi y router",
  conexion: "Conexión",
  pagos: "Pagos y facturas",
  cuenta: "Mi cuenta",
} as const;
type Categoria = keyof typeof CATEGORIAS;

const ARTICULOS: [Categoria, ClaveCliente, ClaveCliente][] = [
  [
    "wifi",
    "Cómo cambiar el nombre y la clave del WiFi",
    "Conectate a tu WiFi y abrí en el navegador la dirección que figura en la etiqueta del router. Entrá con el usuario y la clave de esa misma etiqueta, buscá la sección WiFi o Wireless, hacé el cambio y guardá. Después hay que volver a conectar todos los dispositivos con la clave nueva. Si no podés entrar, escribile a [soporte](soporte).",
  ],
  [
    "wifi",
    "Reiniciar el router correctamente",
    "Desenchufalo de la corriente, esperá 30 segundos y volvé a enchufarlo. En unos minutos vuelve la conexión. No aprietes el botón Reset: borra la configuración.",
  ],
  [
    "wifi",
    "2.4 GHz o 5 GHz: a qué red conectarte",
    "La de 5 GHz es más rápida y sirve cuando estás cerca del router. La de 2.4 GHz es más lenta, pero llega más lejos y atraviesa mejor las paredes.",
  ],
  [
    "conexion",
    "Mi internet anda lento: qué revisar",
    "Reiniciá el router, acercate a él y fijate si hay descargas o actualizaciones en otros dispositivos. Si podés, probá con una computadora conectada por cable: si por cable anda bien, el problema es el WiFi. Si sigue lento, escribile a [soporte](soporte).",
  ],
  [
    "conexion",
    "Cómo medir tu velocidad real",
    "Conectá una computadora al router con un cable de red, cerrá los demás programas y entrá a [Speedtest](speedtest) o [Fast](fast). Por WiFi el resultado suele ser menor, porque depende de la distancia y de las paredes.",
  ],
  [
    "conexion",
    "Las luces de la ONU: qué significa cada una",
    "PON fija: la fibra llega bien. LOS en rojo: no llega la señal; revisá que el cable de fibra esté bien enchufado y sin dobleces, y escribile a [soporte](soporte). LAN encendida: hay un equipo conectado por cable.",
  ],
  [
    "pagos",
    "Cómo pagar la factura",
    "Entrá al [Portal de Clientes](portal) para ver tu saldo y los medios de pago disponibles. Si tenés dudas, escribile a [Administración](administracion).",
  ],
  [
    "pagos",
    "Descargar facturas y recibos",
    "Están en el [Portal de Clientes](portal), junto con el historial de tus pagos.",
  ],
  [
    "cuenta",
    "Primer ingreso al Portal de Clientes",
    "Entrá desde el botón [Portal Clientes](portal), arriba a la derecha. Si todavía no tenés tu usuario y tu clave, o no te acordás, pedíselos a [Administración](administracion).",
  ],
];

const ENLACES: Record<string, string> = {
  portal: portalHref,
  speedtest: "https://www.speedtest.net/es",
  fast: "https://fast.com/es/",
};
const AREAS: Record<string, string> = {
  soporte: contactos.soporte.whatsapp,
  administracion: contactos.administracion.whatsapp,
};
const ENLACE = /\[([^\]]+)\]\((\w+)\)/;

/** El texto del artículo con sus [menciones](destino) convertidas en enlaces. */
function conEnlaces(texto: string, titulo: string, lang: Idioma) {
  // split con dos grupos devuelve: texto, mención, destino, texto…
  const partes = texto.split(new RegExp(ENLACE, "g"));
  return partes.map((parte, i) => {
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return parte;
    const destino = partes[i + 1];
    if (destino in AREAS)
      return (
        <BotonWhatsApp
          key={i}
          className="enlace"
          href={`${AREAS[destino]}?text=${encodeURIComponent(`¡Hola! Necesito ayuda con: ${titulo}`)}`}
          area={destino}
          etiqueta={`ayuda_articulo_${destino}`}
        >
          {parte}
        </BotonWhatsApp>
      );
    return (
      <a
        key={i}
        className="enlace"
        href={ENLACES[destino].replace(
          /\/es\b/,
          lang === "en" ? "" : `/${lang}`,
        )}
        target="_blank"
        rel="noopener noreferrer"
      >
        {parte}
      </a>
    );
  });
}

const plano = (s: string) =>
  s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** El paisaje llega armado desde el servidor para no mandarlo como JavaScript. */
export default function Ayuda({ paisaje }: { paisaje: ReactNode }) {
  const { t, lang } = useIdioma();
  const [texto, setTexto] = useState("");
  const [cat, setCat] = useState<Categoria | "todo">("todo");
  const buscado = plano(texto.trim());
  const visibles = ARTICULOS.filter(
    ([c, titulo, d]) =>
      (cat === "todo" || c === cat) &&
      plano(`${t(titulo)} ${t(d)} ${t(CATEGORIAS[c])}`).includes(buscado),
  );
  const probar = (palabra: string, rotulo: string) => (
    <button
      type="button"
      onClick={() => {
        setTexto(palabra);
        setCat("todo");
      }}
    >
      {rotulo}
    </button>
  );

  return (
    <>
      <section className="cab dia-c">
        {paisaje}
        <div className="wrap">
          <h1>{t("¿En qué te ayudamos?")}</h1>
          <p>
            {t(
              "WiFi, router, velocidad y facturación. Encontrá el paso a paso sin esperar al teléfono.",
            )}
          </p>
          <div className="busca">
            <input
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder={t("Escribí tu consulta")}
              aria-label={t("Buscar en la ayuda")}
            />
          </div>
          <p className="prueba">
            {t("Probá con")} {probar(t("clave"), t("clave del WiFi"))},{" "}
            {probar(t("lento"), t("internet lento"))} {t("o")}{" "}
            {probar(t("factura"), t("pagar la factura"))}
          </p>
        </div>
      </section>
      <section className="lista">
        <div className="wrap">
          <div className="cats">
            {(
              ["todo", ...Object.keys(CATEGORIAS)] as (Categoria | "todo")[]
            ).map((c) => (
              <button
                key={c}
                type="button"
                className={cn("cat-btn", cat === c && "on")}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c === "todo" ? t("Todo") : t(CATEGORIAS[c])}
              </button>
            ))}
            <span id="resCount" aria-live="polite">
              {visibles.length === 1
                ? t("1 artículo")
                : t("{n} artículos", { n: visibles.length })}
            </span>
          </div>
          <div className="arts4">
            {visibles.map(([c, titulo, d]) => (
              <details key={titulo} className={`art4 k-${c}`}>
                <summary>
                  {t(titulo)}
                  <small>{t(CATEGORIAS[c])}</small>
                </summary>
                <p>{conEnlaces(t(d), titulo, lang)}</p>
              </details>
            ))}
          </div>
          {!visibles.length && (
            <div className="nada">
              <h2>{t("No encontramos algo similar a tu consulta")}</h2>
              <p>{t("Escribinos por WhatsApp y te ayuda una persona.")}</p>
              <div>
                {[
                  { ...contactos.soporte, area: "soporte" },
                  { ...contactos.administracion, area: "administracion" },
                ].map((c) => (
                  <BotonWhatsApp
                    key={c.area}
                    href={`${c.whatsapp}?text=${encodeURIComponent(`¡Hola! Necesito ayuda con: ${texto.trim()}`)}`}
                    area={c.area}
                    etiqueta={`ayuda_sin_resultados_${c.area}`}
                  >
                    {t(c.nombre as ClaveCliente)}:{" "}
                    {c.numero.replace("+54 ", "")}
                  </BotonWhatsApp>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
