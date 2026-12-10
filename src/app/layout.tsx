import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import Adicionales from "@/components/layout/Adicionales";

const getMonserrat = Montserrat({
  variable: "--font-monserrat",
  subsets: ["latin"],
  // "optional" evita el re-paint del swap de fuente, que retrasaba el LCP:
  // si la fuente no llega a tiempo se usa el fallback ajustado y no se cambia.
  display: "optional",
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
        url: "/og.webp",
        width: 1536,
        height: 1024,
        alt: "DelRio Internet",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body className={`${getMonserrat.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />

        {!process.env.NEXT_PUBLIC_VISTA_PREVIA && <Adicionales />}
      </body>
    </html>
  );
}
