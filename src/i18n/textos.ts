import type { Idioma } from "./idiomas";
import * as de from "./de";
import * as en from "./en";

/**
 * El texto en español es la clave: si falta una traducción, no compila.
 * "cliente" reúne lo que usan los componentes interactivos, que es lo único
 * que se le manda al navegador.
 */
export type ClaveCliente = keyof typeof en.cliente;
export type Clave = ClaveCliente | keyof typeof en.servidor;
export type Textos = Partial<Record<string, string>>;
export type Valores = Record<string, string | number>;

export const textosCliente: Record<Idioma, Textos> = {
  es: {},
  en: en.cliente,
  de: de.cliente,
};
export const textos: Record<Idioma, Textos> = {
  es: {},
  en: { ...en.cliente, ...en.servidor },
  de: { ...de.cliente, ...de.servidor },
};

export function traducir(dic: Textos, clave: string, valores?: Valores) {
  const texto = dic[clave] ?? clave;
  return valores
    ? texto.replace(/\{(\w+)\}/g, (todo, k) => String(valores[k] ?? todo))
    : texto;
}
