import { t } from "@/i18n/servidor";
import type { ReactNode } from "react";
import { COLORES } from "@/lib/sitio";

// Paisaje de la portada: cordillera, viña y el hilo de fibra que llega a la casa.
// Se calcula en el servidor con semilla fija (siempre sale igual) y va en capas
// separadas: al bajar solo se mueven y funden capas ya dibujadas, sin repintar.

type Punto = [number, number];
type Momento = "noche" | "dia";

let semilla = 11;
const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;

function quebrar(puntos: Punto[], r: number): Punto[] {
  let p = puntos;
  for (let k = 0; k < 2; k++) {
    const n: Punto[] = [p[0]];
    for (let i = 1; i < p.length; i++) {
      const [a, b] = [p[i - 1], p[i]];
      n.push(
        [
          a[0] + (b[0] - a[0]) * (0.35 + 0.3 * azar()),
          (a[1] + b[1]) / 2 + (azar() - 0.5) * r,
        ],
        b,
      );
    }
    p = n;
    r *= 0.5;
  }
  return p;
}

const lejos = quebrar(
  [
    [0, 415],
    [300, 400],
    [620, 385],
    [790, 340],
    [900, 225],
    [960, 170],
    [1010, 200],
    [1085, 70],
    [1150, -30],
    [1205, 45],
    [1255, 10],
    [1330, 120],
    [1390, 85],
    [1480, 190],
    [1545, 160],
    [1600, 190],
  ],
  34,
);
const nieve = ([x, y]: Punto, k: number): Punto => [
  x,
  y < 190 ? y + (190 - y) * k + 12 : y,
];
const roca = lejos.flatMap((p, i) => {
  const s = lejos[i + 1];
  return s
    ? [nieve(p, 0.5), nieve([(p[0] + s[0]) / 2, (p[1] + s[1]) / 2], 0.36)]
    : [nieve(p, 0.5)];
});
const medio = quebrar(
  [
    [0, 430],
    [350, 418],
    [700, 400],
    [980, 330],
    [1200, 355],
    [1420, 300],
    [1600, 335],
  ],
  24,
);
const cerca = quebrar(
  [
    [0, 462],
    [500, 455],
    [1000, 440],
    [1300, 452],
    [1600, 425],
  ],
  14,
);
const estrellas = Array.from({ length: 70 }, (_, i) => ({
  x: Math.round(azar() * 1600),
  y: Math.round(-190 + azar() * 420),
  r: +(0.8 + azar() * 1.5).toFixed(1),
  t: i % 6 ? null : `${((i * 7) % 50) / 10}s`,
}));

const SOMBRAS = [
  [960, 170, 1010, 200],
  [1150, -30, 1205, 45],
  [1255, 10, 1330, 120],
  [1390, 85, 1480, 190],
];
const POSTES = [
  [110, 378, 655, 10],
  [470, 404, 606, 8],
  [790, 424, 570, 6.5],
  [1040, 438, 543, 5],
];
const ALAMOS = [
  [1425, 150],
  [1452, 186],
  [1480, 170],
  [1508, 200],
  [1536, 160],
  [1565, 182],
];
const PALETA: Record<Momento, string[]> = {
  noche: ["#8ea4e6", "#1c3484", "#142866", "#0e1e52", "#0a1742", "#12276a"],
  dia: ["#fff", "#8fb2f5", "#4a7fe8", "#2358c9", "#123a9c", "#1c4cb8"],
};
const OSCURO = "#050d2b";

const apoyos: Punto[] = [
  [-60, 360],
  ...POSTES.map(([x, y]): Punto => [x, y + 14]),
  [1262, 462],
];
const CABLE = apoyos.slice(1).reduce((d, [x, y], i) => {
  const [ax, ay] = apoyos[i];
  return `${d} Q${(ax + x) / 2} ${Math.max(ay, y) + 26 - i * 3} ${x} ${y}`;
}, `M${apoyos[0]}`);

const relieve = (p: Punto[]) =>
  `-100,900 -100,${p[0][1]} ${p.map(([x, y]) => `${x.toFixed(0)},${y.toFixed(0)}`).join(" ")} 1700,${p[p.length - 1][1]} 1700,900`;

function Capa({ clase, children }: { clase: string; children: ReactNode }) {
  return (
    <svg
      className={`cz ${clase}`}
      viewBox="0 -200 1600 900"
      preserveAspectRatio="xMaxYMax slice"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function DegradeHilo({ id, ancho }: { id: string; ancho: number }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2={ancho}>
      {COLORES.map((c, i) => (
        <stop key={c} offset={i / (COLORES.length - 1)} stopColor={c} />
      ))}
    </linearGradient>
  );
}

export default function Paisaje({
  momentos = ["noche", "dia"],
}: {
  momentos?: Momento[];
}) {
  return (
    <div
      className="paisaje"
      role="img"
      aria-label={t(
        "La cordillera y un tendido de fibra que llega hasta una casa",
      )}
    >
      {momentos.includes("noche") && (
        <Capa clase="estrellas noche">
          <g fill="#fff">
            {estrellas.map((e, i) => (
              <circle
                key={i}
                cx={e.x}
                cy={e.y}
                r={e.r}
                className={e.t ? "ti" : undefined}
                style={e.t ? { animationDelay: `-${e.t}` } : undefined}
              />
            ))}
          </g>
        </Capa>
      )}
      {momentos.length > 1 && (
        <Capa clase="sol">
          <circle cx="1030" cy="60" r="74" fill="#ffd21f" />
        </Capa>
      )}
      {momentos.map((m) => (
        <Capa key={`l${m}`} clase={`k-lejos ${m}`}>
          <polygon points={relieve(lejos)} fill={PALETA[m][0]} />
          <polygon points={relieve(roca)} fill={PALETA[m][1]} />
          {SOMBRAS.map(([x, y, a, b]) => (
            <polygon
              key={x}
              points={`${x},${y} ${a},${b} ${a + 90},430 ${x - 25},430 ${x + 14},${y + 130}`}
              fill="#071a52"
              opacity=".14"
            />
          ))}
        </Capa>
      ))}
      {momentos.map((m) => (
        <Capa key={`m${m}`} clase={`k-medio ${m}`}>
          <polygon points={relieve(medio)} fill={PALETA[m][2]} />
        </Capa>
      ))}
      {momentos.map((m) => (
        <Capa key={`c${m}`} clase={`k-cerca ${m}`}>
          <polygon points={relieve(cerca)} fill={PALETA[m][3]} />
          <rect
            x="-100"
            y="500"
            width="1800"
            height="400"
            fill={PALETA[m][4]}
          />
          <path
            d={Array.from({ length: 24 }, (_, i) => -900 + i * 145)
              .map((x) => `M${x - 26} 780H${x + 26}L1130 505Z`)
              .join("")}
            fill={PALETA[m][5]}
          />
        </Capa>
      ))}
      <Capa clase="k-casa">
        <defs>
          <DegradeHilo id="hilo" ancho={1262} />
        </defs>
        {ALAMOS.map(([x, h]) => (
          <ellipse
            key={x}
            cx={x}
            cy={522 - h / 2}
            rx={(h / 11).toFixed(1)}
            ry={h / 2}
            fill={OSCURO}
          />
        ))}
        <polygon points="1238,462 1330,408 1422,462" fill={OSCURO} />
        <rect className="muro" x="1254" y="460" width="152" height="84" />
        <rect x="1368" y="428" width="14" height="30" fill={OSCURO} />
        <polygon
          className="rayo"
          points="1276,544 1316,544 1380,640 1190,640"
          fill="#ffc81f"
        />
        <rect className="luz" x="1276" y="482" width="40" height="32" />
        <rect x="1346" y="482" width="30" height="62" fill="#1661ec" />
        {POSTES.map(([x, a, b, w]) => (
          <path
            key={x}
            d={`M${x} ${a}V${b}M${x - w * 4} ${a + 14}H${x + w * 4}`}
            stroke={OSCURO}
            strokeWidth={w}
            fill="none"
          />
        ))}
        <path
          className="cable"
          pathLength="1"
          d={CABLE}
          fill="none"
          stroke="url(#hilo)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </Capa>
      {/* En capa propia: se mueve siempre y no obliga a repintar la casa. */}
      <Capa clase="k-pulso">
        <defs>
          <radialGradient id="brillo">
            <stop stopColor="#fff" />
            <stop offset=".3" stopColor="#fff" stopOpacity=".7" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle className="pulso" r="22" fill="url(#brillo)">
          <animateMotion
            dur="5s"
            begin="4s"
            repeatCount="indefinite"
            calcMode="linear"
            keyPoints="0;1;1"
            keyTimes="0;.52;1"
            path={CABLE}
          />
        </circle>
      </Capa>
    </div>
  );
}
