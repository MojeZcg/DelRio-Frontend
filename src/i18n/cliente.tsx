"use client";

import { createContext, use, type ReactNode } from "react";
import { ruta, type Idioma } from "./idiomas";
import type { ClaveCliente, Textos, Valores } from "./textos";

const Contexto = createContext<{ lang: Idioma; textos: Textos }>({
  lang: "es",
  textos: {},
});

export function ProveedorIdioma({
  children,
  ...valor
}: {
  lang: Idioma;
  textos: Textos;
  children: ReactNode;
}) {
  return <Contexto value={valor}>{children}</Contexto>;
}

/** Idioma, textos y enlaces para los componentes interactivos. */
export function useIdioma() {
  const { lang, textos } = use(Contexto);
  return {
    lang,
    t: (clave: ClaveCliente, valores?: Valores) => {
      const texto = textos[clave] ?? clave;
      return valores
        ? texto.replace(/\{(\w+)\}/g, (todo, k) => String(valores[k] ?? todo))
        : texto;
    },
    enlace: (camino: string) => ruta(lang, camino),
  };
}
