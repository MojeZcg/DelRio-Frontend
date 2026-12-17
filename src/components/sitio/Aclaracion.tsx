import { t } from "@/i18n/servidor";
import type { ReactNode } from "react";

/** Botón "i" con un globo de texto: se abre al pasar el mouse, tocar o enfocar. */
export default function Aclaracion({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  return (
    <span className="aclara">
      <button
        type="button"
        aria-label={t("Más información")}
        aria-describedby={id}
      >
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="7" />
          <path d="M8 7.4v3.8M8 4.9v.1" />
        </svg>
      </button>
      <span role="tooltip" id={id}>
        {children}
      </span>
    </span>
  );
}
