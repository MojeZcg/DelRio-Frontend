"use client";

import { LOCALES } from "@/i18n/idiomas";
import { useIdioma } from "@/i18n/cliente";
import { useEffect, useRef } from "react";
import { COLORES } from "@/lib/sitio";

const TOTAL = 10000;
const DURACION = 3200;
/** Puntos de acceso desde los que se van "conectando" las personas. */
const ANTENAS = [
  [0.62, 0.3],
  [0.88, 0.62],
  [0.4, 0.8],
  [0.97, 0.12],
  [0.12, 0.25],
];

type Persona = { x: number; y: number; cuando: number; color: number };

/**
 * "Hasta 10.000 personas": un punto por persona. Arranca al verse, llega a
 * 10.000 y se queda ahí. Ordenados por momento de encendido, cada cuadro
 * dibuja solo los puntos nuevos en lugar de los diez mil.
 */
export default function ContadorEventos() {
  const { t, lang } = useIdioma();
  const lienzo = useRef<HTMLCanvasElement>(null);
  const numero = useRef<HTMLElement>(null);

  useEffect(() => {
    const cv = lienzo.current;
    const num = numero.current;
    const x = cv?.getContext("2d");
    if (!cv || !num || !x) return;

    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let personas: Persona[] = [];
    let ancho = 0,
      W = 0,
      H = 0,
      avance = quieto ? 1 : 0,
      hechos = 0,
      cuadro = 0,
      empezo = quieto;

    const dibujar = () => {
      const s = Math.max(1.6, W / 720) * 1.45;
      let k = hechos;
      while (k < personas.length && personas[k].cuando <= avance) k++;
      // Un solo trazo por color: mucho más liviano que pintar punto por punto.
      const trazos = COLORES.map(() => new Path2D());
      for (let i = hechos; i < k; i++) {
        const p = personas[i];
        trazos[p.color].rect(p.x * W, p.y * H, s, s);
      }
      trazos.forEach((t, n) => {
        x.fillStyle = COLORES[n];
        x.fill(t);
      });
      hechos = k;
    };

    const armar = () => {
      const r = cv.getBoundingClientRect();
      // En el celular el alto cambia al esconderse la barra: no vale la pena.
      if (r.width === ancho) return;
      ancho = r.width;
      const dpr = Math.min(devicePixelRatio, 1.5);
      W = cv.width = r.width * dpr;
      H = cv.height = r.height * dpr;
      const nx = Math.round(Math.sqrt((TOTAL * W) / H));
      const ny = Math.ceil(TOTAL / nx);
      let max = 0;
      personas = Array.from({ length: TOTAL }, (_, i) => {
        const px = ((i % nx) + 0.5 + Math.sin(i * 7.3) * 0.28) / nx;
        const py = (Math.floor(i / nx) + 0.5 + Math.cos(i * 3.1) * 0.28) / ny;
        let cuando = 9,
          color = 0;
        ANTENAS.forEach(([ax, ay], k) => {
          const dx = ((px - ax) * W) / H;
          const d = Math.sqrt(dx * dx + (py - ay) * (py - ay));
          if (d < cuando) {
            cuando = d;
            color = k;
          }
        });
        max = Math.max(max, cuando);
        return { x: px, y: py, cuando, color };
      });
      for (const p of personas)
        p.cuando = (p.cuando / max) * 0.9 + Math.random() * 0.1;
      personas.sort((a, b) => a.cuando - b.cuando);
      const s = Math.max(1.6, W / 720);
      x.fillStyle = "#2b3f86";
      const fondo = new Path2D();
      for (const p of personas) fondo.rect(p.x * W, p.y * H, s, s);
      x.fill(fondo);
      hechos = 0;
      dibujar();
    };

    let ocioso = 0;
    const medir = new ResizeObserver(() => {
      if (!window.requestIdleCallback) return armar();
      cancelIdleCallback(ocioso);
      ocioso = requestIdleCallback(armar, { timeout: 800 });
    });
    const cerca = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        cerca.disconnect();
        medir.observe(cv);
      },
      { rootMargin: "1500px" },
    );
    cerca.observe(cv);

    const ver = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || empezo) return;
        empezo = true;
        ver.disconnect();
        const inicio = performance.now();
        const seguir = (t: number) => {
          const p = Math.min(1, (t - inicio) / DURACION);
          avance = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
          num.textContent = Math.round(avance * TOTAL).toLocaleString(
            LOCALES[lang],
          );
          dibujar();
          if (p < 1) cuadro = requestAnimationFrame(seguir);
        };
        cuadro = requestAnimationFrame(seguir);
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    ver.observe(num);

    return () => {
      cancelAnimationFrame(cuadro);
      window.cancelIdleCallback?.(ocioso);
      medir.disconnect();
      cerca.disconnect();
      ver.disconnect();
    };
  }, [lang]);

  return (
    <>
      <canvas ref={lienzo} aria-hidden="true" />
      <p className="ev-n">
        {t("Hasta")} <b ref={numero}>{TOTAL.toLocaleString(LOCALES[lang])}</b>{" "}
        {t("personas")}
      </p>
    </>
  );
}
