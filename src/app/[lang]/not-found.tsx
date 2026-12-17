import { enlace, t } from "@/i18n/servidor";
import type { Metadata } from "next";
import Link from "next/link";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import { Cabecera } from "@/components/sitio/secciones";
import type { Clave } from "@/i18n/textos";
import { contactos } from "@/lib/contacto";

export const metadata: Metadata = { title: "DelRio Internet | 404" };

const DESTINOS: { href: string; titulo: Clave; detalle: Clave }[] = [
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
          <h1>{t("No encontramos esa página")}</h1>
          <p>
            {t("Puede que el enlace haya cambiado. Elegí adónde seguir,")}{" "}
            <Link href={enlace("/")} className="underline">
              {t("volvé al inicio")}
            </Link>{" "}
            {t("o")}{" "}
            <BotonWhatsApp
              href={href}
              area="soporte"
              etiqueta="404_reportar_enlace"
              className="underline"
            >
              {t("escribinos")}
            </BotonWhatsApp>
            .
          </p>
        </Cabecera>
        <section className="canales pb-24">
          <div className="wrap">
            <ul>
              {DESTINOS.map((d) => (
                <li key={d.href}>
                  <Link href={enlace(d.href)}>
                    <h2>{t(d.titulo)}</h2>
                    <p>{t(d.detalle)}</p>
                    <span>{t("Ir a {lugar}", { lugar: t(d.titulo) })}</span>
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
