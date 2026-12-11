import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { contactos } from "@/lib/contacto";
import { logos, pesos, type Plan } from "@/lib/sitio";
import { BotonWhatsApp } from "./BotonWhatsApp";
import ContadorEventos from "./ContadorEventos";
import Paisaje, { DegradeHilo } from "./Paisaje";
import Zona from "./Zona";

export function Portada() {
  return (
    <section className="escena">
      <div className="fijo">
        <div className="cielo" aria-hidden="true" />
        <Paisaje />
        <div className="wrap t1">
          <h1>
            Tu{" "}
            <span className="sub">
              conexión
              <svg
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <DegradeHilo id="hilo4" ancho={300} />
                </defs>
                <path
                  d="M3 13C60 2 110 4 150 10S250 18 297 6"
                  fill="none"
                  stroke="url(#hilo4)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>{" "}
            con el mundo, más humana que nunca.
          </h1>
          <p>
            Conectá tu hogar con fibra óptica en Mendoza junto a DelRio
            Internet. Planes confiables, atención cercana y la velocidad que
            necesitás todos los días.
          </p>
          <Zona />
        </div>
        <div className="wrap t2">
          <p className="h">Conectamos personas, lugares y oportunidades.</p>
          <p>
            En cada rincón de Mendoza, llevamos más que internet: llevamos
            conexión y confianza.
          </p>
          <a className="btn" href="#planes">
            Ver los planes
          </a>
        </div>
      </div>
    </section>
  );
}

export function PorQue({ foto }: { foto: "2" | "4" }) {
  return (
    <section className="porque">
      <div className="corte">
        <Image
          src={`/carrousel/${foto}.webp`}
          alt="Una familia en el living de su casa"
          width={1500}
          height={1000}
          sizes="(max-width: 820px) 100vw, 62vw"
          quality={70}
        />
      </div>
      <div className="wrap">
        <div>
          <h2>¿Por qué elegir DelRio Internet?</h2>
          <p>
            Conectividad estable, soporte cercano y una red pensada para tu día
            a día.
          </p>
          <dl>
            <div>
              <dt>Atención real</dt>
              <dd>
                Hablás con personas, no con bots. Soporte cercano cuando lo
                necesitás.
              </dd>
            </div>
            <div>
              <dt>Red propia</dt>
              <dd>
                Infraestructura propia que asegura estabilidad y mejor
                rendimiento.
              </dd>
            </div>
            <div>
              <dt>Respuesta rápida</dt>
              <dd>
                Resolución ágil de problemas para que no pierdas tiempo sin
                conexión.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

const CUARTOS: [string, number, number, number, number][] = [
  ["Living", 20, 220, 250, 160],
  ["Cocina", 270, 220, 150, 160],
  ["Estudio", 420, 220, 160, 160],
  ["Patio", 380, 40, 200, 180],
  ["Pieza", 210, 40, 170, 180],
  ["Dormitorio", 20, 40, 190, 180],
];
const BOCAS = [
  [145, 310],
  [345, 310],
  [500, 310],
  [480, 130],
  [295, 130],
  [115, 130],
];

/** Cuándo pasa la señal por cada boca: un destello cada tercio del cable y cada 1,8 s. */
const PASOS_SENAL = [0.21, 0.385, 0.52, 0.695, 0.86, 0.985].map(
  (m) => (((m * 3) % 1) - 1) * 1.8,
);

export function RedInterna() {
  return (
    <section className="interna" id="red-interna">
      <div className="wrap">
        <div>
          <h2>Trazados de red interna y conectividad dentro de tu espacio</h2>
          <p>
            Diseñamos e instalamos el recorrido interno de tu red para que la
            conexión llegue a cada ambiente, con una estructura prolija, estable
            y lista para escalar cuando lo necesites.
          </p>
          <ul>
            <li>
              Distribución inteligente para mejorar cobertura en habitaciones,
              oficinas y áreas de trabajo.
            </li>
            <li>
              Conectividad estable para TV, cámaras, notebooks, consolas y
              dispositivos IoT.
            </li>
            <li>
              Asesoramiento técnico personalizado antes, durante y después de la
              instalación.
            </li>
          </ul>
          <BotonWhatsApp
            mensaje="¡Hola! Quiero cotizar el servicio de trazado de red interna y conectividad para mi domicilio, local u oficina."
            etiqueta="home_trazado_red"
          >
            Cotizar trazado y conectividad
          </BotonWhatsApp>
        </div>
        <svg
          className="plano"
          viewBox="0 0 600 430"
          role="img"
          aria-label="Plano de una casa con la conexión llegando a cada ambiente"
        >
          <defs>
            <DegradeHilo id="hilo2" ancho={600} />
          </defs>
          {CUARTOS.map(([n, x, y, w, h]) => (
            <g className="cuarto" key={n}>
              <rect x={x} y={y} width={w} height={h} />
              <text
                x={n === "Living" ? x + 60 : x + 16}
                y={y > 200 ? y + h - 16 : y + 30}
              >
                {n}
              </text>
            </g>
          ))}
          <path
            className="tendido"
            pathLength="1"
            d="M0 410H60V310H500V130H115"
            fill="none"
            stroke="url(#hilo2)"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path
            className="senal"
            pathLength="1"
            d="M0 410H60V310H500V130H115"
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {BOCAS.map(([x, y], i) => (
            <circle
              className="boca"
              key={`${x}${y}`}
              cx={x}
              cy={y}
              r="11"
              style={{ animationDelay: `${PASOS_SENAL[i]}s` }}
            />
          ))}
        </svg>
      </div>
    </section>
  );
}

/** Cinta de logos que se repite sin corte. */
export function Logos({ nombres }: { nombres: string[] }) {
  return (
    <div
      className="track"
      style={{ animationDuration: `${nombres.length * 16}s` }}
    >
      {Array.from({ length: 4 }, (_, v) =>
        nombres.map((n) => {
          const [nombre, ancho, alto, sitio] = logos[n];
          return (
            <a
              className="lt"
              key={`${n}${v}`}
              href={sitio}
              target="_blank"
              rel="noopener noreferrer"
              title={`Sitio oficial de ${nombre}`}
              aria-hidden={v > 0}
              tabIndex={v > 0 ? -1 : undefined}
            >
              <Image
                className="fit"
                src={`/logos/${n}.webp`}
                alt={v ? "" : nombre}
                width={ancho}
                height={alto}
                unoptimized
              />
            </a>
          );
        }),
      )}
    </div>
  );
}

export function EmpresasInicio() {
  return (
    <section className="emp">
      <div className="wrap">
        <div className="emp-h">
          <h2>Internet para Empresas</h2>
          <p>
            Potenciá tu negocio con conexiones dedicadas, velocidades simétricas
            garantizadas y soporte técnico prioritario diseñado para empresas
            que no pueden esperar.
          </p>
        </div>
        <dl>
          <div>
            <dt>Velocidad simétrica</dt>
            <dd>
              Misma velocidad de subida y bajada, ideal para videoconferencias,
              transferencias de archivos y operaciones en la nube.
            </dd>
          </div>
          <div>
            <dt>Soporte prioritario</dt>
            <dd>
              Atención técnica dedicada con resolución en menos de 24 horas
              hábiles y canal directo de comunicación.
            </dd>
          </div>
          <div>
            <dt>SLA garantizado</dt>
            <dd>
              Acuerdos de nivel de servicio con tiempo de actividad garantizado
              y compensaciones en caso de incumplimiento.
            </dd>
          </div>
        </dl>
        <Link className="btn" href="/empresas">
          Conocé nuestros planes empresariales
        </Link>
      </div>
      <div className="emp-l">
        <h3>Empresas que confían en nosotros</h3>
        <p>
          Conectamos a las empresas que impulsan el desarrollo de nuestra
          región.
        </p>
        <div className="rows">
          <div className="row-m">
            <Logos
              nombres={["holcim", "chandon", "casarena", "tuboscope", "himan"]}
            />
          </div>
          <div className="row-m rev">
            <Logos
              nombres={["tahan", "suri", "petroleum", "agricola", "crexell"]}
            />
          </div>
          <div className="row-m">
            <Logos
              nombres={[
                "ypf",
                "hormiserv",
                "solnet",
                "tapaus",
                "matervini",
                "maxiconsumo",
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Eventos() {
  return (
    <section className="eventos" id="eventos">
      <div className="wrap">
        <h2>Internet y conectividad para eventos</h2>
        <ContadorEventos />
        <p>
          Diseñamos soluciones de red para festivales, ferias, congresos y
          encuentros de gran escala, con cobertura estable. Cada punto del fondo
          es una persona conectada.
        </p>
        <dl>
          <div>
            <dt>Cobertura total</dt>
            <dd>
              Implementación de puntos de acceso estratégicos para áreas de alta
              densidad, con roaming fluido y señal estable.
            </dd>
          </div>
          <div>
            <dt>Alta concurrencia</dt>
            <dd>
              Arquitectura optimizada para soportar miles de dispositivos
              simultáneos sin afectar la experiencia del público.
            </dd>
          </div>
          <div>
            <dt>Red por zonas</dt>
            <dd>
              Segmentación de la conectividad para prensa, producción,
              organización y público general, con mayor orden y rendimiento.
            </dd>
          </div>
        </dl>
        <BotonWhatsApp
          mensaje="¡Hola! Quiero cotizar internet y conectividad para un evento."
          etiqueta="home_eventos"
        >
          Cotizar conectividad para eventos
        </BotonWhatsApp>
      </div>
    </section>
  );
}

export function Nosotros() {
  return (
    <section className="nos" id="sobre-nosotros">
      <div className="wrap">
        <p className="frase">
          {"Más que una conexión, impulsamos tu manera de vivir el mundo digital."
            .split(" ")
            .map((p, i) => (
              <span key={i}>{p} </span>
            ))}
        </p>
        <div className="nos-g">
          <div>
            <h2>Sobre nosotros</h2>
            <p>
              En DelRio Internet unimos tecnología y cercanía para que cada
              hogar mendocino disfrute de una conexión estable, rápida y
              confiable. Nacimos en Luján de Cuyo y, desde hace más de seis
              años, conectamos familias, empresas y personas con atención
              personalizada y soporte real.
            </p>
          </div>
          <dl>
            <div>
              <dt>Visión</dt>
              <dd>
                Ser la empresa de conectividad referente en Mendoza, reconocida
                por la calidad de su servicio, la innovación constante y la
                cercanía con sus clientes.
              </dd>
            </div>
            <div>
              <dt>Misión</dt>
              <dd>
                Brindar internet de alta calidad con un trato personalizado,
                asegurando conexiones estables, rápidas y confiables para cada
                hogar mendocino.
              </dd>
            </div>
            <div>
              <dt>Valores</dt>
              <dd>
                Atención humana más cercana que nunca. Calidad y confiabilidad
                en cada conexión. Soporte rápido y eficiente.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function YaSosCliente() {
  return (
    <section className="ayuda">
      <div className="w">
        <h2>Si ya sos cliente</h2>
        <ul>
          <li>
            <Link href="/ayuda">
              <b>Pagar la factura</b>
              <span>Medios de pago y recibos</span>
            </Link>
          </li>
          <li>
            <Link href="/ayuda">
              <b>Cambiar la clave del WiFi</b>
              <span>Paso a paso, desde el celular</span>
            </Link>
          </li>
          <li>
            <Link href="/ayuda">
              <b>Internet lento o cortado</b>
              <span>Qué revisar antes de llamar</span>
            </Link>
          </li>
          <li>
            <BotonWhatsApp
              href={contactos.soporte.whatsapp}
              area="soporte"
              etiqueta="ya_sos_cliente_soporte"
              className=""
            >
              <b>Hablar con soporte</b>
              <span>{contactos.soporte.numero}</span>
            </BotonWhatsApp>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- Hogar ---------- */

export function PortadaHogar() {
  return (
    <section className="hh">
      <div className="hh-f">
        <Image
          src="/carrousel/2.webp"
          alt="Una familia mirando una película en el living"
          width={1500}
          height={1000}
          sizes="(max-width: 820px) 100vw, 62vw"
          quality={70}
          priority
        />
      </div>
      <div className="wrap">
        <h1>DelRio Internet Hogar</h1>
        <p>
          Conectá tu hogar con velocidades simétricas, WiFi 6* y soporte
          confiable. Elegí el plan que mejor se adapte a vos.
        </p>
        <a className="btn" href="#planes">
          Ver planes
        </a>
      </div>
    </section>
  );
}

export function Beneficios() {
  return (
    <section className="bene">
      <div className="wrap">
        <h2>Beneficios de DelRio Internet Hogar</h2>
        <ul>
          <li>Velocidades simétricas en todos los planes</li>
          <li>Soporte remoto con resolución rápida</li>
          <li>Instalación profesional incluida</li>
          <li>WiFi 6* con mejor cobertura y rendimiento</li>
        </ul>
        <p>
          * La disponibilidad de la tecnología WiFi 6 depende del equipo del
          cliente. Recomendamos verificar la compatibilidad de tus dispositivos
          para aprovechar esta tecnología.
        </p>
      </div>
    </section>
  );
}

export function TablaPlanes({ planes }: { planes: Plan[] }) {
  const fila = (
    titulo: string,
    celda: (i: number) => ReactNode,
    clase = "",
  ) => (
    <tr className={clase}>
      <th scope="row" className={titulo ? undefined : "v"}>
        {titulo}
      </th>
      {planes.map((p, i) => (
        <td key={p.nombre} className={p.recomendado ? "rec" : undefined}>
          {celda(i)}
        </td>
      ))}
    </tr>
  );
  return (
    <section className="tabla" id="comparar">
      <div className="w">
        <h2>Los planes, lado a lado</h2>
        <div
          className="scroll"
          tabIndex={0}
          role="region"
          aria-label="Comparación de planes"
        >
          <table>
            <thead>
              <tr>
                <td />
                {planes.map((p) => (
                  <th
                    scope="col"
                    key={p.nombre}
                    className={p.recomendado ? "rec" : undefined}
                  >
                    {p.nombre}
                    {p.recomendado && <span>El que recomendamos</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fila("Velocidad", (i) => `${planes[i].megas} megas`, "t-mb")}
              {fila(
                "Por mes",
                (i) => (
                  <>
                    {pesos(planes[i].precio)}
                    <small hidden={planes[i].sinImpuestos === null}>
                      Sin impuestos nacionales:{" "}
                      {pesos(planes[i].sinImpuestos ?? 0)}
                    </small>
                  </>
                ),
                "t-p",
              )}
              {fila("Subida", (i) => `${planes[i].megas} megas`)}
              {planes.every((p) => p.para) &&
                fila("Pensado para", (i) => planes[i].para)}
              {fila("Router y televisión", () => "Incluidos")}
              {fila("Instalación", () => "Incluida")}
              {fila("", (i) => (
                <BotonWhatsApp
                  mensaje={`¡Hola! Quiero contratar el plan ${planes[i].nombre} de ${planes[i].megas} megas.`}
                  etiqueta={`tabla_hogar_plan_${planes[i].nombre.toLowerCase()}`}
                >
                  Pedir {planes[i].megas} megas
                </BotonWhatsApp>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Pasos() {
  return (
    <section className="pasos">
      <div className="w">
        <h2>Cómo te conectás</h2>
        <div className="hilo-p" aria-hidden="true">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <defs>
              <DegradeHilo id="hilo3" ancho={1200} />
            </defs>
            <path
              d="M0 60 C80 60 90 20 160 20 S250 100 330 100 S470 20 560 20 S700 100 780 100 S940 30 1010 30 S1120 60 1200 60"
              fill="none"
              stroke="url(#hilo3)"
              strokeWidth="7"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <ol>
          <li>
            <h3>Nos pasás tu dirección</h3>
            <p>Por WhatsApp. Te confirmamos si la fibra llega hasta tu casa.</p>
          </li>
          <li>
            <h3>Elegís plan y día</h3>
            <p>Coordinamos la visita en el horario que te quede bien.</p>
          </li>
          <li>
            <h3>Va un técnico</h3>
            <p>
              Tiende la fibra, deja el router andando y prueba la conexión con
              vos.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}

const PREGUNTAS = [
  [
    "¿Qué quiere decir que sea simétrico?",
    "Que subís a la misma velocidad que bajás. Se nota en las videollamadas, al mandar archivos y con las cámaras de seguridad.",
  ],
  [
    "¿La instalación está incluida?",
    "Todos los planes incluyen instalación profesional y router WiFi 6, sujeto a disponibilidad técnica.",
  ],
  [
    "¿Tiene televisión?",
    "Sí. Todos los planes incluyen series, películas, deportes y TV.",
  ],
  [
    "¿Y si el WiFi no llega a toda la casa?",
    "Hacemos el trazado de red interna y sumamos puntos de acceso. Se cotiza según la casa.",
  ],
];

export function Preguntas() {
  return (
    <section className="faq">
      <div className="w">
        <h2>Antes de contratar</h2>
        <div>
          {PREGUNTAS.map(([p, r], i) => (
            <details key={p} open={i === 0}>
              <summary>{p}</summary>
              <p>{r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Cabecera con paisaje para Ayuda (de día) y Contacto (de noche). */
export function Cabecera({
  momento,
  children,
}: {
  momento: "dia" | "noche";
  children: ReactNode;
}) {
  return (
    <section className={`cab ${momento}-c`}>
      <Paisaje momentos={[momento]} />
      <div className="wrap">{children}</div>
    </section>
  );
}
