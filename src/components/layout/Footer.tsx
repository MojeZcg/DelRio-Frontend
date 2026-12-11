import { enlace, t } from "@/i18n/servidor";
import type { Clave } from "@/i18n/textos";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { TrackedContactLink } from "@/components/analytics/TrackedContactLink";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import { contactos } from "@/lib/contacto";
import { portalHref, whatsapp } from "@/lib/sitio";

const AREAS = [
  { ...contactos.soporte, area: "soporte" },
  { ...contactos.comercial, area: "comercial" },
  { ...contactos.administracion, area: "administracion" },
];

export default function Footer() {
  return (
    <>
      <footer className="ft">
        <div className="ft-w">
          <div className="ft-help">
            <div className="ft-help-t">
              <b>{t("¿Necesitás ayuda ahora?")}</b>
              <small>
                {t("Lunes a viernes de 8:30 a 18:00")}
                <br />
                {t("Sábados de 9:00 a 13:00")}
              </small>
            </div>
            {AREAS.map((a) => (
              <BotonWhatsApp
                key={a.area}
                href={a.whatsapp}
                area={a.area}
                etiqueta={`footer_${a.area}`}
                className="ft-line"
              >
                <span>{t(a.nombre as Clave)}</span>
                <b>{a.numero}</b>
              </BotonWhatsApp>
            ))}
          </div>

          <div className="ft-main">
            <div className="ft-brand">
              <Link href={enlace("/")} title={t("Inicio DelRio Internet")}>
                <Image
                  src="/logo-delrio-blanco.svg"
                  alt="DelRio Internet"
                  width={852}
                  height={438}
                  unoptimized
                />
              </Link>
              <p>
                {t(
                  "Conectamos hogares y empresas con internet de alta calidad, atención humana y un compromiso real con el servicio.",
                )}
              </p>
              <TrackedContactLink
                href={contactos.fisico.maps}
                target="_blank"
                rel="noopener noreferrer"
                contactType="maps"
                contactArea="oficina"
                contactLabel="footer_mapa"
                className="ft-addr"
              >
                <MapPin aria-hidden="true" />
                {contactos.fisico.direccion}
              </TrackedContactLink>
              <a
                className="ft-addr"
                href={`mailto:${contactos.emails.administracion}`}
              >
                <Mail aria-hidden="true" />
                {contactos.emails.administracion}
              </a>
            </div>
            <nav className="ft-col" aria-label={t("Servicios")}>
              <h2>{t("Servicios")}</h2>
              <Link href={enlace("/hogar")}>{t("Internet hogar")}</Link>
              <Link href={enlace("/empresas")}>{t("Internet empresas")}</Link>
              <Link href={enlace("/empresas#modalidades")}>
                {t("Ancho de banda dedicado")}
              </Link>
              <Link href={enlace("/#eventos")}>
                {t("Conectividad para eventos")}
              </Link>
              <Link href={enlace("/hogar#red-interna")}>
                {t("Red interna y WiFi")}
              </Link>
            </nav>
            <nav className="ft-col" aria-label={t("Clientes")}>
              <h2>{t("Clientes")}</h2>
              <a href={portalHref}>{t("Portal de Clientes")}</a>
              <Link href={enlace("/ayuda")}>{t("Ayuda")}</Link>
              <Link href={enlace("/estado")}>{t("Estado de la red")}</Link>
              <Link href={enlace("/contacto")}>{t("Contacto")}</Link>
            </nav>
            <nav className="ft-col" aria-label="DelRio">
              <h2>DelRio</h2>
              <Link href={enlace("/#sobre-nosotros")}>
                {t("Sobre nosotros")}
              </Link>
              <Link href={enlace("/terminos-condiciones")}>
                {t("Términos y condiciones")}
              </Link>
              <TrackedContactLink
                href={whatsapp("¡Hola! Quiero dar de baja mi servicio")}
                target="_blank"
                rel="noopener noreferrer"
                title={t("Dar de baja el servicio")}
                contactType="whatsapp"
                contactArea="comercial"
                contactLabel="footer_dar_de_baja"
              >
                {t("Dar de baja")}
              </TrackedContactLink>
            </nav>
          </div>

          <div className="ft-bot">
            <p>
              © {new Date().getFullYear()}{" "}
              {t("DelRio Internet. Todos los derechos reservados.")}
            </p>
            <p>
              {t("Diseño y desarrollo:")}{" "}
              <a
                href="https://www.linkedin.com/in/montenegrowalter/"
                target="_blank"
                rel="noopener noreferrer"
                title={t(
                  "Desarrollador de DelRio Internet Walter J. Montenegro",
                )}
              >
                Walter J. Montenegro
              </a>
            </p>
          </div>
        </div>
      </footer>

      <BotonWhatsApp
        mensaje="¡Hola! Me gustaría conocer los planes de internet"
        etiqueta="flotante"
        className="wa"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.8-1.1-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" />
        </svg>
        <span className="sr-only">{t("Escribinos por WhatsApp")}</span>
      </BotonWhatsApp>
    </>
  );
}
