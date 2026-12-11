import Link from "next/link";
import { Download } from "lucide-react";
import IndiceTerminos from "@/components/sitio/IndiceTerminos";
import { terminosSecciones } from "@/content/terminos";

export const metadata = {
  title: "DelRio Internet | Términos y Condiciones",
  description:
    "Términos y Condiciones de prestación de servicios de Redes Del Río S.A.S. (DelRio Internet): condiciones de uso y contratación, facturación, obligaciones de las partes, responsabilidades y baja del servicio.",
  keywords: [
    "términos y condiciones DelRio Internet",
    "contrato servicio de internet Mendoza",
    "condiciones de contratación internet",
    "baja del servicio internet Mendoza",
  ],
  alternates: {
    canonical: "/terminos-condiciones",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "DelRio Internet", url: "https://delriointernet.com.ar" }],
  publisher: "DelRio Internet",
};

const total = terminosSecciones.at(-1)!.clausulas.at(-1)!.numero;
const indice = terminosSecciones.map(({ id, titulo, clausulas }) => ({
  id,
  titulo,
  rango: `${clausulas[0].numero} a ${clausulas.at(-1)!.numero}`,
}));

export default function TerminosCondicionesPage() {
  return (
    <div className="v4 tc">
      <main>
        <header className="tc-cab">
          <div className="wrap">
            <h1>Términos y condiciones</h1>
            <p>
              Las reglas del servicio que presta Redes Del Río S.A.S.:{" "}
              {terminosSecciones.length} secciones y {total} cláusulas.
            </p>
            <a
              className="btn"
              title="Descargar Términos y Condiciones DelRio Internet en PDF"
              href="/terminos-condiciones.pdf"
              download
            >
              <Download size={18} aria-hidden="true" />
              Descargar en PDF
            </a>
          </div>
        </header>

        <div className="wrap tc-cuerpo">
          <IndiceTerminos secciones={indice} />
          <div className="tc-texto">
            {terminosSecciones.map((seccion) => (
              <section key={seccion.id} id={seccion.id}>
                <h2>{seccion.titulo}</h2>
                <ol>
                  {seccion.clausulas.map((c) => (
                    <li key={c.numero} id={`clausula-${c.numero}`}>
                      <a
                        href={`#clausula-${c.numero}`}
                        aria-label={`Cláusula ${c.numero}`}
                      >
                        {c.numero}
                      </a>
                      <p>{c.texto}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            <p className="tc-duda">
              ¿Tenés dudas sobre alguna cláusula?{" "}
              <Link title="Contacto DelRio Internet" href="/contacto">
                Escribinos
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
