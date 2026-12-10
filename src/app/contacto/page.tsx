import ContactForm from "@/components/contactpage/ContactForm";
import Animaciones from "@/components/sitio/Animaciones";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import { Cabecera } from "@/components/sitio/secciones";
import { contactos } from "@/lib/contacto";

export const metadata = {
  title: "DelRio Internet | Contacto",
  description:
    "¿Tenés dudas o necesitás asesoramiento? En DelRio Internet te atendemos por WhatsApp, por teléfono o en nuestra oficina de Perdriel, Mendoza.",
  keywords: [
    "contratar internet en Mendoza",
    "contratar internet en Perdriel",
    "contacto proveedor de internet Mendoza",
    "soporte técnico internet Mendoza",
    "atención al cliente internet Mendoza",
  ],
  alternates: {
    canonical: "/contacto",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "DelRio Internet", url: "https://delriointernet.com.ar" }],
  publisher: "DelRio Internet",
};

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

export default function ContactPage() {
  return (
    <div className="v4 con">
      <main>
        <Cabecera momento="noche">
          <h1>Contactanos</h1>
          <p>Elegí el área y escribinos por WhatsApp.</p>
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
                    <h2>{c.nombre}</h2>
                    <p>{c.detalle}</p>
                    <b>
                      {c.numero
                        .replace("+54 ", "")
                        .replace(/(\d{3}) (\d{3})(\d{4})/, "$1 $2 $3")}
                    </b>
                    <span>Escribir por WhatsApp</span>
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
              <h2>Vení a la oficina</h2>
              <p>{contactos.fisico.direccion}</p>
              <dl>
                <div>
                  <dt>Lunes a viernes</dt>
                  <dd>8:30 a 18:00</dd>
                </div>
                <div>
                  <dt>Sábados</dt>
                  <dd>9:00 a 13:00</dd>
                </div>
                <div>
                  <dt>Teléfono fijo</dt>
                  <dd>
                    <a href={`tel:+54${contactos.fisico.telefono}`}>
                      261 476 4700
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Correo</dt>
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
                Cómo llegar
              </a>
            </div>
          </div>
        </section>
        <Animaciones />
      </main>
    </div>
  );
}
