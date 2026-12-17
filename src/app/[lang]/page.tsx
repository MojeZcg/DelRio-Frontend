import { fijarIdioma, metadatos, type ParamsIdioma } from "@/i18n/servidor";
import Animaciones from "@/components/sitio/Animaciones";
import ArmaTuPlan from "@/components/sitio/ArmaTuPlan";
import BarraPlanes from "@/components/sitio/BarraPlanes";
import Opiniones from "@/components/sitio/Opiniones";
import Planes from "@/components/sitio/Planes";
import {
  EmpresasInicio,
  Eventos,
  Nosotros,
  Portada,
  PorQue,
  RedInterna,
  YaSosCliente,
} from "@/components/sitio/secciones";
import { contactos } from "@/lib/contacto";
import { leerPlanes } from "@/lib/planes";

export const generateMetadata = ({ params }: ParamsIdioma) =>
  metadatos(
    params,
    "/",
    "DelRio Internet | Internet por Fibra Óptica en Mendoza",
    "Conectate al mundo sin límites con DelRio Internet. Planes simétricos de alta velocidad, soporte técnico e instalación profesional en Mendoza.",
    {
      robots: { index: true, follow: true },
      authors: [
        { name: "DelRio Internet", url: "https://delriointernet.com.ar" },
      ],
      publisher: "DelRio Internet",
      keywords: [
        "internet en Perdriel",
        "internet en Mendoza",
        "proveedor de internet en Perdriel",
        "proveedor de internet en Mendoza",
        "internet fibra óptica Mendoza",
        "internet de alta velocidad Mendoza",
      ],
    },
  );

export default async function Home({ params }: ParamsIdioma) {
  await fijarIdioma(params);
  const { planes, full } = await leerPlanes();

  return (
    <div className="v4 ini">
      <main>
        <div
          className="sr-only"
          itemScope
          itemType="https://schema.org/InternetServiceProvider"
        >
          <meta itemProp="name" content="DelRio Internet" />
          <meta itemProp="url" content="https://delriointernet.com.ar/" />
          <meta
            itemProp="description"
            content="Proveedor de internet por fibra óptica para hogares y empresas en Mendoza."
          />
          <meta itemProp="telephone" content={contactos.fisico.telefono} />
          <meta itemProp="email" content={contactos.emails.administracion} />
          <meta itemProp="areaServed" content="Mendoza" />
          <meta itemProp="sameAs" content={contactos.fisico.maps} />

          <div
            itemProp="address"
            itemScope
            itemType="https://schema.org/PostalAddress"
          >
            <meta itemProp="streetAddress" content="Quintana 1281" />
            <meta itemProp="addressLocality" content="Perdriel" />
            <meta itemProp="addressRegion" content="Mendoza" />
            <meta itemProp="postalCode" content="M5507" />
            <meta itemProp="addressCountry" content="AR" />
          </div>
        </div>
        <Portada />
        <Planes planes={planes} full={full} />
        <ArmaTuPlan planes={planes} full={full} />
        <PorQue foto="2" />
        <Opiniones />
        <RedInterna />
        <EmpresasInicio />
        <Eventos />
        <Nosotros />
        <YaSosCliente />
        <BarraPlanes planes={planes} />
        <Animaciones />
      </main>
    </div>
  );
}
