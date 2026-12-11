"use client";

import { useIdioma } from "@/i18n/cliente";
import { useEffect, useRef, useState } from "react";

type Seccion = { id: string; titulo: string; rango: string };

/** Índice de los términos: columna fija en escritorio, desplegable en celular. */
export default function IndiceTerminos({
  secciones,
}: {
  secciones: Seccion[];
}) {
  const { t } = useIdioma();
  const [activa, setActiva] = useState(secciones[0].id);
  const movil = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    // Cuenta como activa la sección que cruza el tercio de arriba.
    const ojo = new IntersectionObserver(
      (entradas) => {
        const e = entradas.find((x) => x.isIntersecting);
        if (e) setActiva(e.target.id);
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    secciones.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) ojo.observe(el);
    });
    return () => ojo.disconnect();
  }, [secciones]);

  const lista = (
    <ol>
      {secciones.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            aria-current={activa === s.id ? "true" : undefined}
            onClick={() => movil.current?.removeAttribute("open")}
          >
            {s.titulo}
            <small>{s.rango}</small>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className="tc-indice" aria-label={t("Secciones")}>
        {lista}
      </nav>
      <details className="tc-movil" ref={movil}>
        <summary>{secciones.find((s) => s.id === activa)?.titulo}</summary>
        {lista}
      </details>
    </>
  );
}
