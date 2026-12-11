import { fijarIdioma, metadatos, t, type ParamsIdioma } from "@/i18n/servidor";
import Animaciones from "@/components/sitio/Animaciones";
import Ayuda from "@/components/sitio/Ayuda";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import Paisaje from "@/components/sitio/Paisaje";
import { contactos } from "@/lib/contacto";

export const generateMetadata = ({ params }: ParamsIdioma) =>
  metadatos(
    params,
    "/ayuda",
    "DelRio Internet | Ayuda",
    "Ayuda para clientes de DelRio Internet: WiFi, router, velocidad, pagos y Portal de Clientes.",
    {
      robots: { index: true, follow: true },
      authors: [
        { name: "DelRio Internet", url: "https://delriointernet.com.ar" },
      ],
      publisher: "DelRio Internet",
    },
  );

export default async function AyudaPage({ params }: ParamsIdioma) {
  await fijarIdioma(params);
  return (
    <div className="v4 ayu">
      <main>
        <Ayuda paisaje={<Paisaje momentos={["dia"]} />} />
        <section className="humano">
          <div className="wrap">
            <h2>{t("¿No lo pudiste resolver?")}</h2>
            <p>
              {t(
                "Hablás con personas, no con bots. Soporte cercano cuando lo necesitás.",
              )}
            </p>
            <div>
              <BotonWhatsApp
                href={contactos.soporte.whatsapp}
                area="soporte"
                etiqueta="ayuda_soporte"
              >
                {t("Escribir a soporte")}
              </BotonWhatsApp>
              <a
                className="link"
                href={`tel:${contactos.soporte.numero.replaceAll(" ", "")}`}
              >
                {contactos.soporte.numero}
              </a>
            </div>
          </div>
        </section>
        <Animaciones />
      </main>
    </div>
  );
}
