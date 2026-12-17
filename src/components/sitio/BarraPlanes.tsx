import { idioma, t } from "@/i18n/servidor";
import { pesos, type Plan } from "@/lib/sitio";

/** Barra fija al pie, solo en celular. */
export default function BarraPlanes({ planes }: { planes: Plan[] }) {
  return (
    <a className="barra" href="#planes">
      <span>
        {t("Fibra desde")}{" "}
        <b>{pesos(Math.min(...planes.map((p) => p.precio)), idioma())}</b>{" "}
        {t("por mes")}
      </span>
      <b>{t("Ver planes")}</b>
    </a>
  );
}
