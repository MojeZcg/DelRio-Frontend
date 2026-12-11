import type { CSSProperties } from "react";
import Aclaracion from "@/components/sitio/Aclaracion";
import { BotonWhatsApp } from "@/components/sitio/BotonWhatsApp";
import Disponibilidad, {
  DisponibilidadObjetivo,
} from "@/components/sitio/Disponibilidad";
import EmpresasEfectos from "@/components/sitio/EmpresasEfectos";
import Modalidad from "@/components/sitio/Modalidad";
import { Logos } from "@/components/sitio/secciones";
import { leerEstado } from "@/lib/estado";
import { contactos } from "@/lib/contacto";
import "./empresas.css";

export const metadata = {
  title: "DelRio Internet | Internet para Empresas en Mendoza",
  description:
    "Impulsá tu negocio con DelRio Internet: conectividad para empresas con alta velocidad simétrica, estabilidad y soporte técnico especializado para que tu empresa no se detenga.",
  keywords: [
    "internet empresarial en Mendoza",
    "internet para empresas en Perdriel",
    "fibra óptica empresarial Mendoza",
    "internet dedicado Mendoza",
    "internet simétrico empresas Mendoza",
  ],
  alternates: {
    canonical: "/empresas",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "DelRio Internet", url: "https://delriointernet.com.ar" }],
  publisher: "DelRio Internet",
};

export default async function EmpresasPage() {
  const datos = (await leerEstado(600))?.disponibilidad;
  // Con pocos días medidos el número no dice nada.
  const medida =
    datos && datos.porcentaje !== null && datos.dias.length >= 30
      ? datos
      : null;

  return (
    <main className="corp">
      <header className="c-hero">
        <div className="wrap">
          <span className="c-eye rv">DelRio Empresas</span>
          <h1 className="rv" style={{ "--d": ".1s" } as CSSProperties}>
            Conectividad corporativa para empresas que{" "}
            <span>no pueden detenerse.</span>
          </h1>
          <p className="c-lead rv" style={{ "--d": ".2s" } as CSSProperties}>
            Fibra óptica simétrica con ancho de banda garantizado, monitoreo
            permanente y un ejecutivo de cuenta que conoce tu operación.
          </p>
          <div className="ctas rv" style={{ "--d": ".3s" } as CSSProperties}>
            <a className="c-btn pri" href="#contacto-emp">
              Agendar una reunión
            </a>
            <a className="c-btn sec" href="#modalidades">
              Ver modalidades
            </a>
          </div>
          <div className="kpis rv" style={{ "--d": ".4s" } as CSSProperties}>
            <div>
              <b>
                <span data-count="99">99</span>,7%
              </b>
              <span>
                disponibilidad del servicio{" "}
                <Aclaracion id="aclara-kpi">
                  Depende de lo negociado y contratado por cada empresa.
                </Aclaracion>
              </span>
            </div>
            <div>
              <b>
                &lt;<span data-count="24">24</span> h
              </b>
              <span>resolución de incidencias, en horario hábil</span>
            </div>
            <div>
              <b>1:1</b>
              <span>subida igual a bajada, en todos los planes</span>
            </div>
            <div>
              <b>24/7</b>
              <span>monitoreo de la conexión en tiempo real</span>
            </div>
          </div>
        </div>
      </header>

      <section className="c-logos">
        <p className="rv">Empresas de la región que confían en nosotros</p>
        <div className="rows rv">
          <div className="row-m">
            <Logos
              nombres={[
                "holcim",
                "ypf",
                "chandon",
                "solnet",
                "casarena",
                "tuboscope",
                "himan",
                "tahan",
                "suri",
                "petroleum",
                "agricola",
                "crexell",
                "hormiserv",
                "tapaus",
                "matervini",
                "maxiconsumo",
              ]}
            />
          </div>
        </div>
      </section>

      <section className="c-sec">
        <div className="wrap">
          <div className="cx-head">
            <div className="rv">
              <span className="c-eye">Capacidades</span>
              <h2 className="c-h2">
                Infraestructura propia, <span>gestionada por personas.</span>
              </h2>
            </div>
            <p className="c-lead rv" style={{ "--d": ".1s" } as CSSProperties}>
              No revendemos ancho de banda: la red es nuestra, de punta a punta.
              Eso nos permite garantizar velocidad, responder rápido y adaptar
              el servicio a cada empresa.
            </p>
          </div>
          <div className="caps">
            <div className="cap rv">
              <span className="num">01</span>
              <h3>Velocidad simétrica garantizada</h3>
              <p>
                El mismo rendimiento de carga y descarga para videoconferencias,
                servidores y operaciones en la nube.
              </p>
            </div>
            <div className="cap rv" style={{ "--d": ".1s" } as CSSProperties}>
              <span className="num">02</span>
              <h3>Ancho de banda dedicado</h3>
              <p>
                Capacidad reservada solo para tu empresa, con disponibilidad
                continua y rendimiento constante.
              </p>
            </div>
            <div className="cap rv" style={{ "--d": ".2s" } as CSSProperties}>
              <span className="num">03</span>
              <h3>Monitoreo proactivo</h3>
              <p>
                Supervisamos la conexión en tiempo real para detectar y resolver
                incidencias antes de que te afecten.
              </p>
            </div>
            <div className="cap rv">
              <span className="num">04</span>
              <h3>Instalación profesional</h3>
              <p>
                ONU Bridge, fibra fusionada, roseta y patchcord: mínima pérdida
                de señal y lista para escalar.
              </p>
            </div>
            <div className="cap rv" style={{ "--d": ".1s" } as CSSProperties}>
              <span className="num">05</span>
              <h3>SLA a medida</h3>
              <p>
                Acuerdos de nivel de servicio adaptados a los objetivos de cada
                empresa, con compensación por incumplimiento.
              </p>
            </div>
            <div className="cap rv" style={{ "--d": ".2s" } as CSSProperties}>
              <span className="num">06</span>
              <h3>Facturación corporativa</h3>
              <p>
                Facturación electrónica y condiciones comerciales ajustadas a tu
                negocio.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="c-sec" id="modalidades">
        <div className="wrap">
          <div className="cx-head">
            <div className="rv">
              <span className="c-eye">Modalidades de servicio</span>
              <h2 className="c-h2">
                Elegí el nivel de servicio{" "}
                <span>que tu operación necesita.</span>
              </h2>
            </div>
            <div
              className="rv"
              style={{ "--d": ".1s", justifySelf: "end" } as CSSProperties}
            >
              <Modalidad />
            </div>
          </div>
          <div className="tiers rv" id="tiers" data-mode="empresa">
            <div className="tier">
              <span className="lab">Empresa Standard</span>
              <div className="sp">
                50<small> Mbps</small>
              </div>
              <p className="ds">
                Conectividad confiable para negocios en crecimiento.
              </p>
              <ul>
                <li>
                  <span>Velocidad</span>Simétrica
                </li>
                <li>
                  <span>Soporte</span>
                  <b className="m-emp">Prioritario</b>
                  <b className="m-ded">Dedicado 24/7</b>
                </li>
                <li>
                  <span>IP fija</span>Opcional
                </li>
                <li>
                  <span>Ancho de banda</span>
                  <b className="m-emp">Compartido</b>
                  <b className="m-ded">Reservado</b>
                </li>
              </ul>
              <a className="c-btn sec" href="#contacto-emp">
                Solicitar propuesta
              </a>
            </div>
            <div className="tier rec">
              <span className="lab">
                Empresa Esencial <em>Recomendado</em>
              </span>
              <div className="sp">
                100<small> Mbps</small>
              </div>
              <p className="ds">
                Rendimiento garantizado para oficinas y equipos exigentes.
              </p>
              <ul>
                <li>
                  <span>Velocidad</span>Simétrica
                </li>
                <li>
                  <span>Soporte</span>
                  <b className="m-emp">Prioritario</b>
                  <b className="m-ded">Dedicado 24/7</b>
                </li>
                <li>
                  <span>IP fija</span>Incluida
                </li>
                <li>
                  <span>Ancho de banda</span>
                  <b className="m-emp">Compartido</b>
                  <b className="m-ded">Reservado</b>
                </li>
              </ul>
              <a className="c-btn pri" href="#contacto-emp">
                Solicitar propuesta
              </a>
            </div>
            <div className="tier">
              <span className="lab">Empresa Elite</span>
              <div className="sp">
                300<small> Mbps</small>
              </div>
              <p className="ds">Máxima capacidad para operaciones críticas.</p>
              <ul>
                <li>
                  <span>Velocidad</span>Simétrica
                </li>
                <li>
                  <span>Soporte</span>
                  <b className="m-emp">Prioritario</b>
                  <b className="m-ded">Dedicado 24/7</b>
                </li>
                <li>
                  <span>IP fija y WiFi 6</span>Incluidos
                </li>
                <li>
                  <span>Ancho de banda</span>
                  <b className="m-emp">Compartido</b>
                  <b className="m-ded">Reservado + SLA</b>
                </li>
              </ul>
              <a className="c-btn sec" href="#contacto-emp">
                Solicitar propuesta
              </a>
            </div>
            <div className="tier-medida">
              <div>
                <h3>¿Necesitás un plan personalizado?</h3>
                <p>
                  Contanos qué velocidad buscás, cuántas sedes tenés y cómo
                  trabajás. Armamos una propuesta para tu empresa.
                </p>
              </div>
              <BotonWhatsApp
                className="c-btn sec"
                mensaje="¡Hola! Quiero consultar por un plan de internet personalizado para mi empresa."
                etiqueta="empresas_plan_personalizado"
              >
                Consultar plan personalizado
              </BotonWhatsApp>
            </div>
          </div>
          <p className="c-note">
            Propuesta a medida según dirección, modalidad y condiciones
            comerciales.
          </p>
        </div>
      </section>

      <section className="c-sec">
        <div className="wrap sla">
          <div>
            <span className="c-eye rv">Nivel de servicio</span>
            <h2 className="c-h2 rv" style={{ "--d": ".1s" } as CSSProperties}>
              Un servicio que se mide, <span>y se cumple.</span>
            </h2>
            <table className="rv" style={{ "--d": ".2s" } as CSSProperties}>
              <tbody>
                <tr>
                  <td>Resolución de incidencias</td>
                  <td>&lt; 24 h hábiles</td>
                </tr>
                <tr>
                  <td>Monitoreo de la conexión</td>
                  <td>Tiempo real, 24/7</td>
                </tr>
                <tr>
                  <td>Canal de soporte</td>
                  <td>Directo, con ejecutivo</td>
                </tr>
                <tr>
                  <td>Compensación por incumplimiento</td>
                  <td>Según SLA firmado</td>
                </tr>
                <tr>
                  <td>Seguimiento de cada caso</td>
                  <td>Personalizado</td>
                </tr>
              </tbody>
            </table>
          </div>
          {medida ? (
            <Disponibilidad datos={medida} />
          ) : (
            <DisponibilidadObjetivo />
          )}
        </div>
      </section>

      <section className="c-sec">
        <div className="wrap">
          <div className="cx-head">
            <div className="rv">
              <span className="c-eye">Cómo trabajamos</span>
              <h2 className="c-h2">
                De la primera reunión <span>a la operación.</span>
              </h2>
            </div>
          </div>
          <div className="proc rv">
            <div className="pstep">
              <span className="num">01</span>
              <h3>Relevamiento</h3>
              <p>
                Visitamos el sitio y entendemos tu operación, sedes y
                requerimientos.
              </p>
              <span className="t">Semana 1</span>
            </div>
            <div className="pstep">
              <span className="num">02</span>
              <h3>Propuesta</h3>
              <p>
                Modalidad, velocidad, SLA y condiciones comerciales, por
                escrito.
              </p>
              <span className="t">Semana 1</span>
            </div>
            <div className="pstep">
              <span className="num">03</span>
              <h3>Instalación</h3>
              <p>
                Equipamiento profesional y pruebas de rendimiento antes de
                entregar.
              </p>
              <span className="t">Semana 2</span>
            </div>
            <div className="pstep">
              <span className="num">04</span>
              <h3>Acompañamiento</h3>
              <p>
                Ejecutivo asignado, monitoreo y revisión periódica del servicio.
              </p>
              <span className="t">Permanente</span>
            </div>
          </div>
          <p className="c-note">Los plazos son de ejemplo, a validar.</p>
        </div>
      </section>

      <section className="c-sec" id="eventos">
        <div className="wrap">
          <div className="ev-row rv">
            <div className="big">
              <span data-count="10000">10.000</span>
              <small>personas conectadas a la vez</small>
            </div>
            <div>
              <h3>Conectividad para eventos</h3>
              <p>
                Festivales, ferias y congresos con puntos de acceso para alta
                densidad, roaming fluido y red segmentada para prensa,
                producción, organización y público.
              </p>
            </div>
            <a className="c-btn sec" href="#contacto-emp">
              Cotizar evento
            </a>
          </div>
        </div>
      </section>

      <section className="c-sec">
        <div className="wrap">
          <div className="cx-head">
            <div className="rv">
              <span className="c-eye">Preguntas frecuentes</span>
              <h2 className="c-h2">
                Antes de la <span>propuesta.</span>
              </h2>
            </div>
          </div>
          <div className="faq">
            <details className="faq-item rv">
              <summary>
                ¿Qué diferencia hay entre la modalidad Empresa y Dedicado?
                <span className="pm" />
              </summary>
              <div className="faq-body">
                <p>
                  En Empresa compartís la red con soporte prioritario. En
                  Dedicado la capacidad está reservada solo para tu empresa, con
                  SLA personalizado, monitoreo proactivo y ejecutivo asignado.
                </p>
              </div>
            </details>
            <details className="faq-item rv">
              <summary>
                ¿Emiten factura A?
                <span className="pm" />
              </summary>
              <div className="faq-body">
                <p>
                  Sí, con facturación electrónica y condiciones comerciales
                  ajustadas a tu negocio.
                </p>
              </div>
            </details>
            <details className="faq-item rv">
              <summary>
                ¿Qué pasa si se interrumpe el servicio?
                <span className="pm" />
              </summary>
              <div className="faq-body">
                <p>
                  Tenés canal directo con soporte y resolución en un máximo de
                  24 horas hábiles. Con SLA firmado, el incumplimiento tiene
                  compensación.
                </p>
              </div>
            </details>
            <details className="faq-item rv">
              <summary>
                ¿Pueden conectar varias sedes?
                <span className="pm" />
              </summary>
              <div className="faq-body">
                <p>
                  Sí. Lo incluimos en la propuesta según las direcciones de cada
                  sede.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="c-sec" id="contacto-emp">
        <div className="wrap c-cta">
          <h2 className="rv">
            Hablemos de la conectividad <span>de tu empresa.</span>
          </h2>
          <div className="exec rv" style={{ "--d": ".1s" } as CSSProperties}>
            <div className="who">
              <span className="av">DR</span>
              <span>
                <b>Área comercial empresas</b>
                <small>Lunes a viernes de 8:30 a 18:00</small>
              </span>
            </div>
            <div className="ln">
              <span>Teléfono / WhatsApp</span>
              <b>{contactos.comercial.numero}</b>
            </div>
            <div className="ln">
              <span>Email</span>
              <b>{contactos.emails.administracion}</b>
            </div>
            <div className="ln">
              <span>Oficina</span>
              <b>Quintana 1281, Perdriel</b>
            </div>
            <BotonWhatsApp
              className="c-btn pri"
              mensaje="¡Hola! Me gustaría hablar con un asesor comercial."
              etiqueta="empresas_agendar_reunion"
            >
              Agendar una reunión
            </BotonWhatsApp>
          </div>
        </div>
      </section>

      <EmpresasEfectos />
    </main>
  );
}
