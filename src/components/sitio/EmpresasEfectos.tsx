"use client";

import { useEffect } from "react";

/** Entradas al bajar y contadores de la página de Empresas. */
export default function EmpresasEfectos() {
  useEffect(() => {
    const raiz = document.querySelector(".corp");
    if (!raiz || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    raiz.classList.add("anima");

    const contar = (el: HTMLElement) => {
      const fin = Number(el.dataset.count);
      const inicio = performance.now();
      const paso = (t: number) => {
        const p = Math.min(1, (t - inicio) / 1600);
        el.textContent = Math.round(fin * (1 - (1 - p) ** 3)).toLocaleString(
          document.documentElement.lang,
        );
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    };
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          e.target
            .querySelectorAll<HTMLElement>("[data-count]")
            .forEach(contar);
          io.unobserve(e.target);
        }),
      { threshold: 0.15 },
    );
    raiz.querySelectorAll(".rv").forEach((el) => io.observe(el));

    // Lo que se mueve solo descansa mientras no se ve.
    const descanso = new IntersectionObserver(
      (es) =>
        es.forEach((e) =>
          e.target.classList.toggle("quieto", !e.isIntersecting),
        ),
      { rootMargin: "100px" },
    );
    raiz
      .querySelectorAll(".rows, .c-hero")
      .forEach((el) => descanso.observe(el));
    return () => {
      io.disconnect();
      descanso.disconnect();
    };
  }, []);

  return null;
}
