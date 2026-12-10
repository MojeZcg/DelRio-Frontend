import Animaciones from "@/components/sitio/Animaciones";
import BarraPlanes from "@/components/sitio/BarraPlanes";
import Elegir from "@/components/sitio/Elegir";
import Planes from "@/components/sitio/Planes";
import {
  Beneficios,
  Pasos,
  PorQue,
  PortadaHogar,
  Preguntas,
  RedInterna,
  TablaPlanes,
  YaSosCliente,
} from "@/components/sitio/secciones";
import { leerPlanes } from "@/lib/planes";

export const metadata = {
  title: "DelRio Internet | Internet para tu hogar en Mendoza",
  description:
    "Disfrutá en tu casa de una conexión estable y veloz con DelRio Internet: planes simétricos para streaming, videollamadas y gaming, con soporte confiable e instalación profesional.",
  keywords: [
    "internet residencial en Perdriel",
    "internet residencial en Mendoza",
    "internet para el hogar en Mendoza",
    "fibra óptica hogar Mendoza",
    "wifi para casa en Mendoza",
  ],
  alternates: {
    canonical: "/hogar",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "DelRio Internet", url: "https://delriointernet.com.ar" }],
  publisher: "DelRio Internet",
};

export default async function InternetHogarPage() {
  const planes = await leerPlanes();

  return (
    <div className="v4 hog">
      <main>
        <PortadaHogar />
        <Planes planes={planes} />
        <Elegir planes={planes} />
        <Beneficios />
        <TablaPlanes planes={planes} />
        <Pasos />
        <PorQue foto="4" />
        <RedInterna />
        <Preguntas />
        <YaSosCliente />
        <BarraPlanes planes={planes} />
        <Animaciones />
      </main>
    </div>
  );
}
