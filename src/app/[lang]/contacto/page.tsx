import type { Clave } from "@/i18n/textos";
import { fijarIdioma, metadatos, t, type ParamsIdioma } from "@/i18n/servidor";
import ContactForm from "@/components/contactpage/ContactForm";
import Animaciones from "@/components/sitio/Animaciones";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import { Cabecera } from "@/components/sitio/secciones";
import { contactos } from "@/lib/contacto";

export const generateMetadata = ({ params }: ParamsIdioma) =>
  metadatos(
    params,
    "/contacto",
    "DelRio Internet | Contacto",
    "¿Tenés dudas o necesitás asesoramiento? En DelRio Internet te atendemos por WhatsApp, por teléfono o en nuestra oficina de Perdriel, Mendoza.",
    {
      robots: { index: true, follow: true },
      authors: [
        { name: "DelRio Internet", url: "https://delriointernet.com.ar" },
      ],
      publisher: "DelRio Internet",
      keywords: [
        "contratar internet en Mendoza",
        "contratar internet en Perdriel",
        "contacto proveedor de internet Mendoza",
        "soporte técnico internet Mendoza",
        "atención al cliente internet Mendoza",
      ],
    },
  );

const CANALES = [
  {
    ...contactos.comercial,
    detalle: "Planes, cobertura y altas nuevas",
    area: "comercial",
    mensaje:
      "¡Hola! Quiero recibir información sobre los planes de internet para mi hogar o empresa.",
  },
  {
    ...contactos.soporte,
    detalle: "Cortes, lentitud o configuración del WiFi",
    area: "soporte",
    mensaje: "¡Hola! Necesito ayuda con mi servicio de internet.",
  },
  {
    ...contactos.administracion,
    detalle: "Facturas, pagos y cambios de titular",
    area: "administracion",
    mensaje: "¡Hola! Tengo una consulta administrativa.",
  },
];

export default async function ContactPage({ params }: ParamsIdioma) {
  await fijarIdioma(params);
  return (
    <div className="v4 con">
      <main>
        <Cabecera momento="noche">
          <h1>{t("Contactanos")}</h1>
          <p>{t("Elegí el área y escribinos por WhatsApp.")}</p>
        </Cabecera>
        <section className="canales">
          <div className="wrap">
            <ul>
              {CANALES.map((c) => (
                <li key={c.area}>
                  <BotonWhatsApp
                    href={`${c.whatsapp}?text=${encodeURIComponent(c.mensaje)}`}
                    area={c.area}
                    etiqueta={`contacto_${c.area}`}
                    className=""
                  >
                    <h2>{t(c.nombre as Clave)}</h2>
                    <p>{t(c.detalle as Clave)}</p>
                    <b>
                      {c.numero
                        .replace("+54 ", "")
                        .replace(/(\d{3}) (\d{3})(\d{4})/, "$1 $2 $3")}
                    </b>
                    <span>{t("Escribir por WhatsApp")}</span>
                  </BotonWhatsApp>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="escribir">
          <div className="wrap">
            <ContactForm />
            <div className="ofi">
              <h2>{t("Vení a la oficina")}</h2>
              <p>{contactos.fisico.direccion}</p>
              <dl>
                <div>
                  <dt>{t("Lunes a viernes")}</dt>
                  <dd>{t("8:30 a 18:00")}</dd>
                </div>
                <div>
                  <dt>{t("Sábados")}</dt>
                  <dd>{t("9:00 a 13:00")}</dd>
                </div>
                <div>
                  <dt>{t("Teléfono fijo")}</dt>
                  <dd>
                    <a href={`tel:+54${contactos.fisico.telefono}`}>
                      261 476 4700
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{t("Correo")}</dt>
                  <dd>
                    <a href={`mailto:${contactos.emails.administracion}`}>
                      {contactos.emails.administracion}
                    </a>
                  </dd>
                </div>
              </dl>
              <a
                className="btn"
                href={contactos.fisico.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Cómo llegar")}
              </a>
            </div>
          </div>
        </section>
        <Animaciones />
      </main>
    </div>
  );
}
