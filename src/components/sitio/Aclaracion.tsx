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
      <button type="button" aria-label="Más información" aria-describedby={id}>
        i
      </button>
      <span role="tooltip" id={id}>
        {children}
      </span>
    </span>
  );
}
