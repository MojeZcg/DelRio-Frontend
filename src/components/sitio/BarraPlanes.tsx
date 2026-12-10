import { pesos, type Plan } from "@/lib/sitio";

/** Barra fija al pie, solo en celular. */
export default function BarraPlanes({ planes }: { planes: Plan[] }) {
  return (
    <a className="barra" href="#planes">
      <span>
        Fibra desde <b>{pesos(Math.min(...planes.map((p) => p.precio)))}</b> por
        mes
      </span>
      <b>Ver planes</b>
    </a>
  );
}
