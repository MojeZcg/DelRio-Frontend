import {
  enlace,
  fijarIdioma,
  metadatos,
  t,
  type ParamsIdioma,
} from "@/i18n/servidor";
import Link from "next/link";
import { Download } from "lucide-react";
import { LOCALES } from "@/i18n/idiomas";
import IndiceTerminos from "@/components/sitio/IndiceTerminos";
import { terminosSecciones } from "@/content/terminos";

export const generateMetadata = ({ params }: ParamsIdioma) =>
  metadatos(
    params,
    "/terminos-condiciones",
    "DelRio Internet | Términos y Condiciones",
    "Términos y Condiciones de prestación de servicios de Redes Del Río S.A.S. (DelRio Internet): condiciones de uso y contratación, facturación, obligaciones de las partes, responsabilidades y baja del servicio.",
    {
      robots: { index: true, follow: true },
      authors: [
        { name: "DelRio Internet", url: "https://delriointernet.com.ar" },
      ],
      publisher: "DelRio Internet",
      keywords: [
        "términos y condiciones DelRio Internet",
        "contrato servicio de internet Mendoza",
        "condiciones de contratación internet",
        "baja del servicio internet Mendoza",
      ],
    },
  );

const total = terminosSecciones.at(-1)!.clausulas.at(-1)!.numero;
const indice = terminosSecciones.map(({ id, titulo, clausulas }) => ({
  id,
  titulo,
  rango: `${clausulas[0].numero} – ${clausulas.at(-1)!.numero}`,
}));

export default async function TerminosCondicionesPage({
  params,
}: ParamsIdioma) {
  const lang = await fijarIdioma(params);
  return (
    <div className="v4 tc">
      <main>
        <header className="tc-cab">
          <div className="wrap">
            <h1>{t("Términos y condiciones")}</h1>
            <p>
              {t(
                "Las reglas del servicio que presta Redes Del Río S.A.S.: {n} secciones y {total} cláusulas.",
                { n: terminosSecciones.length, total },
              )}
              {lang !== "es" && (
                <> {t("Este documento está disponible solo en español.")}</>
              )}
            </p>
            <a
              className="btn"
              title={t(
                "Descargar Términos y Condiciones DelRio Internet en PDF",
              )}
              href="/terminos-condiciones.pdf"
              download
            >
              <Download size={18} aria-hidden="true" />
              {t("Descargar en PDF")}
            </a>
          </div>
        </header>

        <div className="wrap tc-cuerpo">
          <IndiceTerminos secciones={indice} />
          <div className="tc-texto" lang="es-AR">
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
            <p className="tc-duda" lang={LOCALES[lang]}>
              {t("¿Tenés dudas sobre alguna cláusula?")}{" "}
              <Link
                title={t("Contacto DelRio Internet")}
                href={enlace("/contacto")}
              >
                {t("Escribinos")}
              </Link>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
