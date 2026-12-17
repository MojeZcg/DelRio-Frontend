import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../globals.css";
import { ProveedorIdioma } from "@/i18n/cliente";
import { IDIOMAS, LOCALES } from "@/i18n/idiomas";
import { fijarIdioma, type ParamsIdioma } from "@/i18n/servidor";
import { textosCliente } from "@/i18n/textos";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Adicionales from "@/components/layout/Adicionales";

const getMonserrat = Montserrat({
  variable: "--font-monserrat",
  subsets: ["latin"],
  // Con "optional", en la primera visita o con conexión lenta la página entera
  // quedaba en Arial. Mientras llega se usa una letra de medidas equivalentes.
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://delriointernet.com.ar"),
  title: "DelRio Internet",
  description:
    "DelRio Internet es un proveedor de internet de Mendoza, Argentina. Conectamos hogares y empresas con internet rápido y confiable, precios accesibles y soporte técnico local.",
  keywords: [
    "Internet",
    "Internet Mendoza",
    "DelRio Internet",
    "ISP Mendoza",
    "internet Mendoza",
    "fibra óptica Mendoza",
    "internet hogar",
    "internet empresas",
    "proveedor de internet",
    "internet rural Mendoza",
    "internet alta velocidad",
  ],
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "DelRio Internet" }],
  publisher: "DelRio Internet",
  openGraph: {
    type: "website",
    locale: "es_AR",
    title: "DelRio Internet | Internet por fibra óptica en Mendoza",
    description:
      "Internet por fibra óptica e inalámbrico en Mendoza. Conexión rápida y estable, con soporte local.",
    url: "https://delriointernet.com.ar",
    siteName: "DelRio Internet",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "DelRio Internet",
      },
    ],
  },
};

export const generateStaticParams = () => IDIOMAS.map((lang) => ({ lang }));

export default async function RootLayout({
  children,
  params,
}: ParamsIdioma & { children: React.ReactNode }) {
  const lang = await fijarIdioma(params);

  return (
    <html lang={LOCALES[lang]} className={getMonserrat.variable}>
      <body className="antialiased">
        <ProveedorIdioma lang={lang} textos={textosCliente[lang]}>
          <Navbar />
          {children}
          <Footer />
        </ProveedorIdioma>

        {!process.env.NEXT_PUBLIC_VISTA_PREVIA && <Adicionales />}
      </body>
    </html>
  );
}
