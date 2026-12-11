"use client";

import { LOCALES, type Idioma } from "@/i18n/idiomas";
import { useIdioma } from "@/i18n/cliente";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { contactos } from "@/lib/contacto";
import { COLORES, type DatosGoogle } from "@/lib/sitio";
import { cn } from "@/lib/utils";

// Mientras dure la visita se usa la misma respuesta al volver a esta página.
const pedidos: Partial<Record<Idioma, Promise<DatosGoogle>>> = {};

function pedir(lang: Idioma) {
  pedidos[lang] ??= fetch(`/api/opiniones?lang=${lang}`).then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  });
  return pedidos[lang];
}

/** Opiniones de Google Maps, textuales. Si Google no responde, queda el enlace. */
export default function Opiniones() {
  const { t, lang } = useIdioma();
  const lista = useRef<HTMLUListElement>(null);
  const seccion = useRef<HTMLElement>(null);
  const parado = useRef(false);
  const [barra, setBarra] = useState({ ancho: 30, izq: 0 });
  const [visto, setVisto] = useState(false);
  const [datos, setDatos] = useState<DatosGoogle | null>(null);

  // Se piden recién al acercarse a la sección.
  useEffect(() => {
    const s = seccion.current;
    if (!s) return;
    let vivo = true;
    let ultimo = 0;
    const alBajar = () => (ultimo = performance.now());
    addEventListener("scroll", alBajar, { passive: true });
    // Dibujarlas traba un instante: se espera a que la persona deje de bajar,
    // salvo que ya esté llegando.
    const mostrar = (d: DatosGoogle) => {
      if (!vivo) return;
      const lejos = s.getBoundingClientRect().top > innerHeight * 1.2;
      if (lejos && performance.now() - ultimo < 150) {
        setTimeout(() => mostrar(d), 100);
        return;
      }
      removeEventListener("scroll", alBajar);
      setDatos(d);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        pedir(lang).then(mostrar, () => {});
      },
      { rootMargin: "800px" },
    );
    io.observe(s);
    return () => {
      vivo = false;
      removeEventListener("scroll", alBajar);
      io.disconnect();
    };
  }, [lang]);

  function mover(d: number) {
    const l = lista.current;
    if (!l || l.children.length < 2) return;
    const [a, b] = l.children as unknown as HTMLElement[];
    const paso = b.offsetLeft - a.offsetLeft;
    const fin = l.scrollWidth - l.clientWidth - 8;
    const left =
      d > 0 && l.scrollLeft >= fin
        ? 0
        : d < 0 && l.scrollLeft <= 8
          ? l.scrollWidth
          : l.scrollLeft + d * paso;
    l.scrollTo({ left, behavior: "smooth" });
  }

  function marcar() {
    const l = lista.current;
    if (!l) return;
    const resto = l.scrollWidth - l.clientWidth;
    const v = l.clientWidth / l.scrollWidth;
    setBarra({
      ancho: v * 100,
      izq: (resto > 0 ? l.scrollLeft / resto : 0) * (1 - v) * 100,
    });
  }

  // Avance solo mientras se ve, sin el mouse encima y hasta que la persona lo toque.
  useEffect(() => {
    const s = seccion.current;
    if (!s) return;
    parado.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let encima = false;
    let ver = false;
    const entra = () => (encima = true);
    const sale = () => (encima = false);
    s.addEventListener("pointerenter", entra);
    s.addEventListener("pointerleave", sale);
    s.addEventListener("focusin", entra);
    s.addEventListener("focusout", sale);
    const io = new IntersectionObserver(
      ([e]) => {
        ver = e.isIntersecting;
        if (ver) setVisto(true);
      },
      { threshold: 0.3 },
    );
    io.observe(s);
    const id = setInterval(() => {
      if (!parado.current && !encima && ver && !document.hidden) mover(1);
    }, 4500);
    return () => {
      clearInterval(id);
      io.disconnect();
      s.removeEventListener("pointerenter", entra);
      s.removeEventListener("pointerleave", sale);
      s.removeEventListener("focusin", entra);
      s.removeEventListener("focusout", sale);
    };
  }, []);

  const parar = () => (parado.current = true);
  const nota = datos?.nota.toLocaleString(LOCALES[lang]);
  const opiniones = [...(datos?.opiniones ?? [])].sort(
    (a, b) => b.nota - a.nota,
  );

  return (
    <section
      ref={seccion}
      className={cn("ops", visto && "visto", !opiniones.length && "ops-sin")}
      aria-labelledby="opiniones"
    >
      <div className="ops-h">
        <h2 id="opiniones">{t("Lo que dicen nuestros clientes")}</h2>
        <p>
          {t("Reseñas publicadas en")} <span translate="no">Google Maps</span>.
        </p>
      </div>
      <div className="ops-g">
        <div className="ops-p">
          {datos && datos.nota > 0 ? (
            <>
              <p className="ops-n">
                <b>{nota}</b>
                <span>{t("de 5")}</span>
              </p>
              <p
                className="ops-s"
                role="img"
                aria-label={t("{n} de 5 estrellas", { n: nota ?? "" })}
                style={{ "--n": `${datos.nota * 20}%` } as CSSProperties}
              >
                <i>★★★★★</i>
              </p>
              <p>{t("Promedio de {n} opiniones", { n: datos.total })}</p>
            </>
          ) : (
            <p className="ops-v">
              {t("Leé las opiniones de nuestros clientes en")}{" "}
              <span translate="no">Google Maps</span>.
            </p>
          )}
          <a
            className="btn"
            href={datos?.url || contactos.fisico.maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Leer todas en Google")}
          </a>
        </div>
        {opiniones.length > 0 && (
          <div className="ops-c">
            <ul
              ref={lista}
              className="ops-l"
              tabIndex={0}
              onScroll={marcar}
              onPointerDown={parar}
              onKeyDown={parar}
            >
              {opiniones.map((o, i) => (
                <li
                  key={o.id}
                  style={
                    { "--q": COLORES[i % COLORES.length] } as CSSProperties
                  }
                >
                  <p
                    className="ops-e"
                    role="img"
                    aria-label={t("{n} de 5 estrellas", { n: o.nota })}
                  >
                    {"★".repeat(Math.round(o.nota))}
                  </p>
                  <p className="ops-t">{o.texto}</p>
                  <a
                    className="ops-m"
                    href={o.url || o.perfil}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Ver en")} <span translate="no">Google Maps</span>
                  </a>
                  <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={o.foto}
                      alt=""
                      width={52}
                      height={52}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <p>
                      <b>
                        <a
                          href={o.perfil}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {o.nombre}
                        </a>
                      </b>
                      <br />
                      {o.cuando}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="ops-x">
              <div className="ops-r" aria-hidden="true">
                <i
                  style={{ width: `${barra.ancho}%`, left: `${barra.izq}%` }}
                />
              </div>
              <div className="ops-b">
                <button
                  type="button"
                  aria-label={t("Opiniones anteriores")}
                  onClick={() => {
                    parar();
                    mover(-1);
                  }}
                />
                <button
                  type="button"
                  aria-label={t("Opiniones siguientes")}
                  onClick={() => {
                    parar();
                    mover(1);
                  }}
                />
              </div>
            </div>
            <p className="ops-a">
              {t(
                "Selección de Google, primero las mejor calificadas. Google no verifica las reseñas.",
              )}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
