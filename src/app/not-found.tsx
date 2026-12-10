import type { Metadata } from "next";
import Link from "next/link";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import { Cabecera } from "@/components/sitio/secciones";
import { contactos } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "DelRio Internet | Página no encontrada",
};

const DESTINOS = [
  {
    href: "/hogar",
    titulo: "Internet hogar",
    detalle: "Planes y precios para tu casa",
  },
  {
    href: "/empresas",
    titulo: "Internet empresas",
    detalle: "Conectividad para tu negocio",
  },
  {
    href: "/ayuda",
    titulo: "Ayuda",
    detalle: "WiFi, velocidad, pagos y portal",
  },
];

export default function NotFound() {
  const href = `${contactos.soporte.whatsapp}?text=${encodeURIComponent(
    "¡Hola! Encontré un enlace roto en el sitio de DelRio Internet.",
  )}`;

  return (
    <div className="v4 con">
      <main>
        <Cabecera momento="noche">
          <h1>No encontramos esa página</h1>
          <p>
            Puede que el enlace haya cambiado. Elegí adónde seguir,{" "}
            <Link href="/" className="underline">
              volvé al inicio
            </Link>{" "}
            o{" "}
            <BotonWhatsApp
              href={href}
              area="soporte"
              etiqueta="404_reportar_enlace"
              className="underline"
            >
              escribinos
            </BotonWhatsApp>
            .
          </p>
        </Cabecera>
        <section className="canales pb-24">
          <div className="wrap">
            <ul>
              {DESTINOS.map((d) => (
                <li key={d.href}>
                  <Link href={d.href}>
                    <h2>{d.titulo}</h2>
                    <p>{d.detalle}</p>
                    <span>Ir a {d.titulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}
