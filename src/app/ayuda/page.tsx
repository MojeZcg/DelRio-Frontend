import type { Metadata } from "next";
import Animaciones from "@/components/sitio/Animaciones";
import Ayuda from "@/components/sitio/Ayuda";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import Paisaje from "@/components/sitio/Paisaje";
import { contactos } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "DelRio Internet | Ayuda",
  description:
    "Ayuda para clientes de DelRio Internet: WiFi, router, velocidad, pagos y Portal de Clientes.",
  alternates: { canonical: "/ayuda" },
};

export default function AyudaPage() {
  return (
    <div className="v4 ayu">
      <main>
        <Ayuda paisaje={<Paisaje momentos={["dia"]} />} />
        <section className="humano">
          <div className="wrap">
            <h2>¿No lo pudiste resolver?</h2>
            <p>
              Hablás con personas, no con bots. Soporte cercano cuando lo
              necesitás.
            </p>
            <div>
              <BotonWhatsApp
                href={contactos.soporte.whatsapp}
                area="soporte"
                etiqueta="ayuda_soporte"
              >
                Escribir a soporte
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
